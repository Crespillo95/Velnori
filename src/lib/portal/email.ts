import { absoluteUrl } from "@/lib/marketing/metadata";
import { sendNotificationEmail } from "@/lib/email";
import { siteConfig } from "@/lib/constants/site";
import {
  getSimpleLifecycleConfig,
  type SimpleProjectPhase
} from "@/lib/projects/lifecycle";

export async function sendClientAccessInviteEmail({
  to,
  clientName,
  companyName,
  activationUrl,
  projectName,
  expiresAt
}: {
  to: string;
  clientName: string;
  companyName: string;
  activationUrl: string;
  projectName: string;
  expiresAt: Date;
}) {
  const loginUrl = absoluteUrl("/login");
  const expiryLabel = new Intl.DateTimeFormat("es-ES", {
    dateStyle: "medium",
    timeStyle: "short"
  }).format(expiresAt);

  return sendNotificationEmail({
    to,
    subject: "Activa tu acceso al portal de cliente",
    html: `
      <div style="font-family:Arial,sans-serif;max-width:620px;margin:0 auto;padding:32px 24px;color:#0f1720;line-height:1.7">
        <p style="font-size:12px;letter-spacing:0.24em;text-transform:uppercase;color:#6b7280;margin:0 0 16px">
          ${siteConfig.name}
        </p>
        <h1 style="font-size:30px;line-height:1.1;margin:0 0 16px">Crea tu acceso al portal de cliente</h1>
        <p>Hola ${clientName},</p>
        <p>
          Ya hemos preparado tu acceso para <strong>${companyName}</strong> y el contexto inicial de
          <strong> ${projectName}</strong>.
        </p>
        <p>Para activar la cuenta, define tu contraseña desde este enlace seguro:</p>
        <p style="margin:24px 0">
          <a
            href="${activationUrl}"
            style="display:inline-block;background:#0f5f8e;color:#ffffff;text-decoration:none;padding:14px 22px;border-radius:999px;font-weight:600"
          >
            Activar acceso
          </a>
        </p>
        <p>Este enlace caduca el <strong>${expiryLabel}</strong>.</p>
        <p>
          Si el botón no funciona, copia y pega esta URL en tu navegador:
          <br />
          <a href="${activationUrl}">${activationUrl}</a>
        </p>
        <p>
          Después podrás entrar siempre desde <a href="${loginUrl}">${loginUrl}</a>.
        </p>
      </div>
    `,
    text: [
      "Crea tu acceso al portal de cliente",
      "",
      `Hola ${clientName},`,
      `Ya hemos preparado tu acceso para ${companyName} y el contexto inicial de ${projectName}.`,
      `Activa tu cuenta desde este enlace seguro: ${activationUrl}`,
      `Este enlace caduca el ${expiryLabel}.`,
      `Despues podras entrar siempre desde ${loginUrl}.`
    ].join("\n")
  });
}

export async function sendContractNotificationEmail({
  clientName,
  email,
  companyName,
  serviceType,
  projectName,
  projectBrief
}: {
  clientName: string;
  email: string;
  companyName: string;
  serviceType: string;
  projectName: string;
  projectBrief: string;
}) {
  return sendNotificationEmail({
    subject: `Nueva contratacion · ${companyName}`,
    html: `
      <h1>Nueva contratacion registrada</h1>
      <p><strong>Contacto:</strong> ${clientName}</p>
      <p><strong>Email:</strong> ${email}</p>
      <p><strong>Empresa:</strong> ${companyName}</p>
      <p><strong>Servicio:</strong> ${serviceType}</p>
      <p><strong>Proyecto:</strong> ${projectName}</p>
      <p><strong>Resumen:</strong></p>
      <p>${projectBrief.replace(/\n/g, "<br />")}</p>
    `,
    text: [
      "Nueva contratacion registrada",
      `Contacto: ${clientName}`,
      `Email: ${email}`,
      `Empresa: ${companyName}`,
      `Servicio: ${serviceType}`,
      `Proyecto: ${projectName}`,
      "",
      projectBrief
    ].join("\n")
  });
}

export async function sendProjectPhaseProposalEmail({
  to,
  clientName,
  projectName,
  phase
}: {
  to: string;
  clientName: string;
  projectName: string;
  phase: SimpleProjectPhase;
}) {
  const portalUrl = absoluteUrl("/portal/project");

  return sendNotificationEmail({
    to,
    subject: "Nueva propuesta disponible de tu proyecto",
    html: `
      <div style="font-family:Arial,sans-serif;max-width:620px;margin:0 auto;padding:32px 24px;color:#0f1720;line-height:1.7">
        <p style="font-size:12px;letter-spacing:0.24em;text-transform:uppercase;color:#6b7280;margin:0 0 16px">
          ${siteConfig.name}
        </p>
        <h1 style="font-size:30px;line-height:1.1;margin:0 0 16px">Nueva propuesta disponible de tu proyecto</h1>
        <p>Hola ${clientName},</p>
        <p>Ya tienes disponible la propuesta de la fase ${phase} de <strong>${projectName}</strong> en tu portal de cliente para revisarla, aceptarla y proceder al pago.</p>
        <p style="margin:24px 0">
          <a
            href="${portalUrl}"
            style="display:inline-block;background:#0f5f8e;color:#ffffff;text-decoration:none;padding:14px 22px;border-radius:999px;font-weight:600"
          >
            Abrir portal
          </a>
        </p>
      </div>
    `,
    text: [
      "Nueva propuesta disponible de tu proyecto",
      "",
      `Hola ${clientName},`,
      `Ya tienes disponible la propuesta de la fase ${phase} de ${projectName} en tu portal de cliente para revisarla, aceptarla y proceder al pago.`,
      `Abrir portal: ${portalUrl}`
    ].join("\n")
  });
}

export function buildProjectPhaseActivationEmailContent(phase: SimpleProjectPhase) {
  const config = getSimpleLifecycleConfig(phase);

  return {
    subject: config.emailSubject,
    body: config.emailBody
  };
}

export async function sendProjectPhaseActivationEmail({
  to,
  clientName,
  projectName,
  phase
}: {
  to: string;
  clientName: string;
  projectName: string;
  phase: SimpleProjectPhase;
}) {
  const content = buildProjectPhaseActivationEmailContent(phase);

  return sendNotificationEmail({
    to,
    subject: content.subject,
    html: `
      <div style="font-family:Arial,sans-serif;max-width:620px;margin:0 auto;padding:32px 24px;color:#0f1720;line-height:1.7">
        <p style="font-size:12px;letter-spacing:0.24em;text-transform:uppercase;color:#6b7280;margin:0 0 16px">
          ${siteConfig.name}
        </p>
        <h1 style="font-size:30px;line-height:1.1;margin:0 0 16px">${content.subject}</h1>
        <p>Hola ${clientName},</p>
        <p>${content.body}</p>
        <p><strong>Proyecto:</strong> ${projectName}</p>
      </div>
    `,
    text: [content.subject, "", `Hola ${clientName},`, content.body, `Proyecto: ${projectName}`].join(
      "\n"
    )
  });
}
