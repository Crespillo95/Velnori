"use server";

import bcrypt from "bcryptjs";
import { AuthError } from "next-auth";
import { revalidatePath } from "next/cache";
import { headers } from "next/headers";
import { isRedirectError } from "next/dist/client/components/redirect-error";
import { ZodError } from "zod";

import { signIn } from "@/auth";
import { requireAdminSession } from "@/lib/auth";
import { requireUserSession } from "@/lib/auth/user-session";
import { isDatabaseReady } from "@/lib/database";
import {
  buildPortalFieldErrors,
  type PortalActionState
} from "@/lib/portal/action-state";
import {
  getActivatePortalInviteSchema,
  accountProfileSchema,
  adminProjectUpdateSchema,
  passwordChangeSchema
} from "@/lib/portal/schemas";
import { defaultLocale, normalizeLocale } from "@/lib/i18n/config";
import { acceptInvite, getInviteStateByToken } from "@/lib/portal/invites";
import { prisma } from "@/lib/prisma";
import { checkRateLimit, getClientAddressFromHeaders } from "@/lib/security/rate-limit";

function buildSafeValues(entries: Array<[string, string]>) {
  return Object.fromEntries(entries.filter(([, value]) => value.trim()));
}

function buildFailure(message: string, values?: Record<string, string>): PortalActionState {
  return {
    status: "error",
    message,
    values
  };
}

function getActionLocale(formData: FormData) {
  return normalizeLocale(String(formData.get("locale") ?? "")) ?? defaultLocale;
}

export async function updatePortalAccountAction(
  _prevState: PortalActionState,
  formData: FormData
): Promise<PortalActionState> {
  const session = await requireUserSession();
  const values = buildSafeValues([
    ["name", String(formData.get("name") ?? "")],
    ["phone", String(formData.get("phone") ?? "")],
    ["companyName", String(formData.get("companyName") ?? "")],
    ["taxId", String(formData.get("taxId") ?? "")],
    ["billingAddress", String(formData.get("billingAddress") ?? "")],
    ["companyLegalName", String(formData.get("companyLegalName") ?? "")],
    ["vatNumber", String(formData.get("vatNumber") ?? "")]
  ]);

  if (!(await isDatabaseReady())) {
    return buildFailure("La base de datos no esta disponible en este momento.", values);
  }

  try {
    const parsed = accountProfileSchema.parse({
      name: formData.get("name"),
      phone: formData.get("phone"),
      companyName: formData.get("companyName"),
      taxId: formData.get("taxId"),
      billingAddress: formData.get("billingAddress"),
      companyLegalName: formData.get("companyLegalName"),
      vatNumber: formData.get("vatNumber")
    });

    await prisma.user.update({
      where: { id: session.user.id },
      data: {
        name: parsed.name,
        phone: parsed.phone,
        companyName: parsed.companyName,
        taxId: parsed.taxId,
        clientProfile: {
          upsert: {
            create: {
              billingAddress: parsed.billingAddress,
              companyLegalName: parsed.companyLegalName,
              vatNumber: parsed.vatNumber
            },
            update: {
              billingAddress: parsed.billingAddress,
              companyLegalName: parsed.companyLegalName,
              vatNumber: parsed.vatNumber
            }
          }
        }
      }
    });

    revalidatePath("/portal");
    revalidatePath("/portal/account");

    return {
      status: "success",
      message: "Datos actualizados correctamente."
    };
  } catch (error) {
    if (error instanceof ZodError) {
      return {
        status: "error",
        message: "Revisa los datos de la cuenta.",
        fieldErrors: buildPortalFieldErrors(error),
        values
      };
    }

    return buildFailure("No se pudo actualizar la cuenta.", values);
  }
}

export async function changePortalPasswordAction(
  _prevState: PortalActionState,
  formData: FormData
): Promise<PortalActionState> {
  const session = await requireUserSession();

  if (!(await isDatabaseReady())) {
    return buildFailure("La base de datos no esta disponible en este momento.");
  }

  try {
    const parsed = passwordChangeSchema.parse({
      currentPassword: formData.get("currentPassword"),
      newPassword: formData.get("newPassword"),
      confirmPassword: formData.get("confirmPassword")
    });

    const user = await prisma.user.findUnique({
      where: { id: session.user.id },
      select: {
        passwordHash: true
      }
    });

    if (!user?.passwordHash) {
      return buildFailure(
        "Tu cuenta usa acceso externo o todavia no tiene contrasena local. Escrbenos si necesitas habilitarla."
      );
    }

    const matches = await bcrypt.compare(parsed.currentPassword, user.passwordHash);

    if (!matches) {
      return {
        status: "error",
        message: "La contrasena actual no coincide.",
        fieldErrors: {
          currentPassword: ["La contrasena actual no coincide."]
        }
      };
    }

    await prisma.user.update({
      where: { id: session.user.id },
      data: {
        passwordHash: await bcrypt.hash(parsed.newPassword, 12),
        passwordUpdatedAt: new Date()
      }
    });

    return {
      status: "success",
      message: "Contrasena actualizada correctamente."
    };
  } catch (error) {
    if (error instanceof ZodError) {
      return {
        status: "error",
        message: "Revisa los campos de seguridad.",
        fieldErrors: buildPortalFieldErrors(error)
      };
    }

    return buildFailure("No se pudo actualizar la contrasena.");
  }
}

