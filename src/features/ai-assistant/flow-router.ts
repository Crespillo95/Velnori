import { composeCommercialOffer } from "@/features/ai-assistant/pricing-copy";
import { extractLeadQualification } from "@/features/ai-assistant/qualification";
import type {
  AssistantCta,
  AssistantFlowId,
  AssistantFlowState,
  AssistantPageContext,
  AssistantQuickAction,
  AssistantReply,
  AssistantServiceInput,
  LeadQualification
} from "@/features/ai-assistant/types";

type FlowAnswerKey =
  | "businessType"
  | "primaryGoal"
  | "scope"
  | "brandSupport"
  | "projectType"
  | "pace"
  | "extras"
  | "aiAudience"
  | "aiUseCase"
  | "aiGoal"
  | "customNeed"
  | "style";

type FlowOption = {
  label: string;
  prompt: string;
  value: string;
};

type FlowStepDefinition = {
  id: string;
  question: string;
  answerKey: FlowAnswerKey;
  options: FlowOption[];
};

type FlowDefinition = {
  id: AssistantFlowId;
  title: string;
  entryAction: {
    label: string;
    prompt: string;
  };
  steps: FlowStepDefinition[];
  buildRecommendation: (input: {
    context: AssistantPageContext;
    qualification: LeadQualification;
    answers: Record<string, string>;
  }) => AssistantReply;
};

type StructuredRouterResult = {
  handled: boolean;
  qualificationDelta: Partial<LeadQualification>;
  reply?: AssistantReply;
};

function cta(id: string, label: string, href: string, tone: AssistantCta["tone"]): AssistantCta {
  return { id, label, href, tone };
}

function action(flowId: AssistantFlowId, step: FlowStepDefinition, option: FlowOption): AssistantQuickAction {
  return {
    id: `${flowId}-${step.id}-${option.value}`,
    label: option.label,
    prompt: option.prompt,
    flow: {
      id: flowId,
      step: step.id,
      answerKey: step.answerKey,
      answerValue: option.value
    }
  };
}

function hasAny(message: string, keywords: string[]) {
  return keywords.some((keyword) => message.includes(keyword));
}

function createFlow(id: AssistantFlowId, step: string, answers: Record<string, string> = {}): AssistantFlowState {
  return { id, step, answers };
}

function getNextActionForContext(context: AssistantPageContext) {
  if (context.id === "catalog" || context.id === "catalog-sector" || context.id === "demo-detail") {
    return cta("catalog", "Ver catálogo", "/catalogo", "secondary");
  }

  if (context.id === "contact") {
    return cta("contact", "Abrir contacto", "/contact", "secondary");
  }

  return cta("quote", "Pedir propuesta", "/quote", "primary");
}

