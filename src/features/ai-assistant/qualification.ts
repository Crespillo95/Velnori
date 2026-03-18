import type { AssistantPageContext, LeadQualification } from "@/features/ai-assistant/types";

const businessSignals = [
  { match: ["restaurante", "cafetería", "cafeteria"], value: "restauración" },
  { match: ["abogado", "bufete", "despacho"], value: "servicios legales" },
  { match: ["clínica", "clinica", "dental", "salud"], value: "salud" },
  { match: ["tienda", "ecommerce", "shop", "producto"], value: "venta de productos" },
  { match: ["interiorismo", "arquitectura", "estudio"], value: "estudio creativo" },
  { match: ["marca personal", "coach", "consultor", "consultora"], value: "marca personal / servicio experto" },
  { match: ["gimnasio", "fitness", "entrenador"], value: "fitness" },
  { match: ["hotel", "viaje", "turismo"], value: "hospitality / turismo" }
];

const goalSignals = [
  { match: ["captar", "leads", "contactos"], value: "captación de leads" },
  { match: ["reservas", "agenda", "citas"], value: "reservas o citas" },
  { match: ["vender", "ventas", "compras"], value: "venta directa" },
  { match: ["imagen", "posicionamiento", "marca"], value: "elevar percepción y posicionamiento" },
  { match: ["portfolio", "mostrar trabajos", "casos"], value: "mostrar trabajos con credibilidad" }
];

const designSignals = [
  { match: ["minimal", "minimalista"], value: "minimalista" },
  { match: ["premium", "elegante", "sofisticado"], value: "premium editorial" },
  { match: ["oscuro", "dark"], value: "dark tech" },
  { match: ["editorial", "revista"], value: "editorial" },
  { match: ["moderno", "limpio"], value: "moderno y limpio" }
];

const pageSignals = [
  { match: ["inicio", "home"], value: "inicio" },
  { match: ["servicios"], value: "servicios" },
  { match: ["contacto"], value: "contacto" },
  { match: ["reservas", "citas"], value: "reservas" },
  { match: ["portfolio", "casos"], value: "portfolio" },
  { match: ["catálogo", "catalogo"], value: "catálogo" },
  { match: ["faq"], value: "faq" },
  { match: ["tienda", "checkout"], value: "venta / checkout" }
];

function findSignal(message: string, signals: Array<{ match: string[]; value: string }>) {
  return signals.find((signal) => signal.match.some((keyword) => message.includes(keyword)))?.value;
}

export function extractLeadQualification(message: string): Partial<LeadQualification> {
  const normalized = message.toLowerCase();
  const qualification: Partial<LeadQualification> = {};
  const businessType = findSignal(normalized, businessSignals);
  const primaryGoal = findSignal(normalized, goalSignals);
  const designStyle = findSignal(normalized, designSignals);

  if (businessType) {
    qualification.businessType = businessType;
  }

  if (primaryGoal) {
    qualification.primaryGoal = primaryGoal;
  }

  if (designStyle) {
    qualification.designStyle = designStyle;
  }

  if (normalized.includes("rápido") || normalized.includes("rapido") || normalized.includes("urgente") || normalized.includes("este mes")) {
    qualification.timeline = "urgente o corto plazo";
  } else if (normalized.includes("trimestre") || normalized.includes("más adelante") || normalized.includes("mas adelante")) {
    qualification.timeline = "medio plazo";
  }

  if (normalized.includes("ajustado") || normalized.includes("barato") || normalized.includes("económico") || normalized.includes("economico")) {
    qualification.budgetSensitivity = "alta sensibilidad a presupuesto";
  } else if (normalized.includes("premium") || normalized.includes("inversión seria") || normalized.includes("inversion seria")) {
    qualification.budgetSensitivity = "prioriza calidad y retorno";
  }

  if (normalized.includes("mantenimiento") || normalized.includes("soporte") || normalized.includes("seguir mejorando")) {
    qualification.maintenance = "yes";
  } else if (normalized.includes("sin mantenimiento") || normalized.includes("sin soporte")) {
    qualification.maintenance = "no";
  }

  if (normalized.includes("ia") || normalized.includes("chatbot") || normalized.includes("automatización") || normalized.includes("automatizacion")) {
    qualification.aiInterest = "high";
  } else if (normalized.includes("más adelante con ia") || normalized.includes("mas adelante con ia")) {
    qualification.aiInterest = "medium";
  }

  const desiredPages = pageSignals.filter((signal) => signal.match.some((keyword) => normalized.includes(keyword))).map((signal) => signal.value);

  if (desiredPages.length) {
    qualification.desiredPages = Array.from(new Set(desiredPages));
  }

  return qualification;
}

export function mergeQualification(
  current: LeadQualification,
  incoming: Partial<LeadQualification>,
  sourcePage: AssistantPageContext["id"]
): LeadQualification {
  return {
    ...current,
    ...incoming,
    desiredPages: incoming.desiredPages ? Array.from(new Set([...(current.desiredPages ?? []), ...incoming.desiredPages])) : current.desiredPages,
    sourcePage
  };
}

export function getQualificationSummary(qualification: LeadQualification) {
  const summary: string[] = [];

  if (qualification.businessType) {
    summary.push(qualification.businessType);
  }

  if (qualification.primaryGoal) {
    summary.push(qualification.primaryGoal);
  }

  if (qualification.timeline) {
    summary.push(qualification.timeline);
  }

  if (qualification.designStyle) {
    summary.push(qualification.designStyle);
  }

  if (qualification.aiInterest) {
    summary.push(`IA ${qualification.aiInterest}`);
  }

  return summary;
}

export function getNextQualificationPrompt(context: AssistantPageContext, qualification: LeadQualification) {
  for (const key of context.qualificationFocus) {
    if (qualification[key]) {
      continue;
    }

    if (key === "businessType") {
      return "Para afinar la recomendación, dime qué tipo de negocio tienes o a qué cliente final quieres atraer.";
    }

    if (key === "primaryGoal") {
      return "Lo siguiente que necesito es el objetivo principal: captar leads, vender, elevar percepción, conseguir reservas o mostrar portfolio.";
    }

    if (key === "desiredPages") {
      return "Si ya lo sabes, dime qué páginas o secciones imaginas: inicio, servicios, portfolio, catálogo, reservas, contacto o similar.";
    }

    if (key === "designStyle") {
      return "También ayuda saber si buscas una línea más minimal, editorial, premium, dark o algo muy limpio y directo.";
    }

    if (key === "timeline") {
      return "Si hay fecha objetivo o urgencia, dímela. Cambia bastante la recomendación de alcance y proceso.";
    }

    if (key === "budgetSensitivity") {
      return "Si prefieres, también puedes decirme si buscas una solución muy contenida o una inversión más seria para posicionamiento premium.";
    }

    if (key === "aiInterest") {
      return "Y si te interesa, dime si quieres solo web o también IA, automatización, chatbot o integraciones.";
    }
  }

  return null;
}

