import { randomUUID } from "node:crypto";
import { mkdir, writeFile } from "node:fs/promises";
import path from "node:path";

import { isAllowedUploadType } from "@/lib/security/upload-policy";

type UploadResult = {
  storageKey: string;
  url: string;
  mimeType: string;
  sizeBytes: number;
  originalName: string;
};

const uploadsRoot = path.join(process.cwd(), "var", "uploads");

function sanitizeFileName(fileName: string) {
  const cleaned = fileName
    .normalize("NFKD")
    .replace(/[^\w.-]+/g, "-")
    .replace(/-+/g, "-")
    .replace(/^-|-$/g, "");

  return cleaned || "attachment";
}

export async function storeUploadedFile(file: File): Promise<UploadResult> {
  if (
    process.env.NODE_ENV === "production" &&
    process.env.ALLOW_LOCAL_UPLOADS_IN_PRODUCTION !== "true"
  ) {
    throw new Error(
      "Los uploads locales están desactivados en producción. Configura un storage persistente o habilita ALLOW_LOCAL_UPLOADS_IN_PRODUCTION=true bajo tu responsabilidad."
    );
  }

  const arrayBuffer = await file.arrayBuffer();
  const sizeBytes = arrayBuffer.byteLength;

  if (sizeBytes > 5 * 1024 * 1024) {
    throw new Error("El archivo supera el limite de 5MB.");
  }

  if (!isAllowedUploadType(file.name, file.type)) {
    throw new Error(
      "Tipo de archivo no permitido. Usa PDF, documentos Office, CSV, TXT, ZIP o imagenes PNG/JPG/WEBP."
    );
  }

  const storageKey = `${Date.now()}-${randomUUID()}-${sanitizeFileName(file.name).toLowerCase()}`;
  await mkdir(uploadsRoot, { recursive: true });
  await writeFile(path.join(uploadsRoot, storageKey), Buffer.from(arrayBuffer));

  return {
    storageKey,
    url: `/api/uploads/${storageKey}`,
    mimeType: file.type || "application/octet-stream",
    sizeBytes,
    originalName: file.name
  };
}
