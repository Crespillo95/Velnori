import { UserRole } from "@prisma/client";
import { NextResponse } from "next/server";

import { auth } from "@/auth";
import { prisma } from "@/lib/prisma";
import { resolveProjectWebPaths, readProjectWebFile } from "@/lib/projects/web";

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

  const { projectSlug } = await context.params;
  const project = await prisma.project.findUnique({
    where: {
      slug: projectSlug
    },
    select: {
      userId: true,
      workspacePath: true
    }
  });

  if (!project || !project.workspacePath) {
    return new NextResponse("Not found", { status: 404 });
  }

  if (session.user.role !== UserRole.ADMIN && project.userId !== session.user.id) {
    return new NextResponse("Not found", { status: 404 });
  }

  try {
    const css = await readProjectWebFile(resolveProjectWebPaths(project.workspacePath).stylesPath);

    return new NextResponse(css, {
      headers: {
        "content-type": "text/css; charset=utf-8",
        "cache-control": "private, no-store"
      }
    });
  } catch {
    return new NextResponse("Not found", { status: 404 });
  }
}
