import { absoluteUrl } from "@/lib/marketing/metadata";

export function buildProjectPreviewPath(projectSlug: string) {
  return `/web/${encodeURIComponent(projectSlug)}`;
}

export function buildProjectPreviewUrl(projectSlug: string) {
  return absoluteUrl(buildProjectPreviewPath(projectSlug));
}
