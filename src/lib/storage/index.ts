type UploadResult = {
  storageKey: string;
  url: string;
  mimeType: string;
  sizeBytes: number;
  originalName: string;
};

export async function storeUploadedFile(file: File): Promise<UploadResult> {
  const arrayBuffer = await file.arrayBuffer();
  const sizeBytes = arrayBuffer.byteLength;

  if (sizeBytes > 5 * 1024 * 1024) {
    throw new Error("El archivo supera el limite de 5MB.");
  }

  const storageKey = `${Date.now()}-${file.name.replace(/\s+/g, "-").toLowerCase()}`;

  return {
    storageKey,
    url: `/uploads/${storageKey}`,
    mimeType: file.type || "application/octet-stream",
    sizeBytes,
    originalName: file.name
  };
}
