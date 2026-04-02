import { defaultLocale, type Locale } from "@/lib/i18n/config";

export type LocalizedValue<T> = Record<Locale, T>;

export function pickLocalized<T>(locale: Locale, value: LocalizedValue<T>) {
  return value[locale] ?? value[defaultLocale];
}
