"use server";

import { revalidatePath } from "next/cache";
import { headers } from "next/headers";
import { redirect } from "next/navigation";
import { UserRole } from "@prisma/client";
import { AuthError } from "next-auth";
import { isRedirectError } from "next/dist/client/components/redirect-error";
import { ZodError } from "zod";

import { createCalendarEvent, getAvailableSlots } from "@/lib/calendar";
import { signIn, signOut } from "@/auth";
import { buildUserLookup, normalizeLoginIdentifier } from "@/lib/auth/public-auth";
import { isDatabaseReady } from "@/lib/database";
import {
  buildEmailAttachments,
  MailConfigurationError,
  MailDeliveryError,
  sendNotificationEmail
} from "@/lib/email";
import {
  buildLeadNotification,
  collectAdditionalFormFields,
  parseLeadFormMeta
} from "@/lib/email/lead-notification";
import { defaultLocale, normalizeLocale, type Locale } from "@/lib/i18n/config";
import { getPublicActionCopy } from "@/lib/i18n/public-forms";
import { persistLeadCaptureSubmission } from "@/lib/lead-capture/fallback";
import {
  sendClientActivationInvite,
  shouldAutoSendClientActivationAfterQuote
} from "@/lib/portal/invites";
import { prisma } from "@/lib/prisma";
import { createProposalWithClient } from "@/lib/quotes/create-proposal-with-client";
import { checkRateLimit, getClientAddressFromHeaders } from "@/lib/security/rate-limit";
import { isAllowedUploadType } from "@/lib/security/upload-policy";
import { storeUploadedFile } from "@/lib/storage";
import {
  buildProposalQuoteInputFromContact,
  resolveProposalFlowSourceFromFormData,
  resolveProposalReferenceFromFormData
} from "@/lib/marketing/proposal-form-payload";
import {
  getBookingSchema,
  getCallRequestSchema,
  getContactSchema,
  getLawyerDemoSchema,
  getNewsletterLeadSchema,
  getQuoteSchema,
  eventRegistrationSchema,
  loginSchema,
} from "@/lib/validation/forms";
import type {
  QuoteFlowSource,
  QuoteReferenceContext
} from "@/lib/marketing/quote-entry-context";

import type { ActionState } from "@/lib/actions/shared";

async function ensureLead(input: {
  fullName: string;
  email: string;
  phone?: string;
  company?: string;
  source: string;
  privacyConsentAcceptedAt?: Date;
}, db: Pick<typeof prisma, "lead"> = prisma) {
  const existing = await db.lead.findFirst({
    where: {
      email: input.email,
      deletedAt: null
    }
  });

  if (existing) {
    return db.lead.update({
      where: { id: existing.id },
      data: {
        fullName: input.fullName,
        phone: input.phone,
        company: input.company,
        source: input.source,
        lastActivityAt: new Date(),
        ...(input.privacyConsentAcceptedAt
          ? {
              privacyConsentAccepted: true,
              privacyConsentAcceptedAt: input.privacyConsentAcceptedAt
            }
          : {})
      }
    });
  }

  return db.lead.create({
    data: {
      fullName: input.fullName,
      email: input.email,
      phone: input.phone,
      company: input.company,
      source: input.source,
      lastActivityAt: new Date(),
      privacyConsentAccepted: Boolean(input.privacyConsentAcceptedAt),
      privacyConsentAcceptedAt: input.privacyConsentAcceptedAt
    }
  });
}

async function persistUploads({
  files,
  owner,
  leadId,
  contactMessageId,
  quoteRequestId,
  meetingBookingId
}: {
  files: File[];
  owner: "CONTACT" | "QUOTE" | "MEETING";
  leadId?: string;
  contactMessageId?: string;
  quoteRequestId?: string;
  meetingBookingId?: string;
}) {
  for (const file of files) {
    if (!file || file.size === 0) {
      continue;
    }

    const stored = await storeUploadedFile(file);

    await prisma.uploadedFile.create({
      data: {
        owner,
        leadId,
        contactMessageId,
        quoteRequestId,
        meetingBookingId,
        ...stored
      }
    });
  }
}

function guardSpam(formData: FormData) {
  const honeypot = formData.get("website");
  if (typeof honeypot === "string" && honeypot.trim()) {
    throw new Error("Spam detected.");
  }
}

class PublicRateLimitError extends Error {
  retryAfterSeconds: number;

  constructor(retryAfterSeconds: number) {
    super(`Rate limited. Retry after ${retryAfterSeconds} seconds.`);
    this.name = "PublicRateLimitError";
    this.retryAfterSeconds = retryAfterSeconds;
  }
}

async function enforcePublicRateLimit({
  bucket,
  identifier,
  limit,
  windowMs
}: {
  bucket: string;
  identifier?: string | null;
  limit: number;
  windowMs: number;
}) {
  const headerStore = await headers();
  const clientAddress = getClientAddressFromHeaders(headerStore);
  const normalizedIdentifier = identifier?.trim().toLowerCase() || "anonymous";
  const rateLimit = checkRateLimit({
    bucket,
    key: `${clientAddress}:${normalizedIdentifier}`,
    limit,
    windowMs
  });

  if (!rateLimit.allowed) {
    throw new PublicRateLimitError(rateLimit.retryAfterSeconds);
  }
}

async function sendLeadNotificationSafely({
  input,
  warningMessage
}: {
  input: Parameters<typeof sendLeadNotificationEmail>[0];
  warningMessage: string;
}) {
  try {
    await sendLeadNotificationEmail(input);
    return null;
  } catch (error) {
    if (error instanceof MailConfigurationError || error instanceof MailDeliveryError) {
      console.error("Lead notification email failed after submission persistence.", {
        error: extractErrorMessage(error)
      });
      return warningMessage;
    }

    throw error;
  }
}

const BOOKING_SLOT_UNAVAILABLE_MESSAGE =
  "Ese horario ya no sigue libre. Elige otro o escríbenos directamente y te proponemos el siguiente paso.";
const MAX_ATTACHMENT_BYTES = 5 * 1024 * 1024;