const flowDefinitions: Record<AssistantFlowId, FlowDefinition> = {
  "website-recommendation": {
    id: "website-recommendation",
    title: "Recomendación de web",
    entryAction: {
      label: "Qué web necesito",
      prompt: "Quiero saber qué tipo de web necesito"
    },
    steps: [
      {
        id: "businessType",
        question: "Perfecto. ¿Qué tipo de negocio tienes?",
        answerKey: "businessType",
        options: [
          { label: "Servicios / consultoría", prompt: "Mi negocio es de servicios o consultoría", value: "marca personal / servicio experto" },
          { label: "Restaurante / hospitality", prompt: "Mi negocio es un restaurante u hospitality", value: "restauración" },
          { label: "Estudio / portfolio", prompt: "Mi negocio es un estudio o portfolio", value: "estudio creativo" },
          { label: "Tienda / e-commerce", prompt: "Mi negocio es una tienda o e-commerce", value: "venta de productos" }
        ]
      },
      {
        id: "primaryGoal",
        question: "Entendido. ¿Tu objetivo principal es captar leads, vender, mostrar portfolio o conseguir reservas?",
        answerKey: "primaryGoal",
        options: [
          { label: "Captar leads", prompt: "Mi objetivo es captar leads", value: "captación de leads" },
          { label: "Vender online", prompt: "Mi objetivo es vender online", value: "venta directa" },
          { label: "Mostrar portfolio", prompt: "Mi objetivo es mostrar portfolio", value: "mostrar trabajos con credibilidad" },
          { label: "Conseguir reservas", prompt: "Mi objetivo es conseguir reservas", value: "reservas o citas" }
        ]
      },
      {
        id: "scope",
        question: "Último punto: ¿qué formato necesitas ahora mismo?",
        answerKey: "scope",
        options: [
          { label: "Una landing clara", prompt: "Necesito una landing clara", value: "landing" },
          { label: "Web corporativa", prompt: "Necesito una web corporativa", value: "corporativa" },
          { label: "Catálogo / venta", prompt: "Necesito catálogo o venta", value: "catalogo" },
          { label: "Algo a medida", prompt: "Necesito algo a medida", value: "custom" }
        ]
      }
    ],
    buildRecommendation: ({ context, qualification, answers }) => {
      const goal = answers.primaryGoal ?? qualification.primaryGoal;
      const scope = answers.scope;
      let recommendation = "una web corporativa premium orientada a captación";
      let reason = "priorizando estructura clara de servicios, prueba social y una CTA nítida";
      let setup = "La parte inicial podría estar aproximadamente entre 400 y 700 €";
      let monthly = "Después, si quieres mantenimiento y soporte, la mensualidad podría moverse entre 25 y 45 € al mes";
      let monthlyIncludes = "Esa cuota puede incluir soporte técnico básico y pequeños cambios";

      if (goal === "venta directa" || scope === "catalogo") {
        recommendation = "una web comercial con catálogo o e-commerce";
        reason = "porque aquí el peso está en producto, confianza y conversión";
        setup = "La parte inicial podría estar aproximadamente entre 900 y 1.500 €";
        monthly = "Después, si quieres mantenimiento y evolución, la mensualidad podría moverse entre 75 y 150 € al mes";
        monthlyIncludes = "Esa cuota puede incluir soporte, pequeños ajustes y mejoras continuas";
      } else if (goal === "mostrar trabajos con credibilidad") {
        recommendation = "una web editorial o portfolio premium";
        reason = "porque necesitas percepción, narrativa y selección visual";
        setup = "La parte inicial podría estar aproximadamente entre 700 y 1.200 €";
        monthly = "Después, si quieres mantenimiento y soporte, la mensualidad podría moverse entre 45 y 75 € al mes";
        monthlyIncludes = "Esa cuota puede incluir soporte técnico, pequeños ajustes y evolución ligera";
      } else if (goal === "reservas o citas") {
        recommendation = "una web enfocada a reservas o captación cualificada";
        reason = "porque el flujo principal es mover al usuario hacia agenda o contacto";
        setup = "La parte inicial podría estar aproximadamente entre 700 y 1.200 €";
        monthly = "Después, si quieres seguimiento y mejoras, la mensualidad podría moverse entre 45 y 75 € al mes";
        monthlyIncludes = "Esa cuota puede incluir soporte, pequeños ajustes y mejoras sobre el flujo comercial";
      } else if (scope === "landing") {
        recommendation = "una landing enfocada a captación";
        reason = "si quieres salir rápido con un mensaje y CTA muy directos";
        setup = "La parte inicial podría estar aproximadamente entre 250 y 400 €";
        monthly = "Después, si quieres mantenimiento ligero, la mensualidad podría moverse entre 25 y 45 € al mes";
        monthlyIncludes = "Esa cuota puede incluir soporte técnico básico y pequeños cambios";
      }

      return {
        content: composeCommercialOffer({
          fit: `Por lo que cuentas, te encaja ${recommendation}, ${reason}`,
          setup,
          monthly,
          monthlyIncludes,
          nextStep: "Si quieres, te afino el rango"
        }),
        ctas: [getNextActionForContext(context)],
        quickActions: [
          {
            id: "website-price",
            label: "Precio orientativo",
            prompt: "Quiero una estimación de precio",
            flow: { id: "pricing-guidance", step: "start" }
          }
        ],
        nextFlow: null,
        flow: { id: "website-recommendation", step: "recommendation", source: "structured" }
      };
    }
  },
  "pricing-guidance": {
    id: "pricing-guidance",
    title: "Precio orientativo",
    entryAction: {
      label: "Precio orientativo",
      prompt: "Quiero una estimación de precio"
    },
    steps: [
      {
        id: "projectType",
        question: "Claro. ¿Qué tipo de proyecto estás valorando?",
        answerKey: "projectType",
        options: [
          { label: "Landing", prompt: "Estoy valorando una landing", value: "landing" },
          { label: "Web corporativa", prompt: "Estoy valorando una web corporativa", value: "corporativa" },
          { label: "Catálogo / e-commerce", prompt: "Estoy valorando catálogo o e-commerce", value: "catalogo" },
          { label: "Proyecto a medida", prompt: "Estoy valorando un proyecto a medida", value: "custom" }
        ]
      },
      {
        id: "pace",
        question: "¿Buscas una solución contenida, algo más estratégico o una salida por fases?",
        answerKey: "pace",
        options: [
          { label: "Más rápida", prompt: "Busco una solución más rápida", value: "rapida" },
          { label: "Más estratégica", prompt: "Busco una solución más estratégica", value: "estrategica" },
          { label: "Por fases", prompt: "Prefiero hacerlo por fases", value: "fases" }
        ]
      },
      {
        id: "extras",
        question: "¿Necesitas además copy, mantenimiento o IA?",
        answerKey: "extras",
        options: [
          { label: "Solo web", prompt: "Solo necesito la web", value: "solo-web" },
          { label: "Web + soporte", prompt: "Necesito web y soporte", value: "web-soporte" },
          { label: "Web + IA", prompt: "Necesito web con IA", value: "web-ia" }
        ]
      }
    ],
    buildRecommendation: ({ context, answers }) => {
      const projectType = answers.projectType;
      const pace = answers.pace;
      const extras = answers.extras;
      let recommendation = "una landing clara y bien acotada";
      let setup = "La parte inicial podría estar aproximadamente entre 250 y 400 €";
      let monthly = "Después, si quieres mantenimiento, la mensualidad podría moverse entre 25 y 45 € al mes";
      let monthlyIncludes = "Esa cuota puede incluir soporte técnico básico y pequeños cambios";

      if (projectType === "corporativa") {
        recommendation = pace === "estrategica" ? "una web de negocio más cuidada y orientada a captar clientes" : "una web de negocio sencilla y bien resuelta";
        setup = pace === "estrategica"
          ? "La parte inicial podría estar aproximadamente entre 700 y 1.200 €"
          : "La parte inicial podría estar aproximadamente entre 400 y 700 €";
        monthly = pace === "estrategica"
          ? "Después, si quieres soporte y evolución, la mensualidad podría moverse entre 45 y 75 € al mes"
          : "Después, si quieres mantenimiento, la mensualidad podría moverse entre 25 y 45 € al mes";
        monthlyIncludes = pace === "estrategica"
          ? "Esa cuota puede incluir soporte, pequeños ajustes y mejoras continuas"
          : "Esa cuota puede incluir soporte técnico básico y pequeños cambios";
      } else if (projectType === "catalogo") {
        recommendation = "una web comercial con catálogo o una estructura de servicios más completa";
        setup = "La parte inicial podría estar aproximadamente entre 900 y 1.500 €";
        monthly = "Después, si quieres mantenimiento y evolución, la mensualidad podría moverse entre 75 y 150 € al mes";
        monthlyIncludes = "Esa cuota puede incluir soporte, pequeños ajustes y mejoras continuas";
      } else if (projectType === "custom") {
        recommendation = "un proyecto web a medida";
        setup = "La parte inicial podría partir desde 1.200 €";
        monthly = "Después, si quieres soporte y evolución continua, la mensualidad podría moverse entre 75 y 150 € al mes";
        monthlyIncludes = "Esa cuota puede incluir soporte, pequeños ajustes y evolución continua";
      }

      if (extras === "web-ia") {
        if (projectType === "custom") {
          recommendation = "un proyecto a medida con una capa de IA más personalizada";
          setup = "La parte inicial podría partir desde 1.500 €";
          monthly = "Después, si quieres mantenimiento y mejora continua, la mensualidad podría moverse entre 90 y 180 € al mes";
          monthlyIncludes = "Esa cuota puede incluir ajustes del flujo, soporte y mejoras continuas";
        } else if (projectType === "catalogo") {
          recommendation = "una web comercial con catálogo y un asistente de IA guiado";
          setup = "La parte inicial podría estar aproximadamente entre 1.200 y 2.100 €";
          monthly = "Después, si quieres seguimiento y optimización, la mensualidad podría moverse entre 90 y 180 € al mes";
          monthlyIncludes = "Esa cuota puede incluir seguimiento del asistente, ajustes del flujo y soporte";
        } else if (projectType === "corporativa" && pace === "estrategica") {
          recommendation = "una web de negocio cuidada con un asistente de IA básico";
          setup = "La parte inicial podría estar aproximadamente entre 800 y 1.450 €";
          monthly = "Después, si quieres seguimiento y pequeños ajustes, la mensualidad podría moverse entre 40 y 90 € al mes";
          monthlyIncludes = "Esa cuota puede incluir seguimiento del asistente, pequeños ajustes y soporte";
        } else if (projectType === "corporativa") {
          recommendation = "una web de negocio con un chat de IA básico";
          setup = "La parte inicial podría estar aproximadamente entre 500 y 950 €";
          monthly = "Después, si quieres seguimiento y mejoras, la mensualidad podría moverse entre 20 y 50 € al mes";
          monthlyIncludes = "Esa cuota puede incluir ajustes pequeños y seguimiento del asistente";
        } else {
          recommendation = "una landing con un chat de IA básico";
          setup = "La parte inicial podría estar aproximadamente entre 350 y 650 €";
          monthly = "Después, si quieres seguimiento y mejoras, la mensualidad podría moverse entre 20 y 50 € al mes";
          monthlyIncludes = "Esa cuota puede incluir ajustes pequeños y soporte técnico básico";
        }
      } else if (extras === "web-soporte") {
        if (projectType === "landing") {
          monthly = "Después, si quieres mantenimiento, la mensualidad podría moverse entre 25 y 45 € al mes";
          monthlyIncludes = "Esa cuota puede incluir soporte técnico básico y pequeños cambios";
        } else if (projectType === "catalogo" || projectType === "custom" || pace === "estrategica") {
          monthly = "Después, si quieres soporte activo y evolución, la mensualidad podría moverse entre 75 y 150 € al mes";
          monthlyIncludes = "Esa cuota puede incluir soporte, pequeños ajustes y mejoras continuas";
        } else {
          monthly = "Después, si quieres mantenimiento y soporte, la mensualidad podría moverse entre 45 y 75 € al mes";
          monthlyIncludes = "Esa cuota puede incluir mantenimiento, soporte técnico y pequeños cambios";
        }
      }

      return {
        content: composeCommercialOffer({
          fit: `Por lo que cuentas, te encaja ${recommendation}`,
          setup,
          monthly,
          monthlyIncludes,
          nextStep: "Si quieres, te afino el rango"
        }),
        ctas: [cta("quote", "Pedir propuesta", "/quote", "primary")],
        quickActions: [
          {
            id: "pricing-fit",
            label: "Qué solución encaja",
            prompt: "Quiero saber qué solución encaja con mi negocio",
            flow: { id: "website-recommendation", step: "start" }
          }
        ],
        nextFlow: null,
        flow: { id: "pricing-guidance", step: "recommendation", source: "structured" }
      };
    }
  },
  "ai-automation": {
    id: "ai-automation",
    title: "Automatización con IA",
    entryAction: {
      label: "Automatización con IA",
      prompt: "Quiero automatizar con IA"
    },
    steps: [
      {
        id: "aiAudience",
        question: "¿La IA la quieres para visitantes de la web o para operativa interna?",
        answerKey: "aiAudience",
        options: [
          { label: "Visitantes de la web", prompt: "La quiero para visitantes de la web", value: "visitantes" },
          { label: "Operativa interna", prompt: "La quiero para operativa interna", value: "interna" }
        ]
      },
      {
        id: "aiUseCase",
        question: "¿Qué te interesa más: chat, filtro de leads, FAQs, reservas o automatización de procesos?",
        answerKey: "aiUseCase",
        options: [
          { label: "Chat / atención", prompt: "Me interesa chat o atención", value: "chat" },
          { label: "Filtro de leads", prompt: "Me interesa filtro de leads", value: "leads" },
          { label: "FAQs / soporte", prompt: "Me interesan FAQs o soporte", value: "faqs" },
          { label: "Reservas / procesos", prompt: "Me interesan reservas o procesos", value: "procesos" }
        ]
      },
      {
        id: "aiGoal",
        question: "¿Tu prioridad es ahorrar tiempo, mejorar conversión o filtrar mejor las oportunidades?",
        answerKey: "aiGoal",
        options: [
          { label: "Ahorrar tiempo", prompt: "Mi prioridad es ahorrar tiempo", value: "tiempo" },
          { label: "Mejorar conversión", prompt: "Mi prioridad es mejorar conversión", value: "conversion" },
          { label: "Filtrar leads", prompt: "Mi prioridad es filtrar leads", value: "filtro" }
        ]
      }
    ],
    buildRecommendation: ({ context, answers }) => {
      const audience = answers.aiAudience;
      const useCase = answers.aiUseCase;
      const goal = answers.aiGoal;
      let recommendation = "una automatización de captación y filtro inicial de leads";
      let setup = "La configuración inicial podría estar aproximadamente entre 200 y 400 €";
      let monthly = "Después, si quieres seguimiento y mejoras, la parte mensual podría moverse entre 40 y 90 € al mes";
      let monthlyIncludes = "Esa cuota puede incluir ajustes del flujo, mejora de mensajes y seguimiento del asistente";

      if (audience === "interna" && useCase === "procesos") {
        recommendation = "una automatización interna conectada a procesos o CRM";
        setup = "La configuración inicial podría partir desde 500 € y moverse hasta 900 € según alcance";
        monthly = "Después, si quieres soporte y optimización, la parte mensual podría partir desde 180 € al mes";
        monthlyIncludes = "Esa cuota puede incluir monitorización, soporte y pequeñas mejoras de la automatización";
      } else if (useCase === "chat" || useCase === "faqs") {
        recommendation = "un chat guiado para atención inicial, FAQs y cualificación";
        setup = useCase === "faqs"
          ? "La configuración inicial podría estar aproximadamente entre 150 y 300 €"
          : "La configuración inicial podría estar aproximadamente entre 100 y 250 €";
        monthly =
          useCase === "faqs"
            ? "Después, si quieres seguimiento y pequeños cambios, la parte mensual podría moverse entre 20 y 50 € al mes"
            : goal === "conversion" || goal === "filtro"
              ? "Después, si quieres ir afinando el flujo y la cualificación, la parte mensual podría moverse entre 40 y 90 € al mes"
              : "Después, si quieres seguimiento y pequeños ajustes, la parte mensual podría moverse entre 20 y 50 € al mes";
        monthlyIncludes =
          useCase === "faqs"
            ? "Esa cuota puede incluir revisión del asistente, pequeños cambios y soporte"
            : goal === "conversion" || goal === "filtro"
              ? "Esa cuota puede incluir ajustes del flujo, mejora de la cualificación y seguimiento"
              : "Esa cuota puede incluir ajustes pequeños y seguimiento del asistente";
      } else if (useCase === "leads") {
        recommendation = "un sistema guiado de cualificación y filtro inicial de leads";
        setup = "La configuración inicial podría estar aproximadamente entre 200 y 400 €";
        monthly =
          goal === "conversion" || goal === "filtro"
            ? "Después, si quieres seguir optimizando la cualificación, la parte mensual podría moverse entre 90 y 180 € al mes"
            : "Después, si quieres mantenerlo afinado, la parte mensual podría moverse entre 40 y 90 € al mes";
        monthlyIncludes =
          goal === "conversion" || goal === "filtro"
            ? "Esa cuota puede incluir optimización de mensajes, revisión de la cualificación y mejoras continuas"
            : "Esa cuota puede incluir ajustes del flujo y seguimiento del asistente";
      }

      return {
        content: composeCommercialOffer({
          fit: `Por lo que cuentas, te encaja ${recommendation}`,
          setup,
          monthly,
          monthlyIncludes,
          nextStep: "Si quieres, te digo qué versión encaja mejor"
        }),
        ctas: [cta("book", "Solicitar llamada", "/book", "secondary")],
        quickActions: [
          {
            id: "ai-custom",
            label: "Proyecto a medida",
            prompt: "Quiero un proyecto a medida",
            flow: { id: "custom-project", step: "start" }
          }
        ],
        nextFlow: null,
        flow: { id: "ai-automation", step: "recommendation", source: "structured" }
      };
    }
  },
  "custom-project": {
    id: "custom-project",
    title: "Proyecto a medida",
    entryAction: {
      label: "Proyecto a medida",
      prompt: "Quiero un proyecto a medida"
    },
    steps: [
      {
        id: "businessType",
        question: "Perfecto. ¿Qué hace tu negocio?",
        answerKey: "businessType",
        options: [
          { label: "Servicios / consultoría", prompt: "Mi negocio es de servicios o consultoría", value: "marca personal / servicio experto" },
          { label: "Producto / tienda", prompt: "Mi negocio es producto o tienda", value: "venta de productos" },
          { label: "Estudio / portfolio", prompt: "Mi negocio es un estudio o portfolio", value: "estudio creativo" },
          { label: "Otro caso", prompt: "Es otro caso de negocio", value: "otro" }
        ]
      },
      {
        id: "customNeed",
        question: "¿Qué es lo que lo hace más a medida?",
        answerKey: "customNeed",
        options: [
          { label: "Integraciones / CRM", prompt: "Necesito integraciones o CRM", value: "integraciones" },
          { label: "Área privada / lógica", prompt: "Necesito área privada o lógica avanzada", value: "logica" },
          { label: "Automatización / IA", prompt: "Necesito automatización o IA", value: "ia" },
          { label: "Flujo comercial complejo", prompt: "Necesito un flujo comercial complejo", value: "flujo" }
        ]
      },
      {
        id: "pace",
        question: "¿Qué expectativa de plazo tienes?",
        answerKey: "pace",
        options: [
          { label: "Urgente", prompt: "Lo necesito urgente", value: "urgente" },
          { label: "Próximo trimestre", prompt: "Lo necesito en el próximo trimestre", value: "trimestre" },
          { label: "Por fases", prompt: "Prefiero hacerlo por fases", value: "fases" }
        ]
      }
    ],
    buildRecommendation: ({ context, answers, qualification }) => {
      const scope = answers.customNeed;
      const businessType = answers.businessType ?? qualification.businessType ?? "tu negocio";
      const recommendation =
        scope === "ia"
          ? `un proyecto a medida con automatización o IA para ${businessType}`
          : `un proyecto a medida para ${businessType}`;
      const setup =
        scope === "ia"
          ? "La parte inicial podría partir desde 900 € si la parte principal es la automatización, o desde 1.200 € si ya entra una capa web más completa"
          : "La parte inicial podría partir desde 1.200 € según alcance";
      const monthly =
        scope === "ia"
          ? "Después, si quieres soporte y mejora continua, la mensualidad podría moverse entre 90 y 180 € al mes"
          : "Después, si quieres soporte y evolución continua, la mensualidad podría moverse entre 75 y 150 € al mes";
      const monthlyIncludes =
        scope === "ia"
          ? "Esa cuota puede incluir ajustes del flujo, soporte y mejoras continuas"
          : "Esa cuota puede incluir soporte, pequeños ajustes y mejoras continuas";
      return {
        content: composeCommercialOffer({
          fit: `Por lo que cuentas, te encaja ${recommendation}`,
          setup,
          monthly,
          monthlyIncludes,
          nextStep: "Si quieres, te preparo una orientación más exacta"
        }),
        ctas: [cta("quote", "Pedir propuesta", "/quote", "primary")],
        quickActions: [
          {
            id: "custom-call",
            label: "Hablar del proyecto",
            prompt: "Prefiero hablar del proyecto",
            flow: { id: "custom-project", step: "start" }
          }
        ],
        nextFlow: null,
        flow: { id: "custom-project", step: "recommendation", source: "structured" }
      };
    }
  },
  "catalog-guidance": {
    id: "catalog-guidance",
    title: "Guía de catálogo",
    entryAction: {
      label: "Guía de catálogo",
      prompt: "Quiero una guía de catálogo o demos"
    },
    steps: [
      {
        id: "businessType",
        question: "¿En qué sector estás?",
        answerKey: "businessType",
        options: [
          { label: "Restauración", prompt: "Estoy en restauración", value: "restauración" },
          { label: "Salud / clínica", prompt: "Estoy en salud o clínica", value: "salud" },
          { label: "Estudio / portfolio", prompt: "Estoy en estudio o portfolio", value: "estudio creativo" },
          { label: "Producto / tienda", prompt: "Estoy en producto o tienda", value: "venta de productos" }
        ]
      },
      {
        id: "style",
        question: "¿Qué dirección visual buscas?",
        answerKey: "style",
        options: [
          { label: "Premium", prompt: "Busco un estilo premium", value: "premium" },
          { label: "Minimal", prompt: "Busco un estilo minimal", value: "minimal" },
          { label: "Editorial", prompt: "Busco un estilo editorial", value: "editorial" },
          { label: "Bold", prompt: "Busco un estilo bold", value: "bold" }
        ]
      },
      {
        id: "pace",
        question: "¿Necesitas una salida rápida o una dirección más estratégica?",
        answerKey: "pace",
        options: [
          { label: "Más rápida", prompt: "Necesito una salida rápida", value: "rapida" },
          { label: "Más estratégica", prompt: "Necesito una dirección más estratégica", value: "estrategica" }
        ]
      }
    ],
    buildRecommendation: ({ context, answers }) => {
      const style = answers.style ?? "premium";
      const businessType = answers.businessType ?? "ese sector";
      return {
        content: `Para ${businessType}, yo miraría una dirección ${style} y la adaptaría a tu objetivo comercial. El catálogo sirve mejor como referencia estratégica que como plantilla cerrada.`,
        ctas: [cta("catalog", "Ver catálogo", "/catalogo", "secondary")],
        quickActions: [
          {
            id: "catalog-compare",
            label: "Comparar opciones",
            prompt: "Quiero comparar opciones",
            flow: { id: "catalog-guidance", step: "start" }
          }
        ],
        nextFlow: null,
        flow: { id: "catalog-guidance", step: "recommendation", source: "structured" }
      };
    }
  }
};

