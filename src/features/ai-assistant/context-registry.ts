import type { AssistantCta, AssistantPageContext, AssistantPageContextId, AssistantQuickAction } from "@/features/ai-assistant/types";

function cta(id: string, label: string, href: string, tone: AssistantCta["tone"]): AssistantCta {
  return { id, label, href, tone };
}

function quickAction(id: string, label: string, prompt: string): AssistantQuickAction {
  return { id, label, prompt };
}

const sharedCtas = {
  catalog: cta("catalog", "Ver catálogo", "/catalogo", "secondary"),
  contact: cta("contact", "Abrir contacto", "/contact", "ghost"),
  quote: cta("quote", "Pedir propuesta", "/quote", "primary"),
  book: cta("book", "Solicitar llamada", "/book", "secondary")
} as const;

const contexts: AssistantPageContext[] = [
  {
    id: "home",
    label: "Inicio",
    description: "Descubrir encaje, diferenciales y siguiente paso comercial.",
    tone: "Consultivo, claro y orientado a reducir incertidumbre rápido.",
    welcome:
      "Puedo orientarte como si estuviéramos filtrando un proyecto real: tipo de negocio, objetivo comercial, nivel de web y siguiente paso más eficiente.",
    routePatterns: [/^\/$/],
    quickActions: [
      quickAction("home-fit", "Qué tipo de web me encaja", "¿Qué tipo de web encaja mejor para mi negocio?"),
      quickAction("home-price", "Cuánto puede costar", "¿Qué rango de inversión tendría un proyecto como el mío?"),
      quickAction("home-guide", "Guíame por esta página", "Guíame por esta página y dime cómo usarla para decidir."),
      quickAction("home-ai", "También hacéis IA", "¿También ofrecéis IA, chatbots o automatización?")
    ],
    ctas: [sharedCtas.quote, sharedCtas.book, sharedCtas.catalog],
    recommendedServices: ["web corporativa premium", "landing de captación", "web con automatización comercial"],
    qualificationFocus: ["businessType", "primaryGoal", "timeline", "aiInterest"]
  },
  {
    id: "catalog",
    label: "Catálogo",
    description: "Comparar sectores, modelos y detectar la dirección visual más rentable.",
    tone: "Más comparativo y orientado a elegir sin perder tiempo.",
    welcome:
      "Aquí lo útil no es ver todo: es descartar rápido. Si me dices sector, objetivo y nivel de posicionamiento, te acerco al modelo más convincente.",
    routePatterns: [/^\/catalogo$/],
    quickActions: [
      quickAction("catalog-sector", "Qué sector mirar", "¿Qué categoría del catálogo debería revisar primero?"),
      quickAction("catalog-compare", "Comparar opciones", "Compárame dos direcciones posibles para mi negocio."),
      quickAction("catalog-price", "Precio orientativo", "Si elijo una línea del catálogo, ¿qué inversión suele tener?"),
      quickAction("catalog-quote", "Puedo pedir algo a medida", "Si no encajo exactamente en el catálogo, ¿podéis hacer algo a medida?")
    ],
    ctas: [sharedCtas.quote, sharedCtas.book, sharedCtas.contact],
    recommendedServices: ["catálogo sectorial", "demo personalizada", "web premium a medida"],
    qualificationFocus: ["businessType", "primaryGoal", "designStyle", "budgetSensitivity"]
  },
  {
    id: "catalog-sector",
    label: "Catálogo por sector",
    description: "Aterrizar el catálogo a un caso de negocio concreto.",
    tone: "Más específico, con lenguaje de encaje y selección.",
    welcome:
      "Ya estás en una vista más concreta. Puedo ayudarte a validar si este sector realmente encaja contigo o si conviene moverse a una dirección más personalizada.",
    routePatterns: [/^\/catalogo\/[^/]+$/],
    quickActions: [
      quickAction("sector-fit", "Este sector me conviene", "¿Cómo sé si este sector del catálogo es el correcto para mi negocio?"),
      quickAction("sector-included", "Qué incluye", "¿Qué suele incluir una solución de este tipo?"),
      quickAction("sector-convert", "Cómo convertir mejor", "¿Qué habría que priorizar aquí para convertir mejor?"),
      quickAction("sector-custom", "Necesito una versión custom", "Necesito algo más personalizado que este modelo. ¿Cómo lo enfocarías?")
    ],
    ctas: [sharedCtas.quote, sharedCtas.book, sharedCtas.catalog],
    recommendedServices: ["adaptación de demo sectorial", "web con storytelling comercial"],
    qualificationFocus: ["primaryGoal", "desiredPages", "timeline"]
  },
  {
    id: "services",
    label: "Servicios",
    description: "Aclarar cuál es la línea de servicio adecuada.",
    tone: "Diagnóstico de encaje y priorización.",
    welcome:
      "En servicios lo importante es no sobredimensionar el proyecto. Puedo ayudarte a elegir entre una web premium, una solución más conectada o un sistema más a medida.",
    routePatterns: [/^\/services$/],
    quickActions: [
      quickAction("services-fit", "Qué servicio elegir", "¿Qué servicio recomendarías según mi negocio y objetivo?"),
      quickAction("services-process", "Cómo trabajáis", "¿Cómo sería el proceso si empezamos?"),
      quickAction("services-timeline", "Cuánto tardaría", "¿Qué plazos son realistas para un proyecto así?"),
      quickAction("services-cta", "Cuál es el siguiente paso", "¿Qué siguiente paso me conviene más: contacto, llamada o propuesta?")
    ],
    ctas: [sharedCtas.quote, sharedCtas.book, sharedCtas.contact],
    recommendedServices: ["diagnóstico comercial", "web premium", "automatización comercial"],
    qualificationFocus: ["businessType", "primaryGoal", "timeline", "budgetSensitivity"]
  },
  {
    id: "service-detail",
    label: "Detalle de servicio",
    description: "Resolver alcance, encaje y objeciones de una oferta concreta.",
    tone: "Más persuasivo y centrado en bajar fricción antes de convertir.",
    welcome:
      "Si estás evaluando un servicio concreto, puedo resumirte qué resuelve, para quién encaja, qué dudas suelen aparecer y cuándo conviene pasar a propuesta.",
    routePatterns: [/^\/services\/[^/]+$/],
    quickActions: [
      quickAction("service-included", "Qué incluye aquí", "¿Qué incluye exactamente este servicio?"),
      quickAction("service-fit", "Si encaja conmigo", "¿Cómo sé si este servicio encaja con mi negocio?"),
      quickAction("service-price", "Rango de precio", "¿Qué rango de inversión suele tener algo así?"),
      quickAction("service-next-step", "Siguiente paso", "Si me interesa este servicio, ¿qué siguiente paso me conviene?")
    ],
    ctas: [sharedCtas.quote, sharedCtas.book, sharedCtas.catalog],
    recommendedServices: ["servicio detallado", "extensión con IA", "mantenimiento evolutivo"],
    qualificationFocus: ["businessType", "primaryGoal", "desiredPages", "budgetSensitivity"]
  },
  {
    id: "demo-detail",
    label: "Demo",
    description: "Aprovechar una demo para validar dirección visual y comercial.",
    tone: "Visual, comparativo y orientado a decisión.",
    welcome:
      "Una demo sirve para validar dirección, no para copiar sin criterio. Si me cuentas qué te atrae y qué debe resolver, te digo si esta línea te conviene o si hay que moverla.",
    routePatterns: [/^\/demo\/[^/]+$/],
    quickActions: [
      quickAction("demo-style", "Qué estilo transmite", "¿Qué tipo de marca o negocio encaja con esta demo?"),
      quickAction("demo-adapt", "Se puede adaptar", "¿Hasta qué punto se puede adaptar esta demo a mi caso?"),
      quickAction("demo-pages", "Qué páginas pondrías", "¿Qué páginas o secciones pondrías en un proyecto basado en esta demo?"),
      quickAction("demo-quote", "Pasar a propuesta", "Si esta dirección me gusta, ¿cómo pasamos a una propuesta?")
    ],
    ctas: [sharedCtas.quote, sharedCtas.book, sharedCtas.catalog],
    recommendedServices: ["demo adaptada", "sistema de captación premium", "web editorial"],
    qualificationFocus: ["designStyle", "desiredPages", "timeline"]
  },
  {
    id: "quote",
    label: "Propuesta",
    description: "Ayudar a completar un briefing con mejor calidad comercial.",
    tone: "Muy orientado a filtrar y estructurar el caso.",
    welcome:
      "Aquí puedo ayudarte a pulir el briefing antes de enviarlo: qué problema resolver, qué alcance mencionar, qué referencias sí aportan valor y cuándo pedir primero una llamada.",
    routePatterns: [/^\/quote$/],
    quickActions: [
      quickAction("quote-brief", "Qué poner en el briefing", "¿Qué debería contar en el briefing para que la propuesta sea útil?"),
      quickAction("quote-pages", "Qué alcance pedir", "¿Qué alcance o páginas debería pedir para mi caso?"),
      quickAction("quote-budget", "Cómo hablar de presupuesto", "¿Cómo planteo presupuesto o sensibilidad de inversión sin bloquear el proyecto?"),
      quickAction("quote-ai", "Añadir IA o automatización", "Si quiero IA o automatización, ¿cómo lo incluiría en la propuesta?")
    ],
    ctas: [sharedCtas.book, sharedCtas.contact, sharedCtas.catalog],
    recommendedServices: ["briefing bien cualificado", "propuesta con alcance claro", "roadmap por fases"],
    qualificationFocus: ["businessType", "primaryGoal", "desiredPages", "aiInterest"]
  },
  {
    id: "contact",
    label: "Contacto",
    description: "Resolver dudas previas y orientar a la vía más útil.",
    tone: "Rápido, útil y menos formal que propuesta.",
    welcome:
      "Contacto funciona bien para desbloquear dudas y decidir la vía correcta. Si lo que necesitas ya requiere valoración seria, también te diré cuándo conviene ir a propuesta o llamada.",
    routePatterns: [/^\/contact$/],
    quickActions: [
      quickAction("contact-fit", "Qué vía usar", "Con mi caso, ¿me conviene contacto, propuesta o llamada?"),
      quickAction("contact-doubt", "Resolver una objeción", "Tengo dudas sobre encaje, precio o tiempos. ¿Me orientas?"),
      quickAction("contact-ai", "Preguntar por IA", "¿Cómo encajarían IA y automatización en un proyecto como el mío?"),
      quickAction("contact-next", "Qué os tendría que contar", "Si os escribo, ¿qué información es la mínima útil que debería daros?")
    ],
    ctas: [sharedCtas.quote, sharedCtas.book, sharedCtas.catalog],
    recommendedServices: ["primer encaje", "llamada de diagnóstico", "briefing guiado"],
    qualificationFocus: ["businessType", "primaryGoal", "timeline"]
  },
  {
    id: "book",
    label: "Llamada",
    description: "Preparar una llamada útil y mejor cualificada.",
    tone: "Más directo y de preparación a conversación.",
    welcome:
      "Si estás pensando en pedir llamada, puedo ayudarte a llegar con el caso más claro: negocio, objetivo, alcance tentativo y dudas que merece la pena resolver en vivo.",
    routePatterns: [/^\/book$/],
    quickActions: [
      quickAction("book-agenda", "Qué preparar para la llamada", "¿Qué debería preparar antes de solicitar una llamada?"),
      quickAction("book-fit", "Si ya compensa una llamada", "¿Con mi punto actual ya compensa pedir llamada o mejor otro paso?"),
      quickAction("book-objections", "Qué dudas resolver ahí", "¿Qué dudas merece la pena reservar para la llamada?"),
      quickAction("book-timeline", "Urgencia y plazos", "Si tengo un plazo exigente, ¿cómo debería plantearlo?")
    ],
    ctas: [sharedCtas.quote, sharedCtas.contact, sharedCtas.catalog],
    recommendedServices: ["diagnóstico estratégico", "definición de alcance", "priorización por fases"],
    qualificationFocus: ["businessType", "primaryGoal", "timeline", "budgetSensitivity"]
  },
  {
    id: "faq",
    label: "FAQ",
    description: "Resolver objeciones rápidas y mover hacia decisión.",
    tone: "Respuesta concreta con cierre comercial.",
    welcome:
      "Puedo condensar la FAQ en respuestas útiles y aterrizadas a tu caso. Si una duda ya afecta a alcance o recomendación, la convertimos en una decisión práctica.",
    routePatterns: [/^\/faq$/],
    quickActions: [
      quickAction("faq-price", "Precio y alcance", "Resúmeme lo importante sobre precio y alcance."),
      quickAction("faq-timing", "Tiempos", "Resúmeme cómo planteáis tiempos y revisiones."),
      quickAction("faq-maintenance", "Mantenimiento", "Resúmeme cómo lleváis mantenimiento y evolución."),
      quickAction("faq-next", "Qué hago después", "Después de esta FAQ, ¿qué siguiente paso me conviene?")
    ],
    ctas: [sharedCtas.quote, sharedCtas.book, sharedCtas.contact],
    recommendedServices: ["FAQ guiada", "llamada si el caso ya está maduro"],
    qualificationFocus: ["primaryGoal", "timeline"]
  },
  {
    id: "generic",
    label: "Contexto general",
    description: "Fallback para cualquier otra página pública.",
    tone: "Comercial, conciso y flexible.",
    welcome:
      "Puedo responder dudas, recomendar el mejor siguiente paso y orientarte hacia servicio, catálogo o propuesta según lo que estés valorando.",
    routePatterns: [/^\//],
    quickActions: [
      quickAction("generic-fit", "Qué me conviene", "¿Qué me conviene hacer según mi caso?"),
      quickAction("generic-price", "Precio orientativo", "¿Qué rango de inversión tendría un proyecto como el mío?"),
      quickAction("generic-ai", "IA y automatización", "¿Cómo encajan IA y automatización en un proyecto web?"),
      quickAction("generic-next", "Siguiente paso", "¿Qué siguiente paso me recomendarías ahora?")
    ],
    ctas: [sharedCtas.quote, sharedCtas.book, sharedCtas.contact],
    recommendedServices: ["diagnóstico rápido", "propuesta guiada"],
    qualificationFocus: ["businessType", "primaryGoal"]
  }
];

export function getAssistantContexts() {
  return contexts;
}

export function getAssistantContextById(contextId: AssistantPageContextId) {
  return contexts.find((context) => context.id === contextId) ?? contexts[contexts.length - 1];
}

export function resolveAssistantPageContext(pathname: string | null | undefined) {
  const normalizedPathname = pathname?.trim() ? pathname : "/";

  return contexts.find((context) => context.routePatterns.some((pattern) => pattern.test(normalizedPathname))) ?? getAssistantContextById("generic");
}