export async function updateClientProjectAction(
  _prevState: PortalActionState,
  formData: FormData
): Promise<PortalActionState> {
  await requireAdminSession();

  if (!(await isDatabaseReady())) {
    return buildFailure("La base de datos no esta disponible en este momento.");
  }

  const values = buildSafeValues([
    ["projectId", String(formData.get("projectId") ?? "")],
    ["demoPageId", String(formData.get("demoPageId") ?? "")],
    ["progress", String(formData.get("progress") ?? "")],
    ["currentPhase", String(formData.get("currentPhase") ?? "")],
    ["nextStep", String(formData.get("nextStep") ?? "")],
    ["stagingUrl", String(formData.get("stagingUrl") ?? "")],
    ["launchUrl", String(formData.get("launchUrl") ?? "")],
    ["updateTitle", String(formData.get("updateTitle") ?? "")],
    ["updateMessage", String(formData.get("updateMessage") ?? "")]
  ]);

  try {
    const parsed = adminProjectUpdateSchema.parse({
      projectId: formData.get("projectId"),
      demoPageId: formData.get("demoPageId"),
      status: formData.get("status"),
      progress: formData.get("progress"),
      currentPhase: formData.get("currentPhase"),
      nextStep: formData.get("nextStep"),
      stagingUrl: formData.get("stagingUrl"),
      launchUrl: formData.get("launchUrl"),
      updateTitle: formData.get("updateTitle"),
      updateMessage: formData.get("updateMessage"),
      visibleToClient: formData.get("visibleToClient") === "on"
    });

    const now = new Date();

    await prisma.project.update({
      where: { id: parsed.projectId },
      data: {
        demoPageId: parsed.demoPageId,
        status: parsed.status,
        progress: parsed.progress,
        currentPhase: parsed.currentPhase,
        nextStep: parsed.nextStep,
        stagingUrl: parsed.stagingUrl,
        launchUrl: parsed.launchUrl,
        lastUpdateAt: now,
        updates:
          parsed.updateMessage || parsed.updateTitle
            ? {
                create: {
                  title: parsed.updateTitle ?? "Actualizacion del proyecto",
                  message: parsed.updateMessage ?? "Se ha actualizado el estado del proyecto.",
                  visibleToClient: parsed.visibleToClient
                }
              }
            : undefined
      }
    });

    revalidatePath("/portal");
    revalidatePath("/portal/project");
    revalidatePath("/portal/files");
    revalidatePath("/admin/clients");

    return {
      status: "success",
      message: "Proyecto actualizado correctamente."
    };
  } catch (error) {
    if (error instanceof ZodError) {
      return {
        status: "error",
        message: "Revisa los campos del proyecto.",
        fieldErrors: buildPortalFieldErrors(error),
        values
      };
    }

    return buildFailure("No se pudo actualizar el proyecto.", values);
  }
}

export async function activatePortalInviteAction(
  _prevState: PortalActionState,
  formData: FormData
): Promise<PortalActionState> {
  const locale = getActionLocale(formData);
  if (!(await isDatabaseReady())) {
    return buildFailure(
      locale === "en"
        ? "The database is not available right now."
        : "La base de datos no esta disponible en este momento."
    );
  }

  try {
    const parsed = getActivatePortalInviteSchema(locale).parse({
      token: formData.get("token"),
      password: formData.get("password"),
      confirmPassword: formData.get("confirmPassword")
    });

    const headerStore = await headers();
    const clientAddress = getClientAddressFromHeaders(headerStore);
    const rateLimit = checkRateLimit({
      bucket: "portal-activate",
      key: `${clientAddress}:${parsed.token}`,
      limit: 5,
      windowMs: 15 * 60 * 1000
    });

    if (!rateLimit.allowed) {
      return buildFailure(
        locale === "en"
          ? `Too many attempts. Wait ${rateLimit.retryAfterSeconds} seconds before trying again.`
          : `Demasiados intentos. Espera ${rateLimit.retryAfterSeconds} segundos antes de volver a intentarlo.`
      );
    }

    const inviteState = await getInviteStateByToken(parsed.token);

    const result = await acceptInvite(parsed.token, parsed.password);

    if (result === "accepted") {
      return buildFailure(
        locale === "en"
          ? "This access was already activated. You can sign in from /login."
          : "Este acceso ya estaba activado. Puedes entrar desde /login."
      );
    }

    if (result === "expired") {
      return buildFailure(
        locale === "en"
          ? "The link has expired. If needed, we can send you a new one from the administration side."
          : "El enlace ha caducado. Si lo necesitas, te enviamos uno nuevo desde administracion."
      );
    }

    if (result === "invalid") {
      return buildFailure(
        locale === "en" ? "The activation link is invalid." : "El enlace de activacion no es valido."
      );
    }

    await signIn("credentials", {
      emailOrUsername: inviteState.invite?.email ?? "",
      password: parsed.password,
      redirectTo: "/portal"
    });
  } catch (error) {
    if (isRedirectError(error)) {
      throw error;
    }

    if (error instanceof AuthError) {
      return buildFailure(
        locale === "en"
          ? "Your account was activated, but we could not sign you in automatically. Sign in from /login."
          : "Tu cuenta se activo, pero no hemos podido iniciar sesion automaticamente. Entra desde /login."
      );
    }

    if (error instanceof ZodError) {
      return {
        status: "error",
        message: locale === "en" ? "Check the activation details." : "Revisa los datos de activacion.",
        fieldErrors: buildPortalFieldErrors(error)
      };
    }

    return buildFailure(
      locale === "en" ? "The account could not be activated." : "No se pudo activar la cuenta."
    );
  }

  return {
    status: "success",
    message: locale === "en" ? "Account activated." : "Cuenta activada."
  };
}
