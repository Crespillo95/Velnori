export const ctaLabels = {
  book: "Solicitar llamada",
  catalog: "Ver catálogo",
  contact: "Contacto",
  quote: "Pedir propuesta"
} as const;

export const decisionRuleItems = [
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
] as const;
