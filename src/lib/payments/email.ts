import { absoluteUrl } from "@/lib/marketing/metadata";
import { sendNotificationEmail } from "@/lib/email";
import { siteConfig } from "@/lib/constants/site";

function formatMoney(amountCents: number, currency: string) {
  return new Intl.NumberFormat("es-ES", {
    style: "currency",
    currency
  }).format(amountCents / 100);
}

export async function sendProjectPaymentLinkEmail(input: {
  to: string;
  clientName: string;
  projectName: string;
  phaseTitle: string;
  concept: string;
  amountCents: number;
  currency: string;
  checkoutUrl: string;
  dueAt?: Date | null;
}) {
  const billingUrl = absoluteUrl("/portal/billing");
  const dueLabel = input.dueAt
    ? new Intl.DateTimeFormat("es-ES", {
        dateStyle: "medium",
        timeStyle: "short"
      }).format(input.dueAt)
    : null;

  return sendNotificationEmail({
    to: input.to,
    subject: `Pago disponible · ${input.projectName}`,
    html: `
      <div style="font-family:Arial,sans-serif;max-width:620px;margin:0 auto;padding:32px 24px;color:#0f1720;line-height:1.7">
        <p style="font-size:12px;letter-spacing:0.24em;text-transform:uppercase;color:#6b7280;margin:0 0 16px">
          ${siteConfig.name}
        </p>
        <h1 style="font-size:30px;line-height:1.1;margin:0 0 16px">Tu pago ya esta disponible</h1>
        <p>Hola ${input.clientName},</p>
        <p>Hemos habilitado el cobro de <strong>${input.phaseTitle}</strong> para el proyecto <strong>${input.projectName}</strong>.</p>
        <p><strong>Concepto:</strong> ${input.concept}</p>
        <p><strong>Importe:</strong> ${formatMoney(input.amountCents, input.currency)}</p>
        ${dueLabel ? `<p><strong>Vence:</strong> ${dueLabel}</p>` : ""}
        <p style="margin:24px 0">
          <a href="${input.checkoutUrl}" style="display:inline-block;background:#0f5f8e;color:#ffffff;text-decoration:none;padding:14px 22px;border-radius:999px;font-weight:600">
            Pagar ahora
          </a>
        </p>
        <p>Si el botón no funciona, usa este enlace directo:</p>
        <p><a href="${input.checkoutUrl}">${input.checkoutUrl}</a></p>
        <p>También puedes revisar tus pagos desde <a href="${billingUrl}">${billingUrl}</a>.</p>
      </div>
    `,
    text: [
      "Tu pago ya esta disponible",
      "",
      `Proyecto: ${input.projectName}`,
      `Fase: ${input.phaseTitle}`,
      `Concepto: ${input.concept}`,
      `Importe: ${formatMoney(input.amountCents, input.currency)}`,
      dueLabel ? `Vence: ${dueLabel}` : null,
      `Pagar ahora: ${input.checkoutUrl}`,
      `Portal de facturacion: ${billingUrl}`
    ]
      .filter(Boolean)
      .join("\n")
  });
}
