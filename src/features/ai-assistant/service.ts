import { aiAssistantRuntimeConfig } from "@/features/ai-assistant/config";
import { routeStructuredConversation } from "@/features/ai-assistant/flow-router";
import { matchKnowledgeEntry } from "@/features/ai-assistant/knowledge";
import { composeCommercialOffer } from "@/features/ai-assistant/pricing-copy";
import { extractLeadQualification, getNextQualificationPrompt } from "@/features/ai-assistant/qualification";
import type {
  AssistantCta,
  AssistantQuickAction,
  AssistantReply,
  AssistantService,
  AssistantServiceInput,
  LeadQualification
} from "@/features/ai-assistant/types";

function hasAny(message: string, keywords: string[]) {
  return keywords.some((keyword) => message.includes(keyword));
}

function buildRecommendation(qualification: LeadQualification, contextLabel: string) {
  if (qualification.primaryGoal === "venta directa") {
    return "Por lo que cuentas, tendría sentido priorizar una línea más orientada a catálogo o venta con una estructura muy clara de producto y conversión.";
  }

  if (qualification.primaryGoal === "reservas o citas") {
    return "Aquí encaja mejor una web enfocada a reservas o captación cualificada, con fricción mínima y mensajes muy directos.";
  }

  if (qualification.primaryGoal === "mostrar trabajos con credibilidad") {
    return "Te conviene una dirección más editorial o portfolio, donde la percepción y la narrativa pesen tanto como la estructura comercial.";
  }

  if (qualification.aiInterest === "high") {
    return "Además, yo plantearía el proyecto ya pensando en una segunda capa con IA o automatización comercial, para no dejarla como parche posterior.";
  }

  return `Desde ${contextLabel.toLowerCase()}, la recomendación más segura es construir una base premium clara y decidir después si el caso necesita automatización, catálogo o una capa más avanzada.`;
}

function buildWebsiteOffer(input: AssistantServiceInput, qualification: LeadQualification) {
  if (qualification.primaryGoal === "venta directa" || input.context.id === "catalog" || input.context.id === "catalog-sector") {
    return composeCommercialOffer({
      fit: "Por lo que cuentas, te encaja una web comercial con catálogo",
      setup: "La parte inicial podría estar aproximadamente entre 900 y 1.500 €",
      monthly: "Después, si quieres mantenimiento y evolución, la mensualidad podría moverse entre 75 y 150 € al mes",
      monthlyIncludes: "Esa cuota puede incluir soporte, pequeños ajustes y mejoras continuas",
      nextStep: "Si quieres, te afino el rango"
    });
  }

  if (qualification.primaryGoal === "reservas o citas") {
    return composeCommercialOffer({
      fit: "Por lo que cuentas, te encaja una web enfocada a reservas o captación cualificada",
      setup: "La parte inicial podría estar aproximadamente entre 700 y 1.200 €",
      monthly: "Después, si quieres seguimiento y mejoras, la mensualidad podría moverse entre 45 y 75 € al mes",
      monthlyIncludes: "Esa cuota puede incluir soporte, pequeños ajustes y mejoras sobre el flujo comercial",
      nextStep: "Si quieres, te afino el rango"
    });
  }

  if (qualification.primaryGoal === "mostrar trabajos con credibilidad") {
    return composeCommercialOffer({
      fit: "Por lo que cuentas, te encaja una web editorial o portfolio premium",
      setup: "La parte inicial podría estar aproximadamente entre 700 y 1.200 €",
      monthly: "Después, si quieres mantenimiento y soporte, la mensualidad podría moverse entre 45 y 75 € al mes",
      monthlyIncludes: "Esa cuota puede incluir soporte técnico, pequeños ajustes y evolución ligera",
      nextStep: "Si quieres, te afino el rango"
    });
  }

  return composeCommercialOffer({
    fit: "Por lo que cuentas, te encaja una web de negocio sencilla y bien resuelta",
    setup: "La parte inicial podría estar aproximadamente entre 400 y 700 €",
    monthly: "Después, si quieres mantenimiento, la mensualidad podría moverse entre 25 y 45 € al mes",
    monthlyIncludes: "Esa cuota puede incluir soporte técnico básico y pequeños cambios",
    nextStep: "Si quieres, te afino el rango"
  });
}

