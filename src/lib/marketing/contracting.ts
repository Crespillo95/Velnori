import type { Locale } from "@/lib/i18n/config";
import { whatsappCta } from "@/lib/marketing/whatsapp";

export type ContractingPlanSlug =
  | "landing-page-starter"
  | "web-business"
  | "web-pro"
  | "ecommerce-starter"
  | "mantenimiento-web"
  | "growth-automatizacion";

export type ContractingPlan = {
  slug: ContractingPlanSlug;
  name: string;
  shortName: string;
  category: "build" | "retainer" | "growth";
  badge: string;
  priceLabel: string;
  billingLabel: string;
  summary: string;
  idealFor: string;
  highlight: string;
  deliveryNote: string;
  includes: string[];
  quoteDefaults: {
    budgetRange: string;
    objectives: string;
    projectType: string;
    references?: string;
    timeline?: string;
  };
};

export type ContractingAddon = {
  description: string;
  name: string;
  priceLabel: string;
};

export type ContractingFaqItem = {
  answer: string;
  id: string;
  question: string;
  topic: string;
};

type ComparisonValue = boolean | string;

export type ContractingComparisonRow = {
  id: string;
  label: string;
  values: Record<"landing-page-starter" | "web-business" | "web-pro" | "ecommerce-starter", ComparisonValue>;
};

type ContractingPageCopy = {
  addonsCardEyebrow: string;
  addonsDescription: string;
  addonsEyebrow: string;
  addonsTitle: string;
  closingBody: string;
  closingEyebrow: string;
  closingTitle: string;
  comparisonDescription: string;
  comparisonEyebrow: string;
  comparisonTitle: string;
  customQuoteLabel: string;
  faqCardBody: string;
  faqCardEyebrow: string;
  faqCardTitle: string;
  faqDescription: string;
  faqEyebrow: string;
  faqTitle: string;
  metadataDescription: string;
  metadataTitle: string;
  outOfScopeEyebrow: string;
  plansDescription: string;
  plansEyebrow: string;
  plansTitle: string;
};

type ContractingUiCopy = {
  addonEyebrow: string;
  briefingExplainer: string;
  comparisonHeader: string;
  comparisonIncluded: string;
  comparisonNotIncluded: string;
  comparisonRecommended: string;
  contractNowLabel: string;
  customQuoteLabel: string;
  differentialLabel: string;
  extrasLabel: string;
  globalPriceLabel: string;
  idealForLabel: string;
  includesLabel: string;
  openBriefingAriaLabelTemplate: string;
  openBriefingLabelTemplate: string;
  pricePresentationLabel: string;
  requestPlanLabel: string;
  selectedLabel: string;
  selectedPlanLabel: string;
  stickyEyebrow: string;
  stickyDescription: string;
  viewExtrasLabel: string;
  viewPlansLabel: string;
  whatsappLabel: string;
};

export type ContractingConfig = {
  locale: Locale;
  currency: {
    code: string;
    note: string;
    presentation: string;
    symbol: string;
  };
  ctas: {
    compare: string;
    customQuote: string;
    plans: string;
    quoteBase: string;
    whatsapp: string;
  };
  commercialBadges: string[];
  hero: {
    eyebrow: string;
    title: string;
    description: string;
    microcopy: string;
    supportTitle: string;
  };
  quickSteps: Array<{
    step: string;
    title: string;
    body: string;
  }>;
  plans: ContractingPlan[];
  comparisonPlanSlugs: readonly [
    "landing-page-starter",
    "web-business",
    "web-pro",
    "ecommerce-starter"
  ];
  comparisonRows: ContractingComparisonRow[];
  addons: ContractingAddon[];
  faqs: ContractingFaqItem[];
  finePrint: {
    addons: string;
    customQuote: string;
    payment: string;
  };
  featuredPlanSlug: "web-business";
  supportHighlights: string[];
  page: ContractingPageCopy;
  ui: ContractingUiCopy;
};

const sharedBaseCtas = {
  compare: "#comparativa",
  plans: "#planes",
  quoteBase: "/quote",
  whatsapp: whatsappCta.href
} as const;

