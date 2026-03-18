import nodemailer from "nodemailer";
import type Mail from "nodemailer/lib/mailer";
import { z } from "zod";

const smtpBooleanSchema = z
  .string()
  .trim()
  .transform((value) => value.toLowerCase())
  .refine((value) => ["true", "false", "1", "0", "yes", "no"].includes(value), {
    message: "SMTP_SECURE debe ser true o false."
  })
  .transform((value) => ["true", "1", "yes"].includes(value));

const mailEnvSchema = z.object({
  MAIL_FROM: z.string().trim().min(1, "MAIL_FROM es obligatoria."),
  MAIL_TO: z.string().trim().min(1, "MAIL_TO es obligatoria."),
  SMTP_HOST: z.string().trim().min(1, "SMTP_HOST es obligatoria."),
  SMTP_PASS: z.string().trim().min(1, "SMTP_PASS es obligatoria."),
  SMTP_PORT: z.coerce.number().int().positive("SMTP_PORT debe ser un entero positivo."),
  SMTP_SECURE: smtpBooleanSchema,
  SMTP_USER: z.string().trim().min(1, "SMTP_USER es obligatoria.")
});

type MailEnv = {
  host: string;
  mailFrom: string;
  mailTo: string;
  pass: string;
  port: number;
  secure: boolean;
  user: string;
};

export type EmailAttachment = NonNullable<Mail.Options["attachments"]>[number];

export class MailConfigurationError extends Error {
  constructor(message: string) {
    super(message);
    this.name = "MailConfigurationError";
  }
}

export class MailDeliveryError extends Error {
  constructor(message: string) {
    super(message);
    this.name = "MailDeliveryError";
  }
}

let cachedTransporter: nodemailer.Transporter | null = null;
let cachedTransportKey: string | null = null;
let verificationPromise: Promise<void> | null = null;

function loadMailEnv(): MailEnv {
  const parsed = mailEnvSchema.safeParse(process.env);

  if (!parsed.success) {
    const message = parsed.error.issues.map((issue) => issue.message).join(" ");
    throw new MailConfigurationError(message);
  }

  return {
    host: parsed.data.SMTP_HOST,
    mailFrom: parsed.data.MAIL_FROM,
    mailTo: parsed.data.MAIL_TO,
    pass: parsed.data.SMTP_PASS,
    port: parsed.data.SMTP_PORT,
    secure: parsed.data.SMTP_SECURE,
    user: parsed.data.SMTP_USER
  };
}

function buildTransportKey(config: MailEnv) {
  return JSON.stringify({
    host: config.host,
    mailFrom: config.mailFrom,
    mailTo: config.mailTo,
    port: config.port,
    secure: config.secure,
    user: config.user
  });
}

function getTransporter(config: MailEnv) {
  const nextKey = buildTransportKey(config);

  if (!cachedTransporter || cachedTransportKey !== nextKey) {
    cachedTransporter = nodemailer.createTransport({
      auth: {
        pass: config.pass,
        user: config.user
      },
      connectionTimeout: 15_000,
      greetingTimeout: 10_000,
      host: config.host,
      pool: true,
      port: config.port,
      requireTLS: !config.secure,
      secure: config.secure,
      socketTimeout: 20_000,
      tls: {
        minVersion: "TLSv1.2"
      }
    });
    cachedTransportKey = nextKey;
    verificationPromise = null;
  }

  return cachedTransporter;
}

async function verifyTransporter(config: MailEnv) {
  const transporter = getTransporter(config);

  if (!verificationPromise) {
    verificationPromise = transporter.verify().then(() => undefined).catch((error: unknown) => {
      verificationPromise = null;

      const message = error instanceof Error ? error.message : "No se pudo verificar el transporte SMTP.";
      throw new MailDeliveryError(`No se pudo verificar la configuración SMTP. ${message}`);
    });
  }

  return verificationPromise;
}

function resolveRecipients(input: string | string[] | undefined, fallback: string) {
  const raw = input ?? fallback;

  if (Array.isArray(raw)) {
    return raw.map((value) => value.trim()).filter(Boolean);
  }

  return raw
    .split(",")
    .map((value) => value.trim())
    .filter(Boolean);
}

export async function buildEmailAttachments(files: File[]): Promise<EmailAttachment[]> {
  return Promise.all(
    files.map(async (file) => ({
      content: Buffer.from(await file.arrayBuffer()),
      contentType: file.type || "application/octet-stream",
      filename: file.name
    }))
  );
}

export async function sendNotificationEmail({
  attachments,
  subject,
  html,
  replyTo,
  text,
  to
}: {
  attachments?: EmailAttachment[];
  subject: string;
  html: string;
  replyTo?: string | string[];
  text?: string;
  to?: string | string[];
}) {
  const config = loadMailEnv();
  const transporter = getTransporter(config);

  await verifyTransporter(config);

  try {
    const info = await transporter.sendMail({
      attachments,
      from: config.mailFrom,
      html,
      replyTo,
      subject,
      text,
      to: resolveRecipients(to, config.mailTo)
    });

    if (!info.accepted.length) {
      throw new MailDeliveryError("El servidor SMTP no aceptó ningún destinatario.");
    }

    return {
      accepted: info.accepted.map((value: unknown) => String(value)),
      delivered: true,
      id: info.messageId ?? null
    };
  } catch (error) {
    if (error instanceof MailDeliveryError) {
      throw error;
    }

    const message = error instanceof Error ? error.message : "No se pudo enviar el email.";
    throw new MailDeliveryError(`El envío SMTP falló. ${message}`);
  }
}
