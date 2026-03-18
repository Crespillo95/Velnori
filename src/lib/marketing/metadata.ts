import type { Metadata } from "next";

import { siteConfig } from "@/lib/constants/site";
import { legalRoutes } from "@/lib/legal/config";

type BuildPageMetadataInput = {
  title: string;
  description: string;
  path: string;
  noIndex?: boolean;
  canonicalPath?: string | false;
};

export const mainPublicStaticRoutes = [
  { path: "/", priority: 1, changeFrequency: "weekly" },
  { path: "/catalogo", priority: 0.92, changeFrequency: "weekly" },
  { path: "/process", priority: 0.78, changeFrequency: "monthly" },
  { path: "/faq", priority: 0.72, changeFrequency: "monthly" },
  { path: "/contact", priority: 0.82, changeFrequency: "monthly" },
  { path: "/quote", priority: 0.88, changeFrequency: "monthly" },
  { path: "/book", priority: 0.86, changeFrequency: "weekly" },
  { path: legalRoutes.privacy, priority: 0.28, changeFrequency: "yearly" },
  { path: legalRoutes.legalNotice, priority: 0.24, changeFrequency: "yearly" },
  { path: legalRoutes.cookies, priority: 0.24, changeFrequency: "yearly" }
] as const;

function normalizePath(path: string) {
  if (!path) {
    return "/";
  }

  return path.startsWith("/") ? path : `/${path}`;
}

function normalizeDescription(description: string) {
  return description.replace(/\s+/g, " ").trim();
}

export function truncateDescription(description: string, maxLength = 160) {
  const normalized = normalizeDescription(description);

  if (normalized.length <= maxLength) {
    return normalized;
  }

  const trimmed = normalized.slice(0, maxLength - 1);
  const lastSpace = trimmed.lastIndexOf(" ");

  return `${(lastSpace > 90 ? trimmed.slice(0, lastSpace) : trimmed).trim()}…`;
}

export function getSiteUrl() {
  const configuredUrl = process.env.NEXT_PUBLIC_SITE_URL ?? process.env.SITE_URL ?? siteConfig.url;
  const canonicalUrl = new URL(siteConfig.url);
  const resolvedUrl = new URL(configuredUrl);

  if (
    resolvedUrl.hostname === canonicalUrl.hostname ||
    resolvedUrl.hostname === canonicalUrl.hostname.replace(/^www\./, "")
  ) {
    resolvedUrl.protocol = canonicalUrl.protocol;
    resolvedUrl.hostname = canonicalUrl.hostname;
    resolvedUrl.port = canonicalUrl.port;
  }

  return resolvedUrl.toString().replace(/\/+$/, "");
}

export function absoluteUrl(path = "/") {
  const normalizedPath = normalizePath(path);
  return normalizedPath === "/" ? getSiteUrl() : `${getSiteUrl()}${normalizedPath}`;
}

function buildTitle(title: string) {
  return title.includes(siteConfig.name) ? title : `${title} | ${siteConfig.name}`;
}

export function buildPageMetadata({
  title,
  description,
  path,
  noIndex = false,
  canonicalPath
}: BuildPageMetadataInput): Metadata {
  const normalizedDescription = truncateDescription(description);
  const canonical = canonicalPath === false ? undefined : absoluteUrl(canonicalPath ?? path);

  return {
    title,
    description: normalizedDescription,
    alternates: canonical
      ? {
          canonical
        }
      : undefined,
    robots: noIndex
      ? {
          index: false,
          follow: false,
          googleBot: {
            index: false,
            follow: false
          }
        }
      : {
          index: true,
          follow: true,
          googleBot: {
            index: true,
            follow: true
          }
        },
    openGraph: {
      title: buildTitle(title),
      description: normalizedDescription,
      url: canonical ?? absoluteUrl(path),
      siteName: siteConfig.name,
      locale: "es_ES",
      type: "website",
      images: [{ url: "/logo.png" }]
    },
    twitter: {
      card: "summary_large_image",
      title: buildTitle(title),
      description: normalizedDescription,
      images: ["/logo.png"]
    }
  };
}

export function buildNoIndexMetadata(input: Omit<BuildPageMetadataInput, "noIndex">) {
  return buildPageMetadata({
    ...input,
    noIndex: true
  });
}
