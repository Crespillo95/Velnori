export type LocalServiceIconKey =
  | "bolt"
  | "shield"
  | "wrench"
  | "building"
  | "layers"
  | "spark"
  | "bath"
  | "kitchen"
  | "home"
  | "cpu"
  | "phone"
  | "check";

export type LocalServicesThemeKey =
  | "electric-urgent"
  | "electric-corporate"
  | "reform-architectural"
  | "kitchen-light"
  | "bath-spa"
  | "builder-solid"
  | "smart-tech"
  | "hybrid-complete";

export type LocalServicesHeroLayout =
  | "urgent"
  | "corporate"
  | "editorial"
  | "gallery"
  | "spa"
  | "builder"
  | "tech"
  | "hybrid";

export type LocalServicesPremiumDemoDefinition = {
  slug: string;
  serviceSlug: string;
  categorySlug: "electricistas" | "empresas-de-reformas";
  demoTitle: string;
  demoDescription: string;
  quoteHref: string;
  backHref: string;
  themeKey: LocalServicesThemeKey;
  heroLayout: LocalServicesHeroLayout;
  pageMeta: {
    businessName: string;
    sector: string;
    styleVariant: string;
    tagline: string;
    intro: string;
    heroImage: string;
    primaryCta: string;
    secondaryCta: string;
  };
  navigation: Array<{ label: string; href: string }>;
  brand: {
    shortName: string;
    location: string;
    coverage: string;
    phone: string;
    phoneDisplay: string;
    whatsapp: string;
    email: string;
    schedule: string;
    emergencyLabel?: string;
    responseTime: string;
    certifications: string[];
  };
  concept: {
    visualConcept: string;
    palette: string[];
    tone: string;
    structure: string[];
  };
  hero: {
    eyebrow: string;
    title: string;
    description: string;
    badges: string[];
    metrics: Array<{ value: string; label: string }>;
    highlightCards: Array<{ label: string; title: string; body: string }>;
    quickFacts: string[];
  };
  trust: {
    eyebrow: string;
    heading: string;
    body: string;
    stats: Array<{ value: string; label: string; detail: string }>;
    assurances: string[];
  };
  services: {
    eyebrow: string;
    heading: string;
    body: string;
    items: Array<{ icon: LocalServiceIconKey; title: string; body: string; bullets: string[] }>;
  };
  projects: {
    eyebrow: string;
    heading: string;
    body: string;
    items: Array<{
      title: string;
      location: string;
      service: string;
      summary: string;
      result: string;
      image: string;
    }>;
  };
  process: {
    eyebrow: string;
    heading: string;
    body: string;
    steps: Array<{ step: string; title: string; body: string }>;
  };
  testimonials: {
    eyebrow: string;
    heading: string;
    body: string;
    items: Array<{ quote: string; author: string; role: string }>;
  };
  contact: {
    eyebrow: string;
    heading: string;
    body: string;
    formTitle: string;
    details: Array<{ label: string; value: string }>;
    bullets: string[];
  };
  faq: {
    eyebrow: string;
    heading: string;
    items: Array<{ question: string; answer: string }>;
  };
  footer: {
    closing: string;
    areas: string[];
    note: string;
  };
  model: {
    id: string;
    name: string;
    subtitle: string;
    description: string;
    visualStyle: string;
    thumbnailImage: string;
    coverImage: string;
    features: string[];
    ctaLabel: string;
  };
};

const localServiceSharedNavigation = [
  { label: "Servicios", href: "#servicios" },
  { label: "Proyectos", href: "#proyectos" },
  { label: "Proceso", href: "#proceso" },
  { label: "Contacto", href: "#contacto" }
] as const;

