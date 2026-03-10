import { Resend } from "resend";

const resend = process.env.RESEND_API_KEY ? new Resend(process.env.RESEND_API_KEY) : null;

export async function sendNotificationEmail({
  subject,
  html
}: {
  subject: string;
  html: string;
}) {
  const to = process.env.NOTIFICATION_EMAIL ?? "hola@velnori-web.com";
  const from = process.env.EMAIL_FROM ?? "VELNORI-WEB <noreply@velnori-web.com>";

  if (!resend) {
    console.info("Email provider not configured. Skipping email delivery.", { subject, to });
    return { delivered: false };
  }

  await resend.emails.send({
    to,
    from,
    subject,
    html
  });

  return { delivered: true };
}