function getEntryFlowIdsForContext(context: AssistantPageContext): AssistantFlowId[] {
  if (context.id === "catalog" || context.id === "catalog-sector" || context.id === "demo-detail") {
    return ["catalog-guidance", "website-recommendation", "pricing-guidance", "custom-project"];
  }

  if (context.id === "contact" || context.id === "quote" || context.id === "book") {
    return ["custom-project", "pricing-guidance", "website-recommendation", "ai-automation"];
  }

  if (context.id === "service-detail" || context.id === "services") {
    return ["website-recommendation", "pricing-guidance", "custom-project", "ai-automation"];
  }

  return ["website-recommendation", "pricing-guidance", "ai-automation", "custom-project"];
}

export function buildWelcomeReply(context: AssistantPageContext): AssistantReply {
  const entryActions = getEntryFlowIdsForContext(context).map((flowId) => {
    const definition = flowDefinitions[flowId];

    return {
      id: `entry-${definition.id}`,
      label: definition.entryAction.label,
      prompt: definition.entryAction.prompt,
      flow: {
        id: definition.id,
        step: "start"
      }
    } satisfies AssistantQuickAction;
  });

  const websiteForBusinessEntry: AssistantQuickAction = {
    id: "entry-website-business",
    label: "Web para mi negocio",
    prompt: "Quiero una web para mi negocio",
    flow: {
      id: "website-recommendation",
      step: "start"
    }
  };

  const dedupedEntries = entryActions.some((action) => action.label === websiteForBusinessEntry.label)
    ? entryActions
    : [entryActions[0], websiteForBusinessEntry, ...entryActions.slice(1)];

  return {
    content: "Podemos ayudarte a encontrar la mejor opción. Cuéntanos qué necesitas o elige una opción.",
    quickActions: dedupedEntries.slice(0, 5)
  };
}

