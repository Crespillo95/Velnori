import { getPublicPhone, siteConfig } from "@/lib/constants/site";
import type { Locale } from "@/lib/i18n/config";

function envValue(key: string) {
  const value = process.env[key]?.trim();
  return value ? value : null;
}

export const legalRoutes = {
  legalNotice: "/aviso-legal",
  privacy: "/politica-de-privacidad",
  cookies: "/politica-de-cookies"
} as const;

export const legacyLegalRoutes = {
  legalNotice: "/legal/legal-notice",
  privacy: "/legal/privacy",
  cookies: "/legal/cookies"
} as const;

export const legalIdentity = {
  entityName: envValue("NEXT_PUBLIC_LEGAL_ENTITY_NAME") ?? siteConfig.name,
  tradeName: envValue("NEXT_PUBLIC_LEGAL_TRADE_NAME") ?? siteConfig.name,
  taxId: envValue("NEXT_PUBLIC_LEGAL_TAX_ID"),
  address: envValue("NEXT_PUBLIC_LEGAL_ADDRESS"),
  legalEmail: envValue("NEXT_PUBLIC_LEGAL_EMAIL") ?? siteConfig.email,
  phone: envValue("NEXT_PUBLIC_LEGAL_PHONE") ?? getPublicPhone(),
  registryInfo: envValue("NEXT_PUBLIC_LEGAL_REGISTRY_INFO"),
  jurisdiction: envValue("NEXT_PUBLIC_LEGAL_JURISDICTION") ?? "Madrid"
} as const;

export function getLegalEntityDetails(locale: Locale = "es") {
  return [
    [locale === "en" ? "Legal entity" : "Titular / razón social", legalIdentity.entityName],
    [locale === "en" ? "Trade name" : "Nombre comercial", legalIdentity.tradeName],
    ...(legalIdentity.taxId ? [[locale === "en" ? "Tax ID" : "NIF / CIF", legalIdentity.taxId] as const] : []),
    ...(legalIdentity.address ? [[locale === "en" ? "Registered address" : "Domicilio social", legalIdentity.address] as const] : []),
    [locale === "en" ? "Legal contact email" : "Email legal de contacto", legalIdentity.legalEmail],
    ...(legalIdentity.phone ? [[locale === "en" ? "Contact phone" : "Teléfono de contacto", legalIdentity.phone] as const] : []),
    ...(legalIdentity.registryInfo
      ? [[locale === "en" ? "Registry details" : "Datos registrales", legalIdentity.registryInfo] as const]
      : [])
  ] as const;
}

export function getLegalProviderDetails(locale: Locale = "es") {
  return [
    ...(envValue("NEXT_PUBLIC_HOSTING_PROVIDER")
      ? [[locale === "en" ? "Hosting / infrastructure" : "Hosting / infraestructura", envValue("NEXT_PUBLIC_HOSTING_PROVIDER")!] as const]
      : []),
    ...(envValue("NEXT_PUBLIC_EMAIL_PROVIDER")
      ? [[locale === "en" ? "Transactional or corporate email" : "Email transaccional o corporativo", envValue("NEXT_PUBLIC_EMAIL_PROVIDER")!] as const]
      : []),
    [
      locale === "en" ? "Web analytics" : "Analítica web",
      envValue("NEXT_PUBLIC_ANALYTICS_PROVIDER") ?? (locale === "en" ? "No active analytics" : "Sin analítica activa")
    ] as const,
    ...(envValue("NEXT_PUBLIC_CRM_PROVIDER")
      ? [[locale === "en" ? "CRM / commercial operations" : "CRM / gestión comercial", envValue("NEXT_PUBLIC_CRM_PROVIDER")!] as const]
      : []),
    ...(envValue("NEXT_PUBLIC_PAYMENT_PROVIDER")
      ? [[locale === "en" ? "Payment gateway" : "Pasarela de pago", envValue("NEXT_PUBLIC_PAYMENT_PROVIDER")!] as const]
      : []),
    ...(envValue("NEXT_PUBLIC_AUTOMATION_PROVIDER")
      ? [[locale === "en" ? "Automations / integrations" : "Automatizaciones / integraciones", envValue("NEXT_PUBLIC_AUTOMATION_PROVIDER")!] as const]
      : [])
  ] as const;
}

export const cookieConsentStorage = {
  cookieName: "velnori_cookie_preferences",
  maxAgeDays: 180,
  version: "2026-03"
} as const;

export type CookieConsentCategory = "necessary" | "preferences" | "analytics" | "marketing";

export type CookiePreferences = {
  necessary: true;
  preferences: boolean;
  analytics: boolean;
  marketing: boolean;
};

export const defaultCookiePreferences: CookiePreferences = {
  necessary: true,
  preferences: false,
  analytics: false,
  marketing: false
};

export function getCookieCategoryCopy(locale: Locale = "es"): Record<
  CookieConsentCategory,
  { description: string; title: string }
> {
  return locale === "en"
    ? {
        necessary: {
          title: "Technical or necessary cookies",
          description:
            "They enable basic site functions, security, navigation stability, and storage of your consent preference."
        },
        preferences: {
          title: "Preference cookies",
          description:
            "They remember non-essential user settings to adapt the experience, such as language, region, or interface preferences."
        },
        analytics: {
          title: "Analytics cookies",
          description:
            "They measure usage, performance, and aggregated behaviour so the site can improve without enabling direct marketing."
        },
        marketing: {
          title: "Advertising or marketing cookies",
          description:
            "They are used for campaigns, remarketing, or advertising measurement with third parties. They must not be activated without explicit consent."
        }
      }
    : {
        necessary: {
          title: "Cookies técnicas o necesarias",
          description:
            "Permiten funciones básicas del sitio, seguridad, estabilidad de la navegación y conservación de la preferencia de consentimiento."
        },
        preferences: {
          title: "Cookies de preferencias",
          description:
            "Recuerdan opciones del usuario para adaptar la experiencia, por ejemplo idioma, región o ajustes no esenciales."
        },
        analytics: {
          title: "Cookies analíticas",
          description:
            "Miden uso, rendimiento y comportamiento agregado de la web para detectar mejoras sin activar marketing directo."
        },
        marketing: {
          title: "Cookies de publicidad o marketing",
          description:
            "Sirven para campañas, remarketing o medición publicitaria con terceros. No deben activarse sin consentimiento expreso."
        }
      };
}

export const legalEntityDetails = getLegalEntityDetails("es");
export const legalProviderDetails = getLegalProviderDetails("es");
export const cookieCategoryCopy = getCookieCategoryCopy("es");
