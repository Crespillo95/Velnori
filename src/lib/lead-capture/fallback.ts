import { randomUUID } from "node:crypto";
import { mkdir, writeFile } from "node:fs/promises";
import path from "node:path";

type LeadCaptureFlow = "booking" | "call-request" | "contact" | "quote";

type PersistLeadCaptureInput = {
  flow: LeadCaptureFlow;
  payload: Record<string, unknown>;
  files?: File[];
  metadata?: Record<string, unknown>;
};

function sanitizeFileName(fileName: string) {
  const cleaned = fileName
    .normalize("NFKD")
    .replace(/[^\w.-]+/g, "-")
    .replace(/-+/g, "-")
    .replace(/^-|-$/g, "");

  return cleaned || "attachment";
}

function createCaptureId(submittedAt: Date) {
  return `${submittedAt.toISOString().replace(/[:.]/g, "-")}-${randomUUID()}`;
}

export async function persistLeadCaptureSubmission({
  flow,
  payload,
  files = [],
  metadata
}: PersistLeadCaptureInput) {
  const submittedAt = new Date();
  const captureId = createCaptureId(submittedAt);
  const captureDir = path.join(process.cwd(), "var", "lead-capture", flow, captureId);

  await mkdir(captureDir, { recursive: true });

  const storedFiles = [];

  for (const [index, file] of files.entries()) {
    const safeName = sanitizeFileName(file.name);
    const storedName = `${String(index + 1).padStart(2, "0")}-${safeName}`;

    await writeFile(path.join(captureDir, storedName), Buffer.from(await file.arrayBuffer()));

    storedFiles.push({
      mimeType: file.type || "application/octet-stream",
      originalName: file.name,
      sizeBytes: file.size,
      storedName
    });
  }

  const manifest = {
    captureId,
    flow,
    metadata: metadata ?? {},
    payload,
    storedFiles,
    submittedAt: submittedAt.toISOString()
  };

  await writeFile(path.join(captureDir, "submission.json"), JSON.stringify(manifest, null, 2), "utf8");

  return {
    captureDir,
    captureId
  };
}
