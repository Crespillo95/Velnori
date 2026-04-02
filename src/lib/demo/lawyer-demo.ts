import type { Locale } from "@/lib/i18n/config";

type LawyerPracticeArea = {
  label: string;
  title: string;
  body: string;
  note: string;
};

type LawyerProcessStep = {
  label: string;
  title: string;
  body: string;
};

type LawyerPillar = {
  title: string;
  body: string;
};

type LawyerPartner = {
  initials: string;
  name: string;
  role: string;
  body: string;
  specialties: string[];
};

type LawyerTestimonial = {
  quote: string;
  author: string;
  role: string;
};

type LawyerFaq = {
  question: string;
  answer: string;
};

type LawyerContactDetail = {
  label: string;
  value: string;
  href?: string;
};

type LawyerFormCopy = {
  confidentiality: string;
  companyLabel: string;
  companyPlaceholder: string;
  emailLabel: string;
  emailPlaceholder: string;
  matterLabel: string;
  matterPlaceholder: string;
  nameLabel: string;
  namePlaceholder: string;
  sessionNote: string;
  submitIdle: string;
  submitPending: string;
};

export type LawyerDemoDefinition = {
  kind: "premium-lawyer";
  slug: string;
  identifier: string;
  demoTitle: string;
  demoDescription: string;
  categoryId: string;
  categorySlug: string;
  quoteHref: string;
  backHref: string;
  model: {
    id: string;
    name: string;
    slug: string;
    subtitle: string;
    description: string;
    visualStyle: string;
    thumbnailImage: string;
    coverImage: string;
    features: string[];
    ctaLabel: string;
  };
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
  hero: {
    eyebrow: string;
    title: string;
    statement: string;
    description: string;
    badges: string[];
    stats: Array<{ label: string; value: string }>;
    image: string;
    panelEyebrow: string;
    panelTitle: string;
    panelBody: string;
    panelItems: Array<{ label: string; value: string }>;
  };
  practiceAreas: {
    eyebrow: string;
    heading: string;
    body: string;
    items: LawyerPracticeArea[];
  };
  process: {
    eyebrow: string;
    heading: string;
    body: string;
    steps: LawyerProcessStep[];
    note: string;
  };
  team: {
    eyebrow: string;
    heading: string;
    body: string;
    partners: LawyerPartner[];
  };
  clientCare: {
    eyebrow: string;
    heading: string;
    body: string;
    pillars: LawyerPillar[];
  };
  proof: {
    eyebrow: string;
    heading: string;
    body: string;
    trustMarks: string[];
    testimonials: LawyerTestimonial[];
  };
  faq: {
    eyebrow: string;
    heading: string;
    body: string;
    items: LawyerFaq[];
  };
  consultation: {
    eyebrow: string;
    heading: string;
    body: string;
    note: string;
    bullets: string[];
    details: LawyerContactDetail[];
    form: LawyerFormCopy;
  };
  finalCta: {
    eyebrow: string;
    heading: string;
    body: string;
    primaryLabel: string;
    secondaryLabel: string;
  };
  footer: {
    tagline: string;
    address: string;
    email: string;
    phone: string;
    links: Array<{ label: string; href: string }>;
  };
};

const commonDemoFields = {
  kind: "premium-lawyer" as const,
  slug: "premium-lawyer-demo",
  identifier: "lawyer-demo-premium-lawyer",
  categoryId: "cat-abogado",
  categorySlug: "abogado",
  quoteHref: "/quote?demo=premium-lawyer-demo",
  backHref: "/catalogo"
};

const heroImage =
  "https://images.unsplash.com/photo-1528740561666-dc2479dc08ab?auto=format&fit=crop&w=1600&q=80";
const officeImage =
  "https://images.unsplash.com/photo-1497366754035-f200968a6e72?auto=format&fit=crop&w=1600&q=80";