function buildFieldErrors(error: ZodError) {
  return Object.entries(error.flatten().fieldErrors).reduce<Record<string, string[]>>(
    (acc, [field, messages]) => {
      if (messages && messages.length) {
        acc[field] = messages;
      }

      return acc;
    },
    {}
  );
}

function extractErrorMessage(error: unknown) {
  return error instanceof Error ? error.message : "unknown-error";
}

function getActionLocale(formData: FormData): Locale {
  return normalizeLocale(getOptionalTextField(formData, "locale")) ?? defaultLocale;
}

function getPublicActionErrorMessage(
  flow: "contact" | "quote" | "booking" | "call-request",
  locale: Locale,
  error: unknown
) {
  const copy = getPublicActionCopy(locale);

  if (error instanceof ZodError) {
    if (flow === "booking") {
      return copy.validationError.booking;
    }

    if (flow === "call-request") {
      return copy.validationError.callRequest;
    }

    return flow === "quote" ? copy.validationError.quote : copy.validationError.contact;
  }

  if (error instanceof Error) {
    if (error.message === "Spam detected.") {
      return flow === "booking" || flow === "call-request"
        ? copy.spam.booking
        : copy.spam.default;
    }

    if (error instanceof PublicRateLimitError) {
      return copy.rateLimit(error.retryAfterSeconds);
    }

    if (
      flow === "booking" &&
      (error.message === copy.slotUnavailable ||
        error.message === getPublicActionCopy(defaultLocale).slotUnavailable)
    ) {
      return copy.slotUnavailable;
    }
  }

  if (error instanceof MailConfigurationError) {
    return copy.mailConfig;
  }

  if (error instanceof MailDeliveryError) {
    switch (flow) {
      case "contact":
        return copy.mailDelivery.contact;
      case "quote":
        return copy.mailDelivery.quote;
      case "booking":
      case "call-request":
        return copy.mailDelivery.booking;
    }
  }

  switch (flow) {
    case "contact":
      return copy.fallback.contact;
    case "quote":
      return copy.fallback.quote;
    case "booking":
      return copy.fallback.booking;
    case "call-request":
      return copy.fallback.callRequest;
  }
}

function getOptionalTextField(formData: FormData, key: string) {
  const value = formData.get(key);
  if (typeof value !== "string") {
    return undefined;
  }

  const trimmed = value.trim();
  return trimmed ? trimmed : undefined;
}

function getQuoteReferenceFromFormData(formData: FormData): QuoteReferenceContext {
  const type = getOptionalTextField(formData, "quoteReferenceType");
  const slug = getOptionalTextField(formData, "quoteReferenceSlug");

  if ((type !== "demo" && type !== "catalog_model") || !slug) {
    return null;
  }

  return {
    type,
    slug,
    label: getOptionalTextField(formData, "quoteReferenceLabel"),
    sectorSlug: getOptionalTextField(formData, "quoteReferenceSector")
  };
}

function getUploadedFiles(formData: FormData) {
  return formData
    .getAll("attachments")
    .filter((item): item is File => item instanceof File && item.size > 0);
}

function validateUploadedFiles(files: File[], locale: Locale = defaultLocale) {
  for (const file of files) {
    if (file.size > MAX_ATTACHMENT_BYTES) {
      throw new Error(
        locale === "en"
          ? "The file exceeds the 5 MB limit."
          : "El archivo supera el limite de 5MB."
      );
    }

    if (!isAllowedUploadType(file.name, file.type)) {
      throw new Error(
        locale === "en"
          ? "File type not allowed. Use PDF, Office, CSV, TXT, ZIP, or PNG/JPG/WEBP images."
          : "Tipo de archivo no permitido. Usa PDF, Office, CSV, TXT, ZIP o imagenes PNG/JPG/WEBP."
      );
    }
  }
}

function buildAdditionalFieldsFromFormData(formData: FormData, excludedKeys: string[]) {
  return collectAdditionalFormFields(formData, [
    ...excludedKeys,
    "attachments",
    "originPath",
    "originQuery",
    "originUrl",
    "privacyConsent",
    "quoteReferenceLabel",
    "quoteReferenceSector",
    "quoteReferenceSlug",
    "quoteReferenceType",
    "source",
    "website"
  ]);
}

async function sendLeadNotificationEmail({
  attachments,
  excludedKeys,
  fields,
  formData,
  metaDefaults,
  replyTo,
  subject,
  title
}: {
  attachments?: Awaited<ReturnType<typeof buildEmailAttachments>>;
  excludedKeys: string[];
  fields: Array<{ label: string; preserveLineBreaks?: boolean; value?: string | null }>;
  formData: FormData;
  metaDefaults?: Parameters<typeof parseLeadFormMeta>[1];
  replyTo?: string;
  subject: string;
  title: string;
}) {
  const meta = parseLeadFormMeta(formData, metaDefaults);
  const message = buildLeadNotification({
    additionalFields: buildAdditionalFieldsFromFormData(formData, excludedKeys),
    attachments,
    fields,
    meta,
    title
  });

  return sendNotificationEmail({
    attachments,
    html: message.html,
    replyTo,
    subject,
    text: message.text
  });
}

function buildCallRequestMessage(values: {
  company?: string;
  timezone: string;
  availability: string;
  notes: string;
}) {
  return [
    values.company?.trim() ? `Negocio o proyecto: ${values.company.trim()}` : undefined,
    `Zona horaria: ${values.timezone}`,
    `Disponibilidad: ${values.availability}`,
    "",
    values.notes
  ]
    .filter(Boolean)
    .join("\n");
}

