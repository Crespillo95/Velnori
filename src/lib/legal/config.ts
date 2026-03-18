import { getPublicPhone, siteConfig } from "@/lib/constants/site";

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

export const legalEntityDetails = [
  ["Titular / razón social", legalIdentity.entityName],
  ["Nombre comercial", legalIdentity.tradeName],
  ...(legalIdentity.taxId ? [["NIF / CIF", legalIdentity.taxId] as const] : []),
  ...(legalIdentity.address ? [["Domicilio social", legalIdentity.address] as const] : []),
  ["Email legal de contacto", legalIdentity.legalEmail],
  ...(legalIdentity.phone ? [["Teléfono de contacto", legalIdentity.phone] as const] : []),
  ...(legalIdentity.registryInfo
    ? [["Datos registrales", legalIdentity.registryInfo] as const]
    : [])
] as const;

export const legalProviderDetails = [
  ...(envValue("NEXT_PUBLIC_HOSTING_PROVIDER")
    ? [["Hosting / infraestructura", envValue("NEXT_PUBLIC_HOSTING_PROVIDER")!] as const]
    : []),
  ...(envValue("NEXT_PUBLIC_EMAIL_PROVIDER")
    ? [["Email transaccional o corporativo", envValue("NEXT_PUBLIC_EMAIL_PROVIDER")!] as const]
    : []),
  [
    "Analítica web",
    envValue("NEXT_PUBLIC_ANALYTICS_PROVIDER") ?? "Sin analítica activa"
  ] as const,
  ...(envValue("NEXT_PUBLIC_CRM_PROVIDER")
    ? [["CRM / gestión comercial", envValue("NEXT_PUBLIC_CRM_PROVIDER")!] as const]
    : []),
  ...(envValue("NEXT_PUBLIC_PAYMENT_PROVIDER")
    ? [["Pasarela de pago", envValue("NEXT_PUBLIC_PAYMENT_PROVIDER")!] as const]
    : []),
  ...(envValue("NEXT_PUBLIC_AUTOMATION_PROVIDER")
    ? [["Automatizaciones / integraciones", envValue("NEXT_PUBLIC_AUTOMATION_PROVIDER")!] as const]
    : [])
] as const;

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

export const cookieCategoryCopy: Record<
  CookieConsentCategory,
  { description: string; title: string }
> = {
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