const localizedLawyerDemo: Record<Locale, Omit<LawyerDemoDefinition, keyof typeof commonDemoFields>> = {
  es: {
    demoTitle: "Demo premium para despacho de abogados",
    demoDescription:
      "Web premium para despachos de abogados con posicionamiento de especialidades, credibilidad sobria y una consulta inicial clara.",
    model: {
      id: "model-premium-lawyer",
      name: "Despacho premium",
      slug: "premium-lawyer",
      subtitle: "Demo legal para firma boutique, asesoría corporativa y cliente privado",
      description:
        "Una referencia pensada para despachos que necesitan transmitir criterio, orden y confianza antes de la primera consulta.",
      visualStyle: "Autoridad sobria y contemporánea",
      thumbnailImage: "/demos/premium-lawyer-demo-cover.svg",
      coverImage: "/demos/premium-lawyer-demo-cover.svg",
      features: ["Especialidades", "Equipo", "FAQ", "Consulta"],
      ctaLabel: "Ver demo"
    },
    pageMeta: {
      businessName: "Linden Vale Abogados",
      sector: "Despachos de abogados",
      styleVariant: "Firma boutique contemporánea",
      tagline: "Asesoramiento legal sereno para empresa, patrimonio y decisiones complejas.",
      intro:
        "Demo bilingüe para un despacho premium orientado a empresa, socios, family office y clientes privados que necesitan una web con autoridad y una captación sobria.",
      heroImage,
      primaryCta: "Solicitar consulta",
      secondaryCta: "Ver especialidades"
    },
    navigation: [
      { label: "Especialidades", href: "#practice-areas" },
      { label: "Proceso", href: "#process" },
      { label: "Equipo", href: "#team" },
      { label: "Preguntas frecuentes", href: "#faq" },
      { label: "Consulta", href: "#consultation" }
    ],
    hero: {
      eyebrow: "Despacho boutique",
      title: "Criterio legal para decisiones que no admiten improvisación.",
      statement:
        "Una presencia digital pensada para transmitir solvencia, confidencialidad y claridad desde el primer minuto.",
      description:
        "Linden Vale Abogados se presenta como una firma moderna para asesoramiento mercantil, disputas societarias, patrimonio familiar, real estate y compliance, con un tono calmado y una entrada a consulta sin fricción innecesaria.",
      badges: [
        "Mercantil",
        "Patrimonio y sucesiones",
        "Real estate",
        "Compliance",
        "Resolución de conflictos"
      ],
      stats: [
        { label: "Atención", value: "Socio-directa" },
        { label: "Respuesta inicial", value: "24 h hábiles" },
        { label: "Idiomas de trabajo", value: "ES / EN" }
      ],
      image: heroImage,
      panelEyebrow: "Primera lectura del despacho",
      panelTitle: "Autoridad sin grandilocuencia.",
      panelBody:
        "La home prioriza especialidades, forma de trabajo y una vía clara para solicitar consulta. No intenta parecer agresiva; intenta parecer fiable.",
      panelItems: [
        { label: "Posicionamiento", value: "Asuntos de valor alto y trato directo" },
        { label: "Experiencia digital", value: "Sobria, legible y preparada para captar confianza" },
        { label: "Conversión", value: "Consulta y contacto bien diferenciados" }
      ]
    },
    practiceAreas: {
      eyebrow: "Especialidades",
      heading: "Áreas de práctica ordenadas para que el visitante entienda qué hacéis y cuándo acudir.",
      body:
        "La estructura comercial prioriza servicios con intención real de consulta, con descripciones breves, serias y fáciles de escanear desde móvil.",
      items: [
        {
          label: "01",
          title: "Derecho mercantil y societario",
          body:
            "Pactos de socios, secretaría de consejo, contratos estratégicos, operaciones entre socios y decisiones que afectan a la estructura de la compañía.",
          note: "Socios / consejo / gobierno"
        },
        {
          label: "02",
          title: "Patrimonio, sucesiones y family office",
          body:
            "Planificación patrimonial, estructuras familiares, protocolos de sucesión y coordinación con la estrategia fiscal del patrimonio.",
          note: "Sucesión / familia / patrimonio"
        },
        {
          label: "03",
          title: "Real estate y activos",
          body:
            "Adquisición, reorganización y protección jurídica de activos inmobiliarios, con revisión documental y criterios de riesgo desde el inicio.",
          note: "Operaciones / due diligence / activos"
        },
        {
          label: "04",
          title: "Conflictos entre socios y disputas estratégicas",
          body:
            "Valoración temprana de conflicto, preparación precontenciosa y defensa de posición cuando el asunto exige timing, negociación y prueba.",
          note: "Precontencioso / estrategia / defensa"
        },
        {
          label: "05",
          title: "Compliance y gobierno interno",
          body:
            "Políticas, controles y acompañamiento legal para compañías que necesitan más orden operativo, menos exposición y mejores decisiones internas.",
          note: "Riesgo / políticas / control"
        },
        {
          label: "06",
          title: "Contratación privada y asuntos recurrentes",
          body:
            "Revisión de contratos, acompañamiento puntual y soporte continuado para clientes que necesitan un despacho de confianza en su operativa habitual.",
          note: "Revisión / soporte / continuidad"
        }
      ]
    },
    process: {
      eyebrow: "Cómo trabajamos",
      heading: "Un proceso corto, claro y compatible con asuntos sensibles.",
      body:
        "La demo evita formularios pesados y explica el siguiente paso con suficiente detalle como para generar confianza, sin convertir la web en un expediente.",
      steps: [
        {
          label: "Paso 01",
          title: "Primer encaje y confidencialidad",
          body:
            "Recibimos un resumen breve del asunto, valoramos encaje y proponemos la mejor vía para ampliar contexto sin exponer información innecesaria."
        },
        {
          label: "Paso 02",
          title: "Análisis de alcance y riesgo",
          body:
            "Ordenamos las variables jurídicas, económicas y de timing para identificar qué necesita revisión inmediata y qué puede estructurarse por fases."
        },
        {
          label: "Paso 03",
          title: "Plan de actuación y coordinación",
          body:
            "Definimos el alcance, el interlocutor, la documentación crítica y el ritmo de trabajo para que el cliente entienda qué se hará y en qué orden."
        }
      ],
      note:
        "El enfoque comercial transmite acompañamiento serio y partner-led, no captación agresiva."
    },
    team: {
      eyebrow: "Equipo",
      heading: "Perfiles presentados con peso suficiente para sostener confianza.",
      body:
        "Los perfiles no son currículums interminables. Se muestran como socios visibles, con foco en criterio, especialidad y trato directo.",
      partners: [
        {
          initials: "AV",
          name: "Ana Vidal",
          role: "Socia directora · Mercantil y gobierno corporativo",
          body:
            "Asesora a compañías familiares, socios y administradores en estructura societaria, conflictos internos y decisiones de gobierno con impacto real de negocio.",
          specialties: ["Mercantil", "Consejo", "Conflictos societarios"]
        },
        {
          initials: "JM",
          name: "Javier Mora",
          role: "Socio · Patrimonio, sucesiones y fiscalidad coordinada",
          body:
            "Trabaja en planificación patrimonial, sucesiones complejas y organización jurídica de patrimonio familiar, con coordinación cercana con asesores fiscales.",
          specialties: ["Patrimonio", "Sucesiones", "Family office"]
        },
        {
          initials: "CL",
          name: "Clara León",
          role: "Socia · Real estate, contratos y riesgo",
          body:
            "Acompaña operaciones inmobiliarias, revisión contractual y escenarios de contingencia donde la documentación y el timing definen la posición del cliente.",
          specialties: ["Real estate", "Contratos", "Riesgo"]
        }
      ]
    },
    clientCare: {
      eyebrow: "Enfoque del cliente",
      heading: "La web vende tranquilidad operativa antes incluso de la llamada.",
      body:
        "Cada bloque está pensado para responder tres preguntas habituales: si el despacho entiende el tipo de asunto, si trabaja con orden y si se puede confiar en el trato.",
      pillars: [
        {
          title: "Entrada a consulta proporcionada",
          body:
            "Se solicita solo la información necesaria para orientar el siguiente paso. Eso reduce fricción y mantiene la sensación de confidencialidad."
        },
        {
          title: "Lenguaje preciso y no teatral",
          body:
            "La copia evita exageraciones legales y promesas grandilocuentes. El tono transmite criterio, no marketing agresivo."
        },
        {
          title: "Especialidades y proceso visibles",
          body:
            "El visitante entiende rápido si el despacho encaja con su asunto y cómo será la relación de trabajo si avanza."
        }
      ]
    },
    proof: {
      eyebrow: "Confianza",
      heading: "Prueba social discreta y señales claras de autoridad.",
      body:
        "En legal interesa más la sensación de fiabilidad que el exceso de autopromoción. La demo usa testimonios breves y marcas de confianza sobrias.",
      trustMarks: [
        "Consulta inicial estructurada",
        "Comunicación socio-directa",
        "Cobertura empresa y patrimonio",
        "Arquitectura bilingüe ES / EN"
      ],
      testimonials: [
        {
          quote:
            "La web transmite exactamente lo que buscábamos: seriedad, criterio y una forma clara de pedir una primera valoración.",
          author: "Directora general de grupo familiar",
          role: "Cliente corporativo"
        },
        {
          quote:
            "Se entiende rápido qué tipo de asuntos llevamos y el visitante percibe orden antes de escribirnos.",
          author: "Socio coordinador",
          role: "Despacho boutique"
        },
        {
          quote:
            "El formulario no invade. Pide lo justo y deja una sensación más privada y profesional.",
          author: "Responsable de patrimonio",
          role: "Cliente privado"
        }
      ]
    },
    faq: {
      eyebrow: "Preguntas frecuentes",
      heading: "Objeciones resueltas sin romper el tono institucional.",
      body:
        "La sección FAQ ayuda a aclarar encaje, forma de trabajo y consulta inicial, mejorando SEO semántico y reduciendo dudas antes del contacto.",
      items: [
        {
          question: "¿La primera consulta sirve para cualquier asunto?",
          answer:
            "Sirve para valorar encaje, urgencia y alcance. Si el asunto necesita otra vía, la web lo plantea desde el principio con un tono claro y no invasivo."
        },
        {
          question: "¿Se pueden mostrar varias especialidades sin parecer un despacho genérico?",
          answer:
            "Sí. La clave es jerarquizar bien las áreas principales, explicar el tipo de trabajo y mantener una narrativa coherente de firma boutique."
        },
        {
          question: "¿La versión en inglés replica toda la experiencia?",
          answer:
            "Sí. La demo está planteada para /es y /en con títulos, CTA, FAQ, formulario y metadatos localizados sin mezclar idiomas."
        },
        {
          question: "¿El formulario sustituye un briefing jurídico completo?",
          answer:
            "No. Solo abre una primera toma de contacto. Después se define la vía adecuada para ampliar documentación o contexto con más seguridad."
        },
        {
          question: "¿Puede escalarse a otras variantes del sector legal?",
          answer:
            "Sí. La estructura está preparada para despachos mercantiles, fiscal, laboral, litigation boutique o firmas especializadas con ajustes de contenido."
        }
      ]
    },
    consultation: {
      eyebrow: "Solicitar consulta",
      heading: "Una entrada clara para iniciar conversación sin convertir la web en un expediente.",
      body:
        "El formulario prioriza intención, contexto y siguiente paso. La vía secundaria queda abierta para contacto directo o llamada posterior.",
      note:
        "La experiencia de consulta está diseñada con criterio CRO: pocos campos, expectativa clara, apoyo a la confianza y separación limpia entre consulta y contacto general.",
      bullets: [
        "Formulario breve con cuatro datos clave.",
        "Mensajes de privacidad y confidencialidad visibles.",
        "CTA principal enfocada a consulta, no a una acción genérica.",
        "Vías alternativas de contacto para quien no quiera escribir más detalles."
      ],
      details: [
        { label: "Email", value: "consultas@lindenvale-legal.com", href: "mailto:consultas@lindenvale-legal.com" },
        { label: "Teléfono", value: "+34 910 450 218", href: "tel:+34910450218" },
        { label: "Despacho", value: "Barrio de Salamanca, Madrid · Atención previa cita" }
      ],
      form: {
        confidentiality:
          "El resumen inicial se usa solo para valorar encaje y recomendar el siguiente paso adecuado.",
        companyLabel: "Empresa / family office",
        companyPlaceholder: "Opcional",
        emailLabel: "Email profesional",
        emailPlaceholder: "nombre@empresa.com",
        matterLabel: "Resumen del asunto",
        matterPlaceholder:
          "Describe el contexto, el momento en el que está el asunto y cualquier prioridad inmediata.",
        nameLabel: "Nombre",
        namePlaceholder: "Tu nombre",
        sessionNote:
          "Este paso conserva el contexto en la sesión del navegador y evita mostrar datos sensibles en la URL.",
        submitIdle: "Continuar al briefing privado",
        submitPending: "Enviando..."
      }
    },
    finalCta: {
      eyebrow: "Siguiente paso",
      heading: "Si el enfoque encaja, el despacho necesita una consulta visible y una presencia a la altura.",
      body:
        "La demo está pensada para convertirse en una variante legal escalable sin rehacer arquitectura, SEO ni flujo de captación.",
      primaryLabel: "Solicitar consulta",
      secondaryLabel: "Contactar con el despacho"
    },
    footer: {
      tagline: "Despacho boutique para decisiones societarias, patrimonio y operaciones sensibles.",
      address: "Madrid · Atención nacional y asuntos con coordinación internacional.",
      email: "consultas@lindenvale-legal.com",
      phone: "+34 910 450 218",
      links: [
        { label: "Especialidades", href: "#practice-areas" },
        { label: "Preguntas frecuentes", href: "#faq" },
        { label: "Política de privacidad", href: "/politica-de-privacidad" },
        { label: "Aviso legal", href: "/aviso-legal" }
      ]
    }
  },
  en: {
    demoTitle: "Premium law firm demo",
    demoDescription:
      "Premium website demo for law firms with practice-area positioning, restrained credibility, and a clear consultation path.",
    model: {
      id: "model-premium-lawyer",
      name: "Premium law firm",
      slug: "premium-lawyer",
      subtitle: "Legal demo for boutique counsel, corporate advisory, and private clients",
      description:
        "A reference built for firms that need to communicate judgment, structure, and trust before the first conversation.",
      visualStyle: "Restrained contemporary authority",
      thumbnailImage: "/demos/premium-lawyer-demo-cover.svg",
      coverImage: "/demos/premium-lawyer-demo-cover.svg",
      features: ["Practice areas", "Team", "FAQ", "Consultation"],
      ctaLabel: "View demo"
    },
    pageMeta: {
      businessName: "Linden Vale Counsel",
      sector: "Law firms",
      styleVariant: "Contemporary boutique firm",
      tagline: "Measured legal counsel for corporate, private wealth, and high-stakes decisions.",
      intro:
        "Bilingual demo for a premium law firm serving companies, shareholders, family office, and private clients that need an authoritative website with a discreet lead path.",
      heroImage,
      primaryCta: "Request a consultation",
      secondaryCta: "Explore practice areas"
    },
    navigation: [
      { label: "Practice areas", href: "#practice-areas" },
      { label: "Process", href: "#process" },
      { label: "Team", href: "#team" },
      { label: "FAQ", href: "#faq" },
      { label: "Consultation", href: "#consultation" }
    ],
    hero: {
      eyebrow: "Boutique counsel",
      title: "Legal judgment for decisions that cannot be improvised.",
      statement:
        "A digital presence designed to communicate credibility, confidentiality, and clarity from the first screen.",
      description:
        "Linden Vale Counsel is presented as a modern firm for corporate advisory, shareholder disputes, family wealth, real estate, and compliance matters, with a calm tone and a consultation path that feels serious without feeling heavy.",
      badges: [
        "Corporate law",
        "Private wealth and succession",
        "Real estate",
        "Compliance",
        "Strategic disputes"
      ],
      stats: [
        { label: "Client handling", value: "Partner-led" },
        { label: "Initial response", value: "Within 1 business day" },
        { label: "Working languages", value: "ES / EN" }
      ],
      image: heroImage,
      panelEyebrow: "What the firm communicates first",
      panelTitle: "Authority without performance.",
      panelBody:
        "The homepage prioritises practice areas, working method, and a clear consultation route. It is not trying to look aggressive; it is trying to look dependable.",
      panelItems: [
        { label: "Positioning", value: "High-value matters and direct relationships" },
        { label: "Digital experience", value: "Restrained, legible, and ready to earn trust" },
        { label: "Conversion path", value: "Consultation and contact clearly separated" }
      ]
    },
    practiceAreas: {
      eyebrow: "Practice areas",
      heading: "Practice areas organised so visitors understand what the firm handles and when to get in touch.",
      body:
        "The commercial structure foregrounds services with real consultation intent, using short, serious descriptions that scan well on mobile.",
      items: [
        {
          label: "01",
          title: "Corporate and shareholder matters",
          body:
            "Shareholder agreements, board support, strategic contracts, partner disputes, and decisions that affect the structure of the company.",
          note: "Shareholders / board / governance"
        },
        {
          label: "02",
          title: "Private wealth, succession, and family office",
          body:
            "Wealth planning, family structures, succession protocols, and legal coordination aligned with the broader tax strategy of the estate.",
          note: "Succession / family / wealth"
        },
        {
          label: "03",
          title: "Real estate and asset work",
          body:
            "Acquisition, reorganisation, and protection of property assets, with documentary review and risk framing from the outset.",
          note: "Transactions / due diligence / assets"
        },
        {
          label: "04",
          title: "Shareholder conflict and strategic disputes",
          body:
            "Early conflict assessment, pre-litigation positioning, and dispute strategy where timing, negotiation, and evidence shape leverage.",
          note: "Pre-litigation / strategy / defence"
        },
        {
          label: "05",
          title: "Compliance and internal governance",
          body:
            "Policies, controls, and legal support for businesses that need better operational order, lower exposure, and stronger internal decision-making.",
          note: "Risk / policies / controls"
        },
        {
          label: "06",
          title: "Private contracting and recurring support",
          body:
            "Contract review, targeted advisory, and ongoing support for clients who need a trusted firm in day-to-day legal operations.",
          note: "Review / support / continuity"
        }
      ]
    },
    process: {
      eyebrow: "How the firm works",
      heading: "A short, clear process that still fits sensitive legal matters.",
      body:
        "The demo avoids heavy intake forms and explains the next step with enough detail to build trust, without turning the website into a case file.",
      steps: [
        {
          label: "Step 01",
          title: "Initial fit and confidentiality",
          body:
            "A short matter summary is enough to assess fit, urgency, and the right route for the next exchange without exposing unnecessary detail."
        },
        {
          label: "Step 02",
          title: "Scope and risk review",
          body:
            "The firm organises the legal, commercial, and timing variables to identify what needs immediate attention and what can be structured in phases."
        },
        {
          label: "Step 03",
          title: "Action path and coordination",
          body:
            "Scope, lead counsel, critical documentation, and working rhythm are defined clearly so the client understands what happens next and in what order."
        }
      ],
      note:
        "The commercial tone suggests serious partner-led advisory, not high-pressure lead capture."
    },
    team: {
      eyebrow: "Team",
      heading: "Profiles presented with enough weight to support trust.",
      body:
        "These are not endless biographies. They read as visible partners, with emphasis on judgment, specialty, and direct client handling.",
      partners: [
        {
          initials: "AV",
          name: "Ana Vidal",
          role: "Managing partner · Corporate and governance",
          body:
            "Advises companies, family-owned groups, shareholders, and directors on governance structure, internal conflict, and strategic corporate decisions.",
          specialties: ["Corporate", "Boards", "Shareholder disputes"]
        },
        {
          initials: "JM",
          name: "Javier Mora",
          role: "Partner · Wealth, succession, and coordinated tax strategy",
          body:
            "Works on wealth planning, complex succession matters, and legal structuring of family assets in close coordination with tax advisers.",
          specialties: ["Private wealth", "Succession", "Family office"]
        },
        {
          initials: "CL",
          name: "Clara León",
          role: "Partner · Real estate, contracts, and risk",
          body:
            "Leads property matters, contract review, and risk-sensitive documentation where timing and legal positioning are commercially relevant.",
          specialties: ["Real estate", "Contracts", "Risk"]
        }
      ]
    },
    clientCare: {
      eyebrow: "Client-first design",
      heading: "The website sells operational reassurance before the call.",
      body:
        "Each section is built to answer three questions quickly: whether the firm understands the matter, whether it works in an orderly way, and whether the relationship will feel reliable.",
      pillars: [
        {
          title: "A proportional consultation path",
          body:
            "Only the information needed to guide the next step is requested. That lowers friction while preserving a confidential tone."
        },
        {
          title: "Precise language, not theatre",
          body:
            "The copy avoids dramatic legal marketing and overpromising. The tone is designed to communicate judgment instead of noise."
        },
        {
          title: "Visible specialties and process",
          body:
            "Visitors can quickly assess fit and understand how the relationship will work if they move forward."
        }
      ]
    },
    proof: {
      eyebrow: "Trust",
      heading: "Restrained social proof with clear authority signals.",
      body:
        "In legal services, dependability matters more than performance. The demo uses short testimonials and sober trust markers to reinforce that.",
      trustMarks: [
        "Structured first consultation",
        "Partner-led communication",
        "Corporate and private-client scope",
        "Bilingual ES / EN architecture"
      ],
      testimonials: [
        {
          quote:
            "The site communicates exactly what we needed: seriousness, judgment, and a clear way to request an initial review.",
          author: "Managing director of a family-owned group",
          role: "Corporate client"
        },
        {
          quote:
            "Visitors understand very quickly what type of matters we handle, and the enquiry path feels orderly before anyone writes in.",
          author: "Coordinating partner",
          role: "Boutique firm"
        },
        {
          quote:
            "The form does not feel intrusive. It asks for just enough and keeps the whole experience more private and professional.",
          author: "Wealth principal",
          role: "Private client"
        }
      ]
    },
    faq: {
      eyebrow: "FAQ",
      heading: "Common objections resolved without losing institutional tone.",
      body:
        "This section helps clarify fit, working style, and the initial consultation route while also strengthening semantic SEO coverage.",
      items: [
        {
          question: "Is the initial consultation route suitable for every matter?",
          answer:
            "It is designed to assess fit, urgency, and scope. If a matter needs a different route, the site makes that clear from the outset without creating friction."
        },
        {
          question: "Can several practice areas be shown without making the firm look generic?",
          answer:
            "Yes. The key is to prioritise the main areas properly, explain the type of work, and keep a coherent boutique-firm narrative."
        },
        {
          question: "Does the English version replicate the full experience?",
          answer:
            "Yes. The demo is built for /es and /en with localised headings, CTA labels, FAQ, form copy, and metadata, without mixed-language sections."
        },
        {
          question: "Does the form replace a full legal intake?",
          answer:
            "No. It only opens the first exchange. The right route for broader documentation or deeper context is defined afterwards."
        },
        {
          question: "Can this structure scale into other legal variants?",
          answer:
            "Yes. The foundation is ready for corporate, tax, labour, litigation, or specialist boutique variants with content-layer adjustments."
        }
      ]
    },
    consultation: {
      eyebrow: "Request a consultation",
      heading: "A clear entry point that starts the conversation without turning the site into a case intake file.",
      body:
        "The form prioritises intent, context, and the next step. A secondary route stays available for direct contact or a later call.",
      note:
        "The consultation experience follows CRO logic: minimal fields, visible expectations, explicit trust support, and a clean separation between consultation and general contact.",
      bullets: [
        "Short form with four key inputs.",
        "Visible privacy and confidentiality messaging.",
        "Primary CTA focused on consultation, not a generic submit action.",
        "Alternative contact routes for visitors who prefer not to share more detail yet."
      ],
      details: [
        { label: "Email", value: "consult@lindenvale-legal.com", href: "mailto:consult@lindenvale-legal.com" },
        { label: "Phone", value: "+34 910 450 218", href: "tel:+34910450218" },
        { label: "Office", value: "Salamanca district, Madrid · Meetings by prior arrangement" }
      ],
      form: {
        confidentiality:
          "The initial summary is used only to assess fit and recommend the right next step.",
        companyLabel: "Company / family office",
        companyPlaceholder: "Optional",
        emailLabel: "Work email",
        emailPlaceholder: "name@company.com",
        matterLabel: "Matter summary",
        matterPlaceholder:
          "Describe the context, current stage of the matter, and any immediate priority.",
        nameLabel: "Name",
        namePlaceholder: "Your name",
        sessionNote:
          "This step keeps the draft in the browser session and avoids exposing sensitive detail in the URL.",
        submitIdle: "Continue to private brief",
        submitPending: "Sending..."
      }
    },
    finalCta: {
      eyebrow: "Next step",
      heading: "If this direction fits, the firm needs a visible consultation path and a website that carries real authority.",
      body:
        "The demo is designed to become a scalable legal variant without rebuilding architecture, SEO foundations, or the acquisition flow.",
      primaryLabel: "Request a consultation",
      secondaryLabel: "Contact the firm"
    },
    footer: {
      tagline: "Boutique counsel for corporate decisions, private wealth, and sensitive operations.",
      address: "Madrid-based · National coverage with international coordination when needed.",
      email: "consult@lindenvale-legal.com",
      phone: "+34 910 450 218",
      links: [
        { label: "Practice areas", href: "#practice-areas" },
        { label: "FAQ", href: "#faq" },
        { label: "Privacy policy", href: "/politica-de-privacidad" },
        { label: "Legal notice", href: "/aviso-legal" }
      ]
    }
  }
};

export function getPremiumLawyerDemo(locale: Locale): LawyerDemoDefinition {
  return {
    ...commonDemoFields,
    ...localizedLawyerDemo[locale]
  };
}

export const premiumLawyerDemo = getPremiumLawyerDemo("es");

export function getPremiumLawyerDemoMetadata(locale: Locale) {
  const demo = getPremiumLawyerDemo(locale);

  return {
    description: demo.demoDescription,
    intro: demo.pageMeta.intro,
    title: demo.demoTitle
  };
}

export const premiumLawyerDemoOfficeImage = officeImage;
