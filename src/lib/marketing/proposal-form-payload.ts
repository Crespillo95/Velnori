import { quoteSchema } from "@/lib/validation/forms";
import type { QuoteFlowSource, QuoteReferenceContext } from "@/lib/marketing/quote-entry-context";
import {
  parseQuoteFlowSourceFromOriginQuery,
  parseQuoteReferenceFromOriginQuery
} from "@/lib/marketing/quote-entry-context";

type ContactSubmissionValues = {
  name: string;
  email: string;
  phone?: string;
  subject: string;
  message: string;
  privacyConsent: true;
};

function getOptionalTextField(formData: FormData, key: string) {
  const value = formData.get(key);
  if (typeof value !== "string") {
    return undefined;
  }

  const trimmed = value.trim();
  return trimmed ? trimmed : undefined;
}

function normalizePlaceholder(value?: string | null) {
  if (!value) {
    return undefined;
  }

  const trimmed = value.trim();

  if (!trimmed) {
    return undefined;
  }

  const normalized = trimmed.toLowerCase();

  if (
    normalized === "-" ||
    normalized === "0" ||
    normalized === "n/a" ||
    normalized === "na" ||
    normalized === "null" ||
    normalized === "undefined" ||
    normalized === "vacio" ||
    normalized === "vacío"
  ) {
    return undefined;
  }

  return trimmed;
}

function buildContactObjectives(subject: string, message: string) {
  if (message.trim().length >= 30) {
    return message;
  }

  return `${subject}\n\n${message}`.trim();
}

export function buildProposalQuoteInputFromContact(
  values: ContactSubmissionValues,
  formData: FormData
) {
  return quoteSchema.parse({
    name: values.name,
    email: values.email,
    phone: values.phone,
    company: normalizePlaceholder(getOptionalTextField(formData, "company")),
    projectType:
      normalizePlaceholder(values.subject) ??
      normalizePlaceholder(getOptionalTextField(formData, "projectType")) ??
      "Solicitud desde contacto",
    budgetRange:
      normalizePlaceholder(getOptionalTextField(formData, "budgetRange")) ?? "No indicado",
    timeline: normalizePlaceholder(getOptionalTextField(formData, "timeline")),
    objectives: buildContactObjectives(
      values.subject,
      normalizePlaceholder(values.message) ?? values.message
    ),
    references: normalizePlaceholder(getOptionalTextField(formData, "references")),
    serviceId: normalizePlaceholder(getOptionalTextField(formData, "serviceId")),
    privacyConsent: values.privacyConsent ? "accepted" : ""
  });
}

export function resolveProposalFlowSourceFromFormData(formData: FormData): QuoteFlowSource {
  const explicitSource = getOptionalTextField(formData, "flowSource");

  if (explicitSource === "main_contract" || explicitSource === "catalog_contract") {
    return explicitSource;
  }

  return parseQuoteFlowSourceFromOriginQuery(getOptionalTextField(formData, "originQuery"));
}

export function resolveProposalReferenceFromFormData(formData: FormData): QuoteReferenceContext {
  const type = getOptionalTextField(formData, "quoteReferenceType");
  const slug = getOptionalTextField(formData, "quoteReferenceSlug");

  if ((type === "demo" || type === "catalog_model") && slug) {
    return {
      type,
      slug,
      label: getOptionalTextField(formData, "quoteReferenceLabel"),
      sectorSlug: getOptionalTextField(formData, "quoteReferenceSector")
    };
  }

  return parseQuoteReferenceFromOriginQuery(getOptionalTextField(formData, "originQuery"));
}