const contractingConfigEs: ContractingConfig = {
  locale: "es",
  currency: {
    code: "EUR",
    note: "Precio unico global para Espana, Europa y Estados Unidos.",
    presentation:
      "Todos los importes se muestran en EUR para mantener una oferta internacional clara, cerrada y sin friccion.",
    symbol: "€"
  },
  ctas: {
    ...sharedBaseCtas,
    customQuote:
      "/quote?projectType=Proyecto%20a%20medida&budgetRange=Presupuesto%20personalizado"
  },
  commercialBadges: [
    "Precio cerrado",
    "Entrega rapida",
    "Sin complicaciones",
    "Mismo pricing internacional"
  ],
  hero: {
    eyebrow: "Contratar",
    title: "Planes web cerrados para lanzar, vender y escalar sin perder meses en presupuestos difusos.",
    description:
      "Eliges el plan, ves el precio al momento y sabes exactamente que incluye. Todo con una estructura internacional unica, pensada para que un negocio entienda rapido si encaja y pueda contratar sin friccion.",
    microcopy:
      "Ideal para negocios que quieren una web profesional sin perder meses entre llamadas, propuestas ambiguas y alcances abiertos.",
    supportTitle: "Oferta internacional cerrada, premium y facil de contratar."
  },
  quickSteps: [
    {
      step: "01",
      title: "Elige el plan",
      body: "Selecciona el paquete que mejor encaja con tu momento y alcance."
    },
    {
      step: "02",
      title: "Envia el briefing",
      body: "Recibo el contexto clave, confirmo encaje y cierro el siguiente paso."
    },
    {
      step: "03",
      title: "Arrancamos",
      body: "Trabajo con precio cerrado, roadmap claro y entregables definidos."
    }
  ],
  plans: [
    {
      slug: "landing-page-starter",
      name: "Landing Page Starter",
      shortName: "Starter",
      category: "build",
      badge: "Captacion rapida",
      priceLabel: "499 €",
      billingLabel: "pago unico",
      summary:
        "Una landing pensada para captar contactos, validar una oferta o lanzar una campana sin inflar el alcance.",
      idealFor: "Ideal para negocios que necesitan una pagina potente, clara y rapida de publicar.",
      highlight:
        "La forma mas directa de salir con una pagina profesional y orientada a conversion.",
      deliveryNote: "Entrega rapida",
      includes: [
        "1 pagina de alta conversion",
        "Diseno responsive cuidado para movil, tablet y desktop",
        "Estructura de copy clara para presentar oferta y propuesta de valor",
        "Formulario de contacto integrado",
        "CTA a WhatsApp o email",
        "SEO basico on-page",
        "Carga optimizada",
        "Entrega rapida"
      ],
      quoteDefaults: {
        budgetRange: "499 €",
        objectives:
          "Necesito una landing page profesional para captar contactos o presentar una oferta concreta con claridad y enfoque comercial.",
        projectType: "Landing Page Starter",
        timeline: "Entrega rapida"
      }
    },
    {
      slug: "web-business",
      name: "Web Business",
      shortName: "Business",
      category: "build",
      badge: "Recomendada",
      priceLabel: "899 €",
      billingLabel: "pago unico",
      summary:
        "La opcion mas equilibrada para negocios locales, estudios y servicios profesionales que necesitan una web seria y lista para vender.",
      idealFor:
        "Ideal si quieres una web corporativa clara, premium y sin complejidad innecesaria.",
      highlight:
        "La mejor relacion entre claridad comercial, imagen profesional y velocidad de salida.",
      deliveryNote: "Precio cerrado",
      includes: [
        "Hasta 5 secciones o paginas",
        "Diseno premium alineado con tu negocio",
        "Formulario de contacto",
        "Contacto y mapa si aplica",
        "Estructura SEO base",
        "Velocidad optimizada",
        "CMS sencillo o panel editable si aplica",
        "Base preparada para seguir creciendo"
      ],
      quoteDefaults: {
        budgetRange: "899 €",
        objectives:
          "Quiero una web corporativa profesional para presentar mejor el negocio, generar confianza y convertir visitas en oportunidades reales.",
        projectType: "Web Business",
        timeline: "En las proximas semanas"
      }
    },
    {
      slug: "web-pro",
      name: "Web Pro",
      shortName: "Pro",
      category: "build",
      badge: "Premium",
      priceLabel: "1.490 €",
      billingLabel: "pago unico",
      summary:
        "Una web de nivel superior para marcas que necesitan mas jerarquia, mejor narrativa visual y mas recorrido de conversion.",
      idealFor:
        "Ideal para negocios que quieren una presencia premium y una estructura mas trabajada.",
      highlight:
        "Mas profundidad visual, mejor arquitectura y una presentacion claramente por encima de la media.",
      deliveryNote: "Mas foco en conversion",
      includes: [
        "Hasta 8-10 secciones o paginas",
        "Arquitectura superior",
        "Enfoque fuerte a conversion",
        "Bloques premium con mejor narrativa visual",
        "Animaciones suaves",
        "Jerarquia visual mas refinada",
        "SEO base bien preparado",
        "Integracion de analytics basica"
      ],
      quoteDefaults: {
        budgetRange: "1.490 €",
        objectives:
          "Busco una web premium con mas profundidad visual, mejor jerarquia comercial y una experiencia superior para convertir mejor.",
        projectType: "Web Pro",
        timeline: "Este trimestre"
      }
    },
    {
      slug: "ecommerce-starter",
      name: "Ecommerce Starter",
      shortName: "Ecommerce",
      category: "build",
      badge: "Venta online",
      priceLabel: "1.990 €",
      billingLabel: "pago unico",
      summary:
        "Una tienda pequena o catalogo inicial preparada para vender online con una base seria y facil de ampliar.",
      idealFor:
        "Ideal para marcas que quieren empezar a vender sin arrancar con una operativa sobredimensionada.",
      highlight:
        "La forma mas limpia de lanzar ecommerce con estructura comercial y compra real desde el primer dia.",
      deliveryNote: "Base lista para escalar",
      includes: [
        "Home, tienda, producto y contacto",
        "Configuracion inicial del catalogo",
        "Carrito y checkout",
        "Estructura optimizada para venta",
        "Base SEO",
        "Textos guia para vender mejor",
        "Arquitectura pensada para crecer por fases"
      ],
      quoteDefaults: {
        budgetRange: "1.990 €",
        objectives:
          "Quiero lanzar un ecommerce pequeno o un catalogo inicial con estructura profesional, carrito, checkout y base preparada para escalar.",
        projectType: "Ecommerce Starter",
        timeline: "En las proximas semanas"
      }
    },
    {
      slug: "mantenimiento-web",
      name: "Mantenimiento Web",
      shortName: "Mantenimiento",
      category: "retainer",
      badge: "Mensual",
      priceLabel: "desde 29 €/mes",
      billingLabel: "plan mensual",
      summary:
        "Soporte ligero para mantener la web actualizada, estable y con pequenas mejoras sin abrir un proyecto nuevo cada vez.",
      idealFor:
        "Ideal si ya tienes la web activa y quieres mantenerla cuidada con una cuota clara.",
      highlight:
        "Un plan simple para no dejar la web abandonada ni convertir cada ajuste en una negociacion nueva.",
      deliveryNote: "Sin permanencias complejas",
      includes: [
        "Actualizaciones basicas",
        "Soporte menor",
        "Pequenos cambios mensuales",
        "Monitorizacion basica",
        "Revision general periodica"
      ],
      quoteDefaults: {
        budgetRange: "Desde 29 €/mes",
        objectives:
          "Necesito mantenimiento web para mantener la pagina actualizada, resolver pequenos cambios y tener una base de soporte recurrente.",
        projectType: "Mantenimiento Web",
        timeline: "Quiero activarlo cuanto antes"
      }
    },
    {
      slug: "growth-automatizacion",
      name: "Growth / Automatizacion Basica",
      shortName: "Growth",
      category: "growth",
      badge: "Mejora comercial",
      priceLabel: "desde 249 €",
      billingLabel: "segun alcance",
      summary:
        "Integraciones y mejoras comerciales para convertir mejor sin entrar en automatizaciones complejas o desarrollos enterprise.",
      idealFor:
        "Ideal para negocios que ya tienen web y ahora quieren captar, ordenar y seguir mejor a sus leads.",
      highlight:
        "La capa de conversion y automatizacion ligera que suele marcar la diferencia entre tener web y usarla de verdad.",
      deliveryNote: "Escalable por bloques",
      includes: [
        "Formularios avanzados",
        "Conexion con email",
        "Lead capture",
        "CRM simple o workflows sencillos",
        "Mejoras de conversion",
        "Automatizaciones comerciales basicas"
      ],
      quoteDefaults: {
        budgetRange: "Desde 249 €",
        objectives:
          "Quiero mejorar captacion, formularios, seguimiento de leads o integraciones comerciales con una automatizacion basica y util.",
        projectType: "Growth / Automatizacion Basica",
        timeline: "Segun prioridad comercial"
      }
    }
  ],
  comparisonPlanSlugs: [
    "landing-page-starter",
    "web-business",
    "web-pro",
    "ecommerce-starter"
  ],
  comparisonRows: [
    {
      id: "pages",
      label: "Paginas o secciones incluidas",
      values: {
        "landing-page-starter": "1 pagina",
        "web-business": "Hasta 5",
        "web-pro": "Hasta 8-10",
        "ecommerce-starter": "Home + tienda + producto + contacto"
      }
    },
    {
      id: "responsive",
      label: "Diseno responsive",
      values: {
        "landing-page-starter": true,
        "web-business": true,
        "web-pro": true,
        "ecommerce-starter": true
      }
    },
    {
      id: "copy",
      label: "Estructura de copy comercial",
      values: {
        "landing-page-starter": true,
        "web-business": true,
        "web-pro": true,
        "ecommerce-starter": "Textos guia"
      }
    },
    {
      id: "forms",
      label: "Formulario y captacion",
      values: {
        "landing-page-starter": true,
        "web-business": true,
        "web-pro": true,
        "ecommerce-starter": true
      }
    },
    {
      id: "seo",
      label: "SEO base",
      values: {
        "landing-page-starter": true,
        "web-business": true,
        "web-pro": true,
        "ecommerce-starter": true
      }
    },
    {
      id: "speed",
      label: "Carga optimizada",
      values: {
        "landing-page-starter": true,
        "web-business": true,
        "web-pro": true,
        "ecommerce-starter": true
      }
    },
    {
      id: "cms",
      label: "CMS o panel editable",
      values: {
        "landing-page-starter": false,
        "web-business": "Si aplica",
        "web-pro": true,
        "ecommerce-starter": true
      }
    },
    {
      id: "premium",
      label: "Bloques premium y mejor jerarquia visual",
      values: {
        "landing-page-starter": false,
        "web-business": "Base premium",
        "web-pro": true,
        "ecommerce-starter": true
      }
    },
    {
      id: "analytics",
      label: "Analytics basica",
      values: {
        "landing-page-starter": false,
        "web-business": false,
        "web-pro": true,
        "ecommerce-starter": "Base medible"
      }
    },
    {
      id: "shop",
      label: "Tienda, carrito y checkout",
      values: {
        "landing-page-starter": false,
        "web-business": false,
        "web-pro": false,
        "ecommerce-starter": true
      }
    }
  ],
  addons: [
    {
      name: "Pagina extra",
      priceLabel: "99 €",
      description: "Amplia alcance sin abrir un proyecto nuevo."
    },
    {
      name: "Copywriting",
      priceLabel: "desde 149 €",
      description: "Textos orientados a claridad, venta y conversion."
    },
    {
      name: "SEO ampliado",
      priceLabel: "199 €",
      description: "Trabajo extra de estructura y optimizacion on-page."
    },
    {
      name: "Blog",
      priceLabel: "149 €",
      description: "Base preparada para publicar contenido con orden."
    },
    {
      name: "Multi-idioma",
      priceLabel: "249 €",
      description: "Escala la web sin rehacer la estructura principal."
    },
    {
      name: "Reservas",
      priceLabel: "199 €",
      description: "Integracion simple para captar y ordenar citas."
    },
    {
      name: "Chat / WhatsApp mejorado",
      priceLabel: "79 €",
      description: "Canal directo mas visible y mejor integrado."
    },
    {
      name: "CRM / automatizacion simple",
      priceLabel: "desde 249 €",
      description: "Lead capture, seguimiento basico y flujos ligeros."
    },
    {
      name: "Area cliente simple",
      priceLabel: "desde 349 €",
      description: "Acceso privado sencillo para material o seguimiento."
    },
    {
      name: "Analytics / dashboard basico",
      priceLabel: "desde 199 €",
      description: "Visibilidad minima para medir consultas y conversion."
    },
    {
      name: "Entrega express",
      priceLabel: "199 €",
      description: "Prioridad de produccion para salir antes."
    }
  ],
  faqs: [
    {
      id: "timing",
      topic: "Tiempos",
      question: "Cuanto tardas?",
      answer:
        "Depende del plan y del material de partida, pero el objetivo es trabajar con entregas agiles y un alcance cerrado. Landing y Business salen rapido cuando el briefing llega claro; Pro, Ecommerce o automatizaciones pueden necesitar algo mas de recorrido."
    },
    {
      id: "materiales",
      topic: "Briefing",
      question: "Que necesito enviarte?",
      answer:
        "Lo minimo: objetivo del proyecto, referencias si las tienes, textos o ideas base, datos de contacto y cualquier condicion importante del negocio. Si falta algo, te pido solo lo necesario para no bloquear el arranque."
    },
    {
      id: "payments",
      topic: "Pago",
      question: "Puedo pagar por fases?",
      answer:
        "Si. En proyectos de implementacion cerramos la forma de pago antes de empezar y, cuando encaja, se puede dividir por fases. La idea es mantener claridad comercial sin convertir el proceso en una negociacion eterna."
    },
    {
      id: "editable",
      topic: "Edicion",
      question: "Podre editar la web?",
      answer:
        "En los planes donde aplica, dejo un CMS sencillo o una estructura editable para cambios basicos. Si necesitas autonomia real sobre catalogo, entradas o ciertos bloques, lo dejamos definido desde el principio."
    },
    {
      id: "hosting",
      topic: "Hosting",
      question: "Incluye dominio y hosting?",
      answer:
        "No como norma dentro del precio cerrado base, porque depende de tu proveedor y necesidades. Si quieres, te lo dejo recomendado, conectado o gestionado como parte del setup o del mantenimiento."
    },
    {
      id: "custom",
      topic: "A medida",
      question: "Haces proyectos a medida?",
      answer:
        "Si. Cuando el alcance se sale del catalogo cerrado, pasamos a presupuesto personalizado. Es la via correcta para funcionalidades especiales, ecommerce mas grande, sistemas a medida o integraciones mas complejas."
    },
    {
      id: "international",
      topic: "Internacional",
      question: "Trabajas con clientes fuera de Espana?",
      answer:
        "Si. La estructura comercial esta pensada precisamente para trabajar con clientes de Espana, Europa y Estados Unidos con el mismo pricing internacional y una forma de contratacion igual de clara."
    },
    {
      id: "expansion",
      topic: "Escalado",
      question: "Que pasa si luego quiero ampliar la web?",
      answer:
        "No tienes que rehacerlo todo. Puedes ampliar por paginas extra, addons concretos, mantenimiento o un nuevo alcance. La idea es arrancar con una base bien resuelta y escalar solo cuando tenga sentido."
    }
  ],
  finePrint: {
    addons:
      "Todos los extras mantienen el mismo pricing internacional. Si el alcance supera estos bloques, pasamos a presupuesto personalizado.",
    customQuote:
      "Si tu proyecto no encaja en un paquete cerrado o mezcla varias necesidades, la salida correcta es presupuesto personalizado.",
    payment:
      "Sin precios por hora como argumento principal: aqui se venden resultados cerrados, no bloques difusos de tiempo."
  },
  featuredPlanSlug: "web-business",
  supportHighlights: [
    "Precio cerrado y facil de comparar",
    "Entrega pensada para salir sin eternizar el proyecto",
    "Catalogo productizado para decidir rapido y contratar mejor"
  ],
  page: {
    addonsCardEyebrow: "Escalado simple",
    addonsDescription:
      "Todo mantiene el mismo pricing internacional y una estructura simple para ampliar sin meter ruido innecesario en la pagina ni en la contratacion.",
    addonsEyebrow: "Addons / extras",
    addonsTitle: "Escala la web con extras claros y faciles de sumar.",
    closingBody:
      "Todo el apartado esta pensado para que entiendas en pocos segundos que se ofrece, cuanto cuesta, que incluye cada plan y cual te conviene. Si necesitas salirte del catalogo, tambien tienes una via clara.",
    closingEyebrow: "Contratar sin friccion",
    closingTitle: "Elige el plan, envia el briefing y deja cerrado el siguiente paso hoy.",
    comparisonDescription:
      "Checks claros, diferencias visibles y una recomendacion comercial marcada para ayudarte a decidir sin adivinar el alcance.",
    comparisonEyebrow: "Comparativa",
    comparisonTitle: "Compara rapido Starter, Business, Pro y Ecommerce.",
    customQuoteLabel: "Presupuesto personalizado",
    faqCardBody:
      "Puedes entrar por el plan recomendado, por presupuesto personalizado o por WhatsApp si solo necesitas una aclaracion puntual.",
    faqCardEyebrow: "Cierre rapido",
    faqCardTitle:
      "Si el plan encaja, el siguiente paso correcto es enviar briefing y reservar hueco.",
    faqDescription:
      "Tiempo, materiales, pagos, hosting, clientes internacionales, ampliaciones y proyectos a medida: todo ordenado para que la decision no se bloquee por falta de claridad.",
    faqEyebrow: "FAQ comercial",
    faqTitle: "Resuelve las objeciones tipicas antes de contratar.",
    metadataDescription:
      "Planes cerrados para landing page, web corporativa, web premium, ecommerce, mantenimiento y automatizacion basica con pricing internacional unico.",
    metadataTitle: "Contratar diseno y desarrollo web con precio cerrado",
    outOfScopeEyebrow: "Fuera de alcance",
    plansDescription:
      "Precios cerrados, inclusiones claras y una recomendacion visible para que sepas rapido por donde entrar. Si tu caso mezcla varias necesidades, pasamos a presupuesto personalizado.",
    plansEyebrow: "Catalogo cerrado",
    plansTitle: "Elige el paquete que mejor encaja con tu alcance actual."
  },
  ui: {
    addonEyebrow: "Extra",
    briefingExplainer:
      "El briefing se abre con el plan seleccionado para que puedas contratar exactamente la opcion que acabas de elegir.",
    comparisonHeader: "Incluido",
    comparisonIncluded: "Incluido",
    comparisonNotIncluded: "No incluido",
    comparisonRecommended: "Recomendada",
    contractNowLabel: "Contratar ahora",
    customQuoteLabel: "Presupuesto personalizado",
    differentialLabel: "Diferencial",
    extrasLabel: "Precio global",
    globalPriceLabel: "Precio global",
    idealForLabel: "Ideal para",
    includesLabel: "Incluye",
    openBriefingAriaLabelTemplate:
      "Abrir briefing para {planName}. El plan llega preseleccionado.",
    openBriefingLabelTemplate: "Abrir briefing de {shortName}",
    pricePresentationLabel: "Presentacion de precio",
    requestPlanLabel: "Solicitar este plan",
    selectedLabel: "Seleccionado",
    selectedPlanLabel: "Plan seleccionado",
    stickyDescription: "Briefing guiado de 2-4 min con el plan ya cargado.",
    stickyEyebrow: "Contratar",
    viewExtrasLabel: "Ver extras disponibles",
    viewPlansLabel: "Ver planes",
    whatsappLabel: "Hablar por WhatsApp"
  }
};

