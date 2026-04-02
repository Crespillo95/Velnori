"use client";

import { usePathname, useSearchParams } from "next/navigation";

import { LocalizedLink } from "@/components/i18n/localized-link";
import { useLocale } from "@/components/i18n/locale-provider";
import type { Locale } from "@/lib/i18n/config";
import { cn } from "@/lib/utils";

const localeLabels: Record<Locale, string> = {
  en: "EN",
  es: "ES"
};

export function LanguageSwitcher({
  className,
  compact = false
}: {
  className?: string;
  compact?: boolean;
}) {
  const pathname = usePathname();
  const searchParams = useSearchParams();
  const { locale, switchLocalePath } = useLocale();
  const query = searchParams.toString();

  return (
    <div
      aria-label="Language switcher"
      className={cn(
        "inline-flex items-center gap-1 rounded-full border border-white/12 bg-white/[0.04] p-1 backdrop-blur-xl",
        className
      )}
      role="group"
    >
      {(["es", "en"] as Locale[]).map((targetLocale) => {
        const targetPath = switchLocalePath(pathname, targetLocale);
        const href = query ? `${targetPath}?${query}` : targetPath;
        const active = targetLocale === locale;

        return (
          <LocalizedLink
            aria-current={active ? "true" : undefined}
            className={cn(
              "inline-flex min-h-9 items-center justify-center rounded-full px-3 text-[11px] font-semibold uppercase tracking-[0.2em] transition duration-300",
              compact ? "min-w-10 px-2.5" : "min-w-12",
              active ? "bg-white text-[#07131f]" : "text-white/70 hover:text-white"
            )}
            href={href}
            key={targetLocale}
          >
            {localeLabels[targetLocale]}
          </LocalizedLink>
        );
      })}
    </div>
  );
}