export const localServicesPremiumDemos = [
  {
    slug: "electricista-urgente-premium",
    serviceSlug: "electricista-urgente-premium",
    categorySlug: "electricistas",
    demoTitle: "Electricista urgente premium",
    demoDescription:
      "Demo premium para electricista urgente con teléfono visible, CTA persistentes, bloques de confianza y estructura orientada a conversión rápida.",
    quoteHref: "/quote?demo=electricista-urgente-premium",
    backHref: "/catalogo/electricistas",
    themeKey: "electric-urgent",
    heroLayout: "urgent",
    pageMeta: {
      businessName: "Voltia Express",
      sector: "Electricista urgente en Madrid",
      styleVariant: "Técnico premium con acento eléctrico medido",
      tagline: "Averías, cortes, cuadros y urgencias resueltas con lectura comercial inmediata y contacto visible desde el primer scroll.",
      intro:
        "Voltia Express se presenta como una empresa de respuesta rápida para viviendas, locales y comunidades que necesitan un electricista serio, acreditado y fácil de contactar.",
      heroImage:
        "https://images.unsplash.com/photo-1621905252507-b35492cc74b4?auto=format&fit=crop&w=1800&q=80",
      primaryCta: "Solicitar asistencia",
      secondaryCta: "Llamar ahora"
    },
    navigation: [...localServiceSharedNavigation],
    brand: {
      shortName: "Voltia",
      location: "Madrid",
      coverage: "Madrid capital, Pozuelo, Majadahonda y corredor A-6",
      phone: "tel:+34910051234",
      phoneDisplay: "910 051 234",
      whatsapp: "https://wa.me/34910051234",
      email: "hola@voltiaexpress.es",
      schedule: "24/7 para urgencias · Presupuestos de 08:00 a 20:00",
      emergencyLabel: "Urgencias eléctricas",
      responseTime: "Atención inicial en menos de 15 minutos",
      certifications: ["Instaladores autorizados", "Boletines y certificados", "Cobertura para hogares y locales"]
    },
    concept: {
      visualConcept: "Hero de impacto directo con tarjeta de llamada inmediata, sensación de rapidez y seguridad técnica.",
      palette: ["Azul noche", "Grafito", "Blanco técnico", "Amarillo eléctrico"],
      tone: "Directo, resolutivo, fiable y sin dramatismo exagerado.",
      structure: ["Hero urgente", "Confianza operativa", "Servicios clave", "Casos rápidos", "Contacto persistente"]
    },
    hero: {
      eyebrow: "Electricista urgente · Madrid",
      title: "Solucionamos averías eléctricas con respuesta rápida y ejecución limpia.",
      description:
        "La propuesta deja claro qué hacen, dónde trabajan y cuál es el siguiente paso. El teléfono, WhatsApp y solicitud de asistencia están visibles sin depender de scroll largo.",
      badges: ["Urgencias 24/7", "Presupuesto sin compromiso", "Instaladores autorizados", "Llegada rápida"],
      metrics: [
        { value: "15 min", label: "Para devolver la llamada inicial" },
        { value: "+1.900", label: "Avisos atendidos en vivienda y local" },
        { value: "24/7", label: "Cobertura para averías urgentes" }
      ],
      highlightCards: [
        {
          label: "Qué vende este hero",
          title: "Rapidez sin parecer improvisada",
          body: "El mensaje transmite urgencia y control a la vez: no es un servicio barato, es un servicio que da tranquilidad inmediata."
        },
        {
          label: "Cómo reduce fricción",
          title: "Llamar, escribir o pedir diagnóstico",
          body: "Se enseñan los tres caminos de contacto más útiles para un usuario nervioso que necesita resolver una incidencia ya."
        }
      ],
      quickFacts: [
        "Averías en vivienda, local y comunidad",
        "Sustitución de diferenciales, cuadros y cableado",
        "Boletines y revisiones de seguridad"
      ]
    },
    trust: {
      eyebrow: "Confianza inmediata",
      heading: "Una web de urgencias debe transmitir seguridad antes de prometer velocidad.",
      body:
        "Este bloque ordena la confianza comercial: experiencia, acreditación, tiempos de respuesta y claridad sobre el tipo de servicio cubierto.",
      stats: [
        { value: "12 años", label: "Operando en Madrid", detail: "Trayectoria estable para vivienda, negocio y comunidades." },
        { value: "98%", label: "Avisos cerrados en la primera visita", detail: "Se destaca eficacia y preparación del equipo." },
        { value: "2 h", label: "Ventana media de llegada", detail: "Mensaje claro, creíble y comercial." }
      ],
      assurances: [
        "Equipo propio con certificación eléctrica",
        "Cobertura para particulares, comunidades y pequeños negocios",
        "Diagnóstico explicado antes de intervenir",
        "Partes de trabajo y garantía por escrito"
      ]
    },
    services: {
      eyebrow: "Servicios",
      heading: "Oferta compacta, legible y pensada para búsquedas reales de alta intención.",
      body:
        "Se priorizan los servicios con más urgencia comercial y más volumen de búsqueda: averías, cuadros, boletines, iluminación y mantenimiento.",
      items: [
        {
          icon: "bolt",
          title: "Averías y urgencias",
          body: "Cortes de luz, saltos de diferencial, sobrecargas y fallos intermitentes.",
          bullets: ["Diagnóstico rápido", "Material habitual en furgoneta", "Atención a viviendas y locales"]
        },
        {
          icon: "shield",
          title: "Cuadros y seguridad",
          body: "Revisión y sustitución de magnetotérmicos, diferenciales y protecciones.",
          bullets: ["Actualización de cuadro", "Corrección de defectos", "Más seguridad eléctrica"]
        },
        {
          icon: "wrench",
          title: "Boletines y certificaciones",
          body: "Documentación técnica para altas, reformas o adecuaciones de instalación.",
          bullets: ["Boletín eléctrico", "Revisión previa", "Gestión clara del proceso"]
        },
        {
          icon: "spark",
          title: "Iluminación e instalación interior",
          body: "Puntos de luz, mecanismos, enchufes y mejoras funcionales.",
          bullets: ["Sustituciones limpias", "Acabado cuidado", "Explicación simple al cliente"]
        }
      ]
    },
    projects: {
      eyebrow: "Trabajos realizados",
      heading: "Casos presentados como intervenciones reales, no como una galería genérica.",
      body:
        "Cada tarjeta resume el tipo de incidencia, la zona y el resultado para reforzar solvencia y cercanía local.",
      items: [
        {
          title: "Cuadro general renovado",
          location: "Chamartín",
          service: "Urgencia en vivienda",
          summary: "Sustitución de protecciones tras disparos continuos y revisión de línea de cocina.",
          result: "Instalación estabilizada el mismo día y parte de trabajo entregado al cierre.",
          image: "https://images.unsplash.com/photo-1621905251918-48416bd8575a?auto=format&fit=crop&w=1200&q=80"
        },
        {
          title: "Avería nocturna en local",
          location: "Chamberí",
          service: "Negocio",
          summary: "Recuperación de suministro parcial, identificación de fallo y reparación antes de apertura.",
          result: "El negocio abrió con normalidad a primera hora.",
          image: "https://images.unsplash.com/photo-1555963966-b7ae5404b6ed?auto=format&fit=crop&w=1200&q=80"
        },
        {
          title: "Boletín para cambio de potencia",
          location: "Pozuelo",
          service: "Certificación",
          summary: "Revisión completa de instalación unifamiliar y adecuación de pequeños puntos pendientes.",
          result: "Documentación lista para tramitar sin fricción.",
          image: "https://images.unsplash.com/photo-1581092921461-eab62e97a780?auto=format&fit=crop&w=1200&q=80"
        }
      ]
    },
    process: {
      eyebrow: "Proceso",
      heading: "La secuencia comercial reduce incertidumbre y acelera el contacto.",
      body:
        "En urgencias conviene explicar el flujo en cuatro pasos simples para que el cliente sepa qué ocurrirá después de escribir o llamar.",
      steps: [
        { step: "01", title: "Llamada o WhatsApp", body: "Se recoge la incidencia, la zona y el nivel de urgencia." },
        { step: "02", title: "Diagnóstico inicial", body: "Se prioriza el aviso y se informa de ventana estimada de llegada." },
        { step: "03", title: "Intervención", body: "El técnico revisa, explica y ejecuta con material habitual de sustitución." },
        { step: "04", title: "Cierre y garantía", body: "Se entrega parte de trabajo, recomendaciones y garantía del servicio realizado." }
      ]
    },
    testimonials: {
      eyebrow: "Reseñas",
      heading: "Pocas opiniones, bien escritas y centradas en confianza operativa.",
      body:
        "El tono evita parecer marketplace. Se refuerzan rapidez, limpieza, claridad en el diagnóstico y sensación de empresa seria.",
      items: [
        {
          quote: "Nos atendieron de noche, llegaron dentro de la ventana que nos dijeron y dejaron el cuadro perfectamente explicado.",
          author: "Marina Ortega",
          role: "Propietaria · Tetuán"
        },
        {
          quote: "Necesitábamos reabrir el local al día siguiente y respondieron con mucha más seriedad que otras opciones que llamamos.",
          author: "Javier Ríos",
          role: "Gerente de cafetería"
        }
      ]
    },
    contact: {
      eyebrow: "Solicitud de asistencia",
      heading: "El bloque de contacto combina formulario corto, teléfono y WhatsApp para captar sin fricción.",
      body:
        "La prioridad no es llenar la sección con texto, sino ofrecer el siguiente paso correcto en móvil y desktop con botones grandes y datos visibles.",
      formTitle: "Cuéntanos la incidencia y te devolvemos la llamada",
      details: [
        { label: "Teléfono", value: "910 051 234" },
        { label: "WhatsApp", value: "Disponible para fotos y vídeos de la avería" },
        { label: "Zona", value: "Madrid capital y noroeste" }
      ],
      bullets: ["Presupuesto sin compromiso cuando procede", "Atención priorizada para avisos urgentes", "Respuesta clara también fuera de horario comercial"]
    },
    faq: {
      eyebrow: "FAQ",
      heading: "Preguntas frecuentes antes de llamar a un electricista urgente.",
      items: [
        {
          question: "¿Atendéis urgencias por la noche o fines de semana?",
          answer: "Sí. La demo muestra una empresa con servicio urgente 24/7 y filtro rápido por tipo de incidencia y zona."
        },
        {
          question: "¿Podéis emitir boletín o certificado?",
          answer: "Sí, cuando la instalación lo permite tras revisión previa. Se explica como servicio técnico real, no como reclamo ambiguo."
        },
        {
          question: "¿Trabajáis también en locales y comunidades?",
          answer: "Sí. La oferta se presenta para vivienda, negocio y comunidades pequeñas con el mismo enfoque de rapidez y orden."
        }
      ]
    },
    footer: {
      closing: "Electricista urgente con imagen premium, CTA visibles y una estructura hecha para convertir rápido.",
      areas: ["Madrid centro", "Chamartín", "Chamberí", "Pozuelo", "Majadahonda"],
      note: "Demo comercial pensada para captar llamadas y solicitudes de asistencia."
    },
    model: {
      id: "model-electricista-urgente-premium",
      name: "Electricista urgente premium",
      subtitle: "Conversión rápida con teléfono visible, confianza técnica y CTA persistentes.",
      description: "Una demo ideal para captar incidencias urgentes y trabajos eléctricos de alta intención comercial.",
      visualStyle: "Respuesta rápida y confianza técnica",
      thumbnailImage:
        "https://images.unsplash.com/photo-1621905252507-b35492cc74b4?auto=format&fit=crop&w=1200&q=80",
      coverImage:
        "https://images.unsplash.com/photo-1621905252507-b35492cc74b4?auto=format&fit=crop&w=1400&q=80",
      features: ["Llamada visible", "WhatsApp", "Urgencias 24/7", "Prueba local"],
      ctaLabel: "Explorar demo"
    }
  },
  {
    slug: "instalaciones-electricas-hogar-negocio",
    serviceSlug: "instalaciones-electricas-hogar-negocio",
    categorySlug: "electricistas",
    demoTitle: "Empresa de instalaciones eléctricas para hogar y negocio",
    demoDescription:
      "Demo premium para empresa de instalaciones eléctricas con tono más corporativo, servicios para hogar y negocio, mantenimiento y credenciales visibles.",
    quoteHref: "/quote?demo=instalaciones-electricas-hogar-negocio",
    backHref: "/catalogo/electricistas",
    themeKey: "electric-corporate",
    heroLayout: "corporate",
    pageMeta: {
      businessName: "NexoVolt Instalaciones",
      sector: "Instalaciones eléctricas para hogar y negocio",
      styleVariant: "Corporativo técnico con grid limpio y autoridad B2B local",
      tagline: "Una demo preparada para vender instalaciones, mantenimiento y certificación con lectura de empresa consolidada.",
      intro:
        "NexoVolt Instalaciones se presenta como una firma ordenada, solvente y técnica para proyectos eléctricos en vivienda, retail, oficinas y comunidades.",
      heroImage:
        "https://images.unsplash.com/photo-1581092160607-ee22731d8c67?auto=format&fit=crop&w=1800&q=80",
      primaryCta: "Solicitar presupuesto",
      secondaryCta: "Ver servicios"
    },
    navigation: [...localServiceSharedNavigation],
    brand: {
      shortName: "NexoVolt",
      location: "Barcelona",
      coverage: "Barcelona, Hospitalet, Sant Cugat y Vallès",
      phone: "tel:+34932041888",
      phoneDisplay: "932 041 888",
      whatsapp: "https://wa.me/34932041888",
      email: "proyectos@nexovolt.es",
      schedule: "Lunes a viernes · 08:00 a 19:00",
      responseTime: "Respuesta técnica en el mismo día laborable",
      certifications: ["Instalaciones de baja tensión", "Mantenimiento preventivo", "Boletines y legalizaciones"]
    },
    concept: {
      visualConcept: "Hero sobrio con datos de empresa, panel de contratos y métricas técnicas para proyectar solvencia.",
      palette: ["Azul petróleo", "Acero", "Blanco", "Cian sutil"],
      tone: "Profesional, claro, técnico y más corporativo que urgente.",
      structure: ["Hero corporativo", "Bloque de credenciales", "Servicios por vertical", "Proyectos", "Mantenimiento y contacto"]
    },
    hero: {
      eyebrow: "Instalaciones y mantenimiento",
      title: "Instalaciones eléctricas bien ejecutadas para vivienda, negocio y comunidades.",
      description:
        "La cabecera transmite que no es un autónomo improvisado ni una empresa fría. Es una firma local con dirección comercial clara y capacidad real para proyectos recurrentes.",
      badges: ["Hogar y negocio", "Mantenimiento preventivo", "Boletines", "Equipo propio"],
      metrics: [
        { value: "350+", label: "Instalaciones completadas" },
        { value: "48 h", label: "Para visita técnica habitual" },
        { value: "3 líneas", label: "Residencial, negocio y comunidades" }
      ],
      highlightCards: [
        {
          label: "Enfoque comercial",
          title: "Más empresa que taller",
          body: "La composición y el copy elevan la percepción para captar tanto presupuestos residenciales como contratos de mantenimiento."
        },
        {
          label: "Valor visual",
          title: "Técnico premium sin parecer industrial frío",
          body: "Se combinan orden, claridad y acentos de precisión para reforzar confianza sin caer en una web plana."
        }
      ],
      quickFacts: [
        "Instalaciones nuevas y reformas",
        "Cuadros, alumbrado y canalización",
        "Mantenimiento para retail y oficinas"
      ]
    },
    trust: {
      eyebrow: "Credenciales",
      heading: "La confianza aquí se construye con datos operativos y capacidad visible.",
      body:
        "Se enseñan experiencia, cobertura y especialización para que el visitante perciba empresa seria, no solo servicio puntual.",
      stats: [
        { value: "16 años", label: "En instalaciones y legalizaciones", detail: "Trayectoria estable para proyectos y mantenimiento." },
        { value: "120", label: "Clientes recurrentes activos", detail: "Comunidades, tiendas, oficinas y particulares." },
        { value: "72 h", label: "Para presupuesto cerrado", detail: "Compromiso comercial claro y creíble." }
      ],
      assurances: [
        "Instaladores certificados y coordinación técnica",
        "Visita previa para proyecto, reforma o adecuación",
        "Soporte para mantenimiento recurrente",
        "Documentación y seguimiento con lenguaje claro"
      ]
    },
    services: {
      eyebrow: "Servicios",
      heading: "Oferta presentada por necesidad real del cliente, no por jerga técnica.",
      body:
        "El bloque separa bien residencial, negocio y mantenimiento, lo que ayuda a filtrar consultas y a mejorar la lectura comercial.",
      items: [
        {
          icon: "building",
          title: "Instalaciones para negocio",
          body: "Adecuaciones eléctricas, iluminación, cuadros y mantenimiento para locales, oficinas y retail.",
          bullets: ["Visita técnica", "Planificación por fases", "Interrupción mínima de la actividad"]
        },
        {
          icon: "home",
          title: "Vivienda y reformas",
          body: "Instalación completa, renovación de cableado, mecanismos y mejora de seguridad en hogares.",
          bullets: ["Pisos y unifamiliares", "Coordinación con reforma", "Acabado limpio"]
        },
        {
          icon: "shield",
          title: "Legalización y boletines",
          body: "Revisión de la instalación y documentación para altas, ampliaciones y adecuaciones.",
          bullets: ["Boletines", "Certificados", "Corrección de incidencias"]
        },
        {
          icon: "check",
          title: "Mantenimiento preventivo",
          body: "Revisiones programadas para reducir incidencias y dar continuidad a la instalación.",
          bullets: ["Planes mensuales", "Partes técnicos", "Seguimiento rápido"]
        }
      ]
    },
    projects: {
      eyebrow: "Proyectos",
      heading: "Casos con lectura corporativa pero aterrizados al negocio local.",
      body:
        "Los proyectos enseñan tipología, zona y resultado para reforzar experiencia real sin parecer portfolio vacío.",
      items: [
        {
          title: "Adecuación eléctrica de clínica dental",
          location: "Eixample",
          service: "Negocio",
          summary: "Actualización de cuadro, líneas dedicadas e iluminación técnica para reforma de local sanitario.",
          result: "Instalación lista para apertura y con documentación cerrada.",
          image: "https://images.unsplash.com/photo-1573496773905-f5b17e717f05?auto=format&fit=crop&w=1200&q=80"
        },
        {
          title: "Renovación integral en vivienda",
          location: "Sant Cugat",
          service: "Residencial",
          summary: "Nueva distribución eléctrica coordinada con reforma completa y domótica básica en iluminación.",
          result: "Instalación más segura, flexible y lista para futuras ampliaciones.",
          image: "https://images.unsplash.com/photo-1484154218962-a197022b5858?auto=format&fit=crop&w=1200&q=80"
        },
        {
          title: "Mantenimiento para comunidad",
          location: "Hospitalet",
          service: "Comunidad",
          summary: "Revisión periódica de zonas comunes, alumbrado y cuadros de servicios.",
          result: "Menos incidencias y mejor seguimiento de intervenciones.",
          image: "https://images.unsplash.com/photo-1497366754035-f200968a6e72?auto=format&fit=crop&w=1200&q=80"
        }
      ]
    },
    process: {
      eyebrow: "Cómo trabajan",
      heading: "Un proceso simple refuerza profesionalidad y quita fricción al presupuesto.",
      body:
        "La secuencia está pensada para proyectos eléctricos normales, no para urgencias. Eso cambia el tono y mejora la percepción de orden.",
      steps: [
        { step: "01", title: "Toma de datos", body: "Se recoge el tipo de proyecto, uso del espacio y zona de actuación." },
        { step: "02", title: "Visita técnica", body: "Se revisa instalación actual, condicionantes y alcance real del trabajo." },
        { step: "03", title: "Presupuesto claro", body: "Se presenta propuesta con partidas entendibles y tiempos orientativos." },
        { step: "04", title: "Ejecución y seguimiento", body: "La obra se coordina, documenta y cierra con revisión final." }
      ]
    },
    testimonials: {
      eyebrow: "Prueba social",
      heading: "Se valora la organización tanto como la parte técnica.",
      body:
        "El objetivo no es parecer una empresa enorme, sino una empresa muy fiable y bien llevada.",
      items: [
        {
          quote: "Muy ordenados desde la visita hasta la entrega. El presupuesto era claro y la coordinación con la reforma fue impecable.",
          author: "Andrea Puig",
          role: "Propietaria de vivienda"
        },
        {
          quote: "Buscábamos una empresa que hablara claro y no solo en términos técnicos. Respondieron justo así.",
          author: "Sergio Vidal",
          role: "Administrador de fincas"
        }
      ]
    },
    contact: {
      eyebrow: "Presupuesto",
      heading: "Formulario, teléfono y WhatsApp preparados para leads de hogar y negocio.",
      body:
        "La sección final combina formulario cómodo, información de cobertura y vías directas de contacto para presupuesto o mantenimiento.",
      formTitle: "Cuéntanos el proyecto o la revisión que necesitas",
      details: [
        { label: "Teléfono", value: "932 041 888" },
        { label: "Cobertura", value: "Barcelona y Vallès" },
        { label: "Horario", value: "08:00 a 19:00 · Lunes a viernes" }
      ],
      bullets: ["Visita técnica para proyectos", "Respuesta profesional en el mismo día laborable", "Atención también a comunidades y retail"]
    },
    faq: {
      eyebrow: "FAQ",
      heading: "Dudas frecuentes antes de pedir presupuesto de instalación eléctrica.",
      items: [
        {
          question: "¿Trabajáis solo para particulares?",
          answer: "No. La demo está pensada para captar hogar, negocio y mantenimiento de comunidades en una misma web ordenada."
        },
        {
          question: "¿Podéis coordinaros con una reforma integral?",
          answer: "Sí. Se presenta como empresa preparada para entrar en proyectos coordinados con otros oficios."
        },
        {
          question: "¿Hacéis mantenimiento recurrente?",
          answer: "Sí, especialmente para locales, oficinas y comunidades que necesitan revisiones o soporte continuado."
        }
      ]
    },
    footer: {
      closing: "Instalaciones eléctricas con presencia más corporativa, CTA claros y una estructura útil para vender proyectos y mantenimiento.",
      areas: ["Barcelona", "Hospitalet", "Sant Cugat", "Vallès"],
      note: "Demo comercial enfocada a presupuestos y contratos recurrentes."
    },
    model: {
      id: "model-instalaciones-electricas-hogar-negocio",
      name: "Instalaciones eléctricas hogar y negocio",
      subtitle: "Más corporativa, con foco en instalaciones, mantenimiento y credenciales visibles.",
      description: "Una referencia útil para empresas eléctricas que quieren parecer más sólidas y mejor organizadas.",
      visualStyle: "Corporativo técnico premium",
      thumbnailImage:
        "https://images.unsplash.com/photo-1581092160607-ee22731d8c67?auto=format&fit=crop&w=1200&q=80",
      coverImage:
        "https://images.unsplash.com/photo-1581092160607-ee22731d8c67?auto=format&fit=crop&w=1400&q=80",
      features: ["Residencial y negocio", "Mantenimiento", "Boletines", "Proceso claro"],
      ctaLabel: "Explorar demo"
    }
  },
  {
    slug: "reformas-integrales-viviendas-premium",
    serviceSlug: "reformas-integrales-viviendas-premium",
    categorySlug: "empresas-de-reformas",
    demoTitle: "Empresa de reformas integrales de viviendas",
    demoDescription:
      "Demo elegante para empresa de reformas integrales, centrada en calidad, proceso, proyectos realizados y solicitud de presupuesto premium.",
    quoteHref: "/quote?demo=reformas-integrales-viviendas-premium",
    backHref: "/catalogo/empresas-de-reformas",
    themeKey: "reform-architectural",
    heroLayout: "editorial",
    pageMeta: {
      businessName: "Piedra Viva Reformas",
      sector: "Empresa de reformas integrales de viviendas",
      styleVariant: "Sobrio arquitectónico con composición editorial y tono premium creíble",
      tagline: "Una web pensada para vender confianza, detalle, proceso y resultados residenciales de ticket medio-alto.",
      intro:
        "Piedra Viva Reformas se plantea como una empresa de reforma integral con dirección de obra cuidada, ejecución seria y un portfolio que ayuda a cerrar presupuestos mejor filtrados.",
      heroImage:
        "https://images.unsplash.com/photo-1513694203232-719a280e022f?auto=format&fit=crop&w=1800&q=80",
      primaryCta: "Pedir presupuesto",
      secondaryCta: "Ver proyectos"
    },
    navigation: [...localServiceSharedNavigation],
    brand: {
      shortName: "Piedra Viva",
      location: "Valencia",
      coverage: "Valencia capital, Rocafort, Godella y área metropolitana",
      phone: "tel:+34961244780",
      phoneDisplay: "961 244 780",
      whatsapp: "https://wa.me/34961244780",
      email: "estudio@piedraviva.es",
      schedule: "Lunes a viernes · 09:00 a 18:30",
      responseTime: "Propuesta inicial en 48 horas tras visita",
      certifications: ["Reforma integral", "Coordinación de oficios", "Garantía de obra"]
    },
    concept: {
      visualConcept: "Lenguaje arquitectónico, ritmo editorial y mucho peso de proyecto para elevar valor percibido.",
      palette: ["Antracita", "Beige piedra", "Blanco roto", "Negro suave"],
      tone: "Seguro, elegante, cercano y muy orientado a confianza.",
      structure: ["Hero aspiracional", "Prueba de solvencia", "Servicios claros", "Proyectos", "Proceso y presupuesto"]
    },
    hero: {
      eyebrow: "Reformas integrales · Valencia",
      title: "Diseñamos y ejecutamos reformas integrales con más orden, detalle y control de obra.",
      description:
        "La demo busca que una familia o un propietario vea una empresa seria desde el primer impacto: proyecto, ejecución y acompañamiento en una sola lectura comercial.",
      badges: ["Vivienda completa", "Equipo coordinado", "Presupuesto detallado", "Acompañamiento de obra"],
      metrics: [
        { value: "140+", label: "Reformas residenciales entregadas" },
        { value: "6-10 sem", label: "Para obra media de vivienda" },
        { value: "1 interlocutor", label: "Durante todo el proyecto" }
      ],
      highlightCards: [
        {
          label: "Dirección visual",
          title: "Más estudio serio que constructora genérica",
          body: "Se cuida la composición para proyectar criterio sin perder claridad comercial ni confianza local."
        },
        {
          label: "Enfoque de venta",
          title: "Portfolio y proceso como motor de conversión",
          body: "El proyecto terminado y la manera de trabajar ayudan a justificar ticket, tiempos y decisión."
        }
      ],
      quickFacts: [
        "Reformas integrales de piso y vivienda unifamiliar",
        "Coordinación de albañilería, cocina, baño e instalaciones",
        "Seguimiento de obra con calendario claro"
      ]
    },
    trust: {
      eyebrow: "Solvencia",
      heading: "La confianza no se apoya solo en fotos bonitas: se apoya en orden, garantías y método.",
      body:
        "Aquí se refuerza lo que más preocupa en una reforma: control de obra, interlocución, plazos realistas y acabado.",
      stats: [
        { value: "14 años", label: "Reformando viviendas", detail: "Experiencia suficiente para transmitir estabilidad." },
        { value: "4,9/5", label: "Valoración media de clientes", detail: "Se usa como prueba social sobria." },
        { value: "3 años", label: "De garantía en partidas clave", detail: "Mensaje comercial creíble y tranquilizador." }
      ],
      assurances: [
        "Visita inicial y propuesta técnica sin compromiso",
        "Calendario, hitos y seguimiento de obra",
        "Coordinación centralizada de oficios",
        "Entrega limpia y repaso final antes del cierre"
      ]
    },
    services: {
      eyebrow: "Servicios",
      heading: "Servicios organizados como una empresa real que vende soluciones completas.",
      body:
        "La sección evita el listado interminable y prioriza las líneas que mejor explican el negocio y el ticket medio.",
      items: [
        {
          icon: "layers",
          title: "Reforma integral de vivienda",
          body: "Proyecto completo para actualizar distribución, acabados e instalaciones.",
          bullets: ["Piso completo", "Unifamiliares", "Coordinación integral"]
        },
        {
          icon: "kitchen",
          title: "Cocinas a medida",
          body: "Diseño funcional, mobiliario y ejecución coordinada de albañilería, agua y electricidad.",
          bullets: ["Layout optimizado", "Materiales duraderos", "Montaje preciso"]
        },
        {
          icon: "bath",
          title: "Baños contemporáneos",
          body: "Reformas compactas y bien resueltas para ganar confort, orden y valor en vivienda.",
          bullets: ["Cambio de bañera por ducha", "Microcemento o porcelánico", "Carpintería y mamparas"]
        },
        {
          icon: "spark",
          title: "Instalaciones dentro de reforma",
          body: "Actualización eléctrica y fontanería como parte de la obra, sin externalizaciones confusas.",
          bullets: ["Electricidad", "Fontanería", "Iluminación"]
        }
      ]
    },
    projects: {
      eyebrow: "Proyectos",
      heading: "Portfolio residencial con sensación de trabajo real y no de galería decorativa.",
      body:
        "Se enseña tipología, zona y mejora lograda para ayudar a una familia a imaginar su propia reforma.",
      items: [
        {
          title: "Piso familiar replanteado por completo",
          location: "Ruzafa",
          service: "Reforma integral",
          summary: "Nueva distribución, cocina abierta, iluminación lineal y actualización completa de materiales.",
          result: "Una vivienda más luminosa, funcional y lista para entrar a vivir.",
          image: "https://images.unsplash.com/photo-1505693416388-ac5ce068fe85?auto=format&fit=crop&w=1200&q=80"
        },
        {
          title: "Reforma de vivienda para alquiler premium",
          location: "Pla del Remei",
          service: "Reforma integral",
          summary: "Actualización de baño, cocina y acabados con foco en rentabilidad y durabilidad.",
          result: "Mayor valor percibido y salida al mercado con mejor presentación.",
          image: "https://images.unsplash.com/photo-1494526585095-c41746248156?auto=format&fit=crop&w=1200&q=80"
        },
        {
          title: "Unifamiliar con cocina abierta y suite renovada",
          location: "Godella",
          service: "Vivienda completa",
          summary: "Intervención por fases para modernizar espacios de día y zona de descanso.",
          result: "Obra coherente, más actual y mejor integrada.",
          image: "https://images.unsplash.com/photo-1513694203232-719a280e022f?auto=format&fit=crop&w=1200&q=80"
        }
      ]
    },
    process: {
      eyebrow: "Proceso de trabajo",
      heading: "Explicar bien el proceso es clave para vender una reforma premium y creíble.",
      body:
        "El visitante necesita ver orden, no promesas vacías. Este bloque convierte incertidumbre en claridad.",
      steps: [
        { step: "01", title: "Visita y briefing", body: "Se entiende el inmueble, prioridades, plazos y presupuesto orientativo." },
        { step: "02", title: "Propuesta y alcance", body: "Se presenta una propuesta clara con partidas, materiales y tiempos base." },
        { step: "03", title: "Ejecución coordinada", body: "La obra se desarrolla con interlocución única y seguimiento constante." },
        { step: "04", title: "Entrega y garantía", body: "Se revisa el resultado, se cierran remates y se documenta la entrega." }
      ]
    },
    testimonials: {
      eyebrow: "Clientes",
      heading: "Las reseñas ponen foco en tranquilidad, cumplimiento y acabado.",
      body:
        "Ese es el territorio real de decisión para una reforma de vivienda. La demo evita exagerar y refuerza confianza.",
      items: [
        {
          quote: "Nos convencieron por la sensación de orden y luego lo confirmaron en obra. Todo estuvo mucho más claro que en otros presupuestos.",
          author: "Laura Borrás",
          role: "Propietaria · Valencia"
        },
        {
          quote: "Muy buen equilibrio entre diseño, ejecución y trato. La vivienda ganó muchísimo y el proceso fue más llevadero de lo esperado.",
          author: "Pablo Sancho",
          role: "Cliente de reforma integral"
        }
      ]
    },
    contact: {
      eyebrow: "Presupuesto",
      heading: "La conversión se apoya en un formulario cómodo y datos de contacto bien visibles.",
      body:
        "La parte final baja a tierra la decisión: visita, presupuesto, zonas de trabajo y llamada directa si el proyecto ya está claro.",
      formTitle: "Cuéntanos qué vivienda quieres reformar",
      details: [
        { label: "Teléfono", value: "961 244 780" },
        { label: "Zona", value: "Valencia y área metropolitana" },
        { label: "Respuesta", value: "48 h tras visita o revisión de planos" }
      ],
      bullets: ["Presupuesto detallado", "Asesoramiento en materiales", "Seguimiento de obra y garantía"]
    },
    faq: {
      eyebrow: "FAQ",
      heading: "Preguntas frecuentes antes de contratar una reforma integral.",
      items: [
        {
          question: "¿Hacéis la cocina y el baño dentro de la misma reforma?",
          answer: "Sí. La demo está pensada para una empresa que coordina todas las partidas principales de una vivienda."
        },
        {
          question: "¿El presupuesto inicial es gratuito?",
          answer: "Sí, tras visita o revisión inicial del caso. Se presenta como una empresa clara en alcance y tiempos."
        },
        {
          question: "¿Trabajáis solo en Valencia capital?",
          answer: "No. Se muestra cobertura también en poblaciones de entorno para ampliar captación local realista."
        }
      ]
    },
    footer: {
      closing: "Reformas integrales con presencia elegante, portfolio serio y un proceso pensado para convertir mejor.",
      areas: ["Valencia", "Ruzafa", "Pla del Remei", "Godella", "Rocafort"],
      note: "Demo comercial para captar presupuestos de vivienda con mejor confianza inicial."
    },
    model: {
      id: "model-reformas-integrales-viviendas-premium",
      name: "Reformas integrales de viviendas",
      subtitle: "Elegante, creíble y centrada en calidad, proceso y portfolio residencial.",
      description: "Una demo para empresas de reforma que necesitan elevar percepción y cerrar leads mejor filtrados.",
      visualStyle: "Arquitectónico y sobrio",
      thumbnailImage:
        "https://images.unsplash.com/photo-1513694203232-719a280e022f?auto=format&fit=crop&w=1200&q=80",
      coverImage:
        "https://images.unsplash.com/photo-1513694203232-719a280e022f?auto=format&fit=crop&w=1400&q=80",
      features: ["Portfolio premium", "Proceso claro", "Presupuesto", "Prueba social"],
      ctaLabel: "Explorar demo"
    }
  },
  {
    slug: "reforma-cocinas-premium",
    serviceSlug: "reforma-cocinas-premium",
    categorySlug: "empresas-de-reformas",
    demoTitle: "Reforma de cocinas premium",
    demoDescription:
      "Demo aspiracional para reforma de cocinas con mucho peso visual, resultados, materiales y conversión a presupuesto.",
    quoteHref: "/quote?demo=reforma-cocinas-premium",
    backHref: "/catalogo/empresas-de-reformas",
    themeKey: "kitchen-light",
    heroLayout: "gallery",
    pageMeta: {
      businessName: "Atelier Cuarzo Cocinas",
      sector: "Reforma de cocinas premium",
      styleVariant: "Luminoso, cálido y orientado a resultado visual con credibilidad comercial",
      tagline: "Una demo donde la cocina terminada vende, pero la estructura sigue empujando a solicitud de presupuesto real.",
      intro:
        "Atelier Cuarzo Cocinas se plantea como una marca local especializada en cocinas premium con diseño funcional, materiales cuidados y ejecución completa.",
      heroImage:
        "https://images.unsplash.com/photo-1484154218962-a197022b5858?auto=format&fit=crop&w=1800&q=80",
      primaryCta: "Solicitar presupuesto",
      secondaryCta: "Ver cocinas"
    },
    navigation: [...localServiceSharedNavigation],
    brand: {
      shortName: "Atelier Cuarzo",
      location: "Málaga",
      coverage: "Málaga capital, Rincón, Benalmádena y Marbella",
      phone: "tel:+34951782130",
      phoneDisplay: "951 782 130",
      whatsapp: "https://wa.me/34951782130",
      email: "proyecto@ateliercuarzo.es",
      schedule: "Lunes a viernes · 09:30 a 18:30",
      responseTime: "Respuesta inicial en un día laborable",
      certifications: ["Diseño + ejecución", "Mobiliario a medida", "Coordinación de instalaciones"]
    },
    concept: {
      visualConcept: "Hero muy visual con cocina protagonista, tonos claros y sensación de transformación deseable pero real.",
      palette: ["Blanco cálido", "Piedra suave", "Madera clara", "Negro preciso"],
      tone: "Aspiracional, luminoso, ordenado y muy enfocado a resultados.",
      structure: ["Hero visual", "Prueba de valor", "Servicios", "Galería de cocinas", "Presupuesto"]
    },
    hero: {
      eyebrow: "Cocinas premium · Málaga",
      title: "Creamos cocinas más luminosas, funcionales y mejor resueltas para el día a día.",
      description:
        "La home trabaja como una combinación de showroom digital y landing comercial: se ve resultado, se entiende el proceso y se facilita el presupuesto.",
      badges: ["Diseño + obra", "Mobiliario a medida", "Materiales duraderos", "Presupuesto guiado"],
      metrics: [
        { value: "90+", label: "Cocinas entregadas" },
        { value: "4-6 sem", label: "Para reforma media" },
        { value: "3D previo", label: "Para visualizar el resultado" }
      ],
      highlightCards: [
        {
          label: "Qué hace bien",
          title: "Vende transformación sin parecer catálogo vacío",
          body: "Las imágenes pesan mucho, pero el contenido comercial aterriza la decisión con proceso, presupuesto y confianza."
        },
        {
          label: "Por qué convierte",
          title: "Muestra resultado, materiales y siguiente paso",
          body: "Eso reduce la duda de familias que comparan varias empresas y quieren claridad desde el móvil."
        }
      ],
      quickFacts: [
        "Reforma integral de cocina",
        "Islas, almacenamiento y nueva iluminación",
        "Coordinación de agua, electricidad y revestimientos"
      ]
    },
    trust: {
      eyebrow: "Valor y confianza",
      heading: "Una cocina premium se vende por el resultado, pero se contrata por la tranquilidad que transmite la empresa.",
      body:
        "Este bloque aterriza lo bonito en argumentos comerciales: experiencia, materiales, plazos y acompañamiento.",
      stats: [
        { value: "11 años", label: "Especializados en cocinas", detail: "Enfoque muy claro y fácil de entender." },
        { value: "7 días", label: "Para propuesta visual base", detail: "Rapidez comercial sin prometer imposibles." },
        { value: "100%", label: "Proyecto con medición previa", detail: "Mensaje de control y precisión." }
      ],
      assurances: [
        "Diseño funcional según uso real de la vivienda",
        "Selección de acabados y herrajes con asesoramiento",
        "Coordinación completa de gremios",
        "Entrega con revisión de remates y ajustes"
      ]
    },
    services: {
      eyebrow: "Qué incluyen",
      heading: "Servicios enfocados a una cocina completa y bien pensada.",
      body:
        "La estructura prioriza lo que el cliente entiende y valora: diseño, obra, mobiliario, iluminación y detalles de uso.",
      items: [
        {
          icon: "kitchen",
          title: "Rediseño de distribución",
          body: "Optimizamos paso, almacenaje, zona de trabajo e integración con salón si conviene.",
          bullets: ["Mejor circulación", "Más luz", "Uso diario más cómodo"]
        },
        {
          icon: "layers",
          title: "Mobiliario y superficies",
          body: "Frentes, encimeras, columnas y soluciones de orden con criterios de durabilidad.",
          bullets: ["Acabados premium", "Medición exacta", "Materiales coherentes"]
        },
        {
          icon: "spark",
          title: "Iluminación e instalaciones",
          body: "Puntos de luz, enchufes, líneas y fontanería integradas con el nuevo diseño.",
          bullets: ["Luz de trabajo", "Nuevas tomas", "Cocina preparada para uso real"]
        },
        {
          icon: "check",
          title: "Obra y entrega final",
          body: "Demolición, revestimientos, montaje y revisión completa hasta el último detalle.",
          bullets: ["Plazos claros", "Montaje limpio", "Repaso final"]
        }
      ]
    },
    projects: {
      eyebrow: "Cocinas realizadas",
      heading: "Galería preparada para vender transformación y calidad percibida.",
      body:
        "Las tarjetas combinan foto atractiva con contexto útil: zona, tipo de reforma y resultado obtenido.",
      items: [
        {
          title: "Cocina abierta con isla",
          location: "Málaga Este",
          service: "Reforma premium",
          summary: "Apertura parcial al salón, nueva encimera de cuarzo e iluminación lineal integrada.",
          result: "Más amplitud visual, mejor circulación y una cocina mucho más actual.",
          image: "https://images.unsplash.com/photo-1484154218962-a197022b5858?auto=format&fit=crop&w=1200&q=80"
        },
        {
          title: "Cocina de vivienda vacacional",
          location: "Marbella",
          service: "Actualización completa",
          summary: "Mobiliario claro, electrodomésticos panelados y resistencia pensada para uso intensivo.",
          result: "Imagen más cuidada y mantenimiento más sencillo.",
          image: "https://images.unsplash.com/photo-1505693416388-ac5ce068fe85?auto=format&fit=crop&w=1200&q=80"
        },
        {
          title: "Reforma de cocina familiar",
          location: "Benalmádena",
          service: "Diseño + obra",
          summary: "Nuevo frente de trabajo, despensa oculta y solución de comedor diario.",
          result: "Un espacio más cómodo para cocinar, convivir y almacenar.",
          image: "https://images.unsplash.com/photo-1489515217757-5fd1be406fef?auto=format&fit=crop&w=1200&q=80"
        }
      ]
    },
    process: {
      eyebrow: "Proceso",
      heading: "El recorrido comercial está pensado para que pedir presupuesto resulte fácil.",
      body:
        "Se simplifican los pasos típicos de este servicio para mejorar conversión sin perder percepción premium.",
      steps: [
        { step: "01", title: "Brief y medidas", body: "Recogemos necesidades, fotos del espacio y referencias funcionales." },
        { step: "02", title: "Propuesta visual", body: "Se plantea distribución, materiales y rango económico orientativo." },
        { step: "03", title: "Obra coordinada", body: "Se ejecutan demoliciones, instalaciones, revestimientos y montaje." },
        { step: "04", title: "Entrega y ajuste", body: "Se revisan remates, herrajes, iluminación y uso real del espacio." }
      ]
    },
    testimonials: {
      eyebrow: "Testimonios",
      heading: "Comentarios centrados en resultado, orden y sensación de mejora real.",
      body:
        "El foco no está solo en lo bonita que queda la cocina, sino en lo fácil que fue el proceso.",
      items: [
        {
          quote: "Nos gustó que no vendían solo una cocina bonita. Pensaron muchísimo en cómo la íbamos a usar.",
          author: "Cristina Martín",
          role: "Cliente · Málaga"
        },
        {
          quote: "La diferencia está en el detalle y en que todo quedó muy bien coordinado. La web transmite justo esa sensación.",
          author: "Daniel Ponce",
          role: "Propietario de vivienda"
        }
      ]
    },
    contact: {
      eyebrow: "Presupuesto",
      heading: "Formulario claro para una cocina nueva, reforma parcial o renovación completa.",
      body:
        "La CTA principal se repite con suavidad y el visitante tiene siempre a mano teléfono, WhatsApp y cobertura.",
      formTitle: "Cuéntanos qué cocina quieres transformar",
      details: [
        { label: "Teléfono", value: "951 782 130" },
        { label: "Zona", value: "Málaga, Marbella y costa" },
        { label: "Respuesta", value: "En un día laborable" }
      ],
      bullets: ["Diseño funcional", "Mobiliario a medida", "Obra coordinada y acabados cuidados"]
    },
    faq: {
      eyebrow: "FAQ",
      heading: "Preguntas frecuentes antes de reformar una cocina.",
      items: [
        {
          question: "¿Podéis encargarse de toda la obra de cocina?",
          answer: "Sí. La demo está pensada para una empresa que diseña, ejecuta y coordina instalaciones y acabados."
        },
        {
          question: "¿Trabajáis con renders o propuesta visual previa?",
          answer: "Sí. Se comunica como parte de un proceso premium pero práctico para ayudar a decidir mejor."
        },
        {
          question: "¿Hacéis solo cocinas o también reformas integrales?",
          answer: "La marca aquí se posiciona en cocinas, aunque puede derivar después a servicios complementarios si conviene."
        }
      ]
    },
    footer: {
      closing: "Cocinas premium con peso visual, estructura comercial clara y un proceso fácil de vender a cliente real.",
      areas: ["Málaga", "Benalmádena", "Rincón", "Marbella"],
      note: "Demo para captar presupuestos de reforma de cocina con enfoque aspiracional y creíble."
    },
    model: {
      id: "model-reforma-cocinas-premium",
      name: "Reforma de cocinas premium",
      subtitle: "Aspiracional y muy visual, con galería fuerte y contacto claro.",
      description: "Una referencia pensada para vender cocinas premium con mejor percepción y mejor conversión.",
      visualStyle: "Luminoso y aspiracional",
      thumbnailImage:
        "https://images.unsplash.com/photo-1484154218962-a197022b5858?auto=format&fit=crop&w=1200&q=80",
      coverImage:
        "https://images.unsplash.com/photo-1484154218962-a197022b5858?auto=format&fit=crop&w=1400&q=80",
      features: ["Galería potente", "Materiales", "Proceso", "Presupuesto"],
      ctaLabel: "Explorar demo"
    }
  },
  {
    slug: "reforma-banos-moderna",
    serviceSlug: "reforma-banos-moderna",
    categorySlug: "empresas-de-reformas",
    demoTitle: "Reforma de baños moderna",
    demoDescription:
      "Demo para reforma de baños con estética limpia, confort visual, transformación y fuerte bloque de contacto orientado a conversión.",
    quoteHref: "/quote?demo=reforma-banos-moderna",
    backHref: "/catalogo/empresas-de-reformas",
    themeKey: "bath-spa",
    heroLayout: "spa",
    pageMeta: {
      businessName: "Bruma Bath Studio",
      sector: "Reforma de baños moderna",
      styleVariant: "Limpio, sereno y premium con foco en confort y transformación",
      tagline: "Un demo de baño que se siente cuidado, actual y muy fácil de convertir en presupuesto.",
      intro:
        "Bruma Bath Studio se presenta como un estudio local especializado en baños contemporáneos, cambios de bañera por ducha y reformas compactas con mucho valor percibido.",
      heroImage:
        "https://images.unsplash.com/photo-1620626011761-996317b8d101?auto=format&fit=crop&w=1800&q=80",
      primaryCta: "Solicitar presupuesto",
      secondaryCta: "Ver resultados"
    },
    navigation: [...localServiceSharedNavigation],
    brand: {
      shortName: "Bruma Bath",
      location: "Sevilla",
      coverage: "Sevilla capital, Dos Hermanas, Mairena y Aljarafe",
      phone: "tel:+34954811642",
      phoneDisplay: "954 811 642",
      whatsapp: "https://wa.me/34954811642",
      email: "proyectos@brumabath.es",
      schedule: "Lunes a viernes · 09:00 a 18:00",
      responseTime: "Propuesta orientativa en 24-48 horas",
      certifications: ["Cambio de bañera por ducha", "Baños completos", "Acabados y mamparas"]
    },
    concept: {
      visualConcept: "Página más ligera y serena, con luz, piedra y sensación de bienestar controlado.",
      palette: ["Blanco cálido", "Gris piedra", "Arena", "Negro mate"],
      tone: "Cercano, limpio, cómodo y muy enfocado a resultado visible.",
      structure: ["Hero sereno", "Confianza", "Servicios", "Transformaciones", "Contacto y FAQ"]
    },
    hero: {
      eyebrow: "Baños modernos · Sevilla",
      title: "Reformamos baños para ganar confort, orden y una sensación mucho más actual.",
      description:
        "La demo trabaja la transformación visual del baño, pero sin perder tono de empresa seria: plazos, proceso, garantía y contacto están siempre presentes.",
      badges: ["Cambio bañera por ducha", "Baños completos", "Mamparas a medida", "Presupuesto guiado"],
      metrics: [
        { value: "5-8 días", label: "Para reforma de baño habitual" },
        { value: "+160", label: "Baños renovados" },
        { value: "1 visita", label: "Para medición y propuesta inicial" }
      ],
      highlightCards: [
        {
          label: "Qué transmite",
          title: "Limpieza y confort, no frialdad",
          body: "El usuario percibe un baño mejor resuelto y una empresa que entiende bien este tipo de reforma."
        },
        {
          label: "Qué mejora",
          title: "Mucho más creíble que una web antigua de oficios",
          body: "El diseño está actualizado, pero sigue siendo muy comercial y fácil de usar en móvil."
        }
      ],
      quickFacts: [
        "Cambio de bañera por ducha",
        "Revestimientos, sanitarios y mamparas",
        "Soluciones compactas para pisos y segundas viviendas"
      ]
    },
    trust: {
      eyebrow: "Prueba de confianza",
      heading: "En baños manda la claridad: qué hacéis, cuánto tardáis y cómo cuidáis el acabado.",
      body:
        "Este bloque resuelve objeciones habituales del sector y refuerza sensación de empresa ordenada.",
      stats: [
        { value: "9 años", label: "Especializados en baños", detail: "Posicionamiento más específico y fácil de vender." },
        { value: "48 h", label: "Para presupuesto orientativo", detail: "Promesa ágil pero realista." },
        { value: "2 años", label: "De garantía en instalación", detail: "Argumento claro y tranquilizador." }
      ],
      assurances: [
        "Materiales y acabados explicados sin tecnicismos vacíos",
        "Protección y limpieza diaria de la zona de obra",
        "Coordinación de fontanería, albañilería y mamparas",
        "Entrega revisada antes de cerrar la intervención"
      ]
    },
    services: {
      eyebrow: "Servicios",
      heading: "La oferta se centra en resultados concretos que el cliente reconoce al instante.",
      body:
        "Se evita la sobrecarga y se muestran las líneas que más convierten en este vertical: ducha, baño completo, acabados y mobiliario.",
      items: [
        {
          icon: "bath",
          title: "Cambio de bañera por ducha",
          body: "Reforma rápida para ganar accesibilidad, orden visual y mejor uso diario.",
          bullets: ["Menos mantenimiento", "Más comodidad", "Acabado limpio"]
        },
        {
          icon: "layers",
          title: "Baño completo",
          body: "Renovación total de revestimientos, sanitarios, mobiliario y puntos de agua.",
          bullets: ["Diseño coordinado", "Materiales actuales", "Plazo controlado"]
        },
        {
          icon: "spark",
          title: "Iluminación y detalles",
          body: "Espejos, nichos, perfilería, iluminación y soluciones de almacenaje.",
          bullets: ["Más orden", "Más confort", "Acabado premium"]
        },
        {
          icon: "check",
          title: "Segundas viviendas y alquiler",
          body: "Baños pensados para mejorar imagen, durabilidad y mantenimiento.",
          bullets: ["Uso intensivo", "Materiales resistentes", "Mejor valor percibido"]
        }
      ]
    },
    projects: {
      eyebrow: "Resultados",
      heading: "Transformaciones creíbles con enfoque en confort y aprovechamiento.",
      body:
        "Las tarjetas muestran mejoras visibles, sensación de amplitud y soluciones prácticas para espacios pequeños.",
      items: [
        {
          title: "Baño principal más amplio",
          location: "Nervión",
          service: "Baño completo",
          summary: "Sustitución de bañera, nuevo pavimento efecto piedra y mueble suspendido a medida.",
          result: "Un baño más ligero, cómodo y visualmente mucho más actual.",
          image: "https://images.unsplash.com/photo-1620626011761-996317b8d101?auto=format&fit=crop&w=1200&q=80"
        },
        {
          title: "Reforma para vivienda en alquiler",
          location: "Triana",
          service: "Actualización funcional",
          summary: "Nuevo plato de ducha, mampara fija y grifería de líneas limpias.",
          result: "Más valor percibido y mantenimiento más sencillo.",
          image: "https://images.unsplash.com/photo-1631049307264-da0ec9d70304?auto=format&fit=crop&w=1200&q=80"
        },
        {
          title: "Baño secundario optimizado",
          location: "Dos Hermanas",
          service: "Cambio de bañera",
          summary: "Intervención compacta con hornacina, nuevo espejo y almacenaje integrado.",
          result: "Mejor uso del espacio y una estética mucho más limpia.",
          image: "https://images.unsplash.com/photo-1600566753086-00f18fb6b3ea?auto=format&fit=crop&w=1200&q=80"
        }
      ]
    },
    process: {
      eyebrow: "Proceso",
      heading: "Todo está orientado a que pedir presupuesto sea cómodo y comprensible.",
      body:
        "En baños, la simplicidad comercial funciona mejor: visita, propuesta, obra y entrega.",
      steps: [
        { step: "01", title: "Fotos y primera llamada", body: "Recogemos medidas aproximadas, uso del baño y prioridad principal." },
        { step: "02", title: "Visita y propuesta", body: "Se define solución, acabados y rango económico orientativo." },
        { step: "03", title: "Ejecución", body: "Se organiza obra, protección del espacio y montaje de elementos finales." },
        { step: "04", title: "Revisión final", body: "Se comprueban remates, estanqueidad y funcionamiento antes de cerrar." }
      ]
    },
    testimonials: {
      eyebrow: "Clientes",
      heading: "Se refuerzan limpieza, cumplimiento y sensación de mejora real.",
      body:
        "Son exactamente los argumentos que más repiten los clientes satisfechos en este sector.",
      items: [
        {
          quote: "Quedó mucho más actual y el proceso fue sorprendentemente cómodo. La web transmite esa misma sensación de orden.",
          author: "Elena Pérez",
          role: "Cliente · Sevilla"
        },
        {
          quote: "Nos ayudaron a decidir materiales sin complicarlo y el resultado ganó muchísimo en confort.",
          author: "Adrián León",
          role: "Propietario de vivienda"
        }
      ]
    },
    contact: {
      eyebrow: "Contacto",
      heading: "Un bloque final muy claro para cerrar la visita o el presupuesto.",
      body:
        "La combinación de formulario, teléfono y WhatsApp resuelve tanto al usuario que compara como al que ya quiere avanzar.",
      formTitle: "Cuéntanos qué baño quieres renovar",
      details: [
        { label: "Teléfono", value: "954 811 642" },
        { label: "Cobertura", value: "Sevilla y Aljarafe" },
        { label: "Respuesta", value: "24-48 horas" }
      ],
      bullets: ["Cambio de bañera por ducha", "Baños completos", "Mamparas y mobiliario"]
    },
    faq: {
      eyebrow: "FAQ",
      heading: "Preguntas frecuentes antes de reformar un baño.",
      items: [
        {
          question: "¿Cuánto tarda una reforma de baño completa?",
          answer: "La demo comunica una horquilla habitual de 5 a 8 días según alcance y suministros, sin vender plazos poco realistas."
        },
        {
          question: "¿También hacéis solo cambio de bañera por ducha?",
          answer: "Sí. Se presenta como uno de los servicios principales para captar búsquedas de alta intención."
        },
        {
          question: "¿Podéis orientarme aunque todavía no tenga claro el acabado?",
          answer: "Sí. La propuesta comercial incluye guía de materiales y opciones para facilitar la decisión."
        }
      ]
    },
    footer: {
      closing: "Baños modernos con presencia limpia, contacto muy accesible y una narrativa comercial pensada para transformar visitas en presupuestos.",
      areas: ["Sevilla", "Nervión", "Triana", "Dos Hermanas", "Aljarafe"],
      note: "Demo ideal para empresas centradas en baño, accesibilidad y reformas compactas."
    },
    model: {
      id: "model-reforma-banos-moderna",
      name: "Reforma de baños moderna",
      subtitle: "Limpia, cómoda y muy orientada a transformación y contacto claro.",
      description: "Una demo comercial para vender baños modernos con confianza, orden y mejor percepción visual.",
      visualStyle: "Spa contemporáneo",
      thumbnailImage:
        "https://images.unsplash.com/photo-1620626011761-996317b8d101?auto=format&fit=crop&w=1200&q=80",
      coverImage:
        "https://images.unsplash.com/photo-1620626011761-996317b8d101?auto=format&fit=crop&w=1400&q=80",
      features: ["Cambio bañera", "Galería", "Confort", "Presupuesto"],
      ctaLabel: "Explorar demo"
    }
  },
  {
    slug: "rehabilitacion-y-obra-pequena",
    serviceSlug: "rehabilitacion-y-obra-pequena",
    categorySlug: "empresas-de-reformas",
    demoTitle: "Empresa de rehabilitación y obra pequeña",
    demoDescription:
      "Demo sólida y profesional para rehabilitación, reparaciones estructurales y obra pequeña, con enfoque práctico y serio.",
    quoteHref: "/quote?demo=rehabilitacion-y-obra-pequena",
    backHref: "/catalogo/empresas-de-reformas",
    themeKey: "builder-solid",
    heroLayout: "builder",
    pageMeta: {
      businessName: "Trama Obra Ligera",
      sector: "Rehabilitación y obra pequeña",
      styleVariant: "Sólido, pragmático y profesional con presencia de empresa fiable",
      tagline: "Una demo para vender trabajo bien hecho, rapidez operativa y solvencia técnica en reformas parciales y rehabilitación.",
      intro:
        "Trama Obra Ligera se plantea como una empresa para comunidades, particulares y pequeños negocios que necesitan rehabilitación, reparaciones constructivas y obra de alcance medio.",
      heroImage:
        "https://images.unsplash.com/photo-1504307651254-35680f356dfd?auto=format&fit=crop&w=1800&q=80",
      primaryCta: "Solicitar visita",
      secondaryCta: "Ver trabajos"
    },
    navigation: [...localServiceSharedNavigation],
    brand: {
      shortName: "Trama",
      location: "Bilbao",
      coverage: "Bilbao, Getxo, Leioa y margen derecha",
      phone: "tel:+34944320119",
      phoneDisplay: "944 320 119",
      whatsapp: "https://wa.me/34944320119",
      email: "equipo@tramaobra.es",
      schedule: "Lunes a viernes · 08:30 a 18:00",
      responseTime: "Visita o valoración en 24-72 horas",
      certifications: ["Rehabilitación", "Obra pequeña", "Comunidades y locales"]
    },
    concept: {
      visualConcept: "Diseño robusto y limpio que transmite empresa seria, operativa y práctica.",
      palette: ["Grafito", "Arena", "Hormigón", "Naranja terroso suave"],
      tone: "Práctico, profesional, fiable y sin artificios.",
      structure: ["Hero sólido", "Credenciales", "Servicios", "Trabajos", "Proceso y contacto"]
    },
    hero: {
      eyebrow: "Rehabilitación · Bilbao",
      title: "Resolvemos rehabilitación y obra pequeña con más orden, mejor presencia y contacto fácil.",
      description:
        "La demo está pensada para empresas de trabajo real, no para aparentar lujo donde no toca. Aun así, la ejecución visual eleva mucho la percepción frente a webs antiguas del sector.",
      badges: ["Comunidades", "Locales", "Fachadas y cubiertas", "Obra parcial"],
      metrics: [
        { value: "220+", label: "Actuaciones ejecutadas" },
        { value: "72 h", label: "Para visita técnica habitual" },
        { value: "1 equipo", label: "Coordinando todo el alcance" }
      ],
      highlightCards: [
        {
          label: "Posicionamiento",
          title: "Sólido y vendible a cliente real",
          body: "Se siente profesional y actual, pero mantiene una lectura muy clara para rehabilitación y obra pequeña."
        },
        {
          label: "Ventaja comercial",
          title: "Más confianza que una web técnica anticuada",
          body: "Ayuda a captar comunidades, administradores y propietarios que comparan varias opciones."
        }
      ],
      quickFacts: [
        "Rehabilitación parcial de edificios y viviendas",
        "Fachadas, cubiertas y patologías habituales",
        "Adecuaciones de locales y obras pequeñas"
      ]
    },
    trust: {
      eyebrow: "Credibilidad",
      heading: "En obra pequeña y rehabilitación gana quien transmite orden, cumplimiento y criterio.",
      body:
        "El bloque enseña capacidad técnica sin convertir la página en un dossier pesado o confuso.",
      stats: [
        { value: "18 años", label: "De experiencia acumulada", detail: "Trayectoria que aporta calma y solvencia." },
        { value: "85%", label: "De trabajos por recomendación", detail: "Buena señal comercial sin exageración." },
        { value: "48 h", label: "Para primer informe", detail: "Promesa útil para comunidades y administradores." }
      ],
      assurances: [
        "Valoración inicial con lenguaje claro",
        "Partidas entendibles y fotos de seguimiento",
        "Trabajo coordinado para reducir molestias",
        "Capacidad para viviendas, comunidades y locales"
      ]
    },
    services: {
      eyebrow: "Servicios",
      heading: "Servicios que responden a necesidades reales de rehabilitación y obra parcial.",
      body:
        "La oferta se organiza por problema o tipo de intervención, no por categorías abstractas que no ayudan a decidir.",
      items: [
        {
          icon: "building",
          title: "Rehabilitación de comunidades",
          body: "Actuaciones en zonas comunes, cubiertas, patios, accesos y fachadas.",
          bullets: ["Seguimiento para administración", "Intervenciones planificadas", "Comunicación clara"]
        },
        {
          icon: "wrench",
          title: "Reparaciones constructivas",
          body: "Patologías habituales, humedades, grietas y puntos que requieren actuación bien coordinada.",
          bullets: ["Diagnóstico", "Solución práctica", "Acabado correcto"]
        },
        {
          icon: "home",
          title: "Obra pequeña en vivienda",
          body: "Actualizaciones parciales, redistribuciones ligeras y adecuaciones concretas.",
          bullets: ["Baños y cocinas", "Tabiquería", "Acabados"]
        },
        {
          icon: "check",
          title: "Adecuación de locales",
          body: "Mejoras de espacio, reparaciones y obras para apertura o actualización funcional.",
          bullets: ["Locales a pie de calle", "Pequeño retail", "Intervención por fases"]
        }
      ]
    },
    projects: {
      eyebrow: "Trabajos",
      heading: "Casos que venden capacidad de ejecución y trato profesional.",
      body:
        "Se enseñan actuaciones muy reconocibles para comunidades, viviendas y locales, con resultado concreto y fácil de entender.",
      items: [
        {
          title: "Rehabilitación de acceso y portal",
          location: "Getxo",
          service: "Comunidad",
          summary: "Actualización de acabados, iluminación y reparación de puntos deteriorados.",
          result: "Portal más cuidado, seguro y alineado con el edificio.",
          image: "https://images.unsplash.com/photo-1504307651254-35680f356dfd?auto=format&fit=crop&w=1200&q=80"
        },
        {
          title: "Adecuación de local comercial",
          location: "Bilbao centro",
          service: "Local",
          summary: "Obra ligera para reorganizar espacio, reparar instalaciones y mejorar presentación.",
          result: "Local listo para nueva actividad con intervención ágil.",
          image: "https://images.unsplash.com/photo-1497366754035-f200968a6e72?auto=format&fit=crop&w=1200&q=80"
        },
        {
          title: "Reparación interior en vivienda",
          location: "Leioa",
          service: "Vivienda",
          summary: "Intervención parcial para humedades, acabados y mejora de baño secundario.",
          result: "Vivienda saneada y mejor resuelta sin entrar en reforma integral completa.",
          image: "https://images.unsplash.com/photo-1505693416388-ac5ce068fe85?auto=format&fit=crop&w=1200&q=80"
        }
      ]
    },
    process: {
      eyebrow: "Método",
      heading: "Una secuencia simple ayuda a captar trabajos menos aspiracionales pero muy comerciales.",
      body:
        "En este vertical se valora muchísimo la rapidez, la claridad del alcance y la sensación de que el proveedor responde.",
      steps: [
        { step: "01", title: "Consulta y fotos", body: "Recogemos el problema o la intervención deseada con imágenes y contexto." },
        { step: "02", title: "Visita y valoración", body: "Se revisa el alcance y se define la solución más razonable." },
        { step: "03", title: "Presupuesto y planificación", body: "Se entregan partidas claras y tiempos orientativos." },
        { step: "04", title: "Ejecución y cierre", body: "La obra se ejecuta con seguimiento y revisión final antes de entrega." }
      ]
    },
    testimonials: {
      eyebrow: "Reseñas",
      heading: "El tono se centra en cumplimiento, trato y resolución.",
      body:
        "Eso es exactamente lo que ayuda a cerrar este tipo de trabajo, tanto con particulares como con administradores.",
      items: [
        {
          quote: "Necesitábamos alguien serio y rápido para una actuación en la comunidad. La sensación fue de empresa muy fiable de principio a fin.",
          author: "Maite Arregi",
          role: "Administradora"
        },
        {
          quote: "No queríamos una gran reforma, sino una empresa que respondiera bien y resolviera varias cosas con orden. Cumplieron justo eso.",
          author: "Iker Salazar",
          role: "Propietario"
        }
      ]
    },
    contact: {
      eyebrow: "Visita técnica",
      heading: "El formulario final filtra mejor el trabajo y hace muy fácil el contacto desde móvil.",
      body:
        "Se facilitan fotos, dirección y breve descripción del caso para que la empresa responda con más contexto y menos fricción.",
      formTitle: "Cuéntanos qué actuación necesitas",
      details: [
        { label: "Teléfono", value: "944 320 119" },
        { label: "Cobertura", value: "Bilbao y margen derecha" },
        { label: "Respuesta", value: "24-72 horas según alcance" }
      ],
      bullets: ["Comunidades y locales", "Rehabilitación parcial", "Obra pequeña bien coordinada"]
    },
    faq: {
      eyebrow: "FAQ",
      heading: "Preguntas habituales antes de contratar rehabilitación u obra pequeña.",
      items: [
        {
          question: "¿Trabajáis con comunidades y administradores?",
          answer: "Sí. La demo está preparada para captar ese perfil con lenguaje y estructura comercial adecuados."
        },
        {
          question: "¿También hacéis obras pequeñas en vivienda?",
          answer: "Sí. La página deja claro que no hace falta una reforma integral para contar con un equipo serio y bien presentado."
        },
        {
          question: "¿Podéis valorar una patología o reparación antes de presupuestar?",
          answer: "Sí, mediante visita o revisión inicial del caso, con enfoque práctico y sin sobrecomplicar el proceso."
        }
      ]
    },
    footer: {
      closing: "Rehabilitación y obra pequeña con imagen sólida, estructura clara y mejor capacidad comercial.",
      areas: ["Bilbao", "Getxo", "Leioa", "Margen derecha"],
      note: "Demo pensada para empresas de trabajo real que necesitan parecer más actuales y más fiables."
    },
    model: {
      id: "model-rehabilitacion-y-obra-pequena",
      name: "Rehabilitación y obra pequeña",
      subtitle: "Sólida, práctica y profesional, pensada para comunidades, viviendas y locales.",
      description: "Una referencia útil para vender rehabilitación y obra parcial con mucha más credibilidad.",
      visualStyle: "Constructivo y sobrio",
      thumbnailImage:
        "https://images.unsplash.com/photo-1504307651254-35680f356dfd?auto=format&fit=crop&w=1200&q=80",
      coverImage:
        "https://images.unsplash.com/photo-1504307651254-35680f356dfd?auto=format&fit=crop&w=1400&q=80",
      features: ["Comunidades", "Locales", "Visita técnica", "Proceso"],
      ctaLabel: "Explorar demo"
    }
  },
  {
    slug: "instalaciones-domotica-premium",
    serviceSlug: "instalaciones-domotica-premium",
    categorySlug: "electricistas",
    demoTitle: "Instalaciones y domótica premium",
    demoDescription:
      "Demo técnica premium para instalaciones y domótica, con tono moderno, sensación de control e innovación y CTA comerciales claros.",
    quoteHref: "/quote?demo=instalaciones-domotica-premium",
    backHref: "/catalogo/electricistas",
    themeKey: "smart-tech",
    heroLayout: "tech",
    pageMeta: {
      businessName: "Nexa Domótica",
      sector: "Instalaciones y domótica para hogar y negocio",
      styleVariant: "Tecnología premium sobria con acentos cian y composición de sistema",
      tagline: "Una demo orientada a vender control, confort y eficiencia sin parecer una startup ajena al negocio local.",
      intro:
        "Nexa Domótica se posiciona como empresa de integración y automatización para viviendas, oficinas y pequeñas promociones que quieren más control, seguridad y eficiencia.",
      heroImage:
        "https://images.unsplash.com/photo-1558002038-1055907df827?auto=format&fit=crop&w=1800&q=80",
      primaryCta: "Solicitar estudio",
      secondaryCta: "Ver soluciones"
    },
    navigation: [...localServiceSharedNavigation],
    brand: {
      shortName: "Nexa",
      location: "Madrid",
      coverage: "Madrid, La Moraleja, Pozuelo y Boadilla",
      phone: "tel:+34910277440",
      phoneDisplay: "910 277 440",
      whatsapp: "https://wa.me/34910277440",
      email: "proyectos@nexadomotica.es",
      schedule: "Lunes a viernes · 09:00 a 19:00",
      responseTime: "Estudio inicial en 24 horas laborables",
      certifications: ["Integración de iluminación", "Control de climatización", "Seguridad y escenas"]
    },
    concept: {
      visualConcept: "Estética técnica premium con paneles tipo dashboard y sensación de control medido.",
      palette: ["Azul noche", "Gris acero", "Blanco", "Cian sutil"],
      tone: "Preciso, moderno, fiable y tecnológicamente serio.",
      structure: ["Hero tecnológico", "Capacidades", "Soluciones", "Casos", "Estudio y FAQ"]
    },
    hero: {
      eyebrow: "Instalaciones inteligentes · Madrid",
      title: "Diseñamos instalaciones y domótica para vivir con más control, confort y eficiencia.",
      description:
        "La demo se mueve entre lo técnico y lo comercial: parece una empresa moderna y solvente, no un experimento visual ni una web fría de integrador industrial.",
      badges: ["Iluminación", "Climatización", "Persianas", "Seguridad y escenas"],
      metrics: [
        { value: "85+", label: "Sistemas integrados" },
        { value: "1 app", label: "Para control diario" },
        { value: "30%", label: "De mejora orientativa en eficiencia" }
      ],
      highlightCards: [
        {
          label: "Valor comercial",
          title: "Tecnología explicada de forma comprensible",
          body: "El usuario entiende rápido qué puede automatizar, para qué sirve y cómo pedir estudio."
        },
        {
          label: "Dirección visual",
          title: "Premium técnica sin caer en clichés futuristas",
          body: "La composición usa luz, contraste y paneles limpios para transmitir innovación con credibilidad."
        }
      ],
      quickFacts: [
        "Domótica para vivienda de alto confort",
        "Control de iluminación, clima y persianas",
        "Integración con seguridad y escenas de uso"
      ]
    },
    trust: {
      eyebrow: "Capacidad",
      heading: "En domótica la confianza nace de explicar bien, no de prometer demasiado.",
      body:
        "Este bloque aterriza el servicio con sistemas reales, acompañamiento técnico y claridad sobre instalación y uso.",
      stats: [
        { value: "10 años", label: "Integrando sistemas", detail: "Experiencia suficiente para sonar seria y fiable." },
        { value: "72 h", label: "Para propuesta base", detail: "Agilidad comercial para leads de alta intención." },
        { value: "3 perfiles", label: "Hogar, negocio y promotor", detail: "Lectura clara del tipo de cliente final." }
      ],
      assurances: [
        "Diseño del sistema según hábitos reales de uso",
        "Instalación nueva o integración sobre reforma",
        "Puesta en marcha y formación al cliente",
        "Soporte post-entrega para ajustes finos"
      ]
    },
    services: {
      eyebrow: "Soluciones",
      heading: "Servicios organizados por beneficios concretos y no solo por tecnología.",
      body:
        "El visitante entiende en segundos qué controla, dónde encaja y cuándo tiene sentido pedir estudio.",
      items: [
        {
          icon: "cpu",
          title: "Escenas y automatización",
          body: "Configuración de rutinas, escenas y automatismos para simplificar el uso diario.",
          bullets: ["Llegada a casa", "Modo noche", "Control por presencia"]
        },
        {
          icon: "spark",
          title: "Iluminación inteligente",
          body: "Control por ambientes, horarios y uso con una capa visual y funcional más cuidada.",
          bullets: ["Escenas", "Regulación", "Más confort visual"]
        },
        {
          icon: "home",
          title: "Clima y persianas",
          body: "Gestión integrada de temperatura, sombreamiento y ahorro energético.",
          bullets: ["Más eficiencia", "Más control", "Uso muy simple"]
        },
        {
          icon: "shield",
          title: "Accesos y seguridad",
          body: "Integración con alarmas, vídeo, sensores y notificaciones básicas.",
          bullets: ["Avisos", "Cámaras", "Cierres y acceso"]
        }
      ]
    },
    projects: {
      eyebrow: "Sistemas instalados",
      heading: "Casos que venden confort y control, no solo tecnología.",
      body:
        "Las referencias muestran hogar premium, oficina y reforma residencial para cubrir varias intenciones de búsqueda.",
      items: [
        {
          title: "Vivienda unifamiliar conectada",
          location: "Pozuelo",
          service: "Hogar",
          summary: "Integración de iluminación, climatización, escenas y control desde móvil.",
          result: "Uso diario más cómodo y una vivienda más eficiente y ordenada.",
          image: "https://images.unsplash.com/photo-1558002038-1055907df827?auto=format&fit=crop&w=1200&q=80"
        },
        {
          title: "Oficina con control de clima y salas",
          location: "AZCA",
          service: "Negocio",
          summary: "Programación horaria, encendidos y control básico para mejorar uso de espacios.",
          result: "Menos consumo y gestión más simple para el equipo.",
          image: "https://images.unsplash.com/photo-1497366754035-f200968a6e72?auto=format&fit=crop&w=1200&q=80"
        },
        {
          title: "Reforma residencial con escenas",
          location: "La Moraleja",
          service: "Reforma + domótica",
          summary: "Instalación coordinada con reforma para aprovechar cableado y necesidades futuras.",
          result: "Sistema bien integrado y nada intrusivo visualmente.",
          image: "https://images.unsplash.com/photo-1513694203232-719a280e022f?auto=format&fit=crop&w=1200&q=80"
        }
      ]
    },
    process: {
      eyebrow: "Cómo se implanta",
      heading: "La secuencia está pensada para que un servicio técnico premium resulte sencillo de comprar.",
      body:
        "Se explican cuatro pasos lógicos para reducir miedo técnico y aumentar claridad comercial.",
      steps: [
        { step: "01", title: "Llamada o brief", body: "Se entiende el espacio, el uso y el nivel de integración deseado." },
        { step: "02", title: "Diseño del sistema", body: "Se define la solución con niveles de control y escalabilidad futura." },
        { step: "03", title: "Instalación y puesta en marcha", body: "Se integra todo el sistema y se realizan pruebas." },
        { step: "04", title: "Ajuste y soporte", body: "Se afinan escenas, automatismos y necesidades reales de uso." }
      ]
    },
    testimonials: {
      eyebrow: "Clientes",
      heading: "Las opiniones refuerzan facilidad de uso, no solo la parte tecnológica.",
      body:
        "Ese es el argumento que mejor vende domótica a cliente final y a negocio pequeño.",
      items: [
        {
          quote: "Lo mejor es que todo se entendió desde el principio. No parecía una tecnología complicada ni fuera de nuestro día a día.",
          author: "Patricia Gómez",
          role: "Propietaria · Pozuelo"
        },
        {
          quote: "La web transmite justo lo que buscábamos: tecnología bien resuelta, sin humo y con un trato muy cercano.",
          author: "Luis Torres",
          role: "Director de oficina"
        }
      ]
    },
    contact: {
      eyebrow: "Estudio",
      heading: "La CTA final invita a pedir un estudio, no solo un presupuesto genérico.",
      body:
        "Eso eleva la percepción del servicio y encaja mejor con un ticket medio más alto que una instalación básica.",
      formTitle: "Cuéntanos qué quieres automatizar",
      details: [
        { label: "Teléfono", value: "910 277 440" },
        { label: "Cobertura", value: "Madrid y noroeste" },
        { label: "Siguiente paso", value: "Estudio inicial y propuesta por fases" }
      ],
      bullets: ["Vivienda, oficina o reforma", "Escalabilidad futura", "Puesta en marcha y soporte"]
    },
    faq: {
      eyebrow: "FAQ",
      heading: "Preguntas frecuentes sobre instalaciones y domótica.",
      items: [
        {
          question: "¿La domótica solo tiene sentido en viviendas grandes?",
          answer: "No. La demo la presenta como una mejora escalable para vivienda, oficina o reforma parcial bien planteada."
        },
        {
          question: "¿Podéis integrar la domótica dentro de una reforma?",
          answer: "Sí. De hecho, se comunica como uno de los mejores momentos para planificarla correctamente."
        },
        {
          question: "¿Es complicada de usar después?",
          answer: "No debería. El enfoque comercial insiste en escenas simples, acompañamiento y formación al cliente."
        }
      ]
    },
    footer: {
      closing: "Instalaciones y domótica con presencia técnica premium, lenguaje claro y CTA preparados para estudio o propuesta.",
      areas: ["Madrid", "Pozuelo", "Boadilla", "La Moraleja"],
      note: "Demo ideal para integradores, instaladores avanzados y empresas que quieren vender más valor."
    },
    model: {
      id: "model-instalaciones-domotica-premium",
      name: "Instalaciones y domótica premium",
      subtitle: "Técnica, moderna y orientada a control, confort y eficiencia.",
      description: "Una demo para vender domótica e instalaciones avanzadas con un tono más premium y más creíble.",
      visualStyle: "Tecnología sobria",
      thumbnailImage:
        "https://images.unsplash.com/photo-1558002038-1055907df827?auto=format&fit=crop&w=1200&q=80",
      coverImage:
        "https://images.unsplash.com/photo-1558002038-1055907df827?auto=format&fit=crop&w=1400&q=80",
      features: ["Domótica", "Control de clima", "Escenas", "Estudio inicial"],
      ctaLabel: "Explorar demo"
    }
  },
  {
    slug: "reformas-e-instalaciones-integrales",
    serviceSlug: "reformas-e-instalaciones-integrales",
    categorySlug: "empresas-de-reformas",
    demoTitle: "Empresa mixta de reformas e instalaciones",
    demoDescription:
      "Demo completa para empresa mixta de reformas e instalaciones, pensada como solución integral para vivienda y negocio.",
    quoteHref: "/quote?demo=reformas-e-instalaciones-integrales",
    backHref: "/catalogo/empresas-de-reformas",
    themeKey: "hybrid-complete",
    heroLayout: "hybrid",
    pageMeta: {
      businessName: "Cimbra Integral",
      sector: "Reformas e instalaciones integrales",
      styleVariant: "Integral premium con equilibrio entre construcción, instalaciones y servicio completo",
      tagline: "Una demo orientada a clientes que quieren una sola empresa para resolver reforma, instalaciones y ejecución global.",
      intro:
        "Cimbra Integral se presenta como una empresa mixta capaz de asumir reforma, electricidad, fontanería, climatización y remates con una única coordinación comercial.",
      heroImage:
        "https://images.unsplash.com/photo-1503387762-592deb58ef4e?auto=format&fit=crop&w=1800&q=80",
      primaryCta: "Pedir propuesta",
      secondaryCta: "Ver soluciones"
    },
    navigation: [...localServiceSharedNavigation],
    brand: {
      shortName: "Cimbra",
      location: "Zaragoza",
      coverage: "Zaragoza capital, Cuarte, Utebo y entorno",
      phone: "tel:+34976158361",
      phoneDisplay: "976 158 361",
      whatsapp: "https://wa.me/34976158361",
      email: "hola@cimbraintegral.es",
      schedule: "Lunes a viernes · 08:30 a 18:30",
      responseTime: "Respuesta en 24 horas laborables",
      certifications: ["Reformas completas", "Instalaciones integradas", "Solución llave en mano"]
    },
    concept: {
      visualConcept: "Composición equilibrada entre robustez y acabado premium, con mucha claridad sobre el servicio integral.",
      palette: ["Carbón", "Arena cálida", "Blanco humo", "Cobre suave"],
      tone: "Completo, fiable, comercial y fácil de entender.",
      structure: ["Hero integral", "Prueba de amplitud", "Servicios combinados", "Casos", "Proceso y presupuesto"]
    },
    hero: {
      eyebrow: "Solución integral · Zaragoza",
      title: "Reformas e instalaciones coordinadas por un solo equipo y un solo interlocutor.",
      description:
        "La demo está diseñada para negocios que venden comodidad y control: menos proveedores, más claridad y una ejecución más coherente.",
      badges: ["Reforma + instalaciones", "Hogar y negocio", "Coordinación completa", "Presupuesto detallado"],
      metrics: [
        { value: "1 proveedor", label: "Para coordinar todo el proyecto" },
        { value: "+210", label: "Obras e instalaciones entregadas" },
        { value: "24 h", label: "Para respuesta inicial" }
      ],
      highlightCards: [
        {
          label: "Qué vende",
          title: "Comodidad y control en una sola empresa",
          body: "El mensaje central deja clara la ventaja competitiva: resolver toda la intervención sin fragmentar responsabilidades."
        },
        {
          label: "Qué mejora",
          title: "Más claridad comercial para servicios mixtos",
          body: "Muchas empresas mixtas se explican mal. Esta demo ordena mejor la propuesta y la hace más vendible."
        }
      ],
      quickFacts: [
        "Reformas, electricidad, fontanería y climatización",
        "Viviendas, locales y pequeñas oficinas",
        "Presupuestos con alcance integral o por fases"
      ]
    },
    trust: {
      eyebrow: "Confianza operativa",
      heading: "La ventaja de una empresa integral debe mostrarse muy rápido para que el usuario la entienda.",
      body:
        "Este bloque resume cobertura, coordinación, experiencia y garantías para justificar mejor una propuesta de mayor alcance.",
      stats: [
        { value: "15 años", label: "Coordinando obras e instalaciones", detail: "Experiencia consistente y fácil de comunicar." },
        { value: "4 oficios", label: "Integrados bajo el mismo control", detail: "Electricidad, fontanería, climatización y acabados." },
        { value: "72 h", label: "Para presupuesto completo", detail: "Compromiso comercial claro." }
      ],
      assurances: [
        "Interlocutor único durante todo el proyecto",
        "Visita técnica y propuesta por alcance real",
        "Capacidad para fases o llave en mano",
        "Seguimiento con hitos y entrega final documentada"
      ]
    },
    services: {
      eyebrow: "Servicios integrados",
      heading: "La estructura comercial deja muy clara la amplitud del servicio sin dispersarse.",
      body:
        "Se organizan bloques combinados para enseñar que la empresa puede resolver un proyecto completo, no solo partidas sueltas.",
      items: [
        {
          icon: "layers",
          title: "Reforma integral",
          body: "Redistribución, albañilería, acabados y coordinación de toda la obra.",
          bullets: ["Vivienda y local", "Por fases o completa", "Acabado final cuidado"]
        },
        {
          icon: "bolt",
          title: "Electricidad e iluminación",
          body: "Instalación nueva, mejora de cuadros, puntos de luz y soluciones de uso real.",
          bullets: ["Cuadros", "Iluminación", "Tomas y líneas"]
        },
        {
          icon: "wrench",
          title: "Fontanería y baños",
          body: "Renovación de redes, saneamiento y espacios húmedos dentro del mismo proyecto.",
          bullets: ["Baños", "Cocinas", "Redes de agua"]
        },
        {
          icon: "home",
          title: "Climatización y confort",
          body: "Sistemas para mejorar eficiencia, bienestar y uso cotidiano del espacio.",
          bullets: ["Aire acondicionado", "Calefacción", "Mejora de confort"]
        }
      ]
    },
    projects: {
      eyebrow: "Casos integrales",
      heading: "Los proyectos muestran la fuerza de una empresa capaz de resolver varias capas del trabajo.",
      body:
        "La narrativa del portfolio hace visible la ventaja de centralizar todo bajo el mismo equipo.",
      items: [
        {
          title: "Piso reformado con instalaciones nuevas",
          location: "Centro",
          service: "Vivienda integral",
          summary: "Reforma completa de distribución, cocina, baño e instalación eléctrica y fontanería.",
          result: "Obra coordinada, menos fricción entre oficios y entrega más consistente.",
          image: "https://images.unsplash.com/photo-1503387762-592deb58ef4e?auto=format&fit=crop&w=1200&q=80"
        },
        {
          title: "Local comercial listo para apertura",
          location: "Delicias",
          service: "Local",
          summary: "Adecuación integral con climatización, iluminación, acabados y obra interior.",
          result: "Proyecto resuelto con una sola coordinación y menos desvíos.",
          image: "https://images.unsplash.com/photo-1497366754035-f200968a6e72?auto=format&fit=crop&w=1200&q=80"
        },
        {
          title: "Baño y cocina dentro de reforma parcial",
          location: "Cuarte",
          service: "Reforma por fases",
          summary: "Intervención organizada para actualizar zonas clave sin acometer vivienda completa.",
          result: "Mayor control del presupuesto y una ejecución bien enlazada.",
          image: "https://images.unsplash.com/photo-1484154218962-a197022b5858?auto=format&fit=crop&w=1200&q=80"
        }
      ]
    },
    process: {
      eyebrow: "Proceso",
      heading: "La promesa de servicio integral se confirma con una secuencia muy clara.",
      body:
        "Cuando una empresa vende varias disciplinas, tiene que explicar bien cómo se coordinan. Aquí eso es parte central de la conversión.",
      steps: [
        { step: "01", title: "Brief y visita", body: "Se define si el proyecto es integral, parcial o por fases." },
        { step: "02", title: "Propuesta coordinada", body: "Se presenta alcance con partidas y solución global." },
        { step: "03", title: "Ejecución ordenada", body: "Los oficios se coordinan con un responsable visible para el cliente." },
        { step: "04", title: "Entrega final", body: "Se revisa el conjunto y se resuelven remates antes de cierre." }
      ]
    },
    testimonials: {
      eyebrow: "Testimonios",
      heading: "Lo que más se valora es no tener que coordinar cuatro proveedores distintos.",
      body:
        "Ese mensaje se repite de forma natural y refuerza muy bien la propuesta comercial de empresa mixta.",
      items: [
        {
          quote: "Queríamos una sola empresa que resolviera todo y la web deja esa idea clarísima desde el primer momento.",
          author: "Raquel Vidal",
          role: "Cliente · Zaragoza"
        },
        {
          quote: "Muy útil para proyectos donde hay varias partidas. El hecho de tener un interlocutor único marcó la diferencia.",
          author: "Óscar Beltrán",
          role: "Propietario de local"
        }
      ]
    },
    contact: {
      eyebrow: "Propuesta",
      heading: "La CTA final invita a explicar el proyecto completo para orientar mejor el presupuesto.",
      body:
        "En este tipo de empresa interesa captar contexto desde el inicio para vender amplitud y coordinación, no solo precio.",
      formTitle: "Cuéntanos si necesitas reforma, instalaciones o ambas",
      details: [
        { label: "Teléfono", value: "976 158 361" },
        { label: "Cobertura", value: "Zaragoza y entorno" },
        { label: "Respuesta", value: "24 horas laborables" }
      ],
      bullets: ["Un solo interlocutor", "Alcance integral o por fases", "Vivienda y negocio"]
    },
    faq: {
      eyebrow: "FAQ",
      heading: "Preguntas frecuentes para una empresa de reformas e instalaciones.",
      items: [
        {
          question: "¿Podéis encargarse de la reforma y de las instalaciones a la vez?",
          answer: "Sí. Esa es la propuesta principal de la demo: resolver varias partidas bajo una coordinación única."
        },
        {
          question: "¿Trabajáis tanto en viviendas como en negocios?",
          answer: "Sí. La estructura comercial contempla ambas líneas sin mezclar el mensaje ni volverlo confuso."
        },
        {
          question: "¿Podéis plantear una ejecución por fases?",
          answer: "Sí. Se presenta como una opción real para adaptar alcance y presupuesto sin perder control del proyecto."
        }
      ]
    },
    footer: {
      closing: "Empresa mixta de reformas e instalaciones con una propuesta integral mucho más clara, moderna y vendible.",
      areas: ["Zaragoza", "Centro", "Delicias", "Cuarte", "Utebo"],
      note: "Demo pensada para vender solución completa a clientes que buscan simplificar decisiones."
    },
    model: {
      id: "model-reformas-e-instalaciones-integrales",
      name: "Reformas e instalaciones integrales",
      subtitle: "Solución completa para clientes que quieren un solo equipo y un solo interlocutor.",
      description: "Una referencia útil para empresas mixtas que hoy no explican bien toda su capacidad.",
      visualStyle: "Integral y comercial",
      thumbnailImage:
        "https://images.unsplash.com/photo-1503387762-592deb58ef4e?auto=format&fit=crop&w=1200&q=80",
      coverImage:
        "https://images.unsplash.com/photo-1503387762-592deb58ef4e?auto=format&fit=crop&w=1400&q=80",
      features: ["Servicio integral", "Un solo interlocutor", "Hogar y negocio", "Proceso coordinado"],
      ctaLabel: "Explorar demo"
    }
  }
] satisfies LocalServicesPremiumDemoDefinition[];

