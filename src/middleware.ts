import type { NextRequest } from "next/server";
import { NextResponse } from "next/server";

import { siteConfig } from "@/lib/constants/site";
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

  const requestHost =
    request.headers.get("x-forwarded-host")?.split(",")[0]?.trim() ??
    request.headers.get("host") ??
    nextUrl.host;
  const hostname = requestHost.split(":")[0];

  if (localhostHosts.has(hostname)) {
    const response = NextResponse.next();

    if (isSensitivePath(normalizedPathname)) {
      response.headers.set("Cache-Control", "no-store");
    }

    return response;
  }

  if (hostname !== canonicalUrl.hostname) {
    const redirectUrl = new URL(request.url);
    redirectUrl.protocol = canonicalUrl.protocol;
    redirectUrl.hostname = canonicalUrl.hostname;
    redirectUrl.port = canonicalUrl.port;
    return NextResponse.redirect(redirectUrl, 301);
  }

  const response = NextResponse.next();

  if (isSensitivePath(normalizedPathname)) {
    response.headers.set("Cache-Control", "no-store");
  }

  return response;
}

export const config = {
  matcher: ["/((?!_next/static|_next/image|favicon.ico).*)"]
};
