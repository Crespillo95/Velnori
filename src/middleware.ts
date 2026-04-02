import type { NextRequest } from "next/server";
import { NextResponse } from "next/server";

import { siteConfig } from "@/lib/constants/site";
import {
  defaultLocale,
  detectLocaleFromAcceptLanguage,
  localeCookieName,
  normalizeLocale
} from "@/lib/i18n/config";
import { requestI18nHeaders } from "@/lib/i18n/request";
import {
  getLocalizedPublicPath,
  resolveLocalizedPath
} from "@/lib/i18n/routes";
import { getCatalogSectorDefinition } from "@/lib/seo/catalog-taxonomy";
import { getDemoSeoRouteByLegacySlug } from "@/lib/seo/demo-routes";

const canonicalUrl = new URL(siteConfig.url);
const localhostHosts = new Set(["localhost", "127.0.0.1"]);
const sensitivePrefixes = ["/admin", "/portal"];
const sensitiveExactPaths = new Set(["/login", "/register", "/activar-cuenta"]);

function isSensitivePath(pathname: string) {
  return (
    sensitiveExactPaths.has(pathname) ||
    sensitivePrefixes.some((prefix) => pathname === prefix || pathname.startsWith(`${prefix}/`))
  );
}

function resolvePreferredLocale(request: NextRequest) {
  const cookieLocale = normalizeLocale(request.cookies.get(localeCookieName)?.value);

  if (cookieLocale) {
    return cookieLocale;
  }

  return detectLocaleFromAcceptLanguage(request.headers.get("accept-language"));
}

function withLocaleHeaders(
  request: NextRequest,
  locale: string,
  internalPath: string,
  visiblePath: string
) {
  const requestHeaders = new Headers(request.headers);
  requestHeaders.set(requestI18nHeaders.localeHeader, locale);
  requestHeaders.set(requestI18nHeaders.internalPathHeader, internalPath);
  requestHeaders.set(requestI18nHeaders.visiblePathHeader, visiblePath);
  return requestHeaders;
}

function applyLocaleCookie(response: NextResponse, locale: string) {
  response.cookies.set(localeCookieName, locale, {
    httpOnly: false,
    maxAge: 60 * 60 * 24 * 365,
    path: "/",
    sameSite: "lax"
  });
}

function finalizeResponse(response: NextResponse, pathname: string) {
  if (isSensitivePath(pathname)) {
    response.headers.set("Cache-Control", "no-store");
  }

  return response;
}

export function middleware(request: NextRequest) {
  const { nextUrl } = request;
  const normalizedPathname =
    nextUrl.pathname !== "/" && nextUrl.pathname.endsWith("/")
      ? nextUrl.pathname.replace(/\/+$/, "")
      : nextUrl.pathname;

  if (normalizedPathname !== nextUrl.pathname) {
    const redirectUrl = nextUrl.clone();
    redirectUrl.pathname = normalizedPathname;
    return NextResponse.redirect(redirectUrl, 301);
  }

  const requestHost =
    request.headers.get("x-forwarded-host")?.split(",")[0]?.trim() ??
    request.headers.get("host") ??
    nextUrl.host;
  const forwardedProto = request.headers.get("x-forwarded-proto")?.split(",")[0]?.trim();
  const hostname = requestHost.split(":")[0];

  if (!localhostHosts.has(hostname)) {
    const requestProtocol = forwardedProto ? `${forwardedProto}:` : nextUrl.protocol;

    if (hostname !== canonicalUrl.hostname || requestProtocol !== canonicalUrl.protocol) {
      const redirectUrl = new URL(request.url);
      redirectUrl.protocol = canonicalUrl.protocol;
      redirectUrl.hostname = canonicalUrl.hostname;
      redirectUrl.port = canonicalUrl.port;
      return NextResponse.redirect(redirectUrl, 301);
    }
  }

  const localizedPath = resolveLocalizedPath(normalizedPathname);

  if (localizedPath) {
    const internalPath = localizedPath.internalPath ?? localizedPath.pathname;
    const canonicalLocalizedPath = getLocalizedPublicPath(internalPath, localizedPath.locale);

    if (
      canonicalLocalizedPath.startsWith(`/${localizedPath.locale}`) &&
      canonicalLocalizedPath !== normalizedPathname
    ) {
      const redirectUrl = nextUrl.clone();
      redirectUrl.pathname = canonicalLocalizedPath;
      return NextResponse.redirect(redirectUrl, 301);
    }

    const rewriteUrl = nextUrl.clone();
    rewriteUrl.pathname = internalPath;

    const response = NextResponse.rewrite(rewriteUrl, {
      request: {
        headers: withLocaleHeaders(request, localizedPath.locale, internalPath, normalizedPathname)
      }
    });

    applyLocaleCookie(response, localizedPath.locale);
    return finalizeResponse(response, internalPath);
  }

  if (normalizedPathname === "/") {
    const redirectUrl = nextUrl.clone();
    redirectUrl.pathname = `/${resolvePreferredLocale(request)}`;
    return NextResponse.redirect(redirectUrl, 307);
  }

  const legacyDemoMatch = normalizedPathname.match(/^\/demo\/([^/]+)$/);

  if (legacyDemoMatch) {
    const legacySlug = decodeURIComponent(legacyDemoMatch[1] ?? "");
    const route = getDemoSeoRouteByLegacySlug(legacySlug);

    if (route) {
      const redirectUrl = nextUrl.clone();
      redirectUrl.pathname = `/demos/${route.sectorSlug}/${route.seoSlug}`;
      return NextResponse.redirect(redirectUrl, 301);
    }
  }

  const legacyCatalogMatch = normalizedPathname.match(/^\/catalogo\/([^/]+)$/);

  if (legacyCatalogMatch) {
    const requestedSector = decodeURIComponent(legacyCatalogMatch[1] ?? "");
    const sectorDefinition = getCatalogSectorDefinition(requestedSector);

    if (sectorDefinition && sectorDefinition.slug !== requestedSector) {
      const redirectUrl = nextUrl.clone();
      redirectUrl.pathname = `/catalogo/${sectorDefinition.slug}`;
      return NextResponse.redirect(redirectUrl, 301);
    }
  }

  const preferredLocale = resolvePreferredLocale(request);
  const localizedPublicPath = getLocalizedPublicPath(normalizedPathname, preferredLocale);

  if (
    localizedPublicPath !== normalizedPathname &&
    localizedPublicPath.startsWith(`/${preferredLocale}`)
  ) {
    const redirectUrl = nextUrl.clone();
    redirectUrl.pathname = localizedPublicPath;
    return NextResponse.redirect(redirectUrl, 307);
  }

  if (localhostHosts.has(hostname)) {
    const response = NextResponse.next({
      request: {
        headers: withLocaleHeaders(request, preferredLocale, normalizedPathname, normalizedPathname)
      }
    });
    return finalizeResponse(response, normalizedPathname);
  }

  const response = NextResponse.next({
    request: {
      headers: withLocaleHeaders(request, preferredLocale, normalizedPathname, normalizedPathname)
    }
  });

  return finalizeResponse(response, normalizedPathname);
}

export const config = {
  matcher: ["/((?!_next/static|_next/image|favicon.ico).*)"]
};
