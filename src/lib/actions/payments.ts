"use server";

import { revalidatePath } from "next/cache";
import { ZodError } from "zod";

import { requireAdminSession } from "@/lib/auth";
import { isDatabaseReady } from "@/lib/database";
import { MailConfigurationError, MailDeliveryError } from "@/lib/email";
import { buildPortalFieldErrors, type PortalActionState } from "@/lib/portal/action-state";
import {
  adminProjectPaymentCreateSchema,
  adminProjectPaymentResendSchema
} from "@/lib/portal/schemas";
import { sendProjectPaymentLinkEmail } from "@/lib/payments/email";
import {
  createAdminPayment,
  getManagedPaymentPhase,
  resendPaymentCheckout
} from "@/lib/payments/service";

function buildFailure(
  message: string,
  values?: Record<string, string>,
  fieldErrors?: Record<string, string[]>
): PortalActionState {
  return {
    status: "error",
    message,
    values,
    fieldErrors
  };
}

function buildSafeValues(entries: Array<[string, string]>) {
  return Object.fromEntries(entries.filter(([, value]) => value.trim()));
}

function revalidatePaymentPaths() {
  revalidatePath("/admin/payments");
  revalidatePath("/admin/clients");
  revalidatePath("/portal/project");
  revalidatePath("/portal/billing");
}

async function sendPaymentLinkIfRequested(input: {
  sendEmail: boolean;
  email: string;
  clientName: string;
  projectName: string;
  phaseTitle: string;
  concept: string;
  amountCents: number;
  currency: string;
  checkoutUrl: string | null;
  dueAt: Date | null;
}) {
  if (!input.sendEmail || !input.checkoutUrl) {
    return null;
  }

  try {
    await sendProjectPaymentLinkEmail({
      to: input.email,
      clientName: input.clientName,
      projectName: input.projectName,
      phaseTitle: input.phaseTitle,
      concept: input.concept,
      amountCents: input.amountCents,
      currency: input.currency,
      checkoutUrl: input.checkoutUrl,
      dueAt: input.dueAt
    });

    return null;
  } catch (error) {
    if (error instanceof MailConfigurationError || error instanceof MailDeliveryError) {
      return error.message;
    }

    throw error;
  }
}

export async function createProjectPaymentAction(
  _prevState: PortalActionState,
  formData: FormData
): Promise<PortalActionState> {
  const session = await requireAdminSession();
  const values = buildSafeValues([
    ["projectId", String(formData.get("projectId") ?? "")],
    ["phaseId", String(formData.get("phaseId") ?? "")],
    ["concept", String(formData.get("concept") ?? "")],
    ["amount", String(formData.get("amount") ?? "")],
    ["currency", String(formData.get("currency") ?? "EUR")],
    ["paymentPhaseKey", String(formData.get("paymentPhaseKey") ?? "")],
    ["dueAt", String(formData.get("dueAt") ?? "")],
    ["sendEmail", formData.get("sendEmail") === "on" ? "true" : ""]
  ]);

  if (!(await isDatabaseReady())) {
    return buildFailure("La base de datos no esta disponible ahora mismo.", values);
  }

  try {
    const parsed = adminProjectPaymentCreateSchema.parse({
      projectId: formData.get("projectId"),
      phaseId: formData.get("phaseId"),
      concept: formData.get("concept"),
      amount: formData.get("amount"),
      currency: formData.get("currency"),
      paymentPhaseKey: formData.get("paymentPhaseKey"),
      dueAt: formData.get("dueAt"),
      sendEmail: formData.get("sendEmail") === "on"
    });
    const phase = await getManagedPaymentPhase(parsed.projectId, parsed.phaseId);

    if (parsed.paymentPhaseKey !== phase.paymentPhaseKey) {
      return buildFailure(
        "La fase de cobro enviada no coincide con la fase del proyecto seleccionada.",
        values
      );
    }

    const dueAt = parsed.dueAt ? new Date(parsed.dueAt) : null;
    const amountCents = Math.round(parsed.amount * 100);
    const { payment } = await createAdminPayment({
      projectId: parsed.projectId,
      phaseId: parsed.phaseId,
      concept: parsed.concept,
      amountCents,
      currency: parsed.currency,
      dueAt,
      actorUserId: session.user.id
    });

    const emailWarning = await sendPaymentLinkIfRequested({
      sendEmail: parsed.sendEmail,
      email: phase.project.user.email,
      clientName: phase.project.user.name,
      projectName: phase.project.name,
      phaseTitle: phase.title,
      concept: payment.concept,
      amountCents,
      currency: parsed.currency,
      checkoutUrl: payment.checkoutUrl,
      dueAt
    });

    revalidatePaymentPaths();

    return {
      status: "success",
      message: emailWarning
        ? `Pago generado correctamente. El checkout esta listo, pero el email no se pudo enviar: ${emailWarning}`
        : parsed.sendEmail
          ? "Pago generado y enlace enviado al cliente."
          : "Pago generado correctamente."
    };
  } catch (error) {
    if (error instanceof ZodError) {
      return buildFailure(
        "Revisa los datos del pago antes de continuar.",
        values,
        buildPortalFieldErrors(error)
      );
    }

    return buildFailure(
      error instanceof Error ? error.message : "No se pudo generar el pago.",
      values
    );
  }
}

export async function resendProjectPaymentLinkAction(
  _prevState: PortalActionState,
  formData: FormData
): Promise<PortalActionState> {
  const session = await requireAdminSession();
  const values = buildSafeValues([
    ["paymentId", String(formData.get("paymentId") ?? "")],
    ["sendEmail", formData.get("sendEmail") === "on" ? "true" : ""]
  ]);

  if (!(await isDatabaseReady())) {
    return buildFailure("La base de datos no esta disponible ahora mismo.", values);
  }

  try {
    const parsed = adminProjectPaymentResendSchema.parse({
      paymentId: formData.get("paymentId"),
      sendEmail: formData.get("sendEmail") === "on"
    });
    const { payment, refreshedPayment } = await resendPaymentCheckout({
      paymentId: parsed.paymentId,
      actorUserId: session.user.id
    });

    const emailWarning = await sendPaymentLinkIfRequested({
      sendEmail: parsed.sendEmail,
      email: payment.project.user.email,
      clientName: payment.project.user.name,
      projectName: payment.project.name,
      phaseTitle: payment.phase.title,
      concept: payment.concept,
      amountCents: payment.amountCents,
      currency: payment.currency,
      checkoutUrl: refreshedPayment.checkoutUrl,
      dueAt: payment.dueAt
    });

    revalidatePaymentPaths();

    return {
      status: "success",
      message: emailWarning
        ? `Enlace regenerado. El email no se pudo enviar: ${emailWarning}`
        : parsed.sendEmail
          ? "Enlace regenerado y reenviado al cliente."
          : "Enlace regenerado correctamente."
    };
  } catch (error) {
    if (error instanceof ZodError) {
      return buildFailure(
        "No se pudo validar el pago indicado.",
        values,
        buildPortalFieldErrors(error)
      );
    }

    return buildFailure(
      error instanceof Error ? error.message : "No se pudo reenviar el enlace.",
      values
    );
  }
}
