const allowedUploadMimeTypes = new Set([
  "application/msword",
  "application/pdf",
  "application/vnd.ms-excel",
  "application/vnd.ms-powerpoint",
  "application/vnd.openxmlformats-officedocument.presentationml.presentation",
  "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet",
  "application/vnd.openxmlformats-officedocument.wordprocessingml.document",
  "application/x-zip-compressed",
  "application/zip",
  "image/jpeg",
  "image/png",
  "image/webp",
  "text/csv",
  "text/plain"
]);

const allowedUploadExtensions = new Set([
  "csv",
  "doc",
  "docx",
  "jpeg",
  "jpg",
  "pdf",
  "png",
  "ppt",
  "pptx",
  "txt",
  "webp",
  "xls",
  "xlsx",
  "zip"
]);

export const uploadInputAccept = Array.from(allowedUploadMimeTypes).join(",");

export function isAllowedUploadType(fileName: string, mimeType?: string | null) {
  const normalizedMimeType = mimeType?.trim().toLowerCase() ?? "";
  const extension = fileName.split(".").pop()?.trim().toLowerCase() ?? "";

  if (normalizedMimeType && allowedUploadMimeTypes.has(normalizedMimeType)) {
    return true;
  }

  return Boolean(extension) && allowedUploadExtensions.has(extension);
}