function buildAiOffer(message: string) {
  const normalized = message.toLowerCase();

  if (hasAny(normalized, ["crm", "proceso", "procesos", "integración", "integracion"])) {
    return composeCommercialOffer({
      fit: "Por lo que cuentas, te encaja una automatización a medida conectada a procesos o CRM",
      setup: "La configuración inicial podría partir desde 500 € y moverse hasta 900 € según alcance",
      monthly: "Después, si quieres soporte y optimización, la parte mensual podría partir desde 180 € al mes",
      monthlyIncludes: "Esa cuota puede incluir monitorización, soporte y pequeñas mejoras de la automatización",
      nextStep: "Si quieres, te digo qué versión encaja mejor"
    });
  }

  if (hasAny(normalized, ["faq", "faqs", "soporte"])) {
    return composeCommercialOffer({
      fit: "Por lo que cuentas, te encaja un asistente de IA para FAQs y soporte inicial",
      setup: "La configuración inicial podría estar aproximadamente entre 150 y 300 €",
      monthly: "Después, si quieres seguimiento y pequeños cambios, la parte mensual podría moverse entre 20 y 50 € al mes",
      monthlyIncludes: "Esa cuota puede incluir revisión del asistente, pequeños cambios y soporte",
      nextStep: "Si quieres, te digo qué versión encaja mejor"
    });
  }

  if (hasAny(normalized, ["lead", "leads", "cualificar", "cualificacion", "filtrar", "conversión", "conversion"])) {
    return composeCommercialOffer({
      fit: "Por lo que cuentas, te encaja un sistema guiado de cualificación y filtro inicial de leads",
      setup: "La configuración inicial podría estar aproximadamente entre 200 y 400 €",
      monthly: "Después, si quieres optimización continua, la parte mensual podría moverse entre 90 y 180 € al mes",
      monthlyIncludes: "Esa cuota puede incluir ajustes del flujo, mejora de la cualificación y seguimiento",
      nextStep: "Si quieres, te digo qué versión encaja mejor"
    });
  }

  return composeCommercialOffer({
    fit: "Por lo que cuentas, te encaja un chat con IA básico para atención inicial",
    setup: "La configuración inicial podría estar aproximadamente entre 100 y 250 €",
    monthly: "Después, si quieres seguimiento y mejoras, la parte mensual podría moverse entre 20 y 50 € al mes",
    monthlyIncludes: "Esa cuota puede incluir ajustes pequeños y seguimiento del asistente",
    nextStep: "Si quieres, te digo qué versión encaja mejor"
  });
}

function buildMaintenanceOffer(input: AssistantServiceInput, qualification: LeadQualification) {
  if (qualification.primaryGoal === "venta directa" || input.context.id === "catalog" || input.context.id === "catalog-sector") {
    return composeCommercialOffer({
      fit: "Si lo planteamos como una web comercial con continuidad, te encaja una base de catálogo con soporte activo",
      setup: "La parte inicial podría estar aproximadamente entre 900 y 1.500 €",
      monthly: "Después, la mensualidad podría moverse entre 75 y 150 € al mes",
      monthlyIncludes: "Esa cuota puede incluir soporte, pequeños ajustes y mejoras continuas",
      nextStep: "Si quieres, te ajusto el nivel de soporte"
    });
  }

  return composeCommercialOffer({
    fit: "Si lo planteamos como una web de negocio con continuidad, te encaja una base sencilla con mantenimiento mensual",
    setup: "La parte inicial podría estar aproximadamente entre 400 y 700 €",
    monthly: "Después, la mensualidad podría moverse entre 25 y 45 € al mes",
    monthlyIncludes: "Esa cuota puede incluir soporte técnico básico y pequeños cambios",
    nextStep: "Si quieres, te ajusto el nivel de soporte"
  });
}

function buildIntentReply(input: AssistantServiceInput, qualificationDelta: Partial<LeadQualification>) {
  const normalized = input.message.toLowerCase();
  const knowledge = matchKnowledgeEntry(normalized);
  const mergedQualification = {
    ...input.qualification,
    ...qualificationDelta
  };
  const nextQuestion = getNextQualificationPrompt(input.context, mergedQualification);

  if (hasAny(normalized, ["hola", "buenas", "hey"])) {
    return `Puedo ayudarte a decidir rápido. Si me dices negocio, objetivo y el nivel de solución que imaginas, te propongo el camino más razonable sin rodeos.`;
  }

  if (hasAny(normalized, ["guíame", "guiame", "esta página", "esta pagina"])) {
    return `Ahora mismo estás en ${input.context.label.toLowerCase()}. Aquí lo útil es ${input.context.description.toLowerCase()} Si quieres, te resumo qué mirar primero y qué acción tomar después.`;
  }

  if (hasAny(normalized, ["qué tipo de web", "que tipo de web", "qué me recomiendas", "que me recomiendas", "qué opción", "que opcion"])) {
    return `${buildRecommendation(mergedQualification, input.context.label)} Si me das dos datos más, te dejo una recomendación bastante concreta.`;
  }

  if (hasAny(normalized, ["precio", "cuánto", "cuanto", "coste", "presupuesto"])) {
    return hasAny(normalized, ["ia", "chatbot", "automatización", "automatizacion", "crm"])
      ? buildAiOffer(normalized)
      : buildWebsiteOffer(input, mergedQualification);
  }

  if (hasAny(normalized, ["plazo", "plazos", "tiempo", "urgente", "tardar"])) {
    return `${knowledge?.answer ?? "Los plazos cambian bastante según contenido, validaciones e integraciones."} Si tienes fecha concreta, te diré si conviene un alcance completo o una salida por fases.`;
  }

  if (hasAny(normalized, ["ia", "chatbot", "automatización", "automatizacion", "crm"])) {
    return buildAiOffer(normalized);
  }

  if (hasAny(normalized, ["incluye", "alcance", "qué lleva", "que lleva"])) {
    return `${knowledge?.answer ?? "El alcance útil es el que resuelve negocio, percepción y operativa."} Si quieres, te lo traduzco a un caso concreto para tu tipo de web.`;
  }

  if (hasAny(normalized, ["mantenimiento", "soporte", "evolución", "evolucion"])) {
    return buildMaintenanceOffer(input, mergedQualification);
  }

  if (hasAny(normalized, ["propuesta", "presupuesto formal", "briefing"])) {
    return hasAny(normalized, ["ia", "chatbot", "automatización", "automatizacion", "crm"])
      ? buildAiOffer(normalized).replace("Si quieres, te digo qué versión encaja mejor.", "Si quieres, te preparo una orientación más exacta.")
      : buildWebsiteOffer(input, mergedQualification).replace("Si quieres, te afino el rango.", "Si quieres, te preparo una orientación más exacta.");
  }

  if (hasAny(normalized, ["llamada", "reunión", "reunion"])) {
    return `La llamada compensa cuando ya merece ordenar prioridades en vivo. Si aún estás comparando caminos, puedo filtrar primero contigo para que no reserves una llamada antes de tiempo.`;
  }

  if (knowledge) {
    return `${knowledge.answer} ${nextQuestion ?? "Si me das un poco de contexto, te bajo esta respuesta a tu caso concreto."}`;
  }

  return `${buildRecommendation(mergedQualification, input.context.label)} ${nextQuestion ?? "Si quieres, seguimos afinando y te digo cuál sería el mejor siguiente paso."}`;
}