const contractingConfigEn: ContractingConfig = {
  locale: "en",
  currency: {
    code: "EUR",
    note: "One global price structure for Spain, Europe, and the United States.",
    presentation:
      "All prices are shown in EUR to keep the offer international, clear, fixed, and frictionless.",
    symbol: "€"
  },
  ctas: {
    ...sharedBaseCtas,
    customQuote:
      "/quote?projectType=Custom%20project&budgetRange=Custom%20budget"
  },
  commercialBadges: [
    "Fixed pricing",
    "Fast delivery",
    "No endless back-and-forth",
    "Same international pricing"
  ],
  hero: {
    eyebrow: "Hire",
    title: "Fixed web plans to launch, sell, and scale without losing months in vague proposals.",
    description:
      "Choose the plan, see the price instantly, and know exactly what is included. The whole offer is structured for international clients so a business can understand fit quickly and move forward without friction.",
    microcopy:
      "Built for businesses that want a professional website without spending months in calls, ambiguous proposals, and open-ended scope.",
    supportTitle: "A premium, fixed international offer that is easy to buy."
  },
  quickSteps: [
    {
      step: "01",
      title: "Choose the plan",
      body: "Pick the package that best matches your current stage and scope."
    },
    {
      step: "02",
      title: "Send the brief",
      body: "I review the essential context, confirm fit, and lock the right next step."
    },
    {
      step: "03",
      title: "We start",
      body: "Work begins with fixed pricing, a clear roadmap, and defined deliverables."
    }
  ],
  plans: [
    {
      slug: "landing-page-starter",
      name: "Landing Page Starter",
      shortName: "Starter",
      category: "build",
      badge: "Fast lead capture",
      priceLabel: "499 €",
      billingLabel: "one-time payment",
      summary:
        "A landing page designed to capture leads, validate an offer, or launch a campaign without bloating the scope.",
      idealFor:
        "Best for businesses that need a strong, clear page online quickly.",
      highlight:
        "The fastest way to launch a professional page built to convert.",
      deliveryNote: "Fast delivery",
      includes: [
        "1 high-conversion page",
        "Carefully crafted responsive design for mobile, tablet, and desktop",
        "Clear copy structure to present the offer and value proposition",
        "Integrated contact form",
        "WhatsApp or email CTA",
        "Basic on-page SEO",
        "Optimized loading speed",
        "Fast delivery"
      ],
      quoteDefaults: {
        budgetRange: "499 €",
        objectives:
          "I need a professional landing page to capture leads or present a specific offer with clarity and commercial focus.",
        projectType: "Landing Page Starter",
        timeline: "Fast delivery"
      }
    },
    {
      slug: "web-business",
      name: "Web Business",
      shortName: "Business",
      category: "build",
      badge: "Recommended",
      priceLabel: "899 €",
      billingLabel: "one-time payment",
      summary:
        "The most balanced option for local businesses, studios, and professional services that need a serious website ready to sell.",
      idealFor:
        "Best if you want a clear, premium business website without unnecessary complexity.",
      highlight:
        "The strongest balance between commercial clarity, professional image, and launch speed.",
      deliveryNote: "Fixed price",
      includes: [
        "Up to 5 pages or sections",
        "Premium design aligned with your business",
        "Contact form",
        "Contact details and map when relevant",
        "Core SEO structure",
        "Optimized performance",
        "Simple CMS or editable panel when relevant",
        "A solid base ready to grow"
      ],
      quoteDefaults: {
        budgetRange: "899 €",
        objectives:
          "I want a professional business website to present the company better, build trust, and turn visits into real opportunities.",
        projectType: "Web Business",
        timeline: "In the next few weeks"
      }
    },
    {
      slug: "web-pro",
      name: "Web Pro",
      shortName: "Pro",
      category: "build",
      badge: "Premium",
      priceLabel: "1.490 €",
      billingLabel: "one-time payment",
      summary:
        "A higher-level website for brands that need stronger hierarchy, better visual storytelling, and a deeper conversion journey.",
      idealFor:
        "Best for businesses that want a more premium presence and a more developed structure.",
      highlight:
        "More visual depth, stronger architecture, and a presentation clearly above the market average.",
      deliveryNote: "More conversion focus",
      includes: [
        "Up to 8-10 pages or sections",
        "Higher-end site architecture",
        "Strong conversion focus",
        "Premium content blocks with better visual storytelling",
        "Subtle animations",
        "More refined visual hierarchy",
        "Well-prepared SEO base",
        "Basic analytics integration"
      ],
      quoteDefaults: {
        budgetRange: "1.490 €",
        objectives:
          "I’m looking for a premium website with stronger visual depth, better commercial hierarchy, and a higher-quality experience to convert better.",
        projectType: "Web Pro",
        timeline: "This quarter"
      }
    },
    {
      slug: "ecommerce-starter",
      name: "Ecommerce Starter",
      shortName: "Ecommerce",
      category: "build",
      badge: "Online sales",
      priceLabel: "1.990 €",
      billingLabel: "one-time payment",
      summary:
        "A small store or launch catalog prepared to sell online with a serious foundation that is easy to expand.",
      idealFor:
        "Best for brands that want to start selling without overbuilding the operation from day one.",
      highlight:
        "The cleanest way to launch ecommerce with real commercial structure and checkout-ready purchasing.",
      deliveryNote: "Ready-to-scale base",
      includes: [
        "Home, shop, product, and contact pages",
        "Initial catalog setup",
        "Cart and checkout",
        "Sales-focused structure",
        "SEO base",
        "Guiding copy to support conversion",
        "Architecture designed to grow in phases"
      ],
      quoteDefaults: {
        budgetRange: "1.990 €",
        objectives:
          "I want to launch a small ecommerce site or initial catalog with a professional structure, cart, checkout, and a base prepared to scale.",
        projectType: "Ecommerce Starter",
        timeline: "In the next few weeks"
      }
    },
    {
      slug: "mantenimiento-web",
      name: "Website Maintenance",
      shortName: "Maintenance",
      category: "retainer",
      badge: "Monthly",
      priceLabel: "from 29 €/month",
      billingLabel: "monthly plan",
      summary:
        "Light ongoing support to keep the website updated, stable, and improving without opening a new project every time.",
      idealFor:
        "Best if the site is already live and you want it properly maintained with a clear recurring fee.",
      highlight:
        "A simple plan that keeps the website from being neglected and avoids turning every adjustment into a new negotiation.",
      deliveryNote: "No complex lock-in",
      includes: [
        "Basic updates",
        "Minor support",
        "Small monthly changes",
        "Basic monitoring",
        "Regular general review"
      ],
      quoteDefaults: {
        budgetRange: "From 29 €/month",
        objectives:
          "I need website maintenance to keep the site updated, handle small changes, and have a recurring support base.",
        projectType: "Website Maintenance",
        timeline: "I want to activate it as soon as possible"
      }
    },
    {
      slug: "growth-automatizacion",
      name: "Growth / Basic Automation",
      shortName: "Growth",
      category: "growth",
      badge: "Commercial improvement",
      priceLabel: "from 249 €",
      billingLabel: "depending on scope",
      summary:
        "Integrations and commercial improvements to convert better without jumping into complex automations or enterprise development.",
      idealFor:
        "Best for businesses that already have a website and now want to capture, organize, and follow leads better.",
      highlight:
        "The lightweight conversion and automation layer that often makes the difference between just having a website and actually using it well.",
      deliveryNote: "Scalable by blocks",
      includes: [
        "Advanced forms",
        "Email connection",
        "Lead capture",
        "Simple CRM or lightweight workflows",
        "Conversion improvements",
        "Basic commercial automations"
      ],
      quoteDefaults: {
        budgetRange: "From 249 €",
        objectives:
          "I want to improve lead capture, forms, follow-up, or commercial integrations with basic automation that is genuinely useful.",
        projectType: "Growth / Basic Automation",
        timeline: "Depending on business priority"
      }
    }
  ],
  comparisonPlanSlugs: [
    "landing-page-starter",
    "web-business",
    "web-pro",
    "ecommerce-starter"
  ],
  comparisonRows: [
    {
      id: "pages",
      label: "Pages or sections included",
      values: {
        "landing-page-starter": "1 page",
        "web-business": "Up to 5",
        "web-pro": "Up to 8-10",
        "ecommerce-starter": "Home + shop + product + contact"
      }
    },
    {
      id: "responsive",
      label: "Responsive design",
      values: {
        "landing-page-starter": true,
        "web-business": true,
        "web-pro": true,
        "ecommerce-starter": true
      }
    },
    {
      id: "copy",
      label: "Commercial copy structure",
      values: {
        "landing-page-starter": true,
        "web-business": true,
        "web-pro": true,
        "ecommerce-starter": "Guided copy"
      }
    },
    {
      id: "forms",
      label: "Lead capture and forms",
      values: {
        "landing-page-starter": true,
        "web-business": true,
        "web-pro": true,
        "ecommerce-starter": true
      }
    },
    {
      id: "seo",
      label: "Core SEO",
      values: {
        "landing-page-starter": true,
        "web-business": true,
        "web-pro": true,
        "ecommerce-starter": true
      }
    },
    {
      id: "speed",
      label: "Optimized speed",
      values: {
        "landing-page-starter": true,
        "web-business": true,
        "web-pro": true,
        "ecommerce-starter": true
      }
    },
    {
      id: "cms",
      label: "CMS or editable admin",
      values: {
        "landing-page-starter": false,
        "web-business": "If needed",
        "web-pro": true,
        "ecommerce-starter": true
      }
    },
    {
      id: "premium",
      label: "Premium blocks and stronger visual hierarchy",
      values: {
        "landing-page-starter": false,
        "web-business": "Premium base",
        "web-pro": true,
        "ecommerce-starter": true
      }
    },
    {
      id: "analytics",
      label: "Basic analytics",
      values: {
        "landing-page-starter": false,
        "web-business": false,
        "web-pro": true,
        "ecommerce-starter": "Measurable base"
      }
    },
    {
      id: "shop",
      label: "Store, cart, and checkout",
      values: {
        "landing-page-starter": false,
        "web-business": false,
        "web-pro": false,
        "ecommerce-starter": true
      }
    }
  ],
  addons: [
    {
      name: "Extra page",
      priceLabel: "99 €",
      description: "Expand the scope without opening a new project."
    },
    {
      name: "Copywriting",
      priceLabel: "from 149 €",
      description: "Copy focused on clarity, sales, and conversion."
    },
    {
      name: "Expanded SEO",
      priceLabel: "199 €",
      description: "Additional structure and on-page optimization work."
    },
    {
      name: "Blog",
      priceLabel: "149 €",
      description: "A clean content base ready for publishing."
    },
    {
      name: "Multi-language",
      priceLabel: "249 €",
      description: "Scale the site without rebuilding the core structure."
    },
    {
      name: "Booking",
      priceLabel: "199 €",
      description: "Simple integration to capture and organize appointments."
    },
    {
      name: "Improved chat / WhatsApp",
      priceLabel: "79 €",
      description: "A more visible, better integrated direct contact channel."
    },
    {
      name: "CRM / simple automation",
      priceLabel: "from 249 €",
      description: "Lead capture, basic follow-up, and lightweight workflows."
    },
    {
      name: "Simple client area",
      priceLabel: "from 349 €",
      description: "Straightforward private access for materials or follow-up."
    },
    {
      name: "Basic analytics / dashboard",
      priceLabel: "from 199 €",
      description: "Baseline visibility to track enquiries and conversion."
    },
    {
      name: "Express delivery",
      priceLabel: "199 €",
      description: "Production priority to launch sooner."
    }
  ],
  faqs: [
    {
      id: "timing",
      topic: "Timing",
      question: "How long does it take?",
      answer:
        "It depends on the plan and the starting material, but the goal is always agile delivery within a fixed scope. Landing and Business move quickly when the brief is clear; Pro, Ecommerce, or automation work can need more runway."
    },
    {
      id: "materiales",
      topic: "Brief",
      question: "What do you need from me?",
      answer:
        "At minimum: the project goal, references if you have them, core texts or initial ideas, contact details, and any important business constraints. If something is missing, I only ask for what is needed to avoid blocking the start."
    },
    {
      id: "payments",
      topic: "Payment",
      question: "Can I pay in stages?",
      answer:
        "Yes. For fixed implementation projects we agree the payment structure before starting and, when it fits, it can be split into stages. The idea is to keep commercial clarity without turning the process into endless negotiation."
    },
    {
      id: "editable",
      topic: "Editing",
      question: "Will I be able to edit the website?",
      answer:
        "On the plans where it makes sense, I leave a simple CMS or editable structure for basic changes. If you need real autonomy over catalog items, entries, or certain blocks, we define it clearly from the start."
    },
    {
      id: "hosting",
      topic: "Hosting",
      question: "Does it include domain and hosting?",
      answer:
        "Not by default inside the base fixed price, because that depends on your provider and technical needs. If you want, I can recommend it, connect it, or manage it as part of setup or maintenance."
    },
    {
      id: "custom",
      topic: "Custom work",
      question: "Do you take custom projects?",
      answer:
        "Yes. When the scope goes beyond the fixed catalog, we move to a custom quote. That is the right path for special features, larger ecommerce, custom systems, or more complex integrations."
    },
    {
      id: "international",
      topic: "International",
      question: "Do you work with clients outside Spain?",
      answer:
        "Yes. The commercial structure is specifically built to work with clients in Spain, Europe, and the United States with the same international pricing and the same clear buying process."
    },
    {
      id: "expansion",
      topic: "Scaling",
      question: "What if I want to expand the site later?",
      answer:
        "You do not need to rebuild everything. You can scale through extra pages, concrete add-ons, maintenance, or a new scope. The point is to start with a strong base and only expand when it makes commercial sense."
    }
  ],
  finePrint: {
    addons:
      "All extras keep the same international pricing. If the scope goes beyond these blocks, we move to a custom quote.",
    customQuote:
      "If your project does not fit a fixed package or combines multiple needs, the right path is a custom quote.",
    payment:
      "Hourly pricing is not the main sales argument here: what is sold is fixed outcomes, not vague blocks of time."
  },
  featuredPlanSlug: "web-business",
  supportHighlights: [
    "Fixed pricing and easy comparison",
    "Delivery designed to launch without dragging the project out",
    "Productized catalog to decide faster and buy more clearly"
  ],
  page: {
    addonsCardEyebrow: "Simple scaling",
    addonsDescription:
      "Everything keeps the same international pricing and a simple structure so you can expand without unnecessary noise in the page or the buying process.",
    addonsEyebrow: "Add-ons",
    addonsTitle: "Scale the website with clear extras that are easy to add.",
    closingBody:
      "This whole section is designed so you understand in seconds what is offered, what it costs, what each plan includes, and which option fits best. If you need something outside the catalog, there is still a clear path.",
    closingEyebrow: "Buy without friction",
    closingTitle: "Choose the plan, send the brief, and lock the next step today.",
    comparisonDescription:
      "Clear checks, visible differences, and a marked recommendation so you can decide without guessing the scope.",
    comparisonEyebrow: "Comparison",
    comparisonTitle: "Compare Starter, Business, Pro, and Ecommerce at a glance.",
    customQuoteLabel: "Custom quote",
    faqCardBody:
      "You can enter through the recommended plan, a custom quote, or WhatsApp if you only need a quick clarification first.",
    faqCardEyebrow: "Fast close",
    faqCardTitle:
      "If the plan fits, the right next step is to send the brief and reserve the slot.",
    faqDescription:
      "Timing, materials, payments, hosting, international clients, expansions, and custom projects: everything is organized so the decision does not stall through lack of clarity.",
    faqEyebrow: "Commercial FAQ",
    faqTitle: "Handle the usual objections before you hire.",
    metadataDescription:
      "Fixed plans for landing pages, business websites, premium websites, ecommerce, maintenance, and basic automation with one international pricing model.",
    metadataTitle: "Hire web design and development with fixed pricing",
    outOfScopeEyebrow: "Outside the fixed scope",
    plansDescription:
      "Fixed prices, clear inclusions, and a visible recommendation so you know quickly where to start. If your case mixes several needs, we move to a custom quote.",
    plansEyebrow: "Fixed catalog",
    plansTitle: "Choose the package that best matches your current scope."
  },
  ui: {
    addonEyebrow: "Add-on",
    briefingExplainer:
      "The brief opens with the selected plan so you can request exactly the option you just chose.",
    comparisonHeader: "Included",
    comparisonIncluded: "Included",
    comparisonNotIncluded: "Not included",
    comparisonRecommended: "Recommended",
    contractNowLabel: "Hire now",
    customQuoteLabel: "Custom quote",
    differentialLabel: "Differentiator",
    extrasLabel: "Global pricing",
    globalPriceLabel: "Global pricing",
    idealForLabel: "Best for",
    includesLabel: "Includes",
    openBriefingAriaLabelTemplate:
      "Open the brief for {planName}. The plan is already preselected.",
    openBriefingLabelTemplate: "Open {shortName} brief",
    pricePresentationLabel: "Price presentation",
    requestPlanLabel: "Request this plan",
    selectedLabel: "Selected",
    selectedPlanLabel: "Selected plan",
    stickyDescription: "Guided 2-4 min brief with the plan already loaded.",
    stickyEyebrow: "Hire",
    viewExtrasLabel: "View available add-ons",
    viewPlansLabel: "View plans",
    whatsappLabel: "Talk on WhatsApp"
  }
};

