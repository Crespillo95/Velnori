import type { Locale } from "@/lib/i18n/config";

export function getCtaLabels(locale: Locale) {
  return locale === "en"
    ? {
        book: "Book a call",
        catalog: "View catalog",
        contact: "Contact",
        quote: "Request proposal"
      }
    : {
        book: "Solicitar llamada",
        catalog: "Ver catálogo",
        contact: "Contacto",
        quote: "Pedir propuesta"
      };
}

export const ctaLabels = getCtaLabels("es");

export function getDecisionRuleItems(locale: Locale) {
  return locale === "en"
    ? [
        {
          label: "If you already have enough context",
          body: "Request a proposal."
        },
        {
          label: "If you would rather organise the case live",
          body: "Book a call."
        },
        {
          label: "If you only need to solve one specific question",
          body: "Use contact."
        }
      ]
    : [
        {
          label: "Si ya tienes contexto",
          body: "Pide propuesta."
        },
        {
          label: "Si prefieres ordenar el caso hablando",
          body: "Solicita llamada."
        },
        {
          label: "Si solo necesitas resolver una duda puntual",
          body: "Usa contacto."
        }
      ];
}

export const decisionRuleItems = getDecisionRuleItems("es");
