"use server";

import { MailConfigurationError, MailDeliveryError } from "@/lib/email";
import { revalidatePath } from "next/cache";
import { ZodError } from "zod";

import { buildUserLookup } from "@/lib/auth/public-auth";
import { requireAdminSession } from "@/lib/auth";
import { isDatabaseReady } from "@/lib/database";
import { sendContractNotificationEmail } from "@/lib/portal/email";
import {
  buildContractFieldErrors,
  type ContractActionState
} from "@/lib/portal/contract-state";
import { sendClientActivationInvite } from "@/lib/portal/invites";
import { prisma } from "@/lib/prisma";
import { slugifyRouteSegment } from "@/lib/seo/demo-routes";
import { contractSchema } from "@/lib/validation/forms";

function buildSafeValues(entries: Array<[string, string]>) {
  return Object.fromEntries(entries.filter(([, value]) => value.trim()));
}

async function buildUniqueProjectSlug(baseValue: string) {
  const baseSlug = slugifyRouteSegment(baseValue);
  let candidate = baseSlug;
  let index = 1;

  while (await prisma.project.findUnique({ where: { slug: candidate }, select: { id: true } })) {
    index += 1;
    candidate = `${baseSlug}-${index}`;
  }

  return candidate;
}

export async function submitContractAction(
  _prevState: ContractActionState,
  formData: FormData
): Promise<ContractActionState> {
  await requireAdminSession();

  const values = buildSafeValues([
    ["name", String(formData.get("name") ?? "")],
    ["email", String(formData.get("email") ?? "")],
    ["phone", String(formData.get("phone") ?? "")],
    ["companyName", String(formData.get("companyName") ?? "")],
    ["companyLegalName", String(formData.get("companyLegalName") ?? "")],
    ["vatNumber", String(formData.get("vatNumber") ?? "")],
    ["billingAddress", String(formData.get("billingAddress") ?? "")],
    ["projectName", String(formData.get("projectName") ?? "")],
    ["serviceType", String(formData.get("serviceType") ?? "")],
    ["recurringPlan", String(formData.get("recurringPlan") ?? "")],
    ["projectBrief", String(formData.get("projectBrief") ?? "")]
  ]);

  if (!(await isDatabaseReady())) {
    return {
      status: "error",
      message: "La base de datos no esta disponible ahora mismo.",
      values
    };
  }

  try {
    const parsed = contractSchema.parse({
      name: formData.get("name"),
      email: formData.get("email"),
      phone: formData.get("phone"),
      companyName: formData.get("companyName"),
      companyLegalName: formData.get("companyLegalName"),
      vatNumber: formData.get("vatNumber"),
      billingAddress: formData.get("billingAddress"),
      projectName: formData.get("projectName"),
      serviceType: formData.get("serviceType"),
      recurringPlan: formData.get("recurringPlan"),
      projectBrief: formData.get("projectBrief"),
      privacyConsent: formData.get("privacyConsent")
    });

    const existingUser = await prisma.user.findFirst({
      where: buildUserLookup(parsed.email),
      include: {
        clientProfile: true,
        subscriptions: true
      }
    });

    if (existingUser?.role === "ADMIN") {
      return {
        status: "error",
        message:
          "Ese email ya existe como acceso interno. Usa otro email para el portal del cliente.",
        fieldErrors: {
          email: ["Ese email ya existe como acceso interno."]
        },
        values
      };
    }

    const slug = await buildUniqueProjectSlug(`${parsed.companyName}-${parsed.projectName}`);

    const user =
      existingUser ??
      (await prisma.user.create({
        data: {
          name: parsed.name,
          email: parsed.email,
          role: "CLIENT",
          companyName: parsed.companyName,
          phone: parsed.phone,
          taxId: parsed.vatNumber,
          clientProfile: {
            create: {
              billingAddress: parsed.billingAddress,
              companyLegalName: parsed.companyLegalName ?? parsed.companyName,
              vatNumber: parsed.vatNumber
            }
          }
        },
        include: {
          clientProfile: true,
          subscriptions: true
        }
      }));

    if (existingUser) {
      await prisma.user.update({
        where: { id: user.id },
        data: {
          name: parsed.name,
          role: "CLIENT",
          companyName: parsed.companyName,
          phone: parsed.phone,
          taxId: parsed.vatNumber,
          clientProfile: {
            upsert: {
              create: {
                billingAddress: parsed.billingAddress,
                companyLegalName: parsed.companyLegalName ?? parsed.companyName,
                vatNumber: parsed.vatNumber
              },
              update: {
                billingAddress: parsed.billingAddress,
                companyLegalName: parsed.companyLegalName ?? parsed.companyName,
                vatNumber: parsed.vatNumber
              }
            }
          }
        }
      });
    }

    const project = await prisma.project.create({
      data: {
        userId: user.id,
        slug,
        name: parsed.projectName,
        serviceType: parsed.serviceType,
        status: "PENDING_BRIEFING",
        progress: 5,
        currentPhase: "Alta inicial del proyecto",
        nextStep: "Revisar briefing y preparar roadmap de arranque",
        lastUpdateAt: new Date(),
        updates: {
          create: {
            title: "Proyecto contratado",
            message:
              "Hemos registrado la contratacion y estamos preparando el arranque del proyecto. El siguiente paso sera revisar briefing, entregables y calendario.",
            visibleToClient: true
          }
        }
      }
    });

    await prisma.contractRequest.create({
      data: {
        userId: user.id,
        projectId: project.id,
        name: parsed.name,
        email: parsed.email,
        phone: parsed.phone,
        companyName: parsed.companyName,
        companyLegalName: parsed.companyLegalName ?? parsed.companyName,
        vatNumber: parsed.vatNumber,
        billingAddress: parsed.billingAddress,
        projectName: parsed.projectName,
        serviceType: parsed.serviceType,
        recurringPlan: parsed.recurringPlan,
        projectBrief: parsed.projectBrief,
        privacyConsentAccepted: true,
        privacyConsentAcceptedAt: new Date()
      }
    });

    if (parsed.recurringPlan && parsed.recurringPlan.toLowerCase() !== "sin plan") {
      const existingSubscription = await prisma.clientSubscription.findFirst({
        where: {
          userId: user.id,
          planName: parsed.recurringPlan
        }
      });

      if (!existingSubscription) {
        await prisma.clientSubscription.create({
          data: {
            userId: user.id,
            planName: parsed.recurringPlan,
            status: "ACTIVE",
            billingInterval: "Mensual",
            nextBillingDate: new Date(Date.now() + 1000 * 60 * 60 * 24 * 30)
          }
        });
      }
    }

    let nextUrl = "/login";
    let nextLabel = "Ir al login";
    let message =
      "Contratacion registrada. Hemos preparado tu proyecto y tu acceso al portal.";

    if (!existingUser?.passwordHash) {
      try {
        const invite = await sendClientActivationInvite({
          userId: user.id,
          email: parsed.email,
          clientName: parsed.name,
          companyName: parsed.companyName,
          projectName: parsed.projectName
        });
        nextUrl = invite.activationUrl;
        nextLabel = "Activar acceso";

        await sendContractNotificationEmail({
          clientName: parsed.name,
          email: parsed.email,
          companyName: parsed.companyName,
          serviceType: parsed.serviceType,
          projectName: parsed.projectName,
          projectBrief: parsed.projectBrief
        });

        message =
          "Contratacion registrada. Ya hemos enviado el enlace de activacion del portal a tu email.";
      } catch (error) {
        if (
          error instanceof MailConfigurationError ||
          error instanceof MailDeliveryError
        ) {
          message =
            "Contratacion registrada. No hemos podido enviar el email automatico, pero puedes activar tu acceso ahora mismo desde el siguiente paso.";
        } else {
          throw error;
        }
      }
    }

    revalidatePath("/portal");
    revalidatePath("/admin/clients");

    return {
      status: "success",
      message,
      nextUrl,
      nextLabel
    };
  } catch (error) {
    if (error instanceof ZodError) {
      return {
        status: "error",
        message: "Revisa los datos de contratacion.",
        fieldErrors: buildContractFieldErrors(error),
        values
      };
    }

    return {
      status: "error",
      message: "No se pudo registrar la contratacion todavia.",
      values
    };
  }
}
