function envValue(key: string, fallback: string) {
  const value = process.env[key]?.trim();
  return value || fallback;
}

function normalizePublicSiteUrl(value: string) {
  try {
    const url = new URL(value);

    if (url.hostname === "velnoriweb.com" || url.hostname === "www.velnoriweb.com") {
      url.protocol = "https:";
      url.hostname = "www.velnoriweb.com";
      url.port = "";
    }

    return url.toString().replace(/\/+$/, "");
  } catch {
    return value.replace(/\/+$/, "");
  }
}

export const siteConfig = {
  name: envValue("NEXT_PUBLIC_SITE_NAME", "VELNORI-WEB"),
  title: envValue(
    "NEXT_PUBLIC_SITE_TITLE",
    "VELNORI-WEB | Diseño web premium y automatización para negocios"
  ),
  description:
    "Diseño web premium, landing pages, webs corporativas y automatización para negocios que necesitan una presencia más seria y una operativa más clara.",
  url: normalizePublicSiteUrl(envValue("NEXT_PUBLIC_SITE_URL", "https://www.velnoriweb.com")),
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