export async function sendContactAction(
  _prevState: ActionState,
  formData: FormData
): Promise<ActionState> {
  const locale = getActionLocale(formData);
  const copy = getPublicActionCopy(locale);

  try {
    guardSpam(formData);

    const values = getContactSchema(locale).parse({
      name: formData.get("name"),
      email: formData.get("email"),
      phone: formData.get("phone"),
      subject: formData.get("subject"),
      message: formData.get("message"),
      privacyConsent: formData.get("privacyConsent")
    });
    const proposalMode = formData.get("proposalMode") === "1";
    const proposalValues = proposalMode
      ? buildProposalQuoteInputFromContact(values, formData)
      : null;
    await enforcePublicRateLimit({
      bucket: "public-contact",
      identifier: values.email,
      limit: 5,
      windowMs: 10 * 60 * 1000
    });
    const privacyConsentAcceptedAt = new Date();
    const source = parseLeadFormMeta(formData, { source: "contact-page" }).source ?? "contact-page";
    const files = getUploadedFiles(formData);
    validateUploadedFiles(files, locale);
    const attachments = await buildEmailAttachments(files);
    const databaseReady = await isDatabaseReady();
    let activationMessage: string | null = null;

    if (!databaseReady) {
      await persistLeadCaptureSubmission({
        flow: "contact",
        payload: {
          ...values,
          ...(proposalValues
            ? {
                company: proposalValues.company,
                projectType: proposalValues.projectType,
                budgetRange: proposalValues.budgetRange,
                timeline: proposalValues.timeline,
                objectives: proposalValues.objectives,
                references: proposalValues.references,
                serviceId: proposalValues.serviceId
              }
            : {}),
          privacyConsentAcceptedAt: privacyConsentAcceptedAt.toISOString(),
          source
        },
        files,
        metadata: {
          databaseReady: false
        }
      });
    } else {
      try {
        let lead;

        if (proposalMode && proposalValues) {
          const flowSource = resolveProposalFlowSourceFromFormData(formData);
          const quoteReference = resolveProposalReferenceFromFormData(formData);
          const originPath = getOptionalTextField(formData, "originPath");
          const originQuery = getOptionalTextField(formData, "originQuery");
          const originUrl = getOptionalTextField(formData, "originUrl");

          console.info("[sendContactAction] proposal-mode received", {
            flowSource,
            payload: {
              email: proposalValues.email,
              company: proposalValues.company ?? null,
              projectType: proposalValues.projectType,
              budgetRange: proposalValues.budgetRange,
              quoteReference,
              originPath: originPath ?? null,
              originQuery: originQuery ?? null
            }
          });

          const { clientUser, isAdditionalProject, lead: createdLead } =
            await createProposalWithClient(prisma, {
              values: proposalValues,
              source: flowSource,
              quoteReference,
              originPath,
              originQuery,
              originUrl,
              privacyConsentAcceptedAt
            });

          lead = createdLead;

          if (clientUser && !clientUser.passwordHash && shouldAutoSendClientActivationAfterQuote()) {
            try {
            await sendClientActivationInvite({
              userId: clientUser.id,
              email: clientUser.email,
              clientName: clientUser.name,
              companyName: clientUser.companyName,
              projectName: proposalValues.projectType
            });
            activationMessage = copy.activation.sent;
          } catch (error) {
            if (error instanceof MailConfigurationError || error instanceof MailDeliveryError) {
              activationMessage = copy.activation.failed;
            } else {
              throw error;
            }
          }
        }

        if (isAdditionalProject) {
          activationMessage = `${activationMessage ?? ""}${copy.activation.additionalProject}`;
        }
        } else {
          lead = await ensureLead({
            fullName: values.name,
            email: values.email,
            phone: values.phone,
            source: "contact-form",
            privacyConsentAcceptedAt
          });
        }

        const message = await prisma.contactMessage.create({
          data: {
            leadId: lead.id,
            name: values.name,
            email: values.email,
            phone: values.phone,
            subject: values.subject,
            message: values.message,
            source,
            privacyConsentAccepted: true,
            privacyConsentAcceptedAt
          }
        });

        await persistUploads({
          files,
          owner: "CONTACT",
          leadId: lead.id,
          contactMessageId: message.id
        });

        await prisma.auditLog.create({
          data: {
            action: "contact.created",
            entityType: "contactMessage",
            entityId: message.id,
            description: `Nuevo mensaje de contacto de ${values.name}.`
          }
        });
      } catch (error) {
        console.error("Primary contact persistence failed. Falling back to file capture.", {
          error: extractErrorMessage(error)
        });

        await persistLeadCaptureSubmission({
          flow: "contact",
          payload: {
            ...values,
            ...(proposalValues
              ? {
                  company: proposalValues.company,
                  projectType: proposalValues.projectType,
                  budgetRange: proposalValues.budgetRange,
                  timeline: proposalValues.timeline,
                  objectives: proposalValues.objectives,
                  references: proposalValues.references,
                  serviceId: proposalValues.serviceId
                }
              : {}),
            privacyConsentAcceptedAt: privacyConsentAcceptedAt.toISOString(),
            source
          },
          files,
          metadata: {
            databaseReady: true,
            fallbackReason: extractErrorMessage(error)
          }
        });
      }
    }

    const notificationWarning = await sendLeadNotificationSafely({
      input: {
        attachments,
        excludedKeys: proposalMode
          ? [
              "name",
              "email",
              "phone",
              "subject",
              "message",
              "company",
              "projectType",
              "budgetRange",
              "timeline",
              "objectives",
              "references",
              "serviceId",
              "proposalMode",
              "flowSource"
            ]
          : ["name", "email", "phone", "subject", "message"],
        fields: [
          { label: "Nombre", value: values.name },
          { label: "Email", value: values.email },
          { label: "Teléfono", value: values.phone },
          {
            label: "Empresa",
            value: proposalValues?.company ?? "-"
          },
          {
            label: "Tipo de servicio",
            value: proposalValues?.serviceId ?? proposalValues?.projectType ?? values.subject
          },
          ...(proposalMode
            ? [
                {
                  label: "Tipo de proyecto",
                  value: proposalValues?.projectType
                },
                {
                  label: "Presupuesto",
                  value: proposalValues?.budgetRange ?? "No indicado"
                },
                {
                  label: "Timing",
                  value: proposalValues?.timeline ?? "-"
                }
              ]
            : []),
          { label: "Consentimiento privacidad", value: "Aceptado" },
          {
            label: "Mensaje",
            preserveLineBreaks: true,
            value: proposalValues?.objectives ?? values.message
          },
          ...(proposalMode
            ? [
                {
                  label: "Referencias",
                  preserveLineBreaks: true,
                  value: proposalValues?.references ?? "-"
                }
              ]
            : [])
        ],
        formData,
        metaDefaults: { source },
        replyTo: values.email,
        subject: `Nuevo mensaje de contacto · ${values.subject}`,
        title: "Nuevo mensaje de contacto"
      },
      warningMessage: copy.warnings.contact
    });

    revalidatePath("/admin/messages");
    revalidatePath("/admin/leads");
    if (proposalMode) {
      revalidatePath("/admin/clients");
      revalidatePath("/admin/quotes");
    }

    return {
      status: "success",
      message: `${notificationWarning ?? copy.success.contact}${activationMessage ?? ""}`
    };
  } catch (error) {
    if (error instanceof ZodError) {
      return {
        status: "error",
        message: getPublicActionErrorMessage("contact", locale, error),
        fieldErrors: buildFieldErrors(error)
      };
    }

    return {
      status: "error",
      message: getPublicActionErrorMessage("contact", locale, error)
    };
  }
}

