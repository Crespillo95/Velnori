import { UserRole } from "@prisma/client";
import { NextResponse } from "next/server";

import { auth } from "@/auth";
import { prisma } from "@/lib/prisma";
import {
  hasProjectWebMetadataColumns,
  readProjectWebFile,
  resolveProjectWebPaths
} from "@/lib/projects/web";

export const dynamic = "force-dynamic";

type RouteContext = {
  params: Promise<{
    projectSlug: string;
  }>;
};

export async function GET(request: Request, context: RouteContext) {
  const session = await auth();

  if (!session?.user?.id) {
    return NextResponse.redirect(new URL("/login", request.url));
  }

  const includeWebMetadata = await hasProjectWebMetadataColumns();
  const { projectSlug } = await context.params;
  const project = await prisma.project.findUnique({
    where: {
      slug: projectSlug
    },
    select: {
      userId: true,
      workspacePath: true,
      ...(includeWebMetadata
        ? {
            webEntryPath: true
          }
        : {})
    }
  });

  if (!project) {
    return new NextResponse("Not found", { status: 404 });
  }

  if (session.user.role !== UserRole.ADMIN && project.userId !== session.user.id) {
    return new NextResponse("Not found", { status: 404 });
  }

  const entryPath =
    ("webEntryPath" in project ? project.webEntryPath : null) ??
    (project.workspacePath ? resolveProjectWebPaths(project.workspacePath).entryPath : null);

  if (!entryPath) {
    return new NextResponse("Not found", { status: 404 });
  }

  try {
    const html = await readProjectWebFile(entryPath);

    return new NextResponse(html, {
      headers: {
        "content-type": "text/html; charset=utf-8",
        "cache-control": "private, no-store"
      }
    });
  } catch {
    return new NextResponse("Not found", { status: 404 });
  }
}
