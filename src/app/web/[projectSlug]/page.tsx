import { UserRole } from "@prisma/client";
import type { Metadata } from "next";
import { notFound } from "next/navigation";

import { requireUserSession } from "@/lib/auth/user-session";
import { prisma } from "@/lib/prisma";
import {
  buildProjectWebAccessPath,
  hasProjectWebMetadataColumns,
  readProjectWebFile,
  resolveProjectWebPaths
} from "@/lib/projects/web";

export const dynamic = "force-dynamic";

type PageProps = {
  params: Promise<{
    projectSlug: string;
  }>;
};

async function getAuthorizedProject(projectSlug: string, userId: string, role: UserRole) {
  const includeWebMetadata = await hasProjectWebMetadataColumns();
  const project = await prisma.project.findUnique({
    where: {
      slug: projectSlug
    },
    select: {
      slug: true,
      userId: true,
      workspacePath: true,
      ...(includeWebMetadata
        ? {
          webEntryPath: true,
            webAccessPath: true
          }
        : {})
    }
  });

  if (!project) {
    return null;
  }

  if (role !== UserRole.ADMIN && project.userId !== userId) {
    return null;
  }

  return project;
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const session = await requireUserSession();
  const { projectSlug } = await params;
  const project = await getAuthorizedProject(projectSlug, session.user.id, session.user.role);

  if (!project) {
    return {
      title: "Web no disponible",
      robots: {
        index: false,
        follow: false
      }
    };
  }

  return {
    title: "Web en creación",
    robots: {
      index: false,
      follow: false
    }
  };
}

export default async function ProjectWebPreviewPage({ params }: PageProps) {
  const session = await requireUserSession();
  const { projectSlug } = await params;
  const project = await getAuthorizedProject(projectSlug, session.user.id, session.user.role);

  if (!project) {
    notFound();
  }

  const entryPath =
    ("webEntryPath" in project ? project.webEntryPath : null) ??
    (project.workspacePath ? resolveProjectWebPaths(project.workspacePath).entryPath : null);

  if (!entryPath) {
    notFound();
  }

  let html: string;

  try {
    html = await readProjectWebFile(entryPath);
  } catch {
    notFound();
  }

  const internalSitePath = buildProjectWebAccessPath(project.slug);
  const sanitizedHtml = html.replace(
    new RegExp(`${internalSitePath.replace(/[.*+?^${}()|[\]\\]/g, "\\$&")}/styles`, "g"),
    `${project.slug ? `/web/${encodeURIComponent(project.slug)}` : internalSitePath}/styles`
  );

  return (
    <iframe
      className="min-h-screen w-full border-0"
      srcDoc={sanitizedHtml}
      title="Web en creación"
    />
  );
}
