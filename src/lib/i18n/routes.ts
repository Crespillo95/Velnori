import { legacyLegalRoutes, legalRoutes } from "@/lib/legal/config";
import { defaultLocale, isLocale, locales, type Locale } from "@/lib/i18n/config";
import {
  getCatalogSectorLocalizedSlug,
  resolveCatalogSectorSlug,
  resolveCatalogSectorSlugFromLocale
} from "@/lib/seo/catalog-taxonomy";
import {
  getDemoSectorLocalizedSlug,
  resolveDemoSectorSlugFromLocale
} from "@/lib/seo/demo-routes";

type StaticInternalPath =
  | "/"
  | "/aviso-legal"
  | "/book"
  | "/catalogo"
  | "/contact"
  | "/contratar"
  | "/faq"
  | "/login"
  | "/politica-de-cookies"
  | "/politica-de-privacidad"
  | "/process"
  | "/quote"
  | "/recuperar-contrasena"
  | "/register"
  | "/restablecer-contrasena"
  | "/activar-cuenta";

type LocalizedStaticSegments = Record<Locale, string>;

const staticRouteSegments: Record<StaticInternalPath, LocalizedStaticSegments> = {
  "/": { es: "", en: "" },
  "/activar-cuenta": { es: "activar-cuenta", en: "activate-account" },
  "/aviso-legal": { es: "aviso-legal", en: "legal-notice" },
  "/book": { es: "llamada", en: "book" },
  "/catalogo": { es: "catalogo", en: "catalog" },
  "/contact": { es: "contacto", en: "contact" },
  "/contratar": { es: "contratar", en: "hire" },
  "/faq": { es: "faq", en: "faq" },
  "/login": { es: "login", en: "login" },
  "/politica-de-cookies": { es: "politica-de-cookies", en: "cookie-policy" },
  "/politica-de-privacidad": { es: "politica-de-privacidad", en: "privacy-policy" },
  "/process": { es: "proceso", en: "process" },
  "/quote": { es: "presupuesto", en: "quote" },
  "/recuperar-contrasena": { es: "recuperar-contrasena", en: "forgot-password" },
  "/register": { es: "registro", en: "register" },
  "/restablecer-contrasena": { es: "restablecer-contrasena", en: "reset-password" }
};

const demoSubviewSegments = {
  about: { es: "marca", en: "about" },
  collection: { es: "coleccion", en: "collection" },
  product: { es: "producto", en: "product" }
} as const;

function normalizePath(pathname: string) {
  if (!pathname) {
    return "/";
  }

  if (pathname !== "/" && pathname.endsWith("/")) {
    return pathname.replace(/\/+$/, "");
  }

  return pathname;
}

function splitPathSearchHash(href: string) {
  const hashIndex = href.indexOf("#");
  const queryIndex = href.indexOf("?");
  const firstSuffixIndex =
    hashIndex === -1
      ? queryIndex
      : queryIndex === -1
        ? hashIndex
        : Math.min(hashIndex, queryIndex);

  if (firstSuffixIndex === -1) {
    return { pathname: href, suffix: "" };
  }

  return {
    pathname: href.slice(0, firstSuffixIndex),
    suffix: href.slice(firstSuffixIndex)
  };
}

function segmentValueFor(path: StaticInternalPath, locale: Locale) {
  return staticRouteSegments[path][locale];
}

function buildStaticPath(path: StaticInternalPath, locale: Locale) {
  const segment = segmentValueFor(path, locale);

  if (path === "/") {
    return `/${locale}`;
  }

  return segment ? `/${locale}/${segment}` : `/${locale}`;
}

function getStaticInternalPathBySegment(segment: string, locale: Locale) {
  for (const [internalPath, localizedSegments] of Object.entries(staticRouteSegments) as Array<
    [StaticInternalPath, LocalizedStaticSegments]
  >) {
    if (localizedSegments[locale] === segment) {
      return internalPath;
    }
  }

  return null;
}

function localizeStaticInternalPath(pathname: string, locale: Locale) {
  const directMatch = pathname as StaticInternalPath;

  if (directMatch in staticRouteSegments) {
    return buildStaticPath(directMatch, locale);
  }

  if (pathname === legacyLegalRoutes.cookies) {
    return buildStaticPath(legalRoutes.cookies, locale);
  }

  if (pathname === legacyLegalRoutes.privacy) {
    return buildStaticPath(legalRoutes.privacy, locale);
  }

  if (pathname === legacyLegalRoutes.legalNotice) {
    return buildStaticPath(legalRoutes.legalNotice, locale);
  }

  return null;
}

