function envValue(key: string, fallback: string) {
  const value = process.env[key]?.trim();
  return value || fallback;
}

export const siteConfig = {
  name: envValue("NEXT_PUBLIC_SITE_NAME", "VELNORI-WEB"),
  title: envValue(
    "NEXT_PUBLIC_SITE_TITLE",
    "VELNORI-WEB | Diseño y desarrollo web premium para negocios"
  ),
  description:
    "Diseño y desarrollo web premium para negocios reales, con catálogo por sectores, demos aisladas y un siguiente paso claro para pedir propuesta.",
  url: envValue("NEXT_PUBLIC_SITE_URL", "https://www.velnoriweb.com"),
  email: envValue("NEXT_PUBLIC_SITE_EMAIL", "hello@velnoriweb.com"),
  phone: envValue("NEXT_PUBLIC_SITE_PHONE", "+34 600000000"),
  location: envValue("NEXT_PUBLIC_SITE_LOCATION", "Madrid, España"),
  social: {
    instagram: envValue("NEXT_PUBLIC_INSTAGRAM_URL", "https://instagram.com"),
    linkedin: envValue("NEXT_PUBLIC_LINKEDIN_URL", "https://linkedin.com"),
    behance: envValue("NEXT_PUBLIC_BEHANCE_URL", "https://behance.net")
  }
} as const;

export function hasPublicPhone() {
  const digits = siteConfig.phone.replace(/\D/g, "");
  return Boolean(digits) && !digits.includes("000000");
}

export function getPublicPhone() {
  return hasPublicPhone() ? siteConfig.phone : null;
}
