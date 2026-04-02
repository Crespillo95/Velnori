import type { Metadata } from "next";

import { siteConfig } from "@/lib/constants/site";
import { defaultLocale, getOpenGraphLocale, type Locale } from "@/lib/i18n/config";
import { getRequestLocale } from "@/lib/i18n/request";
import { getAlternateLanguageLinks, getLocalizedPublicPath } from "@/lib/i18n/routes";
import { legalRoutes } from "@/lib/legal/config";

export type LocalizedText = string | Record<Locale, string>;

type BuildPageMetadataInput = {
  title: LocalizedText;
  description: LocalizedText;
  path: string;
  noIndex?: boolean;
  canonicalPath?: string | false;
};

export const mainPublicStaticRoutes = [
  { path: "/", priority: 1, changeFrequency: "weekly" },
  { path: "/contratar", priority: 0.9, changeFrequency: "weekly" },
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

function resolveLocalizedText(value: LocalizedText, locale: Locale) {
  if (typeof value === "string") {
    return value;
  }

  return value[locale] ?? value[defaultLocale];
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

export async function buildPageMetadata({
  title,
  description,
  path,
  noIndex = false,
  canonicalPath
}: BuildPageMetadataInput): Promise<Metadata> {
  const locale = await getRequestLocale();
  const resolvedTitle = resolveLocalizedText(title, locale);
  const resolvedDescription = resolveLocalizedText(description, locale);
  const normalizedDescription = truncateDescription(resolvedDescription);
  const resolvedCanonicalPath =
    canonicalPath === false ? undefined : getLocalizedPublicPath(canonicalPath ?? path, locale);
  const canonical = resolvedCanonicalPath ? absoluteUrl(resolvedCanonicalPath) : undefined;
  const alternates =
    canonicalPath === false
      ? undefined
      : getAlternateLanguageLinks(canonicalPath ?? path);

  return {
    title: resolvedTitle,
    description: normalizedDescription,
    alternates:
      canonical && alternates
        ? {
            canonical,
            languages: {
              "es-ES": absoluteUrl(alternates.es),
              en: absoluteUrl(alternates.en),
              "x-default": absoluteUrl(getLocalizedPublicPath((canonicalPath || path) as string, defaultLocale))
            }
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
      title: buildTitle(resolvedTitle),
      description: normalizedDescription,
      url: canonical ?? absoluteUrl(getLocalizedPublicPath(path, locale)),
      siteName: siteConfig.name,
      locale: getOpenGraphLocale(locale),
      type: "website",
      images: [{ url: "/logo.png" }]
    },
    twitter: {
      card: "summary_large_image",
      title: buildTitle(resolvedTitle),
      description: normalizedDescription,
      images: ["/logo.png"]
    }
  };
}

export async function buildNoIndexMetadata(input: Omit<BuildPageMetadataInput, "noIndex">) {
  return buildPageMetadata({
    ...input,
    noIndex: true
  });
}
