import type { Locale } from "@/lib/i18n/config";

const whatsappHrefByLocale = {
  en: "https://wa.me/34611424773?text=Hi%2C%20I%20saw%20your%20website%20and%20I%27d%20like%20information%20about%20a%20website%20project.",
  es: "https://wa.me/34611424773?text=Hola%2C%20he%20visto%20tu%20web%20y%20quiero%20informaci%C3%B3n%20sobre%20una%20p%C3%A1gina%20web."
} as const;

export function getWhatsAppCta(locale: Locale) {
  return locale === "en"
    ? {
        href: whatsappHrefByLocale.en,
        label: "WhatsApp",
        ariaLabel: "Open WhatsApp with a prefilled message to ask about a website project"
      }
    : {
        href: whatsappHrefByLocale.es,
        label: "WhatsApp",
        ariaLabel: "Abrir WhatsApp con un mensaje precargado para pedir informacion sobre una pagina web"
      };
}

export const whatsappCta = getWhatsAppCta("es");

export const whatsappButtonClassName =
  "min-h-[3.35rem] gap-2.5 px-6 text-[15px] whitespace-nowrap border-[#4bd37b]/28 bg-[linear-gradient(180deg,rgba(37,211,102,0.16),rgba(37,211,102,0.08))] text-[#ecfff4] hover:border-[#4bd37b]/40 hover:bg-[linear-gradient(180deg,rgba(37,211,102,0.24),rgba(37,211,102,0.12))] sm:min-h-[3.6rem] sm:gap-3 sm:px-7 sm:text-base";