export async function submitQuoteAction(
  _prevState: ActionState,
  formData: FormData
): Promise<ActionState> {
  const locale = getActionLocale(formData);
  const copy = getPublicActionCopy(locale);

  try {
    guardSpam(formData);

    const values = getQuoteSchema(locale).parse({
      name: formData.get("name"),
      email: formData.get("email"),
      phone: formData.get("phone"),
      company: formData.get("company"),
      projectType: formData.get("projectType"),
      budgetRange: formData.get("budgetRange"),
      timeline: formData.get("timeline"),
      objectives: formData.get("objectives"),
      references: formData.get("references"),
      serviceId: getOptionalTextField(formData, "serviceId"),
      privacyConsent: formData.get("privacyConsent")
    });
    const source = ((getOptionalTextField(formData, "source") as QuoteFlowSource | undefined) ??
      "main_contract") as QuoteFlowSource;
    const quoteReference = getQuoteReferenceFromFormData(formData);
    const originPath = getOptionalTextField(formData, "originPath");
    const originQuery = getOptionalTextField(formData, "originQuery");
    const originUrl = getOptionalTextField(formData, "originUrl");
    console.info("[submitQuoteAction] received", {
      flowSource: source,
      payload: {
        email: values.email,
        company: values.company ?? null,
        projectType: values.projectType,
        budgetRange: values.budgetRange,
        serviceId: values.serviceId ?? null,
        quoteReference,
        originPath: originPath ?? null,
        originQuery: originQuery ?? null
      }
    });
    await enforcePublicRateLimit({
      bucket: "public-quote",
      identifier: values.email,
      limit: 4,
      windowMs: 15 * 60 * 1000
    });
    const privacyConsentAcceptedAt = new Date();
    const files = getUploadedFiles(formData);
    validateUploadedFiles(files, locale);
    const attachments = await buildEmailAttachments(files);
    const databaseReady = await isDatabaseReady();
    let activationMessage: string | null = null;

    if (!databaseReady) {
      await persistLeadCaptureSubmission({
        flow: "quote",
        payload: values,
        files,
        metadata: {
          databaseReady: false,
          privacyConsentAcceptedAt: privacyConsentAcceptedAt.toISOString()
        }
      });
    } else {
      try {
        const { clientUser, lead, quote, isAdditionalProject } = await createProposalWithClient(prisma, {
          values,
          source,
          quoteReference,
          originPath,
          originQuery,
          originUrl,
          privacyConsentAcceptedAt
        });

        await persistUploads({
          files,
          owner: "QUOTE",
          leadId: lead.id,
          quoteRequestId: quote.id
        });

        if (clientUser && !clientUser.passwordHash && shouldAutoSendClientActivationAfterQuote()) {
          try {
            await sendClientActivationInvite({
              userId: clientUser.id,
              email: clientUser.email,
              clientName: clientUser.name,
              companyName: clientUser.companyName,
              projectName: values.projectType
            });
            activationMessage = copy.activation.sent;
          } catch (error) {
            if (error instanceof MailConfigurationError || error instanceof MailDeliveryError) {
              activationMessage = copy.activation.failed;
            } else {
              throw error;
            }
          }
        }

        if (isAdditionalProject) {
          activationMessage = `${activationMessage ?? ""}${copy.activation.additionalProject}`;
        }
      } catch (error) {
        console.error("[submitQuoteAction] quote persistence failed", {
          error: extractErrorMessage(error)
        });

        await persistLeadCaptureSubmission({
          flow: "quote",
          payload: values,
          files,
          metadata: {
            databaseReady: true,
            fallbackReason: extractErrorMessage(error),
            privacyConsentAcceptedAt: privacyConsentAcceptedAt.toISOString(),
            source,
            originPath,
            originQuery,
            originUrl
          }
        });

        return {
          status: "error",
          message: copy.persistenceFallback
        };
      }
    }

    const notificationWarning = await sendLeadNotificationSafely({
      input: {
        attachments,
        excludedKeys: [
          "name",
          "email",
          "phone",
          "company",
          "projectType",
          "budgetRange",
          "timeline",
          "objectives",
          "references",
          "serviceId"
        ],
        fields: [
          { label: "Nombre", value: values.name },
          { label: "Email", value: values.email },
          { label: "Teléfono", value: values.phone },
          { label: "Empresa", value: values.company },
          { label: "Tipo de servicio", value: values.serviceId ?? values.projectType },
          { label: "Tipo de proyecto", value: values.projectType },
          { label: "Presupuesto", value: values.budgetRange },
          { label: "Timing", value: values.timeline },
          { label: "Consentimiento privacidad", value: "Aceptado" },
          { label: "Mensaje", preserveLineBreaks: true, value: values.objectives },
          { label: "Referencias", preserveLineBreaks: true, value: values.references }
        ],
        formData,
        metaDefaults: { source },
        replyTo: values.email,
        subject: `Nuevo presupuesto · ${values.projectType}`,
        title: "Nuevo briefing recibido"
      },
      warningMessage: copy.warnings.quote
    });

    revalidatePath("/admin/quotes");
    revalidatePath("/admin/leads");
    revalidatePath("/admin/clients");

    return {
      status: "success",
      message: `${notificationWarning ?? copy.success.quote}${activationMessage ?? ""}`
    };
  } catch (error) {
    if (error instanceof ZodError) {
      return {
        status: "error",
        message: getPublicActionErrorMessage("quote", locale, error),
        fieldErrors: buildFieldErrors(error)
      };
    }

    return {
      status: "error",
      message: getPublicActionErrorMessage("quote", locale, error)
    };
  }
}

