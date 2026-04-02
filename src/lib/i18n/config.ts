export const locales = ["es", "en"] as const;

export type Locale = (typeof locales)[number];

export const defaultLocale: Locale = "es";
export const localeCookieName = "velnori_locale";

export function isLocale(value?: string | null): value is Locale {
  return value === "es" || value === "en";
}

export function normalizeLocale(value?: string | null): Locale | null {
  if (!value) {
    return null;
  }

  const normalized = value.trim().toLowerCase();
  return isLocale(normalized) ? normalized : null;
}

export function detectLocaleFromAcceptLanguage(header?: string | null): Locale {
  if (!header?.trim()) {
    return defaultLocale;
  }

  const accepted = header
    .split(",")
    .map((entry) => {
      const [language, ...params] = entry.trim().split(";");
      const quality = params.find((param) => param.trim().startsWith("q="));
      const q = quality ? Number.parseFloat(quality.trim().slice(2)) : 1;

      return {
        language: language?.trim().toLowerCase() ?? "",
        quality: Number.isFinite(q) ? q : 0
      };
    })
    .sort((left, right) => right.quality - left.quality);

  for (const entry of accepted) {
    if (entry.language.startsWith("es")) {
      return "es";
    }

    if (entry.language.startsWith("en")) {
      return "en";
    }
  }

  return defaultLocale;
}

export function getHtmlLang(locale: Locale) {
  return locale === "en" ? "en" : "es-ES";
}

export function getOpenGraphLocale(locale: Locale) {
  return locale === "en" ? "en_GB" : "es_ES";
}
