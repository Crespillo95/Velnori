import { headers } from "next/headers";

import { defaultLocale, isLocale, type Locale } from "@/lib/i18n/config";

const localeHeader = "x-velnori-locale";
const internalPathHeader = "x-velnori-internal-path";
const visiblePathHeader = "x-velnori-visible-path";

export async function getRequestLocale(): Promise<Locale> {
  const headerStore = await headers();
  const locale = headerStore.get(localeHeader);

  return isLocale(locale) ? locale : defaultLocale;
}

export async function getRequestInternalPath() {
  const headerStore = await headers();
  return headerStore.get(internalPathHeader) ?? "/";
}

export async function getRequestVisiblePath() {
  const headerStore = await headers();
  return headerStore.get(visiblePathHeader) ?? "/";
}

export const requestI18nHeaders = {
  internalPathHeader,
  localeHeader,
  visiblePathHeader
} as const;
