import type { AssistantCta } from "@/features/ai-assistant/types";
import { composeCommercialOffer } from "@/features/ai-assistant/pricing-copy";

type KnowledgeEntry = {
  id: string;
  keywords: string[];
  answer: string;
  ctas?: AssistantCta[];
};

const knowledgeBase: KnowledgeEntry[] = [
  {
    id: "pricing",
    keywords: ["precio", "precios", "cuánto", "cuanto", "coste", "costaría", "presupuesto", "invertir"],
    answer: composeCommercialOffer({
      fit: "Para una web de negocio sencilla, te encaja una base clara y bien resuelta",
      setup: "La parte inicial podría estar aproximadamente entre 400 y 700 €",
      monthly: "Después, si quieres mantenimiento, la mensualidad podría moverse entre 25 y 45 € al mes",
      monthlyIncludes: "Esa cuota puede incluir soporte técnico básico y pequeños cambios",
      nextStep: "Si quieres, te afino el rango"
    })
  },
  {
    id: "timeline",
    keywords: ["plazo", "plazos", "tiempo", "tardar", "tardaría", "urgente", "lanzar", "cuándo"],
    answer:
      "Los plazos realistas dependen del material disponible, velocidad de validación y complejidad funcional. Cuando el objetivo está bien definido, se puede trabajar por fases para salir antes sin sacrificar la parte crítica de conversión."
  },
  {
    id: "maintenance",
    keywords: ["mantenimiento", "soporte", "cambios", "actualizaciones", "evolución", "evolucion"],
    answer: composeCommercialOffer({
      fit: "Si lo planteamos como una web de negocio con continuidad, te encaja una base sencilla con mantenimiento mensual",
      setup: "La parte inicial podría estar aproximadamente entre 400 y 700 €",
      monthly: "Después, la mensualidad podría moverse entre 25 y 45 € al mes",
      monthlyIncludes: "Esa cuota puede incluir soporte técnico básico y pequeños cambios",
      nextStep: "Si quieres, te ajusto el nivel de soporte"
    })
  },
  {
    id: "ai",
    keywords: ["ia", "inteligencia artificial", "chatbot", "automatización", "automatizacion", "agente", "crm"],
    answer: composeCommercialOffer({
      fit: "Para IA, lo más fácil de cerrar suele ser un chat guiado para atención inicial",
      setup: "La configuración inicial podría estar aproximadamente entre 100 y 250 €",
      monthly: "Después, si quieres seguimiento y mejoras, la parte mensual podría moverse entre 20 y 50 € al mes",
      monthlyIncludes: "Esa cuota puede incluir ajustes pequeños y seguimiento del asistente",
      nextStep: "Si quieres, te digo qué versión encaja mejor"
    })
  },
  {
    id: "scope",
    keywords: ["incluye", "incluido", "incluís", "incluis", "alcance", "qué lleva", "que lleva"],
    answer:
      "Normalmente el alcance combina estructura, narrativa, diseño, responsive, desarrollo y revisión, y luego se ajusta con secciones, integraciones o automatizaciones según el caso. Lo importante es decidir qué parte del sistema tiene que resolver ventas, confianza y operativa."
  },
  {
    id: "difference",
    keywords: ["diferencia", "por qué vosotros", "por que vosotros", "qué os diferencia", "que os diferencia"],
    answer:
      "La diferencia valiosa no es solo estética: se trabaja la web como una pieza comercial y operativa, conectando percepción, claridad, decisión y, cuando hace falta, automatización o sistemas. Eso evita vender una web bonita pero débil en negocio."
  }
];

export function matchKnowledgeEntry(message: string) {
  const normalized = message.toLowerCase();
  return knowledgeBase.find((entry) => entry.keywords.some((keyword) => normalized.includes(keyword)));
}