function localizeCatalogPath(pathname: string, locale: Locale) {
  const catalogSegment = segmentValueFor("/catalogo", locale);
  const match = pathname.match(/^\/catalogo\/([^/?#]+)$/);

  if (!match) {
    return null;
  }

  const sectorSlug = resolveCatalogSectorSlug(match[1]) ?? match[1];
  const localizedSectorSlug = getCatalogSectorLocalizedSlug(sectorSlug, locale) ?? sectorSlug;
  return `/${locale}/${catalogSegment}/${localizedSectorSlug}`;
}

function localizeDemoPath(pathname: string, locale: Locale) {
  const match = pathname.match(/^\/demos\/([^/?#]+)\/([^/?#]+)(?:\/([^/?#]+))?$/);

  if (!match) {
    return null;
  }

  const sectorSlug = resolveDemoSectorSlugFromLocale(match[1], "es") ?? match[1];
  const localizedSectorSlug = getDemoSectorLocalizedSlug(sectorSlug, locale) ?? sectorSlug;
  const view = match[3]
    ? (Object.entries(demoSubviewSegments).find(([, values]) => values.es === match[3] || values.en === match[3])?.[0] ??
        match[3])
    : null;
  const localizedView = view && view in demoSubviewSegments ? demoSubviewSegments[view as keyof typeof demoSubviewSegments][locale] : match[3];

  return `/${locale}/demos/${localizedSectorSlug}/${match[2]}${localizedView ? `/${localizedView}` : ""}`;
}

export function getLocalizedPublicPath(pathname: string, locale: Locale) {
  const normalizedPath = normalizePath(pathname);
  const staticPath = localizeStaticInternalPath(normalizedPath, locale);

  if (staticPath) {
    return staticPath;
  }

  const catalogPath = localizeCatalogPath(normalizedPath, locale);

  if (catalogPath) {
    return catalogPath;
  }

  const demoPath = localizeDemoPath(normalizedPath, locale);

  if (demoPath) {
    return demoPath;
  }

  return normalizedPath;
}

export function localizeHref(href: string, locale: Locale) {
  if (!href.startsWith("/") || href.startsWith("//")) {
    return href;
  }

  const { pathname, suffix } = splitPathSearchHash(href);
  const localizedPath = getLocalizedPublicPath(pathname, locale);
  return `${localizedPath}${suffix}`;
}

export function stripLocalePrefix(pathname: string) {
  const normalizedPath = normalizePath(pathname);
  const match = normalizedPath.match(/^\/(es|en)(\/.*)?$/);

  if (!match || !isLocale(match[1])) {
    return null;
  }

  return {
    locale: match[1],
    pathname: normalizePath(match[2] ?? "/")
  };
}

function resolveInternalStaticPath(pathname: string, locale: Locale) {
  if (pathname === "/") {
    return "/";
  }

  const segments = pathname.split("/").filter(Boolean);

  if (segments.length !== 1) {
    return null;
  }

  return getStaticInternalPathBySegment(segments[0], locale);
}

function resolveInternalCatalogPath(pathname: string, locale: Locale) {
  const segments = pathname.split("/").filter(Boolean);

  if (segments[0] !== segmentValueFor("/catalogo", locale)) {
    return null;
  }

  if (segments.length === 1) {
    return "/catalogo";
  }

  if (segments.length === 2) {
    const sectorSlug = resolveCatalogSectorSlugFromLocale(segments[1], locale) ?? resolveCatalogSectorSlug(segments[1]) ?? segments[1];
    return `/catalogo/${sectorSlug}`;
  }

  return null;
}

function resolveInternalDemoPath(pathname: string, locale: Locale) {
  const segments = pathname.split("/").filter(Boolean);

  if (segments[0] !== "demos" || segments.length < 3 || segments.length > 4) {
    return null;
  }

  const sectorSlug = resolveDemoSectorSlugFromLocale(segments[1], locale) ?? segments[1];

  if (segments.length === 3) {
    return `/demos/${sectorSlug}/${segments[2]}`;
  }

  const subview = Object.entries(demoSubviewSegments).find(
    ([, values]) => values[locale] === segments[3]
  )?.[0] ?? segments[3];

  return `/demos/${sectorSlug}/${segments[2]}/${subview}`;
}

export function resolveLocalizedPath(pathname: string) {
  const stripped = stripLocalePrefix(pathname);

  if (!stripped) {
    return null;
  }

  const internalPath =
    resolveInternalStaticPath(stripped.pathname, stripped.locale) ??
    resolveInternalCatalogPath(stripped.pathname, stripped.locale) ??
    resolveInternalDemoPath(stripped.pathname, stripped.locale);

  if (!internalPath) {
    return {
      internalPath: null,
      locale: stripped.locale,
      pathname: stripped.pathname
    };
  }

  return {
    internalPath,
    locale: stripped.locale,
    pathname: stripped.pathname
  };
}

export function getAlternateLocalePath(pathname: string, locale: Locale) {
  const resolved = resolveLocalizedPath(pathname);

  if (resolved?.internalPath) {
    return getLocalizedPublicPath(resolved.internalPath, locale);
  }

  if (pathname.startsWith("/")) {
    return getLocalizedPublicPath(pathname, locale);
  }

  return `/${locale}`;
}

export function getAlternateLanguageLinks(pathname: string) {
  return locales.reduce<Record<Locale, string>>((acc, locale) => {
    acc[locale] = getLocalizedPublicPath(pathname, locale);
    return acc;
  }, {} as Record<Locale, string>);
}

export function getPreferredLocalePath(pathname: string, locale?: Locale | null) {
  return getLocalizedPublicPath(pathname, locale ?? defaultLocale);
}