export async function requestCallAction(
  _prevState: ActionState,
  formData: FormData
): Promise<ActionState> {
  const locale = getActionLocale(formData);
  const copy = getPublicActionCopy(locale);

  try {
    guardSpam(formData);

    const values = getCallRequestSchema(locale).parse({
      name: formData.get("name"),
      email: formData.get("email"),
      company: formData.get("company"),
      timezone: formData.get("timezone"),
      availability: formData.get("availability"),
      notes: formData.get("notes"),
      privacyConsent: formData.get("privacyConsent")
    });
    await enforcePublicRateLimit({
      bucket: "public-call-request",
      identifier: values.email,
      limit: 4,
      windowMs: 15 * 60 * 1000
    });
    const privacyConsentAcceptedAt = new Date();
    const databaseReady = await isDatabaseReady();

    if (!databaseReady) {
      await persistLeadCaptureSubmission({
        flow: "call-request",
        payload: values,
        metadata: {
          databaseReady: false,
          privacyConsentAcceptedAt: privacyConsentAcceptedAt.toISOString()
        }
      });
    } else {
      try {
        const lead = await ensureLead({
          fullName: values.name,
          email: values.email,
          company: values.company,
          source: "book-call-request",
          privacyConsentAcceptedAt
        });

        const message = await prisma.contactMessage.create({
          data: {
            leadId: lead.id,
            name: values.name,
            email: values.email,
            subject: "Solicitud de llamada desde /book",
            message: buildCallRequestMessage(values),
            source: "book-page-request",
            privacyConsentAccepted: true,
            privacyConsentAcceptedAt
          }
        });

        await prisma.auditLog.create({
          data: {
            action: "contact.created",
            entityType: "contactMessage",
            entityId: message.id,
            description: `Solicitud de llamada registrada para ${values.name}.`
          }
        });
      } catch (error) {
        console.error("Primary call-request persistence failed. Falling back to file capture.", {
          error: extractErrorMessage(error)
        });

        await persistLeadCaptureSubmission({
          flow: "call-request",
          payload: values,
          metadata: {
            databaseReady: true,
            fallbackReason: extractErrorMessage(error),
            privacyConsentAcceptedAt: privacyConsentAcceptedAt.toISOString()
          }
        });
      }
    }

    const notificationWarning = await sendLeadNotificationSafely({
      input: {
        excludedKeys: ["name", "email", "company", "timezone", "availability", "notes"],
        fields: [
          { label: "Nombre", value: values.name },
          { label: "Email", value: values.email },
          { label: "Teléfono", value: undefined },
          { label: "Empresa", value: values.company },
          { label: "Tipo de servicio", value: "Solicitud de llamada" },
          { label: "Zona horaria", value: values.timezone },
          { label: "Disponibilidad", preserveLineBreaks: true, value: values.availability },
          { label: "Consentimiento privacidad", value: "Aceptado" },
          { label: "Mensaje", preserveLineBreaks: true, value: values.notes }
        ],
        formData,
        metaDefaults: { source: "book-call-request" },
        replyTo: values.email,
        subject: `Nueva solicitud de llamada · ${values.name}`,
        title: "Nueva solicitud de llamada"
      },
      warningMessage: copy.warnings.callRequest
    });

    revalidatePath("/admin/messages");
    revalidatePath("/admin/leads");

    return {
      status: "success",
      message: notificationWarning ?? copy.success.callRequest
    };
  } catch (error) {
    if (error instanceof ZodError) {
      return {
        status: "error",
        message: getPublicActionErrorMessage("call-request", locale, error),
        fieldErrors: buildFieldErrors(error)
      };
    }

    return {
      status: "error",
      message: getPublicActionErrorMessage("call-request", locale, error)
    };
  }
}

