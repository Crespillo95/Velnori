export type ReformShowcaseFamily =
  | "architectural-editorial"
  | "kitchen-lifestyle"
  | "bath-functional"
  | "family-trust"
  | "corporate-technical"
  | "interior-premium"
  | "rapid-capture"
  | "commercial-b2b"
  | "before-after"
  | "hybrid-installations";

export type ReformShowcaseThemeKey =
  | "obsidian-stone"
  | "mediterranean-canvas"
  | "mineral-spa"
  | "sage-home"
  | "midnight-blueprint"
  | "atelier-ivory"
  | "signal-speed"
  | "graphite-grid"
  | "contrast-story"
  | "copper-system";

export type ReformShowcaseSectionId =
  | "strategy"
  | "manifesto"
  | "trust"
  | "services"
  | "projects"
  | "beforeAfter"
  | "materials"
  | "segments"
  | "pricing"
  | "zones"
  | "guarantees"
  | "timeline"
  | "process"
  | "testimonials"
  | "contact"
  | "faq";

export type ReformShowcaseMetric = {
  value: string;
  label: string;
  detail?: string;
};

export type ReformShowcaseDemoDefinition = {
  slug: string;
  serviceSlug: string;
  categorySlug: "empresas-de-reformas";
  demoTitle: string;
  demoDescription: string;
  quoteHref: string;
  backHref: string;
  family: ReformShowcaseFamily;
  themeKey: ReformShowcaseThemeKey;
  sectionOrder: ReformShowcaseSectionId[];
  navigation: Array<{ label: string; href: string }>;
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
  brand: {
    shortName: string;
    location: string;
    coverage: string;
    phone: string;
    phoneDisplay: string;
    whatsapp: string;
    email: string;
    schedule: string;
    responseTime: string;
    certifications: string[];
  };
  strategy: {
    visualConcept: string;
    clientType: string;
    commercialAngle: string;
    dominantPattern: string;
    tone: string;
    palette: string[];
    conversionPriority: string;
    differentiator: string;
    referenceDirection: string;
  };
  hero: {
    eyebrow: string;
    title: string;
    description: string;
    trustPills: string[];
    metrics: ReformShowcaseMetric[];
    sideNotes: string[];
    frames: Array<{
      title: string;
      subtitle: string;
      image: string;
    }>;
  };
  manifesto?: {
    eyebrow: string;
    heading: string;
    paragraphs: string[];
    points: string[];
  };
  trust: {
    eyebrow: string;
    heading: string;
    body: string;
    stats: ReformShowcaseMetric[];
    proofs: string[];
    featuredQuote?: {
      quote: string;
      author: string;
      role: string;
    };
  };
  services: {
    eyebrow: string;
    heading: string;
    body: string;
    items: Array<{
      title: string;
      body: string;
      bullets: string[];
    }>;
  };
  projects: {
    eyebrow: string;
    heading: string;
    body: string;
    items: Array<{
      title: string;
      location: string;
      type: string;
      summary: string;
      result: string;
      image: string;
    }>;
  };
  beforeAfter?: {
    eyebrow: string;
    heading: string;
    body: string;
    items: Array<{
      title: string;
      before: string;
      after: string;
      impact: string;
      image: string;
    }>;
  };
  materials?: {
    eyebrow: string;
    heading: string;
    body: string;
    items: Array<{
      title: string;
      body: string;
      accent: string;
    }>;
  };
  segments?: {
    eyebrow: string;
    heading: string;
    body: string;
    items: Array<{
      title: string;
      body: string;
      bullets: string[];
    }>;
  };
  pricing?: {
    eyebrow: string;
    heading: string;
    body: string;
    items: Array<{
      label: string;
      price: string;
      detail: string;
      bullets: string[];
    }>;
  };
  zones?: {
    eyebrow: string;
    heading: string;
    body: string;
    areas: string[];
    note: string;
  };
  guarantees?: {
    eyebrow: string;
    heading: string;
    body: string;
    items: string[];
  };
  timeline?: {
    eyebrow: string;
    heading: string;
    body: string;
    phases: Array<{
      phase: string;
      duration: string;
      detail: string;
    }>;
  };
  process: {
    eyebrow: string;
    heading: string;
    body: string;
    steps: Array<{
      step: string;
      title: string;
      body: string;
    }>;
  };
  testimonials: {
    eyebrow: string;
    heading: string;
    body: string;
    items: Array<{
      quote: string;
      author: string;
      role: string;
    }>;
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
    items: Array<{
      question: string;
      answer: string;
    }>;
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

const reformNavigation = [
  { label: "Proyectos", href: "#proyectos" },
  { label: "Servicios", href: "#servicios" },
  { label: "Proceso", href: "#proceso" },
  { label: "Contacto", href: "#contacto" }
] as const;

export const reformShowcaseDemos = [
  {
    slug: "estudio-reforma-integral-arquitectonica",
    serviceSlug: "estudio-reforma-integral-arquitectonica",
    categorySlug: "empresas-de-reformas",
    demoTitle: "Reforma integral premium estilo arquitectónico",
    demoDescription:
      "Demo editorial para reforma integral de vivienda con tono arquitectónico, narrativa de proyecto y captación cualificada.",
    quoteHref: "/quote?demo=estudio-reforma-integral-arquitectonica",
    backHref: "/catalogo/empresas-de-reformas",
    family: "architectural-editorial",
    themeKey: "obsidian-stone",
    sectionOrder: ["strategy", "manifesto", "projects", "process", "trust", "contact", "faq"],
    navigation: [...reformNavigation],
    pageMeta: {
      businessName: "Mármol Norte Atelier",
      sector: "Reformas integrales premium en Madrid",
      styleVariant: "Arquitectónico editorial con narrativa de estudio",
      tagline: "Dirección de obra, interiorismo y ejecución en una presencia digital sobria, creíble y lista para captar reformas residenciales de alto valor.",
      intro:
        "Mármol Norte Atelier se posiciona como estudio que diseña y ejecuta reformas integrales con más criterio arquitectónico que lenguaje de contrata tradicional.",
      heroImage:
        "https://images.unsplash.com/photo-1505693416388-ac5ce068fe85?auto=format&fit=crop&w=1800&q=80",
      primaryCta: "Solicitar visita inicial",
      secondaryCta: "Hablar con dirección"
    },
    brand: {
      shortName: "Mármol Norte",
      location: "Madrid",
      coverage: "Madrid capital, Pozuelo, Aravaca y Conde de Orgaz",
      phone: "tel:+34910162416",
      phoneDisplay: "910 162 416",
      whatsapp: "https://wa.me/34910162416",
      email: "estudio@marmolnorte.es",
      schedule: "Lun a Vie · 09:30 a 19:00",
      responseTime: "Respuesta en el mismo tramo laborable",
      certifications: ["Dirección de obra", "Gremios coordinados", "Memoria de acabados"]
    },
    strategy: {
      visualConcept: "Monolitos oscuros, mármol cálido y ritmo editorial con grandes márgenes.",
      clientType: "Propietario de vivienda en reforma total con sensibilidad estética y ticket alto.",
      commercialAngle: "Vender criterio, proceso y serenidad antes que precio.",
      dominantPattern: "Hero manifiesto + portfolio de casos + proceso de estudio.",
      tone: "Serio, preciso, silenciosamente premium.",
      palette: ["Antracita", "Piedra tostada", "Blanco roto", "Bronce suave"],
      conversionPriority: "Solicitud de visita cualificada después de revisar casos.",
      differentiator: "Se presenta como un estudio que construye, no como una empresa que solo ejecuta.",
      referenceDirection: "Inspirado en portfolios editoriales de arquitectura y estudios premium vistos en Awwwards y Framer."
    },
    hero: {
      eyebrow: "Reforma integral · Dirección arquitectónica",
      title: "Reformas integrales con lenguaje de estudio y obra perfectamente coordinada.",
      description:
        "La home abre como una firma de arquitectura: tesis clara, proyecto protagonista y un siguiente paso pensado para clientes que valoran diseño, control y ejecución limpia.",
      trustPills: ["Vivienda completa", "Interiorismo + obra", "Memoria de acabados", "Presupuesto faseado"],
      metrics: [
        { value: "58", label: "Viviendas reformadas con dirección completa" },
        { value: "11 sem", label: "Plazo medio en integral de 120 m²" },
        { value: "1 equipo", label: "Interlocución única durante todo el proceso" }
      ],
      sideNotes: [
        "El proyecto se enseña antes que el listado de gremios.",
        "La conversión busca visita, no formulario impulsivo.",
        "El lenguaje visual reduce la sensación de web de reforma antigua."
      ],
      frames: [
        {
          title: "Ático en Justicia",
          subtitle: "Roble ahumado, cocina abierta y luz cenital",
          image: "https://images.unsplash.com/photo-1494526585095-c41746248156?auto=format&fit=crop&w=1200&q=80"
        },
        {
          title: "Piso clásico reordenado",
          subtitle: "Circulación limpia y materiales continuos",
          image: "https://images.unsplash.com/photo-1505693416388-ac5ce068fe85?auto=format&fit=crop&w=1200&q=80"
        }
      ]
    },
    manifesto: {
      eyebrow: "Manifiesto",
      heading: "Diseñamos la reforma para que el resultado se entienda antes de empezar la obra.",
      paragraphs: [
        "Esta demo toma referencias de estudios editoriales y portfolios de arquitectura con fuerte presencia de imagen, textos cortos y sensación de calma visual.",
        "La narrativa no gira en torno a todos los servicios posibles. Gira en torno a la vivienda, la mejora espacial y la tranquilidad de tener dirección, detalle y ejecución en la misma mano."
      ],
      points: ["Narrativa de proyecto", "Acabados explicados", "Proceso visible", "CTA cualificada"]
    },
    trust: {
      eyebrow: "Confianza",
      heading: "Un cliente premium necesita ver control y criterio, no ruido comercial.",
      body: "La prueba social se ordena como una firma: años, procesos, documentación y claridad presupuestaria.",
      stats: [
        { value: "14 años", label: "En reforma residencial", detail: "Trayectoria consistente en viviendas de ticket medio alto." },
        { value: "92%", label: "Obras entregadas en plazo previsto", detail: "Compromiso creíble, sin inflar promesas." },
        { value: "3 fases", label: "De presupuesto", detail: "Base, ajustes y cierre antes de arrancar obra." }
      ],
      proofs: [
        "Visita inicial con lectura de espacio y prioridades de uso",
        "Memoria de acabados con alternativas por rango",
        "Planificación por hitos y seguimiento semanal",
        "Equipo propio de coordinación y oficios habituales"
      ],
      featuredQuote: {
        quote: "Nos convenció que hablaban de distribución, luz y acabados con la misma claridad con la que hablaban de obra.",
        author: "Clara Díaz",
        role: "Propietaria de vivienda en Chamberí"
      }
    },
    services: {
      eyebrow: "Servicios",
      heading: "La oferta se recorta para sonar a estudio con ejecución real.",
      body: "No hace falta listar veinte partidas. Se priorizan los servicios que sostienen el posicionamiento premium.",
      items: [
        {
          title: "Reforma integral con redistribución",
          body: "Viviendas completas donde la nueva planta, el almacenamiento y la continuidad material son parte del valor.",
          bullets: ["Demoliciones y replanteo", "Cocina y baños", "Carpintería a medida"]
        },
        {
          title: "Interiorismo de acabados",
          body: "Selección de materiales, iluminación y piezas fijas para que la ejecución responda a una intención estética clara.",
          bullets: ["Paleta material", "Luminarias", "Mobiliario fijo"]
        },
        {
          title: "Dirección y coordinación",
          body: "Planificación, control de gremios y seguimiento para que el cliente tenga lectura ordenada de cada fase.",
          bullets: ["Cronograma realista", "Visitas semanales", "Interlocución única"]
        }
      ]
    },
    projects: {
      eyebrow: "Proyectos",
      heading: "Los casos hacen de comercial silencioso.",
      body: "Cada proyecto se presenta como una mejora espacial concreta, no como una foto bonita sin contexto.",
      items: [
        {
          title: "Apartamento editorial de 95 m²",
          location: "Justicia · Madrid",
          type: "Reforma integral",
          summary: "Redistribución de zona de día, cocina con isla y suite compacta con almacenaje continuo.",
          result: "Más luz útil, circulación limpia y sensación de vivienda mucho mayor sin perder sobriedad.",
          image: "https://images.unsplash.com/photo-1505693416388-ac5ce068fe85?auto=format&fit=crop&w=1200&q=80"
        },
        {
          title: "Piso clásico actualizado",
          location: "Retiro · Madrid",
          type: "Rehabilitación interior",
          summary: "Suelo de roble, yesería restaurada y cocina abierta respetando el carácter original.",
          result: "Se vendió un equilibrio entre patrimonio y uso actual, muy útil para clientes similares.",
          image: "https://images.unsplash.com/photo-1484154218962-a197022b5858?auto=format&fit=crop&w=1200&q=80"
        },
        {
          title: "Ático sereno con piedra y nogal",
          location: "Aravaca",
          type: "Interiorismo + ejecución",
          summary: "Proyecto de alto standing con continuidad material y carpinterías enrasadas.",
          result: "Refuerza el ticket alto y la percepción de estudio premium listo para captar leads reales.",
          image: "https://images.unsplash.com/photo-1513694203232-719a280e022f?auto=format&fit=crop&w=1200&q=80"
        }
      ]
    },
    process: {
      eyebrow: "Proceso",
      heading: "Secuencia corta, entendible y tranquilizadora.",
      body: "El proceso no se cuenta como trámite. Se cuenta como un servicio de control.",
      steps: [
        { step: "01", title: "Visita y lectura de vivienda", body: "Analizamos distribución, instalaciones, estilo de vida y nivel de intervención." },
        { step: "02", title: "Propuesta espacial y presupuesto", body: "Se ordenan prioridades, acabados y alcance para tomar decisiones con claridad." },
        { step: "03", title: "Planificación y obra", body: "Cronograma, compra de materiales y coordinación integral con seguimiento visible." },
        { step: "04", title: "Entrega afinada", body: "Remates, revisión final y documentación para cerrar con sensación de proyecto terminado." }
      ]
    },
    testimonials: {
      eyebrow: "Testimonios",
      heading: "Pocos testimonios, bien escritos y coherentes con ticket alto.",
      body: "El foco está en tranquilidad, criterio y cumplimiento, no en frases vacías.",
      items: [
        { quote: "El presupuesto fue claro desde el inicio y cada cambio se entendía antes de ejecutarse.", author: "María Sanz", role: "Reforma integral de vivienda" },
        { quote: "No sentimos que contratábamos un listado de gremios, sino un proyecto bien dirigido.", author: "Javier Oria", role: "Propietario" },
        { quote: "La web refleja exactamente lo que luego pasa: orden, detalle y mucha serenidad.", author: "Ana Ferrer", role: "Cliente recomendada" }
      ]
    },
    contact: {
      eyebrow: "Contacto",
      heading: "La llamada a la acción pide contexto suficiente para cualificar bien la visita.",
      body: "En este modelo la conversión principal es una visita inicial o reunión con intención real de reforma completa.",
      formTitle: "Cuéntanos vivienda, zona y horizonte de obra",
      details: [
        { label: "Cobertura", value: "Madrid capital y noroeste" },
        { label: "Ideal para", value: "Reformas integrales de vivienda habitual y segunda residencia" },
        { label: "Respuesta", value: "En el día laborable" }
      ],
      bullets: ["Visita inicial", "Memoria de acabados", "Presupuesto faseado"]
    },
    faq: {
      eyebrow: "FAQ",
      heading: "Preguntas frecuentes antes de una reforma integral premium.",
      items: [
        {
          question: "¿Trabajáis solo reformas integrales?",
          answer: "Sí, esta demo prioriza integrales y rehabilitaciones interiores donde el valor está en la visión de conjunto."
        },
        {
          question: "¿Incluís interiorismo y acabados?",
          answer: "Sí. Esa es una de las claves del posicionamiento: diseño, materialidad y obra coordinados."
        },
        {
          question: "¿El presupuesto inicial es gratuito?",
          answer: "La visita inicial sí. Después, si el caso exige trabajo previo más profundo, se plantea con claridad antes de avanzar."
        },
        {
          question: "¿Podéis coordinar licencias y documentación?",
          answer: "Sí, cuando el alcance lo requiere se integra dentro de la planificación general."
        }
      ]
    },
    footer: {
      closing: "Una referencia para vender reforma integral como proyecto serio, no como precio por metros.",
      areas: ["Justicia", "Retiro", "Chamberí", "Aravaca", "Pozuelo"],
      note: "Pensada para clientes que necesitan confianza, criterio estético y control de ejecución."
    },
    model: {
      id: "model-reforma-arquitectonica-editorial",
      name: "Reforma arquitectónica editorial",
      subtitle: "Ideal para estudios o empresas de reforma integral con tono de arquitectura.",
      description: "Posiciona la empresa en ticket alto con portfolio, proceso y narrativa mucho más refinados.",
      visualStyle: "Editorial arquitectónico",
      thumbnailImage: "https://images.unsplash.com/photo-1505693416388-ac5ce068fe85?auto=format&fit=crop&w=1200&q=80",
      coverImage: "https://images.unsplash.com/photo-1494526585095-c41746248156?auto=format&fit=crop&w=1400&q=80",
      features: ["Narrativa de estudio", "Casos de proyecto", "CTA cualificada", "Dirección visual premium"],
      ctaLabel: "Abrir demo"
    }
  },
  {
    slug: "cocinas-de-autor-luz-natural",
    serviceSlug: "cocinas-de-autor-luz-natural",
    categorySlug: "empresas-de-reformas",
    demoTitle: "Reforma de cocinas aspiracional y muy visual",
    demoDescription:
      "Demo lifestyle para cocinas premium con composición visual, foco en acabados y CTA preparada para captar proyectos por estancia.",
    quoteHref: "/quote?demo=cocinas-de-autor-luz-natural",
    backHref: "/catalogo/empresas-de-reformas",
    family: "kitchen-lifestyle",
    themeKey: "mediterranean-canvas",
    sectionOrder: ["strategy", "projects", "materials", "services", "testimonials", "contact", "faq"],
    navigation: [...reformNavigation],
    pageMeta: {
      businessName: "Casa Lumbre Cocinas",
      sector: "Reformas de cocinas premium en Valencia",
      styleVariant: "Lifestyle mediterráneo con foco en materiales",
      tagline: "Una demo aspiracional que parece una marca especializada en cocinas listas para presupuesto y visita a domicilio.",
      intro:
        "Casa Lumbre Cocinas mezcla lenguaje de interiorismo residencial con una conversión muy clara para captar proyectos de cocina a medida.",
      heroImage:
        "https://images.unsplash.com/photo-1484154218962-a197022b5858?auto=format&fit=crop&w=1800&q=80",
      primaryCta: "Pedir estudio de cocina",
      secondaryCta: "Ver acabados"
    },
    brand: {
      shortName: "Casa Lumbre",
      location: "Valencia",
      coverage: "Valencia, La Eliana, Rocafort y costa norte",
      phone: "tel:+34960154182",
      phoneDisplay: "960 154 182",
      whatsapp: "https://wa.me/34960154182",
      email: "hola@casalumbre.es",
      schedule: "Lun a Vie · 10:00 a 19:30",
      responseTime: "Respuesta en menos de 4 horas laborables",
      certifications: ["Diseño de cocina", "Montaje propio", "Electrodomésticos integrados"]
    },
    strategy: {
      visualConcept: "Luz cálida, piedra, madera clara y fotografía de cocina como escenario de vida real.",
      clientType: "Familias y parejas que priorizan cocina abierta, almacenaje y acabados superiores.",
      commercialAngle: "Vender deseo, orden y decisión rápida para pedir visita.",
      dominantPattern: "Hero visual + galería de cocinas + materiales + CTA.",
      tone: "Cálido, aspiracional, sereno y usable.",
      palette: ["Arena", "Crema cálido", "Terracota controlada", "Verde salvia"],
      conversionPriority: "Solicitud de estudio de cocina con fotos o plano.",
      differentiator: "Se siente como una marca especialista en cocinas, no como un apartado secundario dentro de una reformista generalista.",
      referenceDirection: "Basado en patrones actuales de interiorismo mediterráneo y templates premium de cocinas en Webflow y Framer."
    },
    hero: {
      eyebrow: "Cocinas · Diseño y reforma",
      title: "Cocinas pensadas para vivir mejor, cocinar mejor y durar de verdad.",
      description:
        "La home mezcla emoción y decisión: grandes visuales, pocos mensajes y un formulario que invita a enviar medidas, plano o idea inicial sin intimidar.",
      trustPills: ["Cocina completa", "Muebles a medida", "Encimera e iluminación", "Gestión integral"],
      metrics: [
        { value: "6-8 sem", label: "Plazo medio de cocina completa" },
        { value: "3 estilos", label: "Líneas de diseño bien explicadas" },
        { value: "140+", label: "Cocinas entregadas en entorno urbano y chalé" }
      ],
      sideNotes: [
        "El hero prioriza aspiración y claridad de servicio.",
        "La galería entra muy pronto porque el producto visual vende más que el copy largo.",
        "El CTA se apoya en el deseo de mejorar la rutina diaria."
      ],
      frames: [
        {
          title: "Roble claro + piedra crema",
          subtitle: "Isla fluida y mucha luz rebotada",
          image: "https://images.unsplash.com/photo-1484154218962-a197022b5858?auto=format&fit=crop&w=1200&q=80"
        },
        {
          title: "Cocina urbana mate",
          subtitle: "Almacenaje alto y líneas limpias",
          image: "https://images.unsplash.com/photo-1489515217757-5fd1be406fef?auto=format&fit=crop&w=1200&q=80"
        }
      ]
    },
    trust: {
      eyebrow: "Encaje",
      heading: "Esta demo vende especialización y gusto práctico.",
      body: "La confianza se construye con plazos, montaje, garantía y muestras de acabados bien contadas.",
      stats: [
        { value: "10 años", label: "Especializados en cocina", detail: "No compiten como reformista genérica." },
        { value: "72 h", label: "Para enviar propuesta inicial", detail: "Muy útil para mover el lead rápido." },
        { value: "5 años", label: "Garantía de instalación", detail: "Mensaje tranquilizador y concreto." }
      ],
      proofs: [
        "Levantamiento o revisión de plano antes de presupuestar",
        "Catálogo reducido de acabados para decidir mejor",
        "Montaje coordinado con fontanería y electricidad",
        "Protección y limpieza de vivienda habitada"
      ],
      featuredQuote: {
        quote: "Nos ayudó mucho que la web explicara materiales y distribución como algo vivible, no solo bonito.",
        author: "Lucía Vives",
        role: "Reforma de cocina en Valencia"
      }
    },
    services: {
      eyebrow: "Especialidades",
      heading: "Una cocina se vende por decisiones concretas.",
      body: "Los bloques priorizan necesidades reales: distribución, almacenaje, materiales y coordinación de gremios.",
      items: [
        {
          title: "Cocinas abiertas al salón",
          body: "Redistribución, integración de instalaciones y diseño continuo para ganar amplitud real.",
          bullets: ["Isla o península", "Iluminación de tarea", "Continuidad visual"]
        },
        {
          title: "Renovación total de cocina",
          body: "Mobiliario, revestimientos, electrodomésticos y ejecución coordinada con un único calendario.",
          bullets: ["Desmontaje", "Fontanería", "Montaje fino"]
        },
        {
          title: "Actualización premium sin obra total",
          body: "Opciones parciales bien explicadas para clientes que quieren elevar acabado sin rehacer toda la vivienda.",
          bullets: ["Encimeras", "Frentes", "Iluminación"]
        }
      ]
    },
    projects: {
      eyebrow: "Galería",
      heading: "Las cocinas se presentan como escenarios de vida.",
      body: "Las referencias visuales son el corazón de esta demo y marcan una diferencia inmediata frente a webs antiguas del sector.",
      items: [
        {
          title: "Cocina luminosa en El Pla",
          location: "Valencia",
          type: "Cocina abierta",
          summary: "Panelado completo, encimera mineral y almacenaje oculto para una zona de día continua.",
          result: "Perfecta para captar clientes que llegan con Pinterest o referencias visuales claras.",
          image: "https://images.unsplash.com/photo-1484154218962-a197022b5858?auto=format&fit=crop&w=1200&q=80"
        },
        {
          title: "Cocina terracota suave",
          location: "Rocafort",
          type: "Reforma por estancia",
          summary: "Composición más cálida, mobiliario texturizado y mucha luz natural.",
          result: "Da personalidad propia a la demo y la diferencia del estilo neutro estándar.",
          image: "https://images.unsplash.com/photo-1489515217757-5fd1be406fef?auto=format&fit=crop&w=1200&q=80"
        },
        {
          title: "Chalé con cocina social",
          location: "La Eliana",
          type: "Diseño a medida",
          summary: "Isla de trabajo, desayunador y columnas ocultas para electrodomésticos.",
          result: "Vende uso cotidiano, familia y detalle sin perder nivel premium.",
          image: "https://images.unsplash.com/photo-1505693416388-ac5ce068fe85?auto=format&fit=crop&w=1200&q=80"
        }
      ]
    },
    materials: {
      eyebrow: "Acabados",
      heading: "Un bloque de materiales convierte mejor que una lista genérica de servicios.",
      body: "Se enseña criterio de selección para que el cliente perciba valor antes del presupuesto.",
      items: [
        { title: "Piedra mineral", body: "Encimeras pensadas para uso intensivo con lectura serena y premium.", accent: "Durabilidad y presencia" },
        { title: "Maderas claras", body: "Texturas cálidas que hacen la cocina más doméstica y menos técnica.", accent: "Calidez mediterránea" },
        { title: "Negros mate controlados", body: "Herrajes, grifería y luminarias usados con contención para elevar el conjunto.", accent: "Contraste elegante" }
      ]
    },
    process: {
      eyebrow: "Proceso",
      heading: "La ruta comercial es corta para no romper el impulso.",
      body: "En una cocina el lead suele llegar con una intención más concreta; el proceso debe ser simple y rápido.",
      steps: [
        { step: "01", title: "Envío de plano o medidas", body: "Se recoge lo suficiente para orientar estilo y viabilidad." },
        { step: "02", title: "Visita y propuesta", body: "Se valida uso diario, almacenaje y rango de acabados." },
        { step: "03", title: "Producción y obra", body: "Calendario compactado para minimizar molestias en vivienda habitada." },
        { step: "04", title: "Montaje y remate", body: "La entrega se apoya en detalles visibles: alineaciones, luces y limpieza." }
      ]
    },
    testimonials: {
      eyebrow: "Clientes",
      heading: "Los testimonios hablan de rutina mejorada, no solo de estética.",
      body: "Eso hace la demo mucho más vendible para cocinas.",
      items: [
        { quote: "Ahora cocinamos y comemos en el mismo espacio sin sensación de caos.", author: "Nerea Campos", role: "Pareja con dos hijos" },
        { quote: "Nos gustó que todo estaba explicado con muestras y decisiones muy concretas.", author: "Álvaro Martí", role: "Reforma de cocina en chalé" },
        { quote: "El montaje fue limpio y el calendario se entendió desde el principio.", author: "Paula Escrivá", role: "Cliente en vivienda habitual" }
      ]
    },
    contact: {
      eyebrow: "Presupuesto",
      heading: "La conversión principal es pedir estudio de cocina y enviar referencia visual.",
      body: "Se diseña una CTA cómoda para móvil y muy clara para usuarios que comparan varias empresas a la vez.",
      formTitle: "Envíanos medidas, plano o foto actual",
      details: [
        { label: "Cobertura", value: "Valencia y área metropolitana" },
        { label: "Servicio", value: "Cocina completa o actualización premium" },
        { label: "Respuesta", value: "Hasta 72 horas" }
      ],
      bullets: ["Estudio inicial", "Selección de acabados", "Coordinación completa"]
    },
    faq: {
      eyebrow: "FAQ",
      heading: "Preguntas habituales antes de reformar una cocina.",
      items: [
        {
          question: "¿Hacéis cocinas pequeñas o solo grandes proyectos?",
          answer: "Sí, siempre que la intervención permita mejorar distribución, almacenaje y acabados con sentido."
        },
        {
          question: "¿Puedo enviar solo un plano o una foto?",
          answer: "Sí. La demo está pensada para captar ese primer contacto sin exigir documentación compleja."
        },
        {
          question: "¿Trabajáis electrodomésticos integrados?",
          answer: "Sí, forman parte habitual del alcance cuando se plantea cocina completa."
        },
        {
          question: "¿Se puede vivir en casa durante la obra?",
          answer: "Depende del caso, pero se explica desde el inicio con mucha claridad para evitar falsas expectativas."
        }
      ]
    },
    footer: {
      closing: "Una demo aspiracional para vender cocinas como mejora de vida diaria, no solo como partida de obra.",
      areas: ["Valencia", "Rocafort", "La Eliana", "Godella", "Bétera"],
      note: "Muy útil para empresas que quieren especializarse y subir valor percibido."
    },
    model: {
      id: "model-cocinas-lifestyle",
      name: "Cocinas lifestyle premium",
      subtitle: "Especialista en cocinas visuales con fuerte foco en acabados y decisión rápida.",
      description: "Empuja muy bien la captación por estancia y diferencia a la marca en un vertical saturado.",
      visualStyle: "Lifestyle mediterráneo",
      thumbnailImage: "https://images.unsplash.com/photo-1484154218962-a197022b5858?auto=format&fit=crop&w=1200&q=80",
      coverImage: "https://images.unsplash.com/photo-1489515217757-5fd1be406fef?auto=format&fit=crop&w=1400&q=80",
      features: ["Galería visual", "Bloque de acabados", "Captación por estancia", "Tono especialista"],
      ctaLabel: "Abrir demo"
    }
  },
  {
    slug: "banos-funcionales-diseno-claro",
    serviceSlug: "banos-funcionales-diseno-claro",
    categorySlug: "empresas-de-reformas",
    demoTitle: "Reforma de baños moderna y funcional",
    demoDescription:
      "Demo de baños con enfoque práctico, mucha claridad comercial y bloques pensados para reducir objeciones de precio, plazos y molestias.",
    quoteHref: "/quote?demo=banos-funcionales-diseno-claro",
    backHref: "/catalogo/empresas-de-reformas",
    family: "bath-functional",
    themeKey: "mineral-spa",
    sectionOrder: ["strategy", "trust", "beforeAfter", "services", "pricing", "guarantees", "contact", "faq"],
    navigation: [...reformNavigation],
    pageMeta: {
      businessName: "Bruma Baños",
      sector: "Reforma de baños en Barcelona",
      styleVariant: "Moderno funcional con lenguaje claro y mucha comodidad móvil",
      tagline: "Una demo pensada para captar reformas de baño con rapidez, confianza y lectura simple de qué incluye cada intervención.",
      intro:
        "Bruma Baños se presenta como especialista en baños de uso diario: diseño limpio, plazos razonables y presupuesto sin rodeos.",
      heroImage:
        "https://images.unsplash.com/photo-1505693416388-ac5ce068fe85?auto=format&fit=crop&w=1800&q=80",
      primaryCta: "Pedir presupuesto de baño",
      secondaryCta: "Ver precios orientativos"
    },
    brand: {
      shortName: "Bruma",
      location: "Barcelona",
      coverage: "Barcelona ciudad, Sant Cugat, Badalona y Maresme cercano",
      phone: "tel:+34930126554",
      phoneDisplay: "930 126 554",
      whatsapp: "https://wa.me/34930126554",
      email: "presupuestos@brumabanos.es",
      schedule: "Lun a Vie · 08:30 a 18:30",
      responseTime: "Respuesta inicial en menos de 2 horas laborables",
      certifications: ["Baños completos", "Fontanería y alicatado", "Mamparas y mobiliario"]
    },
    strategy: {
      visualConcept: "Superficies minerales claras, layout limpio y argumentos de compra muy directos.",
      clientType: "Familias, parejas y propietarios que quieren reformar baño con poco drama y decisión rápida.",
      commercialAngle: "Reducir fricción: tiempo, molestias, coste orientativo y garantía.",
      dominantPattern: "Hero directo + before/after + tarifas orientativas + CTA.",
      tone: "Claro, actual, útil y funcional.",
      palette: ["Marfil", "Topo suave", "Gris mineral", "Negro mate contenido"],
      conversionPriority: "Presupuesto rápido por WhatsApp o formulario corto.",
      differentiator: "Es un especialista de baño con claridad comercial impecable en móvil.",
      referenceDirection: "Toma patrones de landings de servicios premium y páginas de baño modernas vistas en Webflow."
    },
    hero: {
      eyebrow: "Baños · Reforma funcional",
      title: "Reformas de baño bien resueltas, con precio orientativo y ejecución muy clara.",
      description:
        "Esta demo cambia la lógica habitual del sector: explica rápido qué tipo de baño hacen, cuánto suele durar y cómo empezar sin perder tiempo en llamadas innecesarias.",
      trustPills: ["Baños completos", "Presupuesto orientativo", "Equipo coordinado", "Garantía escrita"],
      metrics: [
        { value: "5-9 días", label: "Plazo habitual de ejecución" },
        { value: "3 rangos", label: "De presupuesto muy fáciles de entender" },
        { value: "230+", label: "Baños entregados en entorno urbano" }
      ],
      sideNotes: [
        "La prioridad es claridad de decisión, no storytelling largo.",
        "El before/after entra pronto para validar el cambio.",
        "Los precios orientativos reducen leads poco cualificados."
      ],
      frames: [
        {
          title: "Baño compacto renovado",
          subtitle: "Ducha continua y almacenaje suspendido",
          image: "https://images.unsplash.com/photo-1620626011761-996317b8d101?auto=format&fit=crop&w=1200&q=80"
        },
        {
          title: "Baño principal sereno",
          subtitle: "Revestimiento grande y grifería negra",
          image: "https://images.unsplash.com/photo-1629079447777-1e605162dc8d?auto=format&fit=crop&w=1200&q=80"
        }
      ]
    },
    trust: {
      eyebrow: "Confianza",
      heading: "Lo importante aquí es que todo parezca fácil, creíble y bien acotado.",
      body: "Se destacan tiempos, limpieza, coordinación y qué se considera un baño completo.",
      stats: [
        { value: "2 visitas", label: "Máximo antes de presupuesto cerrado", detail: "Muy útil para un usuario comparando varias opciones." },
        { value: "98%", label: "Baños terminados sin desviaciones relevantes", detail: "Refuerza control y previsibilidad." },
        { value: "2 años", label: "Garantía de obra", detail: "Mensaje simple y tranquilizador." }
      ],
      proofs: [
        "Protección de paso y gestión de escombros",
        "Un solo equipo para demolición, fontanería y alicatado",
        "Asesoramiento en mamparas, mueble y grifería",
        "Calendario por escrito antes de empezar"
      ],
      featuredQuote: {
        quote: "Nos decidimos porque explicaban el proceso y el rango de precio mejor que nadie.",
        author: "Marta Gómez",
        role: "Reforma de baño en Gràcia"
      }
    },
    services: {
      eyebrow: "Qué incluye",
      heading: "El servicio se presenta como solución cerrada y fácil de comprar.",
      body: "Eso convierte mejor que un catálogo largo de oficios.",
      items: [
        {
          title: "Cambio de bañera por ducha",
          body: "Muy alta intención comercial y decisión rápida si se explica bien plazos y acabados.",
          bullets: ["Plato antideslizante", "Mampara", "Revestimiento nuevo"]
        },
        {
          title: "Baño completo",
          body: "Demolición, instalaciones, alicatado, sanitario, mueble e iluminación integrados.",
          bullets: ["Instalaciones", "Sanitarios", "Remates"]
        },
        {
          title: "Actualización funcional",
          body: "Intervenciones parciales para ganar confort y actualizar la percepción del baño.",
          bullets: ["Grifería", "Mueble", "Iluminación"]
        }
      ]
    },
    projects: {
      eyebrow: "Proyectos",
      heading: "Los proyectos actúan como validación de estilo y rango de acabado.",
      body: "Aunque el before/after manda, siguen haciendo falta casos reales para sostener confianza.",
      items: [
        {
          title: "Baño principal piedra clara",
          location: "Sarrià",
          type: "Baño completo",
          summary: "Ducha lineal, nicho iluminado y mueble suspendido en madera natural.",
          result: "Sube mucho el valor percibido sin volver la demo excesivamente premium.",
          image: "https://images.unsplash.com/photo-1620626011761-996317b8d101?auto=format&fit=crop&w=1200&q=80"
        },
        {
          title: "Aseo compacto actualizado",
          location: "Eixample",
          type: "Reforma funcional",
          summary: "Redistribución de piezas y revestimiento de gran formato para ampliar visualmente.",
          result: "Perfecto para un cliente práctico con espacio pequeño y presupuesto medido.",
          image: "https://images.unsplash.com/photo-1629079447777-1e605162dc8d?auto=format&fit=crop&w=1200&q=80"
        },
        {
          title: "Suite serena de vivienda familiar",
          location: "Sant Cugat",
          type: "Baño principal",
          summary: "Combinación de porcelánico mineral, grifería negra y almacenaje discreto.",
          result: "Mantiene una lectura actual y muy vendible a ticket medio.",
          image: "https://images.unsplash.com/photo-1600566752355-35792bedcfea?auto=format&fit=crop&w=1200&q=80"
        }
      ]
    },
    beforeAfter: {
      eyebrow: "Transformación",
      heading: "Un before/after bien contado puede cerrar el lead casi solo.",
      body: "Se usan captions cortos, centrados en confort, limpieza visual y facilidad de uso.",
      items: [
        {
          title: "De bañera alta a ducha continua",
          before: "Baño oscuro, acceso incómodo y almacenaje muy pobre.",
          after: "Ducha cómoda, mampara limpia y mueble suspendido con mejor circulación.",
          impact: "Ideal para leads que buscan funcionalidad inmediata.",
          image: "https://images.unsplash.com/photo-1620626011761-996317b8d101?auto=format&fit=crop&w=1200&q=80"
        },
        {
          title: "De aseo saturado a baño claro",
          before: "Revestimientos pequeños, juntas visibles y sensación antigua.",
          after: "Superficies grandes, menos ruido visual y mantenimiento más fácil.",
          impact: "Ayuda a vender resultado práctico, no solo estético.",
          image: "https://images.unsplash.com/photo-1629079447777-1e605162dc8d?auto=format&fit=crop&w=1200&q=80"
        }
      ]
    },
    pricing: {
      eyebrow: "Rangos",
      heading: "Precio orientativo para mejorar la cualificación.",
      body: "No sustituye al presupuesto real, pero filtra mejor y da mucha confianza.",
      items: [
        {
          label: "Cambio a ducha",
          price: "Desde 4.900 €",
          detail: "Intervención rápida con soluciones muy estandarizadas.",
          bullets: ["Plato", "Mampara", "Alicatado parcial"]
        },
        {
          label: "Baño completo",
          price: "8.500 - 12.500 €",
          detail: "Rango habitual para baño medio con materiales bien elegidos.",
          bullets: ["Instalaciones", "Revestimientos", "Sanitarios"]
        },
        {
          label: "Baño premium",
          price: "Desde 13.900 €",
          detail: "Mayor nivel de materialidad, iluminación y mueble a medida.",
          bullets: ["Gran formato", "Mueble a medida", "Detalles premium"]
        }
      ]
    },
    guarantees: {
      eyebrow: "Garantías",
      heading: "Argumentos simples que reducen dudas rápido.",
      body: "Este bloque está diseñado para móvil y lectura veloz.",
      items: [
        "Presupuesto sin compromiso tras visita",
        "Plazo estimado por escrito",
        "Gestión de residuos y limpieza",
        "Garantía legal y seguimiento postobra"
      ]
    },
    process: {
      eyebrow: "Proceso",
      heading: "Una secuencia práctica para vender rapidez con orden.",
      body: "Ideal para un usuario que no quiere leer mucho.",
      steps: [
        { step: "01", title: "Foto y datos básicos", body: "El lead puede empezar por WhatsApp o formulario corto." },
        { step: "02", title: "Visita y propuesta", body: "Se valida alcance, materiales y calendario realista." },
        { step: "03", title: "Obra compacta", body: "Ejecución concentrada para minimizar molestias." },
        { step: "04", title: "Entrega y revisión", body: "Remates, limpieza y cierre del trabajo." }
      ]
    },
    testimonials: {
      eyebrow: "Opiniones",
      heading: "Prueba social muy enfocada a claridad y cumplimiento.",
      body: "Exactamente lo que más preocupa en un baño.",
      items: [
        { quote: "Nos dieron un rango claro y al final no hubo sorpresas.", author: "Rosa Prat", role: "Cambio de bañera por ducha" },
        { quote: "Todo estaba limpio cada día y el plazo fue el que prometieron.", author: "David Costa", role: "Baño principal" },
        { quote: "La web ya transmite que saben hacerlo fácil.", author: "Sílvia Marín", role: "Cliente en Badalona" }
      ]
    },
    contact: {
      eyebrow: "Presupuesto",
      heading: "Aquí la conversión tiene que ser extremadamente cómoda en móvil.",
      body: "El foco es mandar datos rápidos, pedir llamada o abrir WhatsApp sin pensarlo demasiado.",
      formTitle: "Cuéntanos medidas, ciudad y si buscas ducha o baño completo",
      details: [
        { label: "Cobertura", value: "Barcelona y cinturón cercano" },
        { label: "Ideal para", value: "Baños completos y cambios de bañera por ducha" },
        { label: "Tiempo de respuesta", value: "Menos de 2 horas laborables" }
      ],
      bullets: ["Presupuesto orientativo", "WhatsApp activo", "Plazo claro"]
    },
    faq: {
      eyebrow: "FAQ",
      heading: "Preguntas reales antes de reformar un baño.",
      items: [
        {
          question: "¿Cuánto dura un baño completo?",
          answer: "Lo habitual en esta demo es entre cinco y nueve días, según alcance y suministro."
        },
        {
          question: "¿El presupuesto es gratuito?",
          answer: "Sí, tras una primera visita o revisión suficiente del caso."
        },
        {
          question: "¿Puedo pedir solo cambio de bañera por ducha?",
          answer: "Sí. De hecho es uno de los servicios de mayor intención comercial del vertical."
        },
        {
          question: "¿Gestionáis todos los oficios?",
          answer: "Sí. La propuesta se basa precisamente en que el cliente no tenga que coordinar a nadie."
        }
      ]
    },
    footer: {
      closing: "Una demo de baño que convierte por claridad, no por artificio visual.",
      areas: ["Gràcia", "Eixample", "Sarrià", "Sant Cugat", "Badalona"],
      note: "Pensada para leads de decisión rápida que comparan varias empresas."
    },
    model: {
      id: "model-banos-funcionales",
      name: "Baños modernos y funcionales",
      subtitle: "Especialista en baño con rangos de precio, before/after y CTA móvil muy clara.",
      description: "Muy útil para captar leads prácticos y reducir dudas de plazos, coste y molestias.",
      visualStyle: "Funcional moderno",
      thumbnailImage: "https://images.unsplash.com/photo-1620626011761-996317b8d101?auto=format&fit=crop&w=1200&q=80",
      coverImage: "https://images.unsplash.com/photo-1629079447777-1e605162dc8d?auto=format&fit=crop&w=1400&q=80",
      features: ["Before/after", "Rangos de precio", "WhatsApp temprano", "Especialista en baño"],
      ctaLabel: "Abrir demo"
    }
  },
  {
    slug: "reformas-familiares-confianza-cercana",
    serviceSlug: "reformas-familiares-confianza-cercana",
    categorySlug: "empresas-de-reformas",
    demoTitle: "Empresa de reformas familiares enfocada en confianza",
    demoDescription:
      "Demo cercana y práctica para una empresa familiar de reformas que necesita parecer fiable, accesible y muy clara desde el primer scroll.",
    quoteHref: "/quote?demo=reformas-familiares-confianza-cercana",
    backHref: "/catalogo/empresas-de-reformas",
    family: "family-trust",
    themeKey: "sage-home",
    sectionOrder: ["strategy", "trust", "services", "zones", "process", "testimonials", "contact", "faq"],
    navigation: [...reformNavigation],
    pageMeta: {
      businessName: "Hogar de Barrio Reformas",
      sector: "Empresa de reformas familiares en Bilbao",
      styleVariant: "Cercanía actual con foco en confianza y claridad",
      tagline: "Una presencia digital diseñada para familias que comparan presupuesto, pero necesitan sentir seriedad humana antes de decidir.",
      intro:
        "Hogar de Barrio Reformas habla como una empresa familiar bien organizada: trato claro, presupuesto explicable y acompañamiento real durante la obra.",
      heroImage:
        "https://images.unsplash.com/photo-1501183638710-841dd1904471?auto=format&fit=crop&w=1800&q=80",
      primaryCta: "Pedir visita y presupuesto",
      secondaryCta: "Hablar por WhatsApp"
    },
    brand: {
      shortName: "Hogar de Barrio",
      location: "Bilbao",
      coverage: "Bilbao, Getxo, Leioa, Basauri y margen derecha",
      phone: "tel:+34944591623",
      phoneDisplay: "944 591 623",
      whatsapp: "https://wa.me/34944591623",
      email: "hola@hogardebarrio.es",
      schedule: "Lun a Vie · 09:00 a 18:30",
      responseTime: "Contestación en el mismo día",
      certifications: ["Empresa familiar", "Equipo de confianza", "Reformas de vivienda"]
    },
    strategy: {
      visualConcept: "Colores domésticos, fotografía cercana y composición muy legible.",
      clientType: "Familias y propietarios que quieren entender con quién van a convivir durante la obra.",
      commercialAngle: "Transmitir trato humano, claridad y ausencia de sustos.",
      dominantPattern: "Hero confiable + pruebas + zonas + proceso simple.",
      tone: "Cercano, profesional, sin artificio.",
      palette: ["Verde salvia", "Arena", "Blanco cálido", "Grafito suave"],
      conversionPriority: "Pedir visita de presupuesto con sensación de trato directo.",
      differentiator: "Se aleja de la épica visual y vende tranquilidad cotidiana.",
      referenceDirection: "Basado en patrones de servicios locales premium orientados a confianza y conversión temprana."
    },
    hero: {
      eyebrow: "Reformas de vivienda · Trato cercano",
      title: "La empresa de reformas que explica las cosas bien y acompaña de verdad a la familia.",
      description:
        "La propuesta de valor pone por delante claridad, limpieza, interlocución y cumplimiento. Justo lo que más cuesta encontrar en este sector.",
      trustPills: ["Presupuesto sin compromiso", "Equipo de confianza", "Vivienda habitada", "Seguimiento cercano"],
      metrics: [
        { value: "18 años", label: "Reformando viviendas en Bilbao" },
        { value: "420+", label: "Baños, cocinas e integrales entregadas" },
        { value: "24 h", label: "Para responder tras la visita" }
      ],
      sideNotes: [
        "El hero prioriza confianza humana.",
        "Las zonas de actuación tienen peso porque este cliente filtra mucho por cercanía.",
        "La CTA principal es visita y presupuesto, no venta agresiva."
      ],
      frames: [
        {
          title: "Cocina familiar",
          subtitle: "Obra limpia y uso diario mejorado",
          image: "https://images.unsplash.com/photo-1501183638710-841dd1904471?auto=format&fit=crop&w=1200&q=80"
        },
        {
          title: "Baño reformado",
          subtitle: "Decisiones prácticas y plazos claros",
          image: "https://images.unsplash.com/photo-1629079447777-1e605162dc8d?auto=format&fit=crop&w=1200&q=80"
        }
      ]
    },
    trust: {
      eyebrow: "Por qué funciona",
      heading: "La confianza no se deja para el final: entra antes que el portfolio.",
      body: "Esto es clave para clientes familiares y prácticos que llegan con miedo a malas experiencias previas.",
      stats: [
        { value: "4,9/5", label: "Valoración media", detail: "Señal clara de seriedad y trato." },
        { value: "87%", label: "Clientes por recomendación", detail: "Mensaje muy potente para este ángulo." },
        { value: "1 persona", label: "De referencia", detail: "Siempre saben con quién hablar." }
      ],
      proofs: [
        "Presupuestos explicados por partidas",
        "Seguimiento semanal con fotos y llamadas",
        "Protección de vivienda habitada",
        "Remates y cierre sin desaparecer al final"
      ],
      featuredQuote: {
        quote: "Sentimos que había alguien pendiente de cada detalle y que todo se nos explicaba sin tecnicismos.",
        author: "Irune Acha",
        role: "Familia reformando vivienda habitual"
      }
    },
    services: {
      eyebrow: "Servicios",
      heading: "Oferta pensada para búsquedas reales de familia y propietario medio.",
      body: "Se mezclan integrales, cocinas, baños y pequeñas redistribuciones sin perder claridad.",
      items: [
        {
          title: "Reformas integrales de piso",
          body: "Para viviendas que necesitan actualizar distribución, instalaciones y acabados con una sola coordinación.",
          bullets: ["Integral", "Instalaciones", "Acabados"]
        },
        {
          title: "Cocinas y baños",
          body: "Las estancias que más convierten se presentan con el suficiente peso comercial.",
          bullets: ["Cocina", "Baño", "Vivienda habitada"]
        },
        {
          title: "Mejoras funcionales",
          body: "Cierres, almacenaje, puertas y pequeñas redistribuciones para resolver problemas cotidianos.",
          bullets: ["Armarios", "Puertas", "Redistribución"]
        }
      ]
    },
    projects: {
      eyebrow: "Obras",
      heading: "Los proyectos se muestran como casos cercanos y creíbles.",
      body: "Menos espectacularidad, más sensación de empresa real del barrio bien organizada.",
      items: [
        {
          title: "Piso familiar actualizado",
          location: "Getxo",
          type: "Reforma integral",
          summary: "Nueva cocina abierta, baño principal y mejor circulación para una familia con dos hijos.",
          result: "Muy útil para conectar con un visitante que se ve reflejado en ese caso.",
          image: "https://images.unsplash.com/photo-1501183638710-841dd1904471?auto=format&fit=crop&w=1200&q=80"
        },
        {
          title: "Cocina práctica con más orden",
          location: "Bilbao centro",
          type: "Cocina",
          summary: "Más encimera, mejor almacenaje y una reforma limpia en vivienda habitada.",
          result: "Refuerza la idea de cercanía y obra controlada.",
          image: "https://images.unsplash.com/photo-1484154218962-a197022b5858?auto=format&fit=crop&w=1200&q=80"
        },
        {
          title: "Baño cómodo para uso diario",
          location: "Leioa",
          type: "Baño",
          summary: "Cambio a ducha, mueble más útil y materiales resistentes al día a día.",
          result: "Proyecto sencillo, muy representativo del lead medio del vertical.",
          image: "https://images.unsplash.com/photo-1629079447777-1e605162dc8d?auto=format&fit=crop&w=1200&q=80"
        }
      ]
    },
    zones: {
      eyebrow: "Zonas",
      heading: "La cobertura geográfica tiene peso comercial real.",
      body: "Para este perfil de empresa, enseñar cercanía ayuda a cerrar más visitas.",
      areas: ["Bilbao", "Getxo", "Leioa", "Basauri", "Portugalete", "Sestao"],
      note: "La demo refuerza el mensaje de empresa próxima, accesible y con presencia local reconocible."
    },
    process: {
      eyebrow: "Proceso",
      heading: "Un proceso que cualquiera pueda entender en treinta segundos.",
      body: "Perfecto para público familiar que quiere seguridad, no complejidad.",
      steps: [
        { step: "01", title: "Contacto y visita", body: "Escuchamos qué queréis cambiar y vemos la vivienda." },
        { step: "02", title: "Presupuesto explicado", body: "Se entrega por partidas y se revisa con calma." },
        { step: "03", title: "Planificación y obra", body: "Coordinamos trabajos y mantenemos comunicación continua." },
        { step: "04", title: "Entrega y seguimiento", body: "Se remata lo necesario y no desaparecemos tras cobrar." }
      ]
    },
    testimonials: {
      eyebrow: "Testimonios",
      heading: "La prueba social gira en torno a tranquilidad y trato.",
      body: "Exactamente el terreno donde esta demo quiere ganar.",
      items: [
        { quote: "Fueron muy claros con los tiempos y muy limpios durante toda la obra.", author: "Ane González", role: "Reforma de piso" },
        { quote: "Nos dieron muchísima tranquilidad porque siempre sabíamos en qué punto estaba todo.", author: "Raúl Vitoria", role: "Cocina y baño" },
        { quote: "Transmiten lo mismo en la web y en persona: cercanía y profesionalidad.", author: "Nagore Benito", role: "Cliente recomendada" }
      ]
    },
    contact: {
      eyebrow: "Contacto",
      heading: "La CTA pide visita y presupuesto con muy poca fricción.",
      body: "La combinación teléfono, WhatsApp y formulario corto funciona muy bien en este posicionamiento.",
      formTitle: "Cuéntanos qué estancia quieres reformar y en qué zona estás",
      details: [
        { label: "Servicio", value: "Viviendas, cocinas, baños e integrales" },
        { label: "Cobertura", value: "Bilbao y margen derecha" },
        { label: "Respuesta", value: "El mismo día" }
      ],
      bullets: ["Visita sin compromiso", "Presupuesto explicado", "Seguimiento cercano"]
    },
    faq: {
      eyebrow: "FAQ",
      heading: "Preguntas frecuentes de una empresa familiar de reformas.",
      items: [
        {
          question: "¿Hacéis tanto reformas pequeñas como integrales?",
          answer: "Sí. Esta demo está pensada para una empresa mixta que quiere captar ambas sin perder claridad."
        },
        {
          question: "¿Se puede vivir en casa durante la obra?",
          answer: "Depende del alcance, pero se plantea con honestidad desde el presupuesto."
        },
        {
          question: "¿Trabajáis con todos los gremios?",
          answer: "Sí. El mensaje comercial deja claro que la coordinación corre de nuestra parte."
        },
        {
          question: "¿Dais garantía?",
          answer: "Sí, la garantía y los remates forman parte del cierre del proyecto."
        }
      ]
    },
    footer: {
      closing: "Una demo de confianza cercana que puede vender muy bien a familias y propietarios prácticos.",
      areas: ["Bilbao", "Getxo", "Leioa", "Basauri", "Portugalete"],
      note: "Ideal para negocios reales que dependen mucho de recomendación y proximidad."
    },
    model: {
      id: "model-reformas-familiares",
      name: "Reformas familiares y cercanas",
      subtitle: "Trato directo, confianza temprana y foco en vivienda habitual.",
      description: "Funciona para empresas de barrio o familiares que necesitan una web actual sin perder humanidad.",
      visualStyle: "Confianza cercana",
      thumbnailImage: "https://images.unsplash.com/photo-1501183638710-841dd1904471?auto=format&fit=crop&w=1200&q=80",
      coverImage: "https://images.unsplash.com/photo-1484154218962-a197022b5858?auto=format&fit=crop&w=1400&q=80",
      features: ["Tono cercano", "Cobertura local", "Prueba social temprana", "CTA de visita"],
      ctaLabel: "Abrir demo"
    }
  },
  {
    slug: "rehabilitacion-corporativa-solvencia-tecnica",
    serviceSlug: "rehabilitacion-corporativa-solvencia-tecnica",
    categorySlug: "empresas-de-reformas",
    demoTitle: "Empresa corporativa de rehabilitación y obra",
    demoDescription:
      "Demo técnica y corporativa para rehabilitación, obra pequeña y coordinación con foco en solvencia, certificaciones y proceso.",
    quoteHref: "/quote?demo=rehabilitacion-corporativa-solvencia-tecnica",
    backHref: "/catalogo/empresas-de-reformas",
    family: "corporate-technical",
    themeKey: "midnight-blueprint",
    sectionOrder: ["strategy", "trust", "segments", "timeline", "projects", "guarantees", "contact", "faq"],
    navigation: [...reformNavigation],
    pageMeta: {
      businessName: "Cota 27 Rehabilitación",
      sector: "Rehabilitación y obra técnica en Sevilla",
      styleVariant: "Corporativo técnico con lenguaje de solvencia y proceso",
      tagline: "Una demo orientada a edificios, rehabilitación, envolventes y obra técnica ligera con aspecto serio y B2B.",
      intro:
        "Cota 27 Rehabilitación se presenta como empresa que domina rehabilitación, mejora energética y obra técnica con lectura corporativa actual.",
      heroImage:
        "https://images.unsplash.com/photo-1504307651254-35680f356dfd?auto=format&fit=crop&w=1800&q=80",
      primaryCta: "Solicitar evaluación técnica",
      secondaryCta: "Ver áreas de trabajo"
    },
    brand: {
      shortName: "Cota 27",
      location: "Sevilla",
      coverage: "Sevilla, Dos Hermanas, Aljarafe y proyectos singulares en Andalucía occidental",
      phone: "tel:+34954981420",
      phoneDisplay: "954 981 420",
      whatsapp: "https://wa.me/34954981420",
      email: "tecnico@cota27.es",
      schedule: "Lun a Vie · 08:00 a 18:00",
      responseTime: "Respuesta técnica en 24 horas laborables",
      certifications: ["Rehabilitación energética", "Coordinación de seguridad", "Dirección técnica"]
    },
    strategy: {
      visualConcept: "Azul noche, retículas técnicas y bloques informativos con tono corporativo sobrio.",
      clientType: "Comunidades, propietarios con activos, estudios y clientes que valoran solvencia técnica.",
      commercialAngle: "Transmitir control, certificación y metodología antes de hablar de obra.",
      dominantPattern: "Hero corporativo + áreas técnicas + timeline + garantías.",
      tone: "Técnico, serio y directo.",
      palette: ["Azul noche", "Gris pizarra", "Blanco técnico", "Cian sobrio"],
      conversionPriority: "Solicitud de evaluación o visita técnica.",
      differentiator: "Se siente empresa solvente y actual, no web industrial desfasada.",
      referenceDirection: "Inspirado en corporativas técnicas y estudios de arquitectura con sistemas visuales de rejilla."
    },
    hero: {
      eyebrow: "Rehabilitación · Solvencia técnica",
      title: "Rehabilitación, envolventes y obra técnica con control de proceso desde el primer diagnóstico.",
      description:
        "La página pone delante capacidad, certificaciones y método. Es una lectura distinta a la de una reformista doméstica, y por eso abre una vía comercial diferente.",
      trustPills: ["Fachadas", "Cubiertas", "Mejora energética", "Coordinación técnica"],
      metrics: [
        { value: "120+", label: "Expedientes y obras coordinadas" },
        { value: "24 h", label: "Para responder evaluación inicial" },
        { value: "3 perfiles", label: "Técnico, obra y seguimiento" }
      ],
      sideNotes: [
        "Aquí el portfolio no es lo primero: primero se vende solvencia.",
        "El lenguaje visual usa estructura y datos, no lifestyle.",
        "La conversión es más técnica y más cualificada."
      ],
      frames: [
        {
          title: "Envolvente y fachada",
          subtitle: "Patologías, mejora térmica y remate",
          image: "https://images.unsplash.com/photo-1504307651254-35680f356dfd?auto=format&fit=crop&w=1200&q=80"
        },
        {
          title: "Obra técnica interior",
          subtitle: "Intervención ordenada y trazable",
          image: "https://images.unsplash.com/photo-1503387762-592deb58ef4e?auto=format&fit=crop&w=1200&q=80"
        }
      ]
    },
    trust: {
      eyebrow: "Capacidad",
      heading: "La confianza se apoya en datos, acreditaciones y proceso visible.",
      body: "Muy útil para clientes que no compran solo por gusto estético.",
      stats: [
        { value: "16 años", label: "En rehabilitación", detail: "Trayectoria enfocada, no genérica." },
        { value: "A/B", label: "Mejoras energéticas frecuentes", detail: "Señal comercial clara para rehabilitación." },
        { value: "0 improvisación", label: "En planificación", detail: "Posicionamiento de control técnico." }
      ],
      proofs: [
        "Evaluación inicial con lectura de patologías y alcance",
        "Coordinación documental y técnica cuando procede",
        "Seguimiento con hitos y responsables identificados",
        "Comunicación clara para propiedad y agentes implicados"
      ],
      featuredQuote: {
        quote: "La web transmite exactamente lo que buscábamos: una empresa que parece capaz de llevar un expediente con orden.",
        author: "Pedro Salmerón",
        role: "Administrador de fincas"
      }
    },
    services: {
      eyebrow: "Servicios",
      heading: "La oferta se organiza por áreas técnicas, no por estancias.",
      body: "Eso diferencia inmediatamente esta demo de una de reforma residencial clásica.",
      items: [
        {
          title: "Rehabilitación de envolvente",
          body: "Fachadas, cubiertas y actuaciones que mejoran durabilidad, seguridad y eficiencia.",
          bullets: ["Fachada", "Cubierta", "Aislamiento"]
        },
        {
          title: "Obra técnica interior",
          body: "Intervenciones en portales, zonas comunes, oficinas y espacios con requisitos concretos.",
          bullets: ["Portales", "Zonas comunes", "Adecuación"]
        },
        {
          title: "Mejora energética",
          body: "Proyectos que combinan rehabilitación y reducción de consumo con una lectura muy comercial.",
          bullets: ["Eficiencia", "Ahorro", "Revalorización"]
        }
      ]
    },
    projects: {
      eyebrow: "Casos",
      heading: "Los proyectos se presentan como expedientes bien resueltos.",
      body: "La redacción y el diseño buscan reforzar solvencia más que emoción.",
      items: [
        {
          title: "Rehabilitación de fachada residencial",
          location: "Nervión · Sevilla",
          type: "Comunidad de propietarios",
          summary: "Actuación completa con mejora de envolvente, gestión técnica y calendario por fases.",
          result: "Refuerza el encaje con comunidades y administradores de fincas.",
          image: "https://images.unsplash.com/photo-1504307651254-35680f356dfd?auto=format&fit=crop&w=1200&q=80"
        },
        {
          title: "Adecuación técnica de edificio mixto",
          location: "Triana",
          type: "Obra interior",
          summary: "Intervención de portales, instalaciones y zonas comunes con coordinación integral.",
          result: "Muestra capacidad para obra técnica con múltiples agentes.",
          image: "https://images.unsplash.com/photo-1503387762-592deb58ef4e?auto=format&fit=crop&w=1200&q=80"
        },
        {
          title: "Cubierta y eficiencia térmica",
          location: "Dos Hermanas",
          type: "Rehabilitación energética",
          summary: "Mejora de cubierta y aislamiento para reducir pérdidas y aumentar confort.",
          result: "Se alinea con la venta de mejora energética y revalorización del activo.",
          image: "https://images.unsplash.com/photo-1523217582562-09d0def993a6?auto=format&fit=crop&w=1200&q=80"
        }
      ]
    },
    segments: {
      eyebrow: "Áreas",
      heading: "Segmentación muy útil para vender a varios perfiles sin mezclar mensajes.",
      body: "La demo separa clientes y tipos de actuación con claridad corporativa.",
      items: [
        {
          title: "Comunidades y administradores",
          body: "Necesitan control, documentación y una empresa que sepa coordinar interlocutores.",
          bullets: ["Fachadas", "Cubiertas", "Portales"]
        },
        {
          title: "Propietarios de activos",
          body: "Buscan rehabilitación técnica, eficiencia y revalorización con menos improvisación.",
          bullets: ["Ahorro energético", "Imagen", "Durabilidad"]
        },
        {
          title: "Estudios y equipos técnicos",
          body: "Valoran ejecución seria y un partner fiable para obra concreta.",
          bullets: ["Coordinación", "Plazos", "Seguimiento"]
        }
      ]
    },
    guarantees: {
      eyebrow: "Garantías",
      heading: "Bloque orientado a solvencia operativa.",
      body: "Sirve para reforzar autoridad sin convertir la página en una ficha fría.",
      items: [
        "Evaluación técnica inicial",
        "Planificación por fases",
        "Seguimiento con hitos",
        "Comunicación clara para propiedad y agentes"
      ]
    },
    timeline: {
      eyebrow: "Timeline",
      heading: "Un timeline técnico ayuda a visualizar control.",
      body: "Funciona mejor que un simple listado de pasos para este tipo de empresa.",
      phases: [
        { phase: "Diagnóstico", duration: "1-2 semanas", detail: "Inspección, alcance y lectura técnica del caso." },
        { phase: "Propuesta", duration: "1 semana", detail: "Presupuesto, cronograma y condicionantes." },
        { phase: "Ejecución", duration: "Según obra", detail: "Intervención coordinada con responsables identificados." },
        { phase: "Cierre", duration: "48-72 h", detail: "Revisión final, documentación y remates." }
      ]
    },
    process: {
      eyebrow: "Proceso",
      heading: "Menos emocional, más ejecutivo.",
      body: "Ese es el ángulo correcto para esta familia de demo.",
      steps: [
        { step: "01", title: "Diagnóstico", body: "Se analiza viabilidad, alcance y condicionantes técnicos." },
        { step: "02", title: "Planificación", body: "Se estructura la intervención con responsables y fases claras." },
        { step: "03", title: "Ejecución", body: "Se coordina obra y se mantiene trazabilidad del avance." },
        { step: "04", title: "Cierre", body: "Se documenta la entrega y se resuelven remates." }
      ]
    },
    testimonials: {
      eyebrow: "Referencias",
      heading: "La prueba social habla de orden y capacidad.",
      body: "Encaja mejor con este público que un tono excesivamente doméstico.",
      items: [
        { quote: "La sensación fue de empresa técnicamente sólida y muy ordenada.", author: "Rafael Olmedo", role: "Administrador de fincas" },
        { quote: "Nos ayudó a defender internamente la decisión porque todo estaba muy bien explicado.", author: "Julia Crespo", role: "Propiedad patrimonial" },
        { quote: "No prometían humo. Prometían control, y eso fue exactamente lo que dieron.", author: "Miguel Traver", role: "Arquitecto colaborador" }
      ]
    },
    contact: {
      eyebrow: "Evaluación",
      heading: "La CTA correcta aquí es técnica y cualificada.",
      body: "No se busca un lead impulsivo, sino un encaje claro desde el primer contacto.",
      formTitle: "Cuéntanos edificio, patología o tipo de actuación",
      details: [
        { label: "Cobertura", value: "Sevilla y entorno" },
        { label: "Ideal para", value: "Rehabilitación, envolventes y obra técnica" },
        { label: "Respuesta", value: "24 horas laborables" }
      ],
      bullets: ["Evaluación inicial", "Cronograma", "Seguimiento técnico"]
    },
    faq: {
      eyebrow: "FAQ",
      heading: "Preguntas habituales en rehabilitación y obra técnica.",
      items: [
        {
          question: "¿Trabajáis con comunidades de propietarios?",
          answer: "Sí. De hecho es uno de los segmentos principales que articula esta demo."
        },
        {
          question: "¿Podéis coordinar documentación técnica?",
          answer: "Sí, cuando el proyecto lo requiere se integra dentro del proceso planteado."
        },
        {
          question: "¿Hacéis también obra interior técnica?",
          answer: "Sí. Portales, zonas comunes, adecuaciones y obra ligada a rehabilitación."
        },
        {
          question: "¿Qué zonas cubrís?",
          answer: "Sevilla y proyectos seleccionados en Andalucía occidental."
        }
      ]
    },
    footer: {
      closing: "Una demo corporativa y técnica para vender solvencia, no solo estética.",
      areas: ["Sevilla", "Dos Hermanas", "Triana", "Nervión", "Aljarafe"],
      note: "Especialmente útil para rehabilitación, comunidades y obra técnica."
    },
    model: {
      id: "model-rehabilitacion-corporativa",
      name: "Rehabilitación corporativa",
      subtitle: "Solvencia técnica, timeline y lenguaje B2B para obra y rehabilitación.",
      description: "Una dirección mucho más seria para empresas que hoy se ven demasiado genéricas o anticuadas.",
      visualStyle: "Corporativo técnico",
      thumbnailImage: "https://images.unsplash.com/photo-1504307651254-35680f356dfd?auto=format&fit=crop&w=1200&q=80",
      coverImage: "https://images.unsplash.com/photo-1503387762-592deb58ef4e?auto=format&fit=crop&w=1400&q=80",
      features: ["Timeline técnico", "Segmentación B2B", "Solvencia visual", "CTA de evaluación"],
      ctaLabel: "Abrir demo"
    }
  },
  {
    slug: "interiorismo-ejecucion-premium",
    serviceSlug: "interiorismo-ejecucion-premium",
    categorySlug: "empresas-de-reformas",
    demoTitle: "Estudio de interiorismo + ejecución de reformas",
    demoDescription:
      "Demo premium para estudio que diseña y ejecuta, con tono de atelier, portfolio cuidado y foco en materiales y detalle.",
    quoteHref: "/quote?demo=interiorismo-ejecucion-premium",
    backHref: "/catalogo/empresas-de-reformas",
    family: "interior-premium",
    themeKey: "atelier-ivory",
    sectionOrder: ["strategy", "manifesto", "projects", "materials", "process", "testimonials", "contact", "faq"],
    navigation: [...reformNavigation],
    pageMeta: {
      businessName: "Atelier Savia",
      sector: "Interiorismo y reforma premium en Málaga",
      styleVariant: "Atelier premium con fotografía cálida y composición silenciosa",
      tagline: "Una home que parece un estudio real de interiorismo con ejecución propia y capacidad para captar clientes de alto valor.",
      intro:
        "Atelier Savia combina portfolio, materiales y discurso de diseño con una parte operativa suficiente para vender ejecución sin bajar el tono.",
      heroImage:
        "https://images.unsplash.com/photo-1513694203232-719a280e022f?auto=format&fit=crop&w=1800&q=80",
      primaryCta: "Solicitar reunión de proyecto",
      secondaryCta: "Explorar portfolio"
    },
    brand: {
      shortName: "Savia",
      location: "Málaga",
      coverage: "Málaga, Marbella, Benalmádena y proyectos seleccionados en Costa del Sol",
      phone: "tel:+34952361125",
      phoneDisplay: "952 361 125",
      whatsapp: "https://wa.me/34952361125",
      email: "atelier@ateliersavia.es",
      schedule: "Lun a Vie · 10:00 a 19:00",
      responseTime: "Respuesta en 24 horas laborables",
      certifications: ["Diseño interior", "Ejecución coordinada", "Selección de acabados"]
    },
    strategy: {
      visualConcept: "Marfil, topo, nogal y fotografía suave con mucho aire negativo.",
      clientType: "Cliente premium que busca diseño, confort y ejecución sin tener que contratar dos equipos.",
      commercialAngle: "Vender gusto, criterio y continuidad entre concepto y obra.",
      dominantPattern: "Hero tipo estudio + manifiesto + portfolio + materiales.",
      tone: "Refinado, sereno y muy consciente del detalle.",
      palette: ["Marfil", "Topo", "Nogal", "Negro mate"],
      conversionPriority: "Reunión de proyecto o visita inicial de alto valor.",
      differentiator: "No parece una reformista; parece un atelier que además ejecuta.",
      referenceDirection: "Sintetiza referencias de estudios de interiorismo premium, portfolios editoriales y layouts limpios de Framer."
    },
    hero: {
      eyebrow: "Interiorismo + obra",
      title: "Diseñamos interiores habitables y los ejecutamos sin romper la idea por el camino.",
      description:
        "La propuesta se apoya en portfolio, materiales y una narrativa muy cuidada. La obra aparece como continuidad natural del diseño, no como apéndice comercial.",
      trustPills: ["Diseño interior", "Obra coordinada", "Materiales", "Proyecto a medida"],
      metrics: [
        { value: "32", label: "Proyectos residenciales completos" },
        { value: "4", label: "Fases de acompañamiento" },
        { value: "1 estudio", label: "Del concepto al último remate" }
      ],
      sideNotes: [
        "Se inspira en estudios de interiorismo, no en constructoras.",
        "La CTA es más privada y más cualificada.",
        "El bloque de materiales gana peso porque vende sensibilidad y nivel."
      ],
      frames: [
        {
          title: "Villa mediterránea",
          subtitle: "Texturas cálidas y continuidad interior-exterior",
          image: "https://images.unsplash.com/photo-1513694203232-719a280e022f?auto=format&fit=crop&w=1200&q=80"
        },
        {
          title: "Piso urbano sereno",
          subtitle: "Paleta neutra y carpintería a medida",
          image: "https://images.unsplash.com/photo-1494526585095-c41746248156?auto=format&fit=crop&w=1200&q=80"
        }
      ]
    },
    manifesto: {
      eyebrow: "Enfoque",
      heading: "No vendemos una obra decorada: vendemos una dirección espacial coherente de principio a fin.",
      paragraphs: [
        "La inspiración viene de estudios premium donde el portfolio pesa más que el listado de servicios, pero sin perder la claridad comercial necesaria para una empresa real.",
        "Por eso la web habla de atmósfera, proporción, materiales y funcionalidad antes de hablar de partidas técnicas."
      ],
      points: ["Portfolio con intención", "Materiales", "Ejecución coordinada", "Reunión cualificada"]
    },
    trust: {
      eyebrow: "Confianza",
      heading: "El cliente premium compra coherencia entre diseño y obra.",
      body: "La confianza se construye demostrando que la ejecución no diluye la propuesta estética.",
      stats: [
        { value: "85%", label: "Proyectos por recomendación", detail: "Señal de posicionamiento premium maduro." },
        { value: "12 sem", label: "Plazo medio integral premium", detail: "Dato creíble, sin vender imposibles." },
        { value: "Curado", label: "Catálogo de materiales", detail: "Selección controlada y bien explicada." }
      ],
      proofs: [
        "Moodboards y paleta material antes de cerrar obra",
        "Carpinterías y piezas a medida cuando aportan valor",
        "Coordinación de obra alineada con el diseño",
        "Seguimiento visual y control de remates"
      ],
      featuredQuote: {
        quote: "La sensación fue de estudio de interiorismo serio que, además, sabe construir sin perder el nivel.",
        author: "Paola Mena",
        role: "Cliente de vivienda premium"
      }
    },
    services: {
      eyebrow: "Servicios",
      heading: "La oferta se recorta para sostener posicionamiento.",
      body: "Se enseña solo lo que ayuda a vender diseño + ejecución con coherencia.",
      items: [
        {
          title: "Proyecto de interiorismo",
          body: "Distribución, materiales, iluminación y piezas fijas pensadas para el estilo de vida del cliente.",
          bullets: ["Concepto", "Materialidad", "Iluminación"]
        },
        {
          title: "Reforma integral premium",
          body: "Ejecución completa con control del detalle para que el resultado final se parezca al proyecto.",
          bullets: ["Obra", "Carpintería", "Coordinación"]
        },
        {
          title: "Amueblamiento y cierre",
          body: "Selección final de piezas y remates para evitar que la vivienda pierda consistencia visual.",
          bullets: ["Piezas fijas", "Textiles", "Remate final"]
        }
      ]
    },
    projects: {
      eyebrow: "Portfolio",
      heading: "El portfolio manda porque este cliente compra sensibilidad.",
      body: "Los proyectos se describen con suficiente contexto para parecer trabajos reales y vendibles.",
      items: [
        {
          title: "Villa serena junto al mar",
          location: "Marbella",
          type: "Interiorismo + reforma",
          summary: "Continuidad interior-exterior, piedra cálida, madera oscura y mobiliario fijo a medida.",
          result: "Posiciona la marca en un territorio aspiracional sin volverse ostentosa.",
          image: "https://images.unsplash.com/photo-1513694203232-719a280e022f?auto=format&fit=crop&w=1200&q=80"
        },
        {
          title: "Piso urbano con calma visual",
          location: "Málaga centro",
          type: "Reforma integral",
          summary: "Redistribución suave, iluminación baja y continuidad de pavimentos para un lenguaje muy sereno.",
          result: "Demuestra que el estudio también resuelve vivienda habitual de alto nivel.",
          image: "https://images.unsplash.com/photo-1494526585095-c41746248156?auto=format&fit=crop&w=1200&q=80"
        },
        {
          title: "Apartamento refugio",
          location: "Benalmádena",
          type: "Proyecto completo",
          summary: "Textiles naturales, mueble integrado y detalles muy afinados en zonas húmedas y dormitorio.",
          result: "Refuerza la capacidad de bajar el diseño al uso diario sin perder sofisticación.",
          image: "https://images.unsplash.com/photo-1505693416388-ac5ce068fe85?auto=format&fit=crop&w=1200&q=80"
        }
      ]
    },
    materials: {
      eyebrow: "Materiales",
      heading: "Un estudio premium se diferencia por cómo selecciona, no por cuántas opciones ofrece.",
      body: "La web convierte ese criterio en argumento comercial visible.",
      items: [
        { title: "Piedra cálida", body: "Superficies minerales de lectura tranquila para baños, cocinas y piezas singulares.", accent: "Profundidad y calma" },
        { title: "Madera natural", body: "Aporta una capa doméstica y refinada cuando se usa con contención.", accent: "Confort visual" },
        { title: "Texturas mate", body: "Lacas, metales y tejidos con brillo muy contenido para un resultado más atemporal.", accent: "Atemporalidad" }
      ]
    },
    process: {
      eyebrow: "Proceso",
      heading: "La secuencia acompaña el proyecto, no lo trocea.",
      body: "Ese matiz cambia totalmente la percepción del estudio.",
      steps: [
        { step: "01", title: "Reunión y lectura de estilo de vida", body: "Se analizan uso, sensaciones buscadas y alcance real del proyecto." },
        { step: "02", title: "Concepto y paleta", body: "Moodboards, materiales y decisiones de distribución con intención clara." },
        { step: "03", title: "Ejecución cuidada", body: "La obra se coordina para respetar el concepto y el detalle." },
        { step: "04", title: "Cierre y puesta en escena", body: "Se ajustan remates y piezas finales para un resultado completo." }
      ]
    },
    testimonials: {
      eyebrow: "Clientes",
      heading: "Testimonios con sensibilidad y resultado, no solo con cumplimiento.",
      body: "Muy coherente con este posicionamiento.",
      items: [
        { quote: "La casa quedó exactamente con la atmósfera que imaginábamos, y además la ejecución fue muy ordenada.", author: "Belén Ortiz", role: "Vivienda en Marbella" },
        { quote: "Nos gustó que diseño y obra no se sintieran como dos equipos distintos.", author: "Tomás Ruiz", role: "Apartamento en Málaga" },
        { quote: "La web ya te hace pensar que hay criterio detrás. Luego lo confirmas.", author: "Marina Soto", role: "Cliente de reforma integral" }
      ]
    },
    contact: {
      eyebrow: "Proyecto",
      heading: "La conversión busca conversación de calidad, no volumen bruto.",
      body: "Es la lógica correcta para interiorismo premium y ticket alto.",
      formTitle: "Cuéntanos ciudad, tipo de vivienda y qué buscas mejorar",
      details: [
        { label: "Cobertura", value: "Málaga y Costa del Sol" },
        { label: "Ideal para", value: "Interiorismo + reforma de vivienda" },
        { label: "Respuesta", value: "24 horas laborables" }
      ],
      bullets: ["Reunión inicial", "Dirección de diseño", "Ejecución coordinada"]
    },
    faq: {
      eyebrow: "FAQ",
      heading: "Preguntas frecuentes de interiorismo y ejecución.",
      items: [
        {
          question: "¿Trabajáis solo proyectos completos?",
          answer: "Se priorizan proyectos donde diseño y ejecución pueden desplegarse con coherencia, aunque el alcance exacto se estudia en cada caso."
        },
        {
          question: "¿Incluís selección de materiales y mobiliario fijo?",
          answer: "Sí, forman parte del valor principal de esta demo."
        },
        {
          question: "¿Podéis ejecutar el proyecto vosotros mismos?",
          answer: "Sí. Precisamente esa continuidad entre concepto y obra es uno de los diferenciales."
        },
        {
          question: "¿Trabajáis fuera de Málaga?",
          answer: "Sí, en proyectos seleccionados de la Costa del Sol."
        }
      ]
    },
    footer: {
      closing: "Una demo premium para estudios que quieren vender diseño y ejecución sin parecer una plantilla genérica de reformas.",
      areas: ["Málaga", "Marbella", "Benalmádena", "Fuengirola", "Estepona"],
      note: "Especialmente útil para interioristas que ya trabajan vivienda de cierto nivel."
    },
    model: {
      id: "model-interiorismo-ejecucion",
      name: "Interiorismo + ejecución premium",
      subtitle: "Atelier residencial con portfolio, materiales y obra coordinada.",
      description: "Refuerza mucho el valor percibido para estudios o reformistas con claro foco en diseño.",
      visualStyle: "Atelier premium",
      thumbnailImage: "https://images.unsplash.com/photo-1513694203232-719a280e022f?auto=format&fit=crop&w=1200&q=80",
      coverImage: "https://images.unsplash.com/photo-1494526585095-c41746248156?auto=format&fit=crop&w=1400&q=80",
      features: ["Portfolio premium", "Bloque de materiales", "Conversión cualificada", "Tono atelier"],
      ctaLabel: "Abrir demo"
    }
  },
  {
    slug: "reforma-rapida-presupuesto-agil",
    serviceSlug: "reforma-rapida-presupuesto-agil",
    categorySlug: "empresas-de-reformas",
    demoTitle: "Reforma rápida orientada a captación de leads",
    demoDescription:
      "Demo de captación directa con CTA visibles, promesa clara, FAQs muy prácticas y estructura pensada para campañas o tráfico de intención alta.",
    quoteHref: "/quote?demo=reforma-rapida-presupuesto-agil",
    backHref: "/catalogo/empresas-de-reformas",
    family: "rapid-capture",
    themeKey: "signal-speed",
    sectionOrder: ["strategy", "pricing", "trust", "services", "process", "faq", "contact"],
    navigation: [...reformNavigation],
    pageMeta: {
      businessName: "Pulso Reforma Express",
      sector: "Reformas rápidas y presupuestos ágiles en Madrid",
      styleVariant: "Captación directa con lenguaje comercial muy claro",
      tagline: "Una landing de reformas pensada para convertir desde móvil y pedir presupuesto con el menor esfuerzo posible.",
      intro:
        "Pulso Reforma Express prioriza velocidad de respuesta, presupuestos claros y una estructura comprimida para no perder leads de alta intención.",
      heroImage:
        "https://images.unsplash.com/photo-1503387762-592deb58ef4e?auto=format&fit=crop&w=1800&q=80",
      primaryCta: "Pedir presupuesto en 1 minuto",
      secondaryCta: "Llamar ahora"
    },
    brand: {
      shortName: "Pulso",
      location: "Madrid",
      coverage: "Madrid capital, Leganés, Alcorcón, Móstoles y Corredor del Henares",
      phone: "tel:+34910984410",
      phoneDisplay: "910 984 410",
      whatsapp: "https://wa.me/34910984410",
      email: "equipo@pulsoreforma.es",
      schedule: "Lun a Sáb · 08:00 a 20:00",
      responseTime: "Respuesta comercial en menos de 15 minutos",
      certifications: ["Reforma rápida", "Presupuesto ágil", "Equipo coordinado"]
    },
    strategy: {
      visualConcept: "Blanco, grafito y acento firme de conversión con módulos muy comprimidos.",
      clientType: "Usuario práctico que compara varias opciones y quiere avanzar rápido.",
      commercialAngle: "Promesa clara, fricción mínima y CTA repetida en toda la página.",
      dominantPattern: "Hero de conversión + rangos + trust + formulario.",
      tone: "Directo, útil y decidido.",
      palette: ["Blanco", "Grafito", "Azul firme", "Naranja medido"],
      conversionPriority: "Presupuesto rápido por formulario, teléfono o WhatsApp.",
      differentiator: "No intenta ser aspiracional; intenta convertir mejor sin parecer cutre.",
      referenceDirection: "Sintetiza patrones de landing premium de captación y servicios locales modernos."
    },
    hero: {
      eyebrow: "Presupuesto ágil · Reforma rápida",
      title: "Pide presupuesto de reforma hoy y recibe orientación clara sin perder tiempo.",
      description:
        "Esta demo está diseñada para leads calientes. Mucha información útil arriba, CTAs visibles y una jerarquía que elimina casi todo el ruido habitual del sector.",
      trustPills: ["Respuesta en 15 min", "WhatsApp", "Visita rápida", "Presupuesto claro"],
      metrics: [
        { value: "15 min", label: "Para contestar solicitud inicial" },
        { value: "48 h", label: "Para propuesta orientativa" },
        { value: "3 vías", label: "De contacto desde el primer bloque" }
      ],
      sideNotes: [
        "Es la demo más comercial y comprimida del conjunto.",
        "La prioridad absoluta es el lead.",
        "La estructura es deliberadamente distinta a la editorial o portfolio."
      ],
      frames: [
        {
          title: "Presupuesto rápido",
          subtitle: "Formulario muy corto y CTA persistentes",
          image: "https://images.unsplash.com/photo-1503387762-592deb58ef4e?auto=format&fit=crop&w=1200&q=80"
        },
        {
          title: "Obra ejecutiva",
          subtitle: "Calendario claro y comunicación corta",
          image: "https://images.unsplash.com/photo-1581092580497-e0d23cbdf1dc?auto=format&fit=crop&w=1200&q=80"
        }
      ]
    },
    trust: {
      eyebrow: "Por qué convierte",
      heading: "Porque responde a las dudas antes de que el usuario se marche.",
      body: "Tiempos, rango, qué entra, zonas y contacto aparecen antes que cualquier narrativa larga.",
      stats: [
        { value: "1 min", label: "Formulario corto", detail: "Pensado para móvil de verdad." },
        { value: "7 días", label: "Inicio habitual tras cierre", detail: "Promesa concreta y vendible." },
        { value: "91%", label: "Leads atendidos el mismo día", detail: "Señal de rapidez operativa." }
      ],
      proofs: [
        "Teléfono fijo y WhatsApp visibles siempre",
        "Presupuesto orientativo sin vueltas",
        "Cobertura geográfica explicada arriba",
        "FAQ enfocada a objeciones reales"
      ],
      featuredQuote: {
        quote: "La sensación es que puedes resolver el primer paso en dos minutos. Eso es exactamente lo que quieres cuando comparas.",
        author: "Carlos Montero",
        role: "Propietario buscando reforma rápida"
      }
    },
    services: {
      eyebrow: "Servicios",
      heading: "Oferta recortada para leads de alta intención.",
      body: "Solo lo que vende mejor en este formato.",
      items: [
        {
          title: "Cocina y baño rápidos",
          body: "Las reformas por estancia más consultadas se colocan en primer plano.",
          bullets: ["Cocina", "Baño", "Cambio de acabados"]
        },
        {
          title: "Reforma parcial de piso",
          body: "Pintura, suelos, puertas y actualizaciones que suelen pedir presupuesto rápido.",
          bullets: ["Suelos", "Pintura", "Puertas"]
        },
        {
          title: "Reforma completa con respuesta ágil",
          body: "Para leads que quieren integral pero valoran velocidad de diagnóstico y propuesta.",
          bullets: ["Visita rápida", "Rango inicial", "Coordinación"]
        }
      ]
    },
    projects: {
      eyebrow: "Obras",
      heading: "Aquí los proyectos apoyan, no lideran la decisión.",
      body: "El peso principal recae en el sistema de captación y la claridad de oferta.",
      items: [
        {
          title: "Piso actualizado en tiempo récord",
          location: "Chamartín",
          type: "Reforma parcial",
          summary: "Suelos, pintura y cocina optimizados con obra concentrada.",
          result: "Caso perfecto para validar rapidez sin parecer chapuza.",
          image: "https://images.unsplash.com/photo-1581092580497-e0d23cbdf1dc?auto=format&fit=crop&w=1200&q=80"
        },
        {
          title: "Baño rápido y limpio",
          location: "Leganés",
          type: "Baño",
          summary: "Cambio a ducha y materiales de entrega rápida.",
          result: "Muy alineado con búsquedas urgentes del sector.",
          image: "https://images.unsplash.com/photo-1620626011761-996317b8d101?auto=format&fit=crop&w=1200&q=80"
        },
        {
          title: "Cocina funcional por fases",
          location: "Móstoles",
          type: "Cocina",
          summary: "Proyecto con rango claro y coordinación desde el primer día.",
          result: "Refuerza el mensaje de presupuesto ágil y ejecución útil.",
          image: "https://images.unsplash.com/photo-1484154218962-a197022b5858?auto=format&fit=crop&w=1200&q=80"
        }
      ]
    },
    pricing: {
      eyebrow: "Presupuestos",
      heading: "Rangos que ayudan a tomar la siguiente decisión.",
      body: "No buscan precisión absoluta; buscan mover al usuario correcto.",
      items: [
        {
          label: "Baño rápido",
          price: "Desde 4.500 €",
          detail: "Muy consultado por leads que vienen desde móvil.",
          bullets: ["Ducha", "Mampara", "Alicatado"]
        },
        {
          label: "Cocina funcional",
          price: "Desde 8.900 €",
          detail: "Rango de entrada para intervención completa.",
          bullets: ["Mobiliario", "Encimera", "Instalaciones"]
        },
        {
          label: "Reforma parcial",
          price: "Según alcance",
          detail: "Se orienta tras visita o fotos iniciales.",
          bullets: ["Suelos", "Pintura", "Puertas"]
        }
      ]
    },
    process: {
      eyebrow: "Proceso",
      heading: "Cuatro pasos muy cortos, como debe ser en una landing de conversión.",
      body: "El objetivo es no perder momentum.",
      steps: [
        { step: "01", title: "Formulario o llamada", body: "El lead deja datos mínimos y tipo de reforma." },
        { step: "02", title: "Orientación rápida", body: "Se devuelve llamada y se confirma encaje." },
        { step: "03", title: "Visita y propuesta", body: "Se baja el caso real a alcance, rango y tiempos." },
        { step: "04", title: "Arranque", body: "Si encaja, se agenda inicio sin dilatar semanas." }
      ]
    },
    testimonials: {
      eyebrow: "Opiniones",
      heading: "Prueba social de velocidad y claridad.",
      body: "Exactamente lo que pide esta propuesta comercial.",
      items: [
        { quote: "En diez minutos ya tenía respuesta y una idea clara del rango.", author: "Laura Pérez", role: "Reforma parcial" },
        { quote: "No nos hicieron perder tiempo. Supieron decirnos rápido si encajaba o no.", author: "Sergio Blasco", role: "Cliente práctico" },
        { quote: "La web explica mejor que muchas llamadas comerciales.", author: "Noelia Ruiz", role: "Lead comparando opciones" }
      ]
    },
    contact: {
      eyebrow: "Solicitud",
      heading: "La CTA está diseñada para captación directa y móvil.",
      body: "Teléfono, WhatsApp y formulario corto aparecen con máxima prioridad.",
      formTitle: "Indica ciudad, tipo de reforma y cuándo te gustaría empezar",
      details: [
        { label: "Cobertura", value: "Madrid y municipios clave" },
        { label: "Servicio", value: "Reformas rápidas y presupuestos ágiles" },
        { label: "Respuesta", value: "15 minutos" }
      ],
      bullets: ["Formulario corto", "WhatsApp visible", "Visita rápida"]
    },
    faq: {
      eyebrow: "FAQ",
      heading: "Objeciones típicas de un lead que quiere presupuesto ya.",
      items: [
        {
          question: "¿El presupuesto es gratuito?",
          answer: "Sí, tras la primera toma de datos y, si hace falta, una visita breve."
        },
        {
          question: "¿Cuánto tardáis en responder?",
          answer: "La promesa comercial de esta demo es responder en menos de quince minutos en horario operativo."
        },
        {
          question: "¿Hacéis reformas pequeñas?",
          answer: "Sí, siempre que haya encaje mínimo para que la intervención compense y se ejecute con orden."
        },
        {
          question: "¿Trabajáis por fases?",
          answer: "Sí, cuando ayuda a ajustar presupuesto o convivencia en vivienda habitada."
        }
      ]
    },
    footer: {
      closing: "Una demo hecha para captar más rápido sin caer en estética barata de landing agresiva.",
      areas: ["Madrid", "Leganés", "Alcorcón", "Móstoles", "Corredor del Henares"],
      note: "Especialmente válida para campañas, SEO local y negocio muy orientado a volumen de leads."
    },
    model: {
      id: "model-reforma-rapida-captacion",
      name: "Reforma rápida y captación directa",
      subtitle: "Landing de leads con CTA tempranas, rangos y mucha claridad comercial.",
      description: "Útil para empresas que viven de velocidad de respuesta y comparativa rápida.",
      visualStyle: "Conversión directa",
      thumbnailImage: "https://images.unsplash.com/photo-1503387762-592deb58ef4e?auto=format&fit=crop&w=1200&q=80",
      coverImage: "https://images.unsplash.com/photo-1581092580497-e0d23cbdf1dc?auto=format&fit=crop&w=1400&q=80",
      features: ["CTA permanentes", "Rangos visibles", "FAQ comercial", "Móvil primero"],
      ctaLabel: "Abrir demo"
    }
  },
  {
    slug: "reforma-locales-comerciales-b2b",
    serviceSlug: "reforma-locales-comerciales-b2b",
    categorySlug: "empresas-de-reformas",
    demoTitle: "Reforma de locales comerciales",
    demoDescription:
      "Demo B2B para reforma de locales con enfoque en apertura, tiempos, imagen de marca y coordinación operativa.",
    quoteHref: "/quote?demo=reforma-locales-comerciales-b2b",
    backHref: "/catalogo/empresas-de-reformas",
    family: "commercial-b2b",
    themeKey: "graphite-grid",
    sectionOrder: ["strategy", "segments", "projects", "timeline", "guarantees", "testimonials", "contact", "faq"],
    navigation: [...reformNavigation],
    pageMeta: {
      businessName: "Trama Fit Out",
      sector: "Reforma de locales comerciales en Barcelona",
      styleVariant: "B2B contemporáneo con foco en apertura y coordinación",
      tagline: "Una demo para captar retail, hostelería ligera y oficinas pequeñas con lenguaje más ejecutivo y comercial.",
      intro:
        "Trama Fit Out combina credibilidad operativa, enfoque B2B y una estética urbana más apropiada para reforma de locales y aperturas.",
      heroImage:
        "https://images.unsplash.com/photo-1497366754035-f200968a6e72?auto=format&fit=crop&w=1800&q=80",
      primaryCta: "Pedir estudio de local",
      secondaryCta: "Ver proyectos de apertura"
    },
    brand: {
      shortName: "Trama",
      location: "Barcelona",
      coverage: "Barcelona, Hospitalet, Badalona y proyectos selectivos en costa catalana",
      phone: "tel:+34933652420",
      phoneDisplay: "933 652 420",
      whatsapp: "https://wa.me/34933652420",
      email: "proyectos@tramafitout.es",
      schedule: "Lun a Vie · 08:30 a 19:00",
      responseTime: "Respuesta comercial en el día",
      certifications: ["Fit out comercial", "Coordinación de gremios", "Aperturas"]
    },
    strategy: {
      visualConcept: "Grafito, blanco y acentos industriales con sensación de empresa de aperturas bien afinada.",
      clientType: "Negocios que necesitan abrir, renovar o reposicionar un local sin perder control de plazos.",
      commercialAngle: "Vender apertura, coordinación y comprensión del negocio.",
      dominantPattern: "Hero B2B + segmentos de negocio + casos + timeline.",
      tone: "Ejecutivo, urbano y muy utilitario.",
      palette: ["Grafito", "Blanco", "Acero", "Azul contenido"],
      conversionPriority: "Solicitud de estudio de local con fecha objetivo de apertura.",
      differentiator: "No habla como reformista doméstica; habla como partner de fit-out comercial.",
      referenceDirection: "Se apoya en patrones de corporate interiors, fit-out y plantillas premium de negocio B2B."
    },
    hero: {
      eyebrow: "Locales · Fit-out comercial",
      title: "Reformamos locales para que el negocio abra con imagen clara, obra controlada y menos fricción.",
      description:
        "La propuesta va dirigida a negocios que comparan tiempo, impacto visual y coordinación. Por eso el lenguaje cambia radicalmente respecto a una reforma doméstica.",
      trustPills: ["Retail", "Hostelería ligera", "Oficinas", "Aperturas"],
      metrics: [
        { value: "45", label: "Locales ejecutados o reacondicionados" },
        { value: "1 fecha", label: "Objetivo de apertura visible desde el inicio" },
        { value: "360º", label: "Cobertura de obra e imagen funcional" }
      ],
      sideNotes: [
        "Es una demo claramente B2B.",
        "El texto gira en torno a abrir el local, no a decorar.",
        "El timeline pesa más que un bloque genérico de servicios."
      ],
      frames: [
        {
          title: "Retail contemporáneo",
          subtitle: "Flujo, imagen y plazos",
          image: "https://images.unsplash.com/photo-1497366754035-f200968a6e72?auto=format&fit=crop&w=1200&q=80"
        },
        {
          title: "Oficina ligera",
          subtitle: "Adecuación y operativa sin ruido",
          image: "https://images.unsplash.com/photo-1497366412874-3415097a27e7?auto=format&fit=crop&w=1200&q=80"
        }
      ]
    },
    trust: {
      eyebrow: "Confianza",
      heading: "El cliente B2B necesita ver orden y comprensión del negocio.",
      body: "Esta demo construye confianza a partir de plazos, coordinación y lógica de apertura.",
      stats: [
        { value: "72 h", label: "Para propuesta inicial", detail: "Velocidad razonable para negocio real." },
        { value: "12 semanas", label: "Apertura media de fit-out completo", detail: "Señal comercial útil para planificar." },
        { value: "1 interlocutor", label: "Durante todo el proyecto", detail: "Muy importante en B2B." }
      ],
      proofs: [
        "Calendario con hitos de apertura",
        "Coordinación de gremios y suministros",
        "Ajuste a marca, operativa y aforo",
        "Seguimiento con propiedad y encargados"
      ],
      featuredQuote: {
        quote: "Se entendía que sabían lo que significa abrir un local con fecha y no improvisar por el camino.",
        author: "Marc Llinares",
        role: "Propietario de restaurante de barrio"
      }
    },
    services: {
      eyebrow: "Servicios",
      heading: "Servicios pensados por tipo de negocio, no por oficio.",
      body: "Ese enfoque vende mucho mejor en reforma comercial.",
      items: [
        {
          title: "Apertura de local",
          body: "Reforma, imagen funcional y coordinación para llegar a apertura con menos tensión operativa.",
          bullets: ["Adecuación", "Imagen", "Calendario"]
        },
        {
          title: "Reacondicionamiento de negocio",
          body: "Actualización de local en funcionamiento o antes de relanzamiento de marca.",
          bullets: ["Retail", "Hostelería", "Oficina"]
        },
        {
          title: "Obra por fases",
          body: "Solución útil cuando el negocio necesita reducir parada o repartir inversión.",
          bullets: ["Fases", "Operativa", "Control"]
        }
      ]
    },
    projects: {
      eyebrow: "Casos",
      heading: "Casos de apertura y reposicionamiento, no simples galerías.",
      body: "Cada proyecto se explica con lógica comercial real.",
      items: [
        {
          title: "Cafetería de esquina reabierta",
          location: "Barcelona centro",
          type: "Hostelería ligera",
          summary: "Adecuación rápida, barra nueva, iluminación y mejor circulación de clientes.",
          result: "Vende muy bien el argumento de reapertura con imagen actual.",
          image: "https://images.unsplash.com/photo-1445116572660-236099ec97a0?auto=format&fit=crop&w=1200&q=80"
        },
        {
          title: "Retail de cosmética urbana",
          location: "Gràcia",
          type: "Retail",
          summary: "Exposición lineal, caja integrada y fondo de local más útil para experiencia de marca.",
          result: "Refuerza la combinación de negocio + estética funcional.",
          image: "https://images.unsplash.com/photo-1524758631624-e2822e304c36?auto=format&fit=crop&w=1200&q=80"
        },
        {
          title: "Oficina comercial compacta",
          location: "Hospitalet",
          type: "Oficina",
          summary: "Adecuación de recepción, sala de reuniones y puestos flexibles sin obra excesiva.",
          result: "Abre la puerta a clientes B2B más sobrios que no buscan retail.",
          image: "https://images.unsplash.com/photo-1497366412874-3415097a27e7?auto=format&fit=crop&w=1200&q=80"
        }
      ]
    },
    segments: {
      eyebrow: "Sectores",
      heading: "La home muestra que no todos los locales tienen la misma lógica.",
      body: "Eso hace la demo mucho más creíble para clientes de negocio.",
      items: [
        {
          title: "Retail",
          body: "Espacios donde flujo, exposición y caja condicionan la reforma.",
          bullets: ["Exposición", "Marca", "Circulación"]
        },
        {
          title: "Hostelería ligera",
          body: "Negocios donde el calendario de apertura y la experiencia de cliente mandan.",
          bullets: ["Barra", "Sala", "Apertura"]
        },
        {
          title: "Oficina y atención al público",
          body: "Adecuaciones donde importa transmitir orden y funcionalidad.",
          bullets: ["Recepción", "Salas", "Puestos"]
        }
      ]
    },
    guarantees: {
      eyebrow: "Garantías",
      heading: "Cuatro ideas que importan mucho en un local.",
      body: "Tiempo, coordinación, presupuesto y fecha objetivo.",
      items: [
        "Calendario orientado a apertura",
        "Un interlocutor de proyecto",
        "Presupuesto claro por capítulos",
        "Coordinación de obra e implantación"
      ]
    },
    timeline: {
      eyebrow: "Timeline",
      heading: "En B2B el timeline es argumento comercial.",
      body: "Se presenta con hitos que ayudan a visualizar avance y apertura.",
      phases: [
        { phase: "Brief y visita", duration: "48-72 h", detail: "Se recoge operativa, marca y fecha objetivo." },
        { phase: "Propuesta", duration: "1 semana", detail: "Alcance, presupuesto y primeras decisiones." },
        { phase: "Obra", duration: "Según caso", detail: "Coordinación por hitos con visibilidad real." },
        { phase: "Apertura", duration: "Últimos días", detail: "Remates y puesta a punto para abrir." }
      ]
    },
    process: {
      eyebrow: "Proceso",
      heading: "Corto, ejecutivo y entendible para negocio.",
      body: "Lo justo para transmitir control.",
      steps: [
        { step: "01", title: "Objetivo de apertura", body: "Se define qué fecha o ventana condiciona el proyecto." },
        { step: "02", title: "Propuesta de implantación", body: "Se aterriza a obra, imagen funcional y presupuesto." },
        { step: "03", title: "Coordinación", body: "Seguimiento continuo para no perder ritmo ni control." },
        { step: "04", title: "Entrega", body: "Remates y validación final antes de abrir." }
      ]
    },
    testimonials: {
      eyebrow: "Testimonios",
      heading: "La prueba social habla de apertura y control.",
      body: "Más relevante que la retórica estética en este segmento.",
      items: [
        { quote: "Llegamos a la apertura sin descontrol y con el local listo para vender desde el día uno.", author: "Marta Solé", role: "Retail" },
        { quote: "Se notó que entendían el negocio, no solo la obra.", author: "Álex Ros", role: "Hostelería ligera" },
        { quote: "La web ya transmite una lógica mucho más profesional para B2B.", author: "Carmen Borràs", role: "Oficina comercial" }
      ]
    },
    contact: {
      eyebrow: "Proyecto",
      heading: "La CTA pide fecha, tipo de local y objetivo de apertura.",
      body: "Esa información cualifica el lead mucho mejor que un contacto genérico.",
      formTitle: "Cuéntanos qué local tienes, dónde está y cuándo quieres abrir",
      details: [
        { label: "Cobertura", value: "Barcelona y área metropolitana" },
        { label: "Ideal para", value: "Retail, hostelería ligera y oficina" },
        { label: "Respuesta", value: "En el día" }
      ],
      bullets: ["Fecha objetivo", "Estudio inicial", "Propuesta operativa"]
    },
    faq: {
      eyebrow: "FAQ",
      heading: "Preguntas frecuentes en reforma de locales comerciales.",
      items: [
        {
          question: "¿Trabajáis con negocios que aún no han firmado el local?",
          answer: "Sí, cuando el proyecto ya necesita una lectura de implantación y presupuesto orientativo."
        },
        {
          question: "¿Podéis coordinar la obra por fases?",
          answer: "Sí, especialmente útil en reacondicionamientos con actividad parcial."
        },
        {
          question: "¿Lleváis también imagen funcional del local?",
          answer: "Sí, en el grado necesario para que la reforma responda al negocio y no solo a la obra."
        },
        {
          question: "¿Qué tipos de negocio encajan mejor?",
          answer: "Retail, hostelería ligera y espacios de atención al público u oficina comercial."
        }
      ]
    },
    footer: {
      closing: "Una demo B2B clara para abrir una vía comercial distinta dentro del sector reformas.",
      areas: ["Barcelona", "Hospitalet", "Badalona", "Gràcia", "Costa catalana"],
      note: "Muy útil para empresas que quieren captar locales y no solo vivienda."
    },
    model: {
      id: "model-locales-comerciales-b2b",
      name: "Reforma de locales comerciales",
      subtitle: "Fit-out comercial, aperturas y coordinación para negocio.",
      description: "Amplía el catálogo hacia B2B con un lenguaje y una estructura realmente distintos.",
      visualStyle: "Urbano B2B",
      thumbnailImage: "https://images.unsplash.com/photo-1497366754035-f200968a6e72?auto=format&fit=crop&w=1200&q=80",
      coverImage: "https://images.unsplash.com/photo-1445116572660-236099ec97a0?auto=format&fit=crop&w=1400&q=80",
      features: ["Enfoque B2B", "Timeline de apertura", "Segmentación por negocio", "Casos de local"],
      ctaLabel: "Abrir demo"
    }
  },
  {
    slug: "transformaciones-before-after-vivienda",
    serviceSlug: "transformaciones-before-after-vivienda",
    categorySlug: "empresas-de-reformas",
    demoTitle: "Portfolio de transformaciones before/after",
    demoDescription:
      "Demo centrada en before/after y casos de transformación, pensada para vender impacto visual inmediato y ayudar a decidir rápido.",
    quoteHref: "/quote?demo=transformaciones-before-after-vivienda",
    backHref: "/catalogo/empresas-de-reformas",
    family: "before-after",
    themeKey: "contrast-story",
    sectionOrder: ["strategy", "beforeAfter", "projects", "trust", "services", "testimonials", "contact", "faq"],
    navigation: [...reformNavigation],
    pageMeta: {
      businessName: "Cambio Base Reformas",
      sector: "Before/after de reformas en Zaragoza",
      styleVariant: "Transformacional con contraste visual y narrativa de cambio",
      tagline: "Una demo que vende transformación visible antes que teoría, ideal para negocio con buen archivo de casos reales.",
      intro:
        "Cambio Base Reformas utiliza el before/after como principal motor comercial y organiza el resto de la home alrededor de ese impacto.",
      heroImage:
        "https://images.unsplash.com/photo-1494526585095-c41746248156?auto=format&fit=crop&w=1800&q=80",
      primaryCta: "Quiero ver una propuesta similar",
      secondaryCta: "Ver transformaciones"
    },
    brand: {
      shortName: "Cambio Base",
      location: "Zaragoza",
      coverage: "Zaragoza, Utebo, Cuarte y entorno metropolitano",
      phone: "tel:+34976146850",
      phoneDisplay: "976 146 850",
      whatsapp: "https://wa.me/34976146850",
      email: "hola@cambiobase.es",
      schedule: "Lun a Vie · 09:00 a 19:00",
      responseTime: "Respuesta en menos de 24 horas",
      certifications: ["Antes y después documentado", "Reformas de vivienda", "Equipo coordinado"]
    },
    strategy: {
      visualConcept: "Contraste alto, paneles divididos y narrativa visual basada en transformación.",
      clientType: "Usuario que necesita imaginar claramente el resultado para decidir pedir presupuesto.",
      commercialAngle: "Convertir el cambio visible en prueba comercial.",
      dominantPattern: "Hero transformacional + before/after + casos + CTA.",
      tone: "Demostrativo, claro y visualmente contundente.",
      palette: ["Marfil", "Carbón", "Arena", "Acento óxido"],
      conversionPriority: "Solicitud de propuesta tras ver transformaciones parecidas.",
      differentiator: "La estructura completa gira en torno al cambio antes/después.",
      referenceDirection: "Apoyado en patrones actuales de storytelling visual, portfolios de transformación y referencias before/after premium."
    },
    hero: {
      eyebrow: "Antes / después · Vivienda",
      title: "La forma más rápida de entender una reforma: ver el cambio bien contado.",
      description:
        "En vez de explicar demasiado, esta demo enseña contrastes, decisiones y resultados. Es una vía comercial distinta para clientes muy visuales.",
      trustPills: ["Antes / después", "Casos reales", "Resultados visibles", "Presupuesto claro"],
      metrics: [
        { value: "70+", label: "Transformaciones documentadas" },
        { value: "3 escenas", label: "Por caso relevante" },
        { value: "24 h", label: "Para responder la solicitud" }
      ],
      sideNotes: [
        "Es la demo más transformacional del conjunto.",
        "La narrativa se apoya en contraste y captions cortos.",
        "Ayuda mucho a negocios con buen material de archivo."
      ],
      frames: [
        {
          title: "Cocina abierta",
          subtitle: "De cerrada y oscura a social y luminosa",
          image: "https://images.unsplash.com/photo-1484154218962-a197022b5858?auto=format&fit=crop&w=1200&q=80"
        },
        {
          title: "Salón reordenado",
          subtitle: "Más luz, almacenamiento y amplitud",
          image: "https://images.unsplash.com/photo-1494526585095-c41746248156?auto=format&fit=crop&w=1200&q=80"
        }
      ]
    },
    trust: {
      eyebrow: "Confianza",
      heading: "Si el antes y el después están bien trabajados, el portfolio hace de argumento principal.",
      body: "La confianza se refuerza con contexto: plazos, claridad y acompañamiento.",
      stats: [
        { value: "11 años", label: "Reformando vivienda", detail: "Base suficiente para que el before/after sea creíble." },
        { value: "90%", label: "Clientes que llegan por casos vistos", detail: "Indica el poder comercial de este enfoque." },
        { value: "Sin humo", label: "En captions y resultados", detail: "Todo se cuenta de forma realista." }
      ],
      proofs: [
        "Cada caso explica el problema inicial",
        "Se describe qué se cambió realmente",
        "Las fotos acompañan una narrativa breve",
        "El CTA conecta con casos similares"
      ],
      featuredQuote: {
        quote: "Ver cambios parecidos al nuestro fue lo que nos hizo pedir presupuesto. La web lo hace muy fácil.",
        author: "Elena Herrero",
        role: "Reforma de vivienda en Zaragoza"
      }
    },
    services: {
      eyebrow: "Servicios",
      heading: "Los servicios se leen como transformaciones posibles.",
      body: "Eso mantiene coherencia con el ángulo principal.",
      items: [
        {
          title: "Cocinas que ganan luz",
          body: "Casos donde abrir, ordenar y actualizar materiales cambia la vida diaria.",
          bullets: ["Apertura", "Luz", "Uso diario"]
        },
        {
          title: "Baños más cómodos",
          body: "Cambios de bañera, redistribución de piezas y mejor lectura visual del espacio.",
          bullets: ["Ducha", "Orden", "Mantenimiento"]
        },
        {
          title: "Reformas integrales de piso",
          body: "Transformaciones globales donde el antes y el después son especialmente potentes.",
          bullets: ["Integral", "Redistribución", "Acabados"]
        }
      ]
    },
    projects: {
      eyebrow: "Casos",
      heading: "Casos completos para apoyar el impacto visual.",
      body: "Aquí los proyectos se cuentan desde el problema inicial hasta el resultado final.",
      items: [
        {
          title: "Piso antiguo convertido en vivienda abierta",
          location: "Centro · Zaragoza",
          type: "Integral",
          summary: "Distribución cerrada, cocina separada y poca luz convertidas en un espacio mucho más fluido.",
          result: "El before/after deja claro el valor de la intervención en pocos segundos.",
          image: "https://images.unsplash.com/photo-1494526585095-c41746248156?auto=format&fit=crop&w=1200&q=80"
        },
        {
          title: "Baño oscuro a baño actual",
          location: "Delicias",
          type: "Baño",
          summary: "Menos ruido visual, ducha lineal y más capacidad de almacenaje.",
          result: "Perfecto para leads de decisión bastante rápida.",
          image: "https://images.unsplash.com/photo-1629079447777-1e605162dc8d?auto=format&fit=crop&w=1200&q=80"
        },
        {
          title: "Cocina cerrada a cocina social",
          location: "Actur",
          type: "Cocina",
          summary: "Se derriba, se redistribuye y la cocina pasa a funcionar como centro de la vivienda.",
          result: "Vende mucho mejor que una lista de materiales sin historia.",
          image: "https://images.unsplash.com/photo-1484154218962-a197022b5858?auto=format&fit=crop&w=1200&q=80"
        }
      ]
    },
    beforeAfter: {
      eyebrow: "Transformaciones",
      heading: "El before/after domina la narrativa de esta demo.",
      body: "Cada transformación explica el punto de partida y la mejora conseguida.",
      items: [
        {
          title: "Cocina cerrada a espacio abierto",
          before: "Espacio oscuro, pequeño y desconectado del salón.",
          after: "Cocina integrada, más luz y sensación de vivienda más amplia.",
          impact: "Ideal para vender redistribución en pisos urbanos.",
          image: "https://images.unsplash.com/photo-1484154218962-a197022b5858?auto=format&fit=crop&w=1200&q=80"
        },
        {
          title: "Baño antiguo a baño actual",
          before: "Sanitarios pesados, bañera alta y revestimientos muy pasados.",
          after: "Ducha continua, almacenaje suspendido y limpieza visual.",
          impact: "Funciona muy bien para leads que necesitan imaginar el resultado final.",
          image: "https://images.unsplash.com/photo-1629079447777-1e605162dc8d?auto=format&fit=crop&w=1200&q=80"
        },
        {
          title: "Salón fragmentado a estancia principal",
          before: "Muebles mal resueltos y circulación incómoda.",
          after: "Espacio más claro, mejor uso y percepción mucho más actual.",
          impact: "Muy útil para vender reformas sin obra total extrema.",
          image: "https://images.unsplash.com/photo-1494526585095-c41746248156?auto=format&fit=crop&w=1200&q=80"
        }
      ]
    },
    process: {
      eyebrow: "Proceso",
      heading: "El proceso acompaña al caso, no le quita protagonismo.",
      body: "Breve y orientado a la toma de decisión.",
      steps: [
        { step: "01", title: "Caso parecido", body: "El usuario identifica una transformación similar a la suya." },
        { step: "02", title: "Visita y alcance", body: "Se valida qué cambio es posible en su vivienda." },
        { step: "03", title: "Propuesta", body: "Se explica qué cambiaría y con qué rango." },
        { step: "04", title: "Obra", body: "La ejecución busca reproducir la claridad que ya prometía el caso." }
      ]
    },
    testimonials: {
      eyebrow: "Clientes",
      heading: "Los testimonios refuerzan la credibilidad del cambio visto.",
      body: "El usuario visual necesita confirmación de que no solo era una foto bonita.",
      items: [
        { quote: "Las transformaciones estaban tan bien explicadas que supimos enseguida qué queríamos pedir.", author: "Lorena Calvo", role: "Cocina y salón" },
        { quote: "Nos ayudó a imaginar el antes y el después de nuestro baño mejor que cualquier llamada inicial.", author: "Iván Rubio", role: "Baño" },
        { quote: "Ves el cambio, entiendes el proceso y te animas a contactar.", author: "Marta Ferruz", role: "Reforma parcial" }
      ]
    },
    contact: {
      eyebrow: "Contacto",
      heading: "La CTA conecta la necesidad del usuario con un caso parecido.",
      body: "Es una forma comercial muy eficaz de bajar el portfolio a lead real.",
      formTitle: "Cuéntanos qué estancia quieres transformar y qué caso te ha encajado",
      details: [
        { label: "Cobertura", value: "Zaragoza y entorno" },
        { label: "Ideal para", value: "Cocinas, baños y reformas visuales" },
        { label: "Respuesta", value: "24 horas" }
      ],
      bullets: ["Casos parecidos", "Visita inicial", "Propuesta clara"]
    },
    faq: {
      eyebrow: "FAQ",
      heading: "Preguntas frecuentes tras ver before/after.",
      items: [
        {
          question: "¿Los casos son reales?",
          answer: "En una web real lo serían. En esta demo están redactados para sonar completamente plausibles y vendibles."
        },
        {
          question: "¿Podéis valorar si mi vivienda encaja con un cambio parecido?",
          answer: "Sí, esa es precisamente la lógica comercial de la CTA principal."
        },
        {
          question: "¿Hacéis reformas parciales o solo integrales?",
          answer: "Ambas. Esta demo funciona especialmente bien para cocinas, baños y cambios de fuerte impacto visual."
        },
        {
          question: "¿Cuánto tarda una reforma de este tipo?",
          answer: "Depende del alcance, pero se orienta desde la primera propuesta con bastante claridad."
        }
      ]
    },
    footer: {
      closing: "Una demo centrada en transformación visible para clientes que compran con los ojos y deciden rápido cuando entienden el cambio.",
      areas: ["Zaragoza", "Delicias", "Actur", "Centro", "Utebo"],
      note: "Especialmente potente si el negocio ya tiene buenas fotos de antes y después."
    },
    model: {
      id: "model-before-after-transformaciones",
      name: "Portfolio before/after",
      subtitle: "Transformaciones visuales, casos comparativos y CTA basada en resultados.",
      description: "Abre una vía comercial muy distinta dentro del vertical reformas.",
      visualStyle: "Transformacional visual",
      thumbnailImage: "https://images.unsplash.com/photo-1494526585095-c41746248156?auto=format&fit=crop&w=1200&q=80",
      coverImage: "https://images.unsplash.com/photo-1484154218962-a197022b5858?auto=format&fit=crop&w=1400&q=80",
      features: ["Before/after", "Casos narrados", "Contraste visual", "CTA por caso"],
      ctaLabel: "Abrir demo"
    }
  },
  {
    slug: "reformas-integrales-instalaciones-coordinadas",
    serviceSlug: "reformas-integrales-instalaciones-coordinadas",
    categorySlug: "empresas-de-reformas",
    demoTitle: "Empresa mixta de reformas integrales + instalaciones",
    demoDescription:
      "Demo híbrida para empresa que ejecuta reforma, instalaciones y coordinación integral con un mensaje muy claro de interlocución única.",
    quoteHref: "/quote?demo=reformas-integrales-instalaciones-coordinadas",
    backHref: "/catalogo/empresas-de-reformas",
    family: "hybrid-installations",
    themeKey: "copper-system",
    sectionOrder: ["strategy", "services", "trust", "projects", "process", "contact", "faq"],
    navigation: [...reformNavigation],
    pageMeta: {
      businessName: "Nodo Integral Obras",
      sector: "Reformas e instalaciones integrales en Zaragoza",
      styleVariant: "Híbrido técnico-comercial con foco en solución completa",
      tagline: "Una demo para empresas mixtas que hacen reforma, electricidad, climatización y fontanería bajo una sola coordinación.",
      intro:
        "Nodo Integral Obras resume una propuesta muy comercial para empresas que hoy no explican bien toda su capacidad bajo un único mensaje.",
      heroImage:
        "https://images.unsplash.com/photo-1503387762-592deb58ef4e?auto=format&fit=crop&w=1800&q=80",
      primaryCta: "Pedir propuesta integral",
      secondaryCta: "Hablar con un técnico"
    },
    brand: {
      shortName: "Nodo Integral",
      location: "Zaragoza",
      coverage: "Zaragoza, Cuarte, Utebo, La Muela y entorno",
      phone: "tel:+34976158361",
      phoneDisplay: "976 158 361",
      whatsapp: "https://wa.me/34976158361",
      email: "proyectos@nodointegral.es",
      schedule: "Lun a Vie · 08:00 a 18:30",
      responseTime: "Respuesta en 24 horas laborables",
      certifications: ["Reformas", "Electricidad", "Fontanería", "Climatización"]
    },
    strategy: {
      visualConcept: "Superficies oscuras cálidas, acentos cobre y sensación de sistema integral.",
      clientType: "Cliente que quiere evitar coordinar varios proveedores por su cuenta.",
      commercialAngle: "Vender solución completa y un solo interlocutor.",
      dominantPattern: "Hero de capacidades + servicios matriz + proyectos + CTA.",
      tone: "Completo, directo y fiable.",
      palette: ["Cobre", "Grafito cálido", "Arena tostada", "Marfil"],
      conversionPriority: "Propuesta integral o visita técnica-comercial.",
      differentiator: "Explica reforma + instalaciones como ventaja competitiva real.",
      referenceDirection: "Toma ideas de corporativas técnicas y webs de servicio integral con una capa visual más premium."
    },
    hero: {
      eyebrow: "Integral · Reforma + instalaciones",
      title: "Una sola empresa para la obra, las instalaciones y la coordinación completa.",
      description:
        "Esta demo simplifica una propuesta que muchas empresas mixtas comunican mal: reforma, electricidad, climatización y fontanería con un único equipo de referencia.",
      trustPills: ["Integral", "Electricidad", "Fontanería", "Climatización"],
      metrics: [
        { value: "4 áreas", label: "Coordinadas desde la misma empresa" },
        { value: "1 contacto", label: "Durante todo el proyecto" },
        { value: "24 h", label: "Para responder casos integrales" }
      ],
      sideNotes: [
        "El valor no es estético: es simplificar decisiones complejas.",
        "La matriz de servicios tiene mucho más peso que en otras demos.",
        "Convierte muy bien para reformas con varias partidas."
      ],
      frames: [
        {
          title: "Reforma + instalaciones",
          subtitle: "Coordinación completa de vivienda",
          image: "https://images.unsplash.com/photo-1503387762-592deb58ef4e?auto=format&fit=crop&w=1200&q=80"
        },
        {
          title: "Solución técnica",
          subtitle: "Un solo interlocutor y calendario",
          image: "https://images.unsplash.com/photo-1581092580497-e0d23cbdf1dc?auto=format&fit=crop&w=1200&q=80"
        }
      ]
    },
    trust: {
      eyebrow: "Ventaja",
      heading: "La confianza se apoya en simplificar la complejidad del proyecto.",
      body: "Eso es exactamente lo que muchos clientes quieren comprar.",
      stats: [
        { value: "1 solo plan", label: "Para todas las partidas", detail: "Mensaje muy comercial y muy fácil de entender." },
        { value: "300+", label: "Proyectos coordinados", detail: "Da escala suficiente sin sonar grandilocuente." },
        { value: "Sin cruces", label: "Entre oficios", detail: "Promesa práctica y muy vendible." }
      ],
      proofs: [
        "Interlocutor único para obra e instalaciones",
        "Calendario común de reforma y técnicos",
        "Menos incidencias entre partidas",
        "Más claridad presupuestaria para el cliente"
      ],
      featuredQuote: {
        quote: "Nos decidió que podíamos resolver reforma, electricidad y climatización sin perseguir a tres empresas distintas.",
        author: "Óscar Beltrán",
        role: "Propietario de vivienda unifamiliar"
      }
    },
    services: {
      eyebrow: "Matriz",
      heading: "Aquí la oferta se entiende como un sistema completo.",
      body: "Cada bloque refuerza la idea de solución integral y coordinación real.",
      items: [
        {
          title: "Reforma interior completa",
          body: "Demoliciones, redistribución, acabados y carpintería dentro del mismo plan de obra.",
          bullets: ["Distribución", "Acabados", "Carpintería"]
        },
        {
          title: "Instalaciones integradas",
          body: "Electricidad, fontanería y climatización coordinadas desde el inicio con la reforma.",
          bullets: ["Electricidad", "Fontanería", "Climatización"]
        },
        {
          title: "Proyectos por fases",
          body: "Opción útil para clientes que quieren ejecutar por tramos sin perder control global.",
          bullets: ["Fases", "Presupuesto", "Control"]
        }
      ]
    },
    projects: {
      eyebrow: "Casos",
      heading: "Casos donde la solución completa es el verdadero valor.",
      body: "Los proyectos están escritos para que el cliente entienda la ventaja de no separar partidas.",
      items: [
        {
          title: "Vivienda unifamiliar coordinada",
          location: "La Muela",
          type: "Integral + instalaciones",
          summary: "Reforma interior completa con climatización, cuadros, iluminación y baños coordinados.",
          result: "El cliente ve muy rápido la ventaja de un único interlocutor.",
          image: "https://images.unsplash.com/photo-1503387762-592deb58ef4e?auto=format&fit=crop&w=1200&q=80"
        },
        {
          title: "Piso urbano con actualización técnica",
          location: "Zaragoza centro",
          type: "Reforma parcial avanzada",
          summary: "Suelos, pintura, cocina y renovación de instalaciones en una sola planificación.",
          result: "Buen ejemplo para presupuesto medio con varias partidas críticas.",
          image: "https://images.unsplash.com/photo-1581092580497-e0d23cbdf1dc?auto=format&fit=crop&w=1200&q=80"
        },
        {
          title: "Local pequeño con adecuación integral",
          location: "Utebo",
          type: "Negocio",
          summary: "Obra, electricidad y climatización con calendario único y entrega lista para uso.",
          result: "Abre la puerta a cliente mixto hogar + negocio sin confundir el posicionamiento.",
          image: "https://images.unsplash.com/photo-1497366412874-3415097a27e7?auto=format&fit=crop&w=1200&q=80"
        }
      ]
    },
    process: {
      eyebrow: "Proceso",
      heading: "Una secuencia que ordena varias partidas sin asustar al cliente.",
      body: "Eso es justo lo que tiene que vender esta demo.",
      steps: [
        { step: "01", title: "Visita y alcance", body: "Se identifican obra e instalaciones implicadas desde el primer día." },
        { step: "02", title: "Propuesta integral", body: "Se presenta presupuesto organizado por capítulos y calendario común." },
        { step: "03", title: "Ejecución coordinada", body: "Los oficios trabajan sobre una misma planificación, no por libre." },
        { step: "04", title: "Entrega completa", body: "Se cierra el proyecto con una única revisión global." }
      ]
    },
    testimonials: {
      eyebrow: "Clientes",
      heading: "La prueba social insiste en simplificar decisiones.",
      body: "Ese es el núcleo del valor comercial.",
      items: [
        { quote: "Lo mejor fue no tener que coordinar instalaciones aparte. Todo venía pensado de forma conjunta.", author: "Sonia Pueyo", role: "Reforma de vivienda" },
        { quote: "Presupuesto y calendario estaban mucho más claros que con otras opciones.", author: "Jorge Asensio", role: "Proyecto mixto" },
        { quote: "La web explica muy bien por qué conviene un solo equipo para todo.", author: "Lucía Crespo", role: "Cliente comparando soluciones" }
      ]
    },
    contact: {
      eyebrow: "Propuesta",
      heading: "La CTA final invita a explicar si el proyecto necesita varias partidas coordinadas.",
      body: "Eso cualifica muchísimo mejor el lead.",
      formTitle: "Cuéntanos si necesitas reforma, instalaciones o ambas",
      details: [
        { label: "Cobertura", value: "Zaragoza y entorno" },
        { label: "Ideal para", value: "Vivienda, local y proyectos por fases" },
        { label: "Respuesta", value: "24 horas laborables" }
      ],
      bullets: ["Un solo interlocutor", "Varias partidas", "Coordinación completa"]
    },
    faq: {
      eyebrow: "FAQ",
      heading: "Preguntas frecuentes para una empresa mixta de reformas e instalaciones.",
      items: [
        {
          question: "¿Podéis hacer la reforma y las instalaciones a la vez?",
          answer: "Sí. Esa es precisamente la propuesta principal de esta demo."
        },
        {
          question: "¿Trabajáis también por fases?",
          answer: "Sí, cuando es la mejor forma de ajustar inversión o convivencia con la obra."
        },
        {
          question: "¿Sirve para vivienda y para negocio?",
          answer: "Sí. La estructura comercial contempla ambos sin mezclar el mensaje principal."
        },
        {
          question: "¿Qué ventajas tiene frente a contratar varios equipos?",
          answer: "Menos fricción, menos cruces entre oficios y una lectura mucho más clara de tiempos y presupuesto."
        }
      ]
    },
    footer: {
      closing: "Una demo clara para vender solución completa a clientes que quieren simplificar la reforma.",
      areas: ["Zaragoza", "Cuarte", "Utebo", "La Muela", "Centro"],
      note: "Muy válida para empresas mixtas que hoy no expresan bien todo lo que pueden resolver."
    },
    model: {
      id: "model-reforma-instalaciones-coordinadas",
      name: "Reformas + instalaciones coordinadas",
      subtitle: "Solución integral con interlocutor único y varias partidas bajo el mismo plan.",
      description: "Convierte muy bien para empresas mixtas y proyectos que exigen coordinación real.",
      visualStyle: "Híbrido técnico-comercial",
      thumbnailImage: "https://images.unsplash.com/photo-1503387762-592deb58ef4e?auto=format&fit=crop&w=1200&q=80",
      coverImage: "https://images.unsplash.com/photo-1581092580497-e0d23cbdf1dc?auto=format&fit=crop&w=1400&q=80",
      features: ["Interlocutor único", "Varias partidas", "Proceso coordinado", "Mensaje integral"],
      ctaLabel: "Abrir demo"
    }
  }
] satisfies ReformShowcaseDemoDefinition[];

export function getReformShowcaseDemoBySlug(slug: string) {
  return reformShowcaseDemos.find((demo) => demo.slug === slug) ?? null;
}

export const reformShowcaseCatalogModels = reformShowcaseDemos.map((demo) => ({
  id: demo.model.id,
  categoryId: "cat-reformas",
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
    name: "Empresas de reformas",
    slug: demo.categorySlug
  }
}));

export const reformShowcaseDemoPages = reformShowcaseDemos.map((demo) => ({
  id: `page-${demo.slug}`,
  modelId: demo.model.id,
  title: demo.demoTitle,
  slug: demo.slug,
  businessName: demo.pageMeta.businessName,
  sector: demo.pageMeta.sector,
  styleVariant: demo.pageMeta.styleVariant,
  layoutArchetype: "premium-service",
  interactionProfile: demo.family === "rapid-capture" ? "fast" : "immersive",
  ctaMode: demo.family === "rapid-capture" ? "call-now" : "consultation",
  navigationMode: demo.family === "rapid-capture" ? "sticky-contact" : "floating-cta",
  tagline: demo.pageMeta.tagline,
  intro: demo.pageMeta.intro,
  heroImage: demo.pageMeta.heroImage,
  theme: demo.themeKey,
  sections: demo.sectionOrder,
  primaryCta: demo.pageMeta.primaryCta,
  secondaryCta: demo.pageMeta.secondaryCta
}));
