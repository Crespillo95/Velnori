import type { Locale } from "@/lib/i18n/config";

export function getPublicReplyWindow(locale: Locale) {
  return locale === "en" ? "within 1 business day" : "en menos de 1 día laborable";
}

export function getPublicReplyWindowWithTimezone(locale: Locale) {
  return locale === "en"
    ? "within 1 business day (Europe/Madrid timezone)"
    : "en menos de 1 día laborable (horario Europe/Madrid)";
}

export const publicReplyWindow = getPublicReplyWindow("es");
export const publicReplyWindowWithTimezone =
  getPublicReplyWindowWithTimezone("es");