function detectFlowFromMessage(message: string, context: AssistantPageContext): AssistantFlowId | null {
  const normalized = message.toLowerCase();

  if (hasAny(normalized, ["precio", "presupuesto", "cuánto", "cuanto", "coste"])) {
    return "pricing-guidance";
  }

  if (hasAny(normalized, ["ia", "chatbot", "automatización", "automatizacion", "faq", "lead"])) {
    return "ai-automation";
  }

  if (hasAny(normalized, ["a medida", "custom", "integración", "integracion", "crm", "área privada", "area privada"])) {
    return "custom-project";
  }

  if (
    context.id === "catalog" ||
    context.id === "catalog-sector" ||
    context.id === "demo-detail" ||
    hasAny(normalized, ["catálogo", "catalogo", "demo", "referencia", "estilo"])
  ) {
    return "catalog-guidance";
  }

  if (hasAny(normalized, ["qué web", "que web", "qué tipo", "que tipo", "qué necesito", "que necesito", "mi negocio"])) {
    return "website-recommendation";
  }

  return null;
}

function inferAnswerFromQualification(step: FlowStepDefinition, qualification: LeadQualification) {
  if (step.answerKey === "businessType" && qualification.businessType) {
    return qualification.businessType;
  }

  if (step.answerKey === "primaryGoal" && qualification.primaryGoal) {
    return qualification.primaryGoal;
  }

  if (step.answerKey === "pace" && qualification.timeline) {
    return qualification.timeline;
  }

  return null;
}

