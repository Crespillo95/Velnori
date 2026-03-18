import { readFile } from "node:fs/promises";
import path from "node:path";

import { UserRole } from "@prisma/client";
import { NextResponse } from "next/server";

import { auth } from "@/auth";
import { prisma } from "@/lib/prisma";

const uploadsRoot = path.join(process.cwd(), "var", "uploads");

function normalizeStorageKey(storageKey: string) {
  const trimmed = storageKey.trim();

  if (!trimmed || trimmed.includes("/") || trimmed.includes("\\") || trimmed.includes("..")) {
    return null;
  }

  return trimmed;
}

function sanitizeDownloadFileName(fileName: string) {
  const normalized = fileName
    .replace(/[\r\n"]/g, "")
    .replace(/[^\w.\-() ]+/g, "-")
    .trim();

  return normalized || "attachment";
}

export async function GET(
  _request: Request,
  context: { params: Promise<{ storageKey: string }> }
) {
  const params = await context.params;
  const storageKey = normalizeStorageKey(params.storageKey);

  if (!storageKey) {
    return NextResponse.json({ error: "invalid_storage_key" }, { status: 400 });
  }

  const session = await auth();

  if (!session?.user?.id || session.user.role !== UserRole.ADMIN) {
    return NextResponse.json({ error: "unauthorized" }, { status: 401 });
  }

  const fileRecord = await prisma.uploadedFile.findFirst({
    where: { storageKey },
    select: {
      mimeType: true,
      originalName: true
    }
  });

  if (!fileRecord) {
    return NextResponse.json({ error: "file_not_found" }, { status: 404 });
  }

  try {
    const fileBuffer = await readFile(path.join(uploadsRoot, storageKey));

    return new NextResponse(new Uint8Array(fileBuffer), {
      headers: {
        "Cache-Control": "private, no-store",
        "Content-Disposition": `attachment; filename="${sanitizeDownloadFileName(fileRecord.originalName)}"`,
        "Content-Length": String(fileBuffer.byteLength),
        "Content-Type": fileRecord.mimeType || "application/octet-stream",
        "X-Content-Type-Options": "nosniff"
      }
    });
  } catch {
    return NextResponse.json({ error: "file_not_found" }, { status: 404 });
  }
}
