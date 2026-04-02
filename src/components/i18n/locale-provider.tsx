"use client";

import type { ReactNode } from "react";
import { createContext, useContext, useMemo } from "react";

import { defaultLocale, type Locale } from "@/lib/i18n/config";
import { getAlternateLocalePath, localizeHref } from "@/lib/i18n/routes";

type LocaleContextValue = {
  locale: Locale;
  localizeHref: (href: string) => string;
  switchLocalePath: (pathname: string, nextLocale: Locale) => string;
};

const LocaleContext = createContext<LocaleContextValue | null>(null);

export function LocaleProvider({
  children,
  locale
}: {
  children: ReactNode;
  locale: Locale;
}) {
  const value = useMemo<LocaleContextValue>(
    () => ({
      locale,
      localizeHref: (href) => localizeHref(href, locale),
      switchLocalePath: (pathname, nextLocale) => getAlternateLocalePath(pathname, nextLocale)
    }),
    [locale]
  );

  return <LocaleContext.Provider value={value}>{children}</LocaleContext.Provider>;
}

export function useLocale() {
  const context = useContext(LocaleContext);

  if (!context) {
    return {
      locale: defaultLocale,
      localizeHref: (href: string) => localizeHref(href, defaultLocale),
      switchLocalePath: (pathname: string, nextLocale: Locale) =>
        getAlternateLocalePath(pathname, nextLocale)
    } satisfies LocaleContextValue;
  }

  return context;
}