function inferAnswerFromText(step: FlowStepDefinition, message: string) {
  const normalized = message.toLowerCase();
  const matched = step.options.find((option) => hasAny(normalized, option.prompt.toLowerCase().split(/\s+/)));

  if (matched) {
    return matched.value;
  }

  if (step.answerKey === "style") {
    if (hasAny(normalized, ["premium", "luxury", "elegante"])) {
      return "premium";
    }

    if (hasAny(normalized, ["minimal", "minimalista", "limpio"])) {
      return "minimal";
    }

    if (hasAny(normalized, ["editorial", "revista"])) {
      return "editorial";
    }
  }

  return null;
}

function buildQuestionReply(definition: FlowDefinition, stepIndex: number, answers: Record<string, string>): AssistantReply {
  const step = definition.steps[stepIndex];

  return {
    content: step.question,
    quickActions: step.options.map((option) => action(definition.id, step, option)),
    nextFlow: createFlow(definition.id, step.id, answers),
    flow: { id: definition.id, step: step.id, source: "structured" }
  };
}

function startFlow(flowId: AssistantFlowId, qualification: LeadQualification, context: AssistantPageContext) {
  const definition = flowDefinitions[flowId];
  const firstStepIndex = definition.steps.findIndex((step) => !inferAnswerFromQualification(step, qualification));

  if (firstStepIndex === -1) {
    return definition.buildRecommendation({
      context,
      qualification,
      answers: definition.steps.reduce<Record<string, string>>((acc, step) => {
        const answer = inferAnswerFromQualification(step, qualification);

        if (answer) {
          acc[step.answerKey] = answer;
        }

        return acc;
      }, {})
    });
  }

  const answers = definition.steps.slice(0, firstStepIndex).reduce<Record<string, string>>((acc, step) => {
    const answer = inferAnswerFromQualification(step, qualification);

    if (answer) {
      acc[step.answerKey] = answer;
    }

    return acc;
  }, {});

  return buildQuestionReply(definition, firstStepIndex, answers);
}