export async function bookMeetingAction(
  _prevState: ActionState,
  formData: FormData
): Promise<ActionState> {
  const locale = getActionLocale(formData);
  const copy = getPublicActionCopy(locale);

  try {
    guardSpam(formData);

    const values = getBookingSchema(locale).parse({
      name: formData.get("name"),
      email: formData.get("email"),
      company: formData.get("company"),
      notes: formData.get("notes"),
      timezone: formData.get("timezone"),
      startsAt: formData.get("startsAt"),
      privacyConsent: formData.get("privacyConsent")
    });
    await enforcePublicRateLimit({
      bucket: "public-booking",
      identifier: values.email,
      limit: 4,
      windowMs: 15 * 60 * 1000
    });
    const privacyConsentAcceptedAt = new Date();
    const databaseReady = await isDatabaseReady();

    if (!databaseReady) {
      await persistLeadCaptureSubmission({
        flow: "booking",
        payload: values,
        metadata: {
          databaseReady: false,
          mode: "manual-slot-review",
          privacyConsentAcceptedAt: privacyConsentAcceptedAt.toISOString()
        }
      });

      const notificationWarning = await sendLeadNotificationSafely({
        input: {
          excludedKeys: ["name", "email", "company", "notes", "timezone", "startsAt"],
          fields: [
            { label: "Nombre", value: values.name },
            { label: "Email", value: values.email },
            { label: "Teléfono", value: undefined },
            { label: "Empresa", value: values.company },
            { label: "Tipo de servicio", value: "Reserva de llamada" },
            { label: "Zona horaria", value: values.timezone },
            { label: "Franja solicitada", value: values.startsAt },
            { label: "Consentimiento privacidad", value: "Aceptado" },
            { label: "Mensaje", preserveLineBreaks: true, value: values.notes }
          ],
          formData,
          metaDefaults: { source: "booking-form" },
          replyTo: values.email,
          subject: "Nueva solicitud de llamada",
          title: "Nueva solicitud de llamada"
        },
        warningMessage: copy.warnings.booking
      });

      return {
        status: "success",
        message: notificationWarning ?? copy.success.booking
      };
    }

    const slots = await getAvailableSlots();
    const selectedSlot = slots.find(
      (slot) => slot.startsAt.toISOString() === values.startsAt
    );

    if (!selectedSlot) {
      return {
        status: "error",
        message: copy.slotUnavailable,
        fieldErrors: {
          startsAt: [copy.slotUnavailable]
        }
      };
    }

    let calendarEvent: Awaited<ReturnType<typeof createCalendarEvent>> = {
      eventId: undefined,
      meetingUrl: undefined
    };

    try {
      const lead = await ensureLead({
        fullName: values.name,
        email: values.email,
        company: values.company,
        source: "booking-form",
        privacyConsentAcceptedAt
      });

      calendarEvent = await createCalendarEvent({
        title: `Intro call · ${values.name}`,
        startsAt: selectedSlot.startsAt,
        endsAt: selectedSlot.endsAt
      });

      const meeting = await prisma.meetingBooking.create({
        data: {
          leadId: lead.id,
          name: values.name,
          email: values.email,
          company: values.company,
          notes: values.notes,
          timezone: values.timezone,
          startsAt: selectedSlot.startsAt,
          endsAt: selectedSlot.endsAt,
          status: calendarEvent.meetingUrl ? "CONFIRMED" : "PENDING",
          calendarEventId: calendarEvent.eventId,
          meetingUrl: calendarEvent.meetingUrl,
          privacyConsentAccepted: true,
          privacyConsentAcceptedAt
        }
      });

      await prisma.auditLog.create({
        data: {
          action: "meeting.booked",
          entityType: "meetingBooking",
          entityId: meeting.id,
          description: `Solicitud de llamada registrada para ${values.name}.`
        }
      });
    } catch (error) {
      console.error("Primary booking persistence failed. Falling back to file capture.", {
        error: extractErrorMessage(error)
      });

      await persistLeadCaptureSubmission({
        flow: "booking",
        payload: values,
        metadata: {
          databaseReady: true,
          fallbackReason: extractErrorMessage(error),
          privacyConsentAcceptedAt: privacyConsentAcceptedAt.toISOString(),
          selectedSlot: {
            endsAt: selectedSlot.endsAt.toISOString(),
            startsAt: selectedSlot.startsAt.toISOString()
          }
        }
      });
    }

    const notificationWarning = await sendLeadNotificationSafely({
      input: {
        excludedKeys: ["name", "email", "company", "notes", "timezone", "startsAt"],
        fields: [
          { label: "Nombre", value: values.name },
          { label: "Email", value: values.email },
          { label: "Teléfono", value: undefined },
          { label: "Empresa", value: values.company },
          { label: "Tipo de servicio", value: "Reserva de llamada" },
          { label: "Zona horaria", value: values.timezone },
          { label: "Inicio", value: selectedSlot.startsAt.toISOString() },
          { label: "Fin", value: selectedSlot.endsAt.toISOString() },
          { label: "Enlace de reunión", value: calendarEvent.meetingUrl },
          { label: "Consentimiento privacidad", value: "Aceptado" },
          { label: "Mensaje", preserveLineBreaks: true, value: values.notes }
        ],
        formData,
        metaDefaults: { source: "booking-form" },
        replyTo: values.email,
        subject: "Nueva solicitud de llamada",
        title: "Nueva solicitud de llamada"
      },
      warningMessage: copy.warnings.booking
    });

    revalidatePath("/admin/meetings");
    revalidatePath("/admin/leads");
    revalidatePath("/book");

    return {
      status: "success",
      message:
        notificationWarning ??
        (calendarEvent.meetingUrl
          ? copy.success.bookingReserved
          : copy.success.booking)
    };
  } catch (error) {
    if (error instanceof ZodError) {
      return {
        status: "error",
        message: getPublicActionErrorMessage("booking", locale, error),
        fieldErrors: buildFieldErrors(error)
      };
    }

    return {
      status: "error",
      message: getPublicActionErrorMessage("booking", locale, error)
    };
  }
}

export async function submitLawyerDemoLeadAction(
  _prevState: ActionState,
  formData: FormData
): Promise<ActionState> {
  const locale = getActionLocale(formData);
  const copy = getPublicActionCopy(locale);

  try {
    guardSpam(formData);

    const values = getLawyerDemoSchema(locale).parse({
      brief: formData.get("brief"),
      company: formData.get("company"),
      email: formData.get("email"),
      name: formData.get("name"),
      privacyConsent: formData.get("privacyConsent")
    });
    await enforcePublicRateLimit({
      bucket: "public-demo-lawyer",
      identifier: values.email,
      limit: 3,
      windowMs: 15 * 60 * 1000
    });
    const privacyConsentAcceptedAt = new Date();
    const databaseReady = await isDatabaseReady();

    if (!databaseReady) {
      await persistLeadCaptureSubmission({
        flow: "contact",
        payload: {
          ...values,
          privacyConsentAcceptedAt: privacyConsentAcceptedAt.toISOString(),
          source: "demo-lawyer-consultation"
        },
        metadata: {
          databaseReady: false
        }
      });
    } else {
      try {
        const lead = await ensureLead({
          fullName: values.name,
          email: values.email,
          company: values.company,
          source: "demo-lawyer-consultation",
          privacyConsentAcceptedAt
        });

        const message = await prisma.contactMessage.create({
          data: {
            leadId: lead.id,
            name: values.name,
            email: values.email,
            subject: "Lead desde demo legal premium",
            message: values.brief,
            source: "demo-lawyer-consultation",
            privacyConsentAccepted: true,
            privacyConsentAcceptedAt
          }
        });

        await prisma.auditLog.create({
          data: {
            action: "contact.created",
            entityType: "contactMessage",
            entityId: message.id,
            description: `Lead registrado desde demo legal para ${values.name}.`
          }
        });
      } catch (error) {
        console.error("Primary lawyer demo persistence failed. Falling back to file capture.", {
          error: extractErrorMessage(error)
        });

        await persistLeadCaptureSubmission({
          flow: "contact",
          payload: {
            ...values,
            privacyConsentAcceptedAt: privacyConsentAcceptedAt.toISOString(),
            source: "demo-lawyer-consultation"
          },
          metadata: {
            databaseReady: true,
            fallbackReason: extractErrorMessage(error)
          }
        });
      }
    }

    const notificationWarning = await sendLeadNotificationSafely({
      input: {
        excludedKeys: ["name", "email", "company", "brief"],
        fields: [
          { label: "Nombre", value: values.name },
          { label: "Email", value: values.email },
          { label: "Teléfono", value: undefined },
          { label: "Empresa", value: values.company },
          { label: "Tipo de servicio", value: "Demo legal premium / briefing privado" },
          { label: "Consentimiento privacidad", value: "Aceptado" },
          { label: "Mensaje", preserveLineBreaks: true, value: values.brief }
        ],
        formData,
        metaDefaults: { source: "demo-lawyer-consultation" },
        replyTo: values.email,
        subject: `Lead desde demo legal · ${values.name}`,
        title: "Nuevo lead desde demo legal"
      },
      warningMessage: copy.warnings.lawyerDemo
    });

    revalidatePath("/admin/messages");
    revalidatePath("/admin/leads");

    return {
      status: "success",
      message: notificationWarning ?? copy.success.lawyerDemo
    };
  } catch (error) {
    if (error instanceof ZodError) {
      return {
        status: "error",
        message: copy.validationError.lawyerDemo,
        fieldErrors: buildFieldErrors(error)
      };
    }

    if (error instanceof PublicRateLimitError) {
      return {
        status: "error",
        message: copy.rateLimit(error.retryAfterSeconds)
      };
    }

    return {
      status: "error",
      message:
        error instanceof MailConfigurationError || error instanceof MailDeliveryError
          ? getPublicActionErrorMessage("quote", locale, error)
          : copy.fallback.lawyerDemo
    };
  }
}