function buildReplyQuickActions(input: AssistantServiceInput): AssistantQuickAction[] {
  const normalized = input.message.toLowerCase();

  if (hasAny(normalized, ["precio", "cuánto", "cuanto", "coste", "presupuesto"])) {
    return input.context.quickActions.filter((action) => action.id.includes("quote") || action.id.includes("book") || action.id.includes("timeline")).slice(0, 3);
  }

  if (hasAny(normalized, ["ia", "chatbot", "automatización", "automatizacion"])) {
    return [
      { id: "ai-use-case", label: "Qué caso de IA priorizar", prompt: "¿Qué caso de IA priorizarías primero para mi negocio?" },
      { id: "ai-scope", label: "Cómo se integraría", prompt: "¿Cómo integrarías IA o automatización dentro de la web sin complicarla de más?" },
      { id: "ai-quote", label: "Cómo pedirlo", prompt: "¿Cómo debería pedir IA o automatización dentro de una propuesta?" }
    ];
  }

  return input.context.quickActions.slice(0, 3);
}

function buildReplyCtas(input: AssistantServiceInput): AssistantCta[] {
  const normalized = input.message.toLowerCase();

  if (hasAny(normalized, ["precio", "presupuesto", "propuesta", "briefing"])) {
    return input.context.ctas.filter((item) => item.id === "quote" || item.id === "book").slice(0, 2);
  }

  if (hasAny(normalized, ["catálogo", "catalogo", "demo", "modelos"])) {
    return input.context.ctas.filter((item) => item.id === "catalog" || item.id === "quote").slice(0, 2);
  }

  return input.context.ctas.slice(0, 3);
}

class OpenAiFallbackService implements AssistantService {
  async reply(input: AssistantServiceInput): Promise<AssistantReply> {
    const response = await fetch(aiAssistantRuntimeConfig.apiUrl, {
      method: "POST",
      headers: {
        "Content-Type": "application/json"
      },
      body: JSON.stringify(input)
    });

    if (response.status === 503) {
      throw new Error("assistant_openai_not_configured");
    }

    if (!response.ok) {
      throw new Error("assistant_api_error");
    }

    return (await response.json()) as AssistantReply;
  }
}

class HybridAssistantService implements AssistantService {
  private readonly openAiFallback = new OpenAiFallbackService();

  async reply(input: AssistantServiceInput): Promise<AssistantReply> {
    const structured = routeStructuredConversation(input);

    if (structured.handled && structured.reply) {
      await new Promise((resolve) => {
        setTimeout(resolve, 420);
      });

      return {
        ...structured.reply,
        qualificationDelta: {
          ...structured.qualificationDelta,
          ...structured.reply.qualificationDelta
        }
      };
    }

    try {
      const reply = await this.openAiFallback.reply(input);

      return {
        ...reply,
        qualificationDelta: reply.qualificationDelta ?? structured.qualificationDelta
      };
    } catch {
      const content = buildIntentReply(input, structured.qualificationDelta);

      await new Promise((resolve) => {
        setTimeout(resolve, 420);
      });

      return {
        content,
        ctas: buildReplyCtas(input),
        quickActions: buildReplyQuickActions(input),
        qualificationDelta: structured.qualificationDelta,
        flow: structured.reply?.flow ?? undefined
      };
    }
  }
}

export function createAssistantService() {
  return new HybridAssistantService();
}