function continueFlow(input: AssistantServiceInput, qualification: LeadQualification): StructuredRouterResult {
  const activeFlow = input.activeFlow;

  if (!activeFlow) {
    return { handled: false, qualificationDelta: {} };
  }

  const definition = flowDefinitions[activeFlow.id];
  const stepIndex = definition.steps.findIndex((step) => step.id === activeFlow.step);

  if (stepIndex === -1) {
    return { handled: false, qualificationDelta: {} };
  }

  const step = definition.steps[stepIndex];
  let answerValue: string | null = null;

  if (
    input.selectedQuickAction?.flow?.id === activeFlow.id &&
    input.selectedQuickAction.flow.step === step.id &&
    input.selectedQuickAction.flow.answerKey === step.answerKey &&
    input.selectedQuickAction.flow.answerValue
  ) {
    answerValue = input.selectedQuickAction.flow.answerValue;
  }

  if (!answerValue) {
    answerValue = inferAnswerFromQualification(step, qualification) ?? inferAnswerFromText(step, input.message);
  }

  if (!answerValue) {
    const redirectedFlow = detectFlowFromMessage(input.message, input.context);

    if (redirectedFlow && redirectedFlow !== activeFlow.id) {
      return {
        handled: true,
        qualificationDelta: extractLeadQualification(input.message),
        reply: startFlow(redirectedFlow, qualification, input.context)
      };
    }

    return {
      handled: false,
      qualificationDelta: extractLeadQualification(input.message)
    };
  }

  const nextAnswers = {
    ...activeFlow.answers,
    [step.answerKey]: answerValue
  };

  const nextStepIndex = stepIndex + 1;

  if (nextStepIndex >= definition.steps.length) {
    return {
      handled: true,
      qualificationDelta: extractLeadQualification(input.message),
      reply: definition.buildRecommendation({
        context: input.context,
        qualification,
        answers: nextAnswers
      })
    };
  }

  return {
    handled: true,
    qualificationDelta: extractLeadQualification(input.message),
    reply: buildQuestionReply(definition, nextStepIndex, nextAnswers)
  };
}

export function routeStructuredConversation(input: AssistantServiceInput): StructuredRouterResult {
  const qualificationDelta = extractLeadQualification(input.message);
  const qualification = {
    ...input.qualification,
    ...qualificationDelta
  };

  if (input.activeFlow) {
    return continueFlow(input, qualification);
  }

  const selectedFlowId = input.selectedQuickAction?.flow?.step === "start" ? input.selectedQuickAction.flow.id : null;
  const detectedFlow = selectedFlowId ?? detectFlowFromMessage(input.message, input.context);

  if (!detectedFlow) {
    return {
      handled: false,
      qualificationDelta
    };
  }

  return {
    handled: true,
    qualificationDelta,
    reply: startFlow(detectedFlow, qualification, input.context)
  };
}