export async function submitEventRegistrationLeadAction(
  _prevState: ActionState,
  formData: FormData
): Promise<ActionState> {
  const locale = getActionLocale(formData);
  const copy = getPublicActionCopy(locale);

  try {
    guardSpam(formData);

    const values = eventRegistrationSchema.parse({
      company: formData.get("company"),
      email: formData.get("email"),
      name: formData.get("name"),
      privacyConsent: formData.get("privacyConsent")
    });
    await enforcePublicRateLimit({
      bucket: "public-demo-event",
      identifier: values.email,
      limit: 3,
      windowMs: 15 * 60 * 1000
    });
    const privacyConsentAcceptedAt = new Date();
    const databaseReady = await isDatabaseReady();

    if (!databaseReady) {
      await persistLeadCaptureSubmission({
        flow: "contact",
        payload: {
          ...values,
          privacyConsentAcceptedAt: privacyConsentAcceptedAt.toISOString(),
          source: "demo-event-registration"
        },
        metadata: {
          databaseReady: false
        }
      });
    } else {
      try {
        const lead = await ensureLead({
          fullName: values.name,
          email: values.email,
          company: values.company,
          source: "demo-event-registration",
          privacyConsentAcceptedAt
        });

        const message = await prisma.contactMessage.create({
          data: {
            leadId: lead.id,
            name: values.name,
            email: values.email,
            subject: "Solicitud de invitación desde demo de eventos",
            message: values.company
              ? `Empresa: ${values.company}`
              : "Solicitud de invitación sin empresa informada.",
            source: "demo-event-registration",
            privacyConsentAccepted: true,
            privacyConsentAcceptedAt
          }
        });

        await prisma.auditLog.create({
          data: {
            action: "contact.created",
            entityType: "contactMessage",
            entityId: message.id,
            description: `Lead registrado desde demo de eventos para ${values.name}.`
          }
        });
      } catch (error) {
        console.error("Primary event registration persistence failed. Falling back to file capture.", {
          error: extractErrorMessage(error)
        });

        await persistLeadCaptureSubmission({
          flow: "contact",
          payload: {
            ...values,
            privacyConsentAcceptedAt: privacyConsentAcceptedAt.toISOString(),
            source: "demo-event-registration"
          },
          metadata: {
            databaseReady: true,
            fallbackReason: extractErrorMessage(error)
          }
        });
      }
    }

    const notificationWarning = await sendLeadNotificationSafely({
      input: {
        excludedKeys: ["name", "email", "company"],
        fields: [
          { label: "Nombre", value: values.name },
          { label: "Email", value: values.email },
          { label: "Teléfono", value: undefined },
          { label: "Empresa", value: values.company },
          { label: "Tipo de servicio", value: "Demo eventos / solicitud de invitación" },
          { label: "Consentimiento privacidad", value: "Aceptado" },
          { label: "Mensaje", value: "Solicitud de invitación desde la demo." }
        ],
        formData,
        metaDefaults: { source: "demo-event-registration" },
        replyTo: values.email,
        subject: `Solicitud de invitación · ${values.name}`,
        title: "Nueva solicitud de invitación"
      },
      warningMessage: copy.warnings.eventRegistration
    });

    revalidatePath("/admin/messages");
    revalidatePath("/admin/leads");

    return {
      status: "success",
      message: notificationWarning ?? copy.success.eventRegistration
    };
  } catch (error) {
    if (error instanceof ZodError) {
      return {
        status: "error",
        message: copy.validationError.eventRegistration,
        fieldErrors: buildFieldErrors(error)
      };
    }

    if (error instanceof PublicRateLimitError) {
      return {
        status: "error",
        message: copy.rateLimit(error.retryAfterSeconds)
      };
    }

    return {
      status: "error",
      message:
        error instanceof MailConfigurationError || error instanceof MailDeliveryError
          ? getPublicActionErrorMessage("contact", locale, error)
          : (locale === "en"
              ? "We could not register the invitation from the demo. Check SMTP and try again."
              : "No se pudo registrar la invitación desde la demo. Revisa SMTP y vuelve a intentarlo.")
    };
  }
}

