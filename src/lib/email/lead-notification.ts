import { z } from "zod";

import { sanitizeInput } from "@/lib/validation/forms";

import type { EmailAttachment } from "@/lib/email";

const optionalMetaField = z.preprocess(
  (value) => {
    if (typeof value !== "string") {
      return undefined;
    }

    const sanitized = sanitizeInput(value);
    return sanitized.length > 0 ? sanitized : undefined;
  },
  z.string().max(3000).optional()
);

const leadFormMetaSchema = z.object({
  originPath: optionalMetaField,
  originQuery: optionalMetaField,
  originUrl: optionalMetaField,
  source: optionalMetaField
});

export type LeadFormMeta = z.infer<typeof leadFormMetaSchema>;

type LeadField = {
  label: string;
  preserveLineBreaks?: boolean;
  value?: string | null;
};

type LeadNotificationInput = {
  additionalFields?: Record<string, string | null | undefined>;
  attachments?: Array<Pick<EmailAttachment, "contentType" | "filename">>;
  fields: LeadField[];
  meta: LeadFormMeta;
  submittedAt?: Date;
  title: string;
};

function escapeHtml(value: string) {
  return value
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

function formatValue(value?: string | null) {
  const sanitized = typeof value === "string" ? sanitizeInput(value) : "";
  return sanitized.length > 0 ? sanitized : "-";
}

function formatDateTime(value: Date) {
  const formatter = new Intl.DateTimeFormat("es-ES", {
    dateStyle: "full",
    timeStyle: "medium",
    timeZone: "Europe/Madrid"
  });

  return `${formatter.format(value)} (Europe/Madrid)`;
}

function parseQueryParams(query?: string) {
  const normalized = query?.startsWith("?") ? query.slice(1) : query;

  if (!normalized) {
    return [];
  }

  return Array.from(new URLSearchParams(normalized).entries())
    .map(([key, value]) => ({
      key: sanitizeInput(key),
      value: sanitizeInput(value)
    }))
    .filter((entry) => entry.key.length > 0 && entry.value.length > 0);
}

function renderHtmlField(field: LeadField) {
  const value = formatValue(field.value);

  if (field.preserveLineBreaks) {
    return `<p><strong>${escapeHtml(field.label)}:</strong></p><p>${escapeHtml(value).replace(/\n/g, "<br />")}</p>`;
  }

  return `<p><strong>${escapeHtml(field.label)}:</strong> ${escapeHtml(value)}</p>`;
}

function renderTextField(field: LeadField) {
  const value = formatValue(field.value);
  return `${field.label}: ${value}`;
}

function getAttachmentFilename(attachment: Pick<EmailAttachment, "filename">) {
  return typeof attachment.filename === "string" && attachment.filename.trim().length > 0
    ? attachment.filename
    : "archivo";
}

function getAttachmentContentType(attachment: Pick<EmailAttachment, "contentType">) {
  return typeof attachment.contentType === "string" && attachment.contentType.trim().length > 0
    ? attachment.contentType
    : undefined;
}

export function parseLeadFormMeta(formData: FormData, defaults?: Partial<LeadFormMeta>) {
  return leadFormMetaSchema.parse({
    originPath: formData.get("originPath") ?? defaults?.originPath,
    originQuery: formData.get("originQuery") ?? defaults?.originQuery,
    originUrl: formData.get("originUrl") ?? defaults?.originUrl,
    source: formData.get("source") ?? defaults?.source
  });
}

export function collectAdditionalFormFields(
  formData: FormData,
  excludedKeys: string[]
): Record<string, string> {
  const excluded = new Set(excludedKeys);
  const additionalEntries = new Map<string, string>();

  for (const [key, rawValue] of formData.entries()) {
    if (excluded.has(key) || typeof rawValue !== "string") {
      continue;
    }

    const sanitizedKey = sanitizeInput(key);
    const sanitizedValue = sanitizeInput(rawValue);

    if (!sanitizedKey || !sanitizedValue) {
      continue;
    }

    additionalEntries.set(sanitizedKey, sanitizedValue);
  }

  return Object.fromEntries(additionalEntries);
}

export function buildLeadNotification({
  additionalFields,
  attachments,
  fields,
  meta,
  submittedAt = new Date(),
  title
}: LeadNotificationInput) {
  const queryEntries = parseQueryParams(meta.originQuery);
  const orderedFields: LeadField[] = [
    ...fields,
    { label: "Formulario de origen", value: meta.source },
    { label: "URL de origen", value: meta.originUrl ?? meta.originPath },
    { label: "Fecha y hora", value: formatDateTime(submittedAt) }
  ];

  if (queryEntries.length > 0) {
    orderedFields.push({
      label: "Query params",
      preserveLineBreaks: true,
      value: queryEntries.map((entry) => `${entry.key}: ${entry.value}`).join("\n")
    });
  }

  if (additionalFields) {
    for (const [key, value] of Object.entries(additionalFields)) {
      if (!value) {
        continue;
      }

      orderedFields.push({
        label: key,
        preserveLineBreaks: value.includes("\n"),
        value
      });
    }
  }

  const attachmentsHtml = attachments?.length
    ? `<p><strong>Adjuntos:</strong></p><ul>${attachments
        .map(
          (attachment) =>
            `<li>${escapeHtml(getAttachmentFilename(attachment))}${getAttachmentContentType(attachment) ? ` · ${escapeHtml(getAttachmentContentType(attachment) ?? "")}` : ""}</li>`
        )
        .join("")}</ul>`
    : "<p><strong>Adjuntos:</strong> Ninguno</p>";
  const attachmentsText = attachments?.length
    ? `Adjuntos:\n${attachments
        .map((attachment) =>
          `${getAttachmentFilename(attachment)}${getAttachmentContentType(attachment) ? ` · ${getAttachmentContentType(attachment)}` : ""}`
        )
        .join("\n")}`
    : "Adjuntos: Ninguno";

  return {
    html: `
      <h1>${escapeHtml(title)}</h1>
      ${orderedFields.map(renderHtmlField).join("")}
      ${attachmentsHtml}
    `,
    text: [title, "", ...orderedFields.map(renderTextField), "", attachmentsText].join("\n")
  };
}
