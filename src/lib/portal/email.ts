import { absoluteUrl } from "@/lib/marketing/metadata";
import { sendNotificationEmail } from "@/lib/email";
import { siteConfig } from "@/lib/constants/site";

export async function sendClientAccessInviteEmail({
  to,
  clientName,
  companyName,
  activationUrl,
  projectName
}: {
  to: string;
  clientName: string;
  companyName: string;
  activationUrl: string;
  projectName: string;
}) {
  const loginUrl = absoluteUrl("/login");

  return sendNotificationEmail({
    to,
    subject: `Tu acceso al portal de ${siteConfig.name}`,
    html: `
      <h1>Tu portal de cliente ya está preparado</h1>
      <p>Hola ${clientName},</p>
      <p>Ya hemos creado tu acceso para <strong>${companyName}</strong> y hemos dejado preparado el proyecto <strong>${projectName}</strong>.</p>
      <p>Activa tu cuenta desde este enlace seguro:</p>
      <p><a href="${activationUrl}">${activationUrl}</a></p>
      <p>Una vez activada, podrás entrar siempre desde <a href="${loginUrl}">${loginUrl}</a>.</p>
    `,
    text: [
      "Tu portal de cliente ya esta preparado",
      "",
      `Hola ${clientName},`,
      `Ya hemos creado tu acceso para ${companyName} y hemos dejado preparado el proyecto ${projectName}.`,
      `Activa tu cuenta desde este enlace seguro: ${activationUrl}`,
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