export function getLocalServicesPremiumDemoBySlug(slug: string) {
  return localServicesPremiumDemos.find((demo) => demo.slug === slug) ?? null;
}

export const localServicesPremiumCatalogModels = localServicesPremiumDemos.map((demo) => ({
  id: demo.model.id,
  categoryId: demo.categorySlug === "electricistas" ? "cat-electricista" : "cat-reformas",
  name: demo.model.name,
  slug: demo.slug,
  subtitle: demo.model.subtitle,
  description: demo.model.description,
  visualStyle: demo.model.visualStyle,
  thumbnailImage: demo.model.thumbnailImage,
  coverImage: demo.model.coverImage,
  features: demo.model.features,
  ctaLabel: demo.model.ctaLabel,
  demoPage: { slug: demo.slug },
  category: {
    name: demo.categorySlug === "electricistas" ? "Electricistas" : "Empresas de reformas",
    slug: demo.categorySlug
  }
}));

export const localServicesPremiumDemoPages = localServicesPremiumDemos.map((demo) => ({
  id: `page-${demo.slug}`,
  modelId: demo.model.id,
  title: demo.demoTitle,
  slug: demo.slug,
  businessName: demo.pageMeta.businessName,
  sector: demo.pageMeta.sector,
  styleVariant: demo.pageMeta.styleVariant,
  layoutArchetype: "premium-service",
  interactionProfile: "immersive",
  ctaMode: demo.heroLayout === "urgent" ? "call-now" : "consultation",
  navigationMode: demo.heroLayout === "urgent" ? "sticky-contact" : "floating-cta",
  tagline: demo.pageMeta.tagline,
  intro: demo.pageMeta.intro,
  heroImage: demo.pageMeta.heroImage,
  theme: demo.themeKey,
  sections: [],
  primaryCta: demo.pageMeta.primaryCta,
  secondaryCta: demo.pageMeta.secondaryCta
}));

export const electricLocalServicesPremiumDemos = localServicesPremiumDemos.filter(
  (demo) => demo.categorySlug === "electricistas"
);

export const electricLocalServicesPremiumCatalogModels = localServicesPremiumCatalogModels.filter(
  (model) => model.category.slug === "electricistas"
);

export const electricLocalServicesPremiumDemoPages = localServicesPremiumDemoPages.filter((page) =>
  electricLocalServicesPremiumDemos.some((demo) => demo.slug === page.slug)
);