const contractingConfigByLocale: Record<Locale, ContractingConfig> = {
  es: contractingConfigEs,
  en: contractingConfigEn
};

export const contractingConfig = contractingConfigEs;

export function getContractingConfig(locale: Locale = "es") {
  return contractingConfigByLocale[locale] ?? contractingConfigEs;
}

export function getContractingPlanBySlug(
  slug: ContractingPlanSlug,
  locale: Locale = "es"
) {
  return getContractingConfig(locale).plans.find((plan) => plan.slug === slug);
}

export function formatContractingUiLabel(
  template: string,
  replacements: Record<string, string>
) {
  return template.replaceAll(
    /\{([a-zA-Z0-9_]+)\}/g,
    (_, key: string) => replacements[key] ?? ""
  );
}

export function buildContractingPlanQuoteHref(
  plan: ContractingPlan,
  locale: Locale = "es"
) {
  const config = getContractingConfig(locale);
  const params = new URLSearchParams({
    budgetRange: plan.quoteDefaults.budgetRange,
    flowSource: "main_contract",
    objectives: plan.quoteDefaults.objectives,
    plan: plan.slug,
    projectType: plan.quoteDefaults.projectType
  });

  if (plan.quoteDefaults.references) {
    params.set("references", plan.quoteDefaults.references);
  }

  if (plan.quoteDefaults.timeline) {
    params.set("timeline", plan.quoteDefaults.timeline);
  }

  return `${config.ctas.quoteBase}?${params.toString()}`;
}