export async function submitNewsletterLeadAction(
  _prevState: ActionState,
  formData: FormData
): Promise<ActionState> {
  const locale = getActionLocale(formData);
  const copy = getPublicActionCopy(locale);

  try {
    guardSpam(formData);

    const values = getNewsletterLeadSchema(locale).parse({
      email: formData.get("email"),
      privacyConsent: formData.get("privacyConsent")
    });
    await enforcePublicRateLimit({
      bucket: "public-demo-newsletter",
      identifier: values.email,
      limit: 3,
      windowMs: 15 * 60 * 1000
    });
    const privacyConsentAcceptedAt = new Date();
    const databaseReady = await isDatabaseReady();

    if (!databaseReady) {
      await persistLeadCaptureSubmission({
        flow: "contact",
        payload: {
          ...values,
          privacyConsentAcceptedAt: privacyConsentAcceptedAt.toISOString(),
          source: "demo-newsletter"
        },
        metadata: {
          databaseReady: false
        }
      });
    } else {
      try {
        const lead = await ensureLead({
          fullName: values.email,
          email: values.email,
          source: "demo-newsletter",
          privacyConsentAcceptedAt
        });

        const message = await prisma.contactMessage.create({
          data: {
            leadId: lead.id,
            name: values.email,
            email: values.email,
            subject: "Lead newsletter desde demo ecommerce",
            message: "Alta de newsletter desde la demo minimal shop.",
            source: "demo-newsletter",
            privacyConsentAccepted: true,
            privacyConsentAcceptedAt
          }
        });

        await prisma.auditLog.create({
          data: {
            action: "contact.created",
            entityType: "contactMessage",
            entityId: message.id,
            description: `Lead newsletter registrado desde demo ecommerce para ${values.email}.`
          }
        });
      } catch (error) {
        console.error("Primary newsletter lead persistence failed. Falling back to file capture.", {
          error: extractErrorMessage(error)
        });

        await persistLeadCaptureSubmission({
          flow: "contact",
          payload: {
            ...values,
            privacyConsentAcceptedAt: privacyConsentAcceptedAt.toISOString(),
            source: "demo-newsletter"
          },
          metadata: {
            databaseReady: true,
            fallbackReason: extractErrorMessage(error)
          }
        });
      }
    }

    const notificationWarning = await sendLeadNotificationSafely({
      input: {
        excludedKeys: ["email"],
        fields: [
          { label: "Nombre", value: undefined },
          { label: "Email", value: values.email },
          { label: "Teléfono", value: undefined },
          { label: "Empresa", value: undefined },
          { label: "Tipo de servicio", value: "Demo ecommerce / newsletter" },
          { label: "Consentimiento privacidad", value: "Aceptado" },
          { label: "Mensaje", value: "Alta de newsletter desde la demo minimal shop." }
        ],
        formData,
        metaDefaults: { source: "demo-newsletter" },
        replyTo: values.email,
        subject: `Lead newsletter · ${values.email}`,
        title: "Nuevo lead newsletter"
      },
      warningMessage:
        locale === "en"
          ? "Your signup was received and saved correctly. The internal email notification failed, but we will still review your request."
          : "Alta recibida y guardada correctamente. La notificación interna por email ha fallado, pero revisaremos tu solicitud igualmente."
    });

    revalidatePath("/admin/messages");
    revalidatePath("/admin/leads");

    return {
      status: "success",
      message: notificationWarning ?? copy.success.newsletter
    };
  } catch (error) {
    if (error instanceof ZodError) {
      return {
        status: "error",
        message:
          locale === "en"
            ? "Enter a valid email address before continuing."
            : "Indica un email válido antes de continuar.",
        fieldErrors: buildFieldErrors(error)
      };
    }

    if (error instanceof PublicRateLimitError) {
      return {
        status: "error",
        message: copy.rateLimit(error.retryAfterSeconds)
      };
    }

    return {
      status: "error",
      message:
        error instanceof MailConfigurationError || error instanceof MailDeliveryError
          ? getPublicActionErrorMessage("contact", locale, error)
          : (locale === "en"
              ? "We could not register the newsletter lead. Check SMTP and try again."
              : "No se pudo registrar el lead de newsletter. Revisa SMTP y vuelve a intentarlo.")
    };
  }
}

export async function loginAdminAction(
  _prevState: ActionState,
  formData: FormData
): Promise<ActionState> {
  try {
    if (!(await isDatabaseReady())) {
      return {
        status: "error",
        message: "El panel admin está desactivado mientras la base de datos no esté disponible."
      };
    }

    const values = loginSchema.parse({
      emailOrUsername: formData.get("emailOrUsername"),
      password: formData.get("password")
    });

    const headerStore = await headers();
    const clientAddress = getClientAddressFromHeaders(headerStore);
    const rateLimit = checkRateLimit({
      bucket: "admin-login",
      key: `${clientAddress}:${normalizeLoginIdentifier(values.emailOrUsername)}`,
      limit: 5,
      windowMs: 10 * 60 * 1000
    });

    if (!rateLimit.allowed) {
      return {
        status: "error",
        message: `Demasiados intentos. Espera ${rateLimit.retryAfterSeconds} segundos antes de volver a intentarlo.`
      };
    }

    const adminUser = await prisma.user.findFirst({
      where: buildUserLookup(values.emailOrUsername),
      select: {
        passwordHash: true,
        role: true
      }
    });

    if (!adminUser?.passwordHash || adminUser.role !== UserRole.ADMIN) {
      return {
        status: "error",
        message: "Credenciales incorrectas."
      };
    }

    await signIn("credentials", {
      emailOrUsername: values.emailOrUsername,
      password: values.password,
      redirectTo: "/admin"
    });
  } catch (error) {
    if (isRedirectError(error)) {
      throw error;
    }

    if (error instanceof AuthError) {
      return {
        status: "error",
        message:
          error.type === "CredentialsSignin" || error.type === "CallbackRouteError"
            ? "Credenciales incorrectas."
            : "No se pudo iniciar sesión."
      };
    }

    return {
      status: "error",
      message: error instanceof Error ? error.message : "No se pudo iniciar sesión."
    };
  }

  redirect("/admin");
}

export async function logoutAdminAction() {
  await signOut({
    redirectTo: "/admin/login"
  });
}
