import type { LocalizedValue } from "@/lib/i18n/dictionary";
import { buildSimilarRequestHref } from "@/lib/marketing/similar-request";

type DentalNavItem = {
  label: string;
  href: string;
};

type DentalStat = {
  label: string;
  value: string;
};

type DentalTrustPoint = {
  title: string;
  body: string;
};

type DentalTreatmentItem = {
  title: string;
  body: string;
  highlights: string[];
};

type DentalTransformationItem = {
  label: string;
  title: string;
  body: string;
  outcome: string;
};

type DentalReasonItem = {
  title: string;
  body: string;
};

type DentalTeamMember = {
  name: string;
  role: string;
  focus: string;
  bio: string;
};

type DentalTechnologyItem = {
  title: string;
  body: string;
};

type DentalTestimonialItem = {
  name: string;
  treatment: string;
  quote: string;
};

type DentalFaqItem = {
  question: string;
  answer: string;
};

type DentalContactCard = {
  label: string;
  value: string;
  detail: string;
};

export type DentalClinicDemoContent = {
  metadata: {
    title: string;
    description: string;
  };
  navigation: DentalNavItem[];
  hero: {
    eyebrow: string;
    title: string;
    description: string;
    supporting: string;
    primaryCta: string;
    secondaryCta: string;
    stats: DentalStat[];
    trustStrip: string[];
    imageAlt: string;
  };
  trust: {
    eyebrow: string;
    title: string;
    description: string;
    points: DentalTrustPoint[];
  };
  treatments: {
    eyebrow: string;
    title: string;
    description: string;
    items: DentalTreatmentItem[];
  };
  transformations: {
    eyebrow: string;
    title: string;
    description: string;
    note: string;
    imageAlt: string;
    items: DentalTransformationItem[];
  };
  reasons: {
    eyebrow: string;
    title: string;
    description: string;
    items: DentalReasonItem[];
  };
  team: {
    eyebrow: string;
    title: string;
    description: string;
    leadTitle: string;
    leadRole: string;
    leadBio: string;
    leadCredentials: string[];
    imageAlt: string;
    members: DentalTeamMember[];
  };
  technology: {
    eyebrow: string;
    title: string;
    description: string;
    items: DentalTechnologyItem[];
  };
  testimonials: {
    eyebrow: string;
    title: string;
    description: string;
    disclaimer: string;
    items: DentalTestimonialItem[];
  };
  financing: {
    eyebrow: string;
    title: string;
    description: string;
    items: DentalReasonItem[];
  };
  faq: {
    eyebrow: string;
    title: string;
    description: string;
    items: DentalFaqItem[];
  };
  appointment: {
    eyebrow: string;
    title: string;
    description: string;
    reassuranceTitle: string;
    reassurancePoints: string[];
    expectation: string;
    formIntroEyebrow: string;
    formIntroText: string;
    formMessageLabel: string;
    formMessagePlaceholder: string;
    formExpectationText: string;
    formSubmitLabel: string;
    formSuccessTitle: string;
  };
  contact: {
    eyebrow: string;
    title: string;
    description: string;
    cards: DentalContactCard[];
    areasTitle: string;
    areas: string[];
  };
  finalCta: {
    eyebrow: string;
    title: string;
    description: string;
    primaryCta: string;
    secondaryCta: string;
  };
  bridge: {
    businessName: string;
    sector: string;
  };
};

export type DentalClinicDemoDefinition = {
  kind: "dental-clinic-premium";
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
  assets: {
    hero: string;
    team: string;
    transformations: string;
  };
  copy: LocalizedValue<DentalClinicDemoContent>;
  footer: {
    tagline: string;
    links: Array<{ label: string; href: string }>;
  };
};

const heroImage =
  "https://images.unsplash.com/photo-1629909613654-28e377c37b09?auto=format&fit=crop&w=1600&q=80";
const teamImage =
  "https://images.unsplash.com/photo-1629909615184-74f495363b67?auto=format&fit=crop&w=1600&q=80";
const transformationImage =
  "https://images.unsplash.com/photo-1559839734-2b71ea197ec2?auto=format&fit=crop&w=1600&q=80";

export const dentalClinicDemo: DentalClinicDemoDefinition = {
  kind: "dental-clinic-premium",
  slug: "aurea-dental-demo",
  identifier: "dental-demo-aurea-2026",
  demoTitle: "Premium Dental Clinic Demo",
  demoDescription:
    "Landing premium para clinica dental privada con direccion editorial, ritmo suave, tarjetas de tratamientos, equipo y un cierre fuerte hacia consulta.",
  categoryId: "cat-dentista",
  categorySlug: "dentista",
  quoteHref: "/quote?demo=aurea-dental-demo",
  backHref: "/catalogo",
  model: {
    id: "model-aurea-dental",
    name: "Aurea Dental",
    slug: "aurea-dental",
    subtitle: "Landing premium para clinica dental privada con direccion serena, tratamientos claros y cita consultiva.",
    description:
      "Pensado para clinicas dentales que quieren parecer mas exclusivas, humanas y precisas sin caer en un look medico generico.",
    visualStyle: "Premium healthcare editorial",
    thumbnailImage: heroImage,
    coverImage: heroImage,
    features: ["Smile design", "Implantes", "Equipo medico", "Consulta privada"],
    ctaLabel: "Ver demo"
  },
  pageMeta: {
    businessName: "Aurea Dental Atelier",
    sector: "Clínicas dentales",
    styleVariant: "Premium healthcare editorial",
    tagline:
      "Precision dentistry shaped around calm consultations, elegant treatment planning, and visible trust.",
    intro:
      "Una demo de clinica dental premium que cambia el lenguaje SaaS del referente por una experiencia de salud privada, sobria y muy comercial.",
    heroImage,
    primaryCta: "Solicitar una consulta privada",
    secondaryCta: "Ver tratamientos"
  },
  assets: {
    hero: heroImage,
    team: teamImage,
    transformations: transformationImage
  },
  copy: {
    es: {
      metadata: {
        title: "Clínica dental premium en Madrid | Demo web bilingüe",
        description:
          "Demo bilingüe para clínica dental premium en Madrid con solicitud de cita, tratamientos claros, equipo médico visible y estructura SEO local."
      },
      navigation: [
        { label: "Tratamientos", href: "#tratamientos" },
        { label: "Casos", href: "#transformaciones" },
        { label: "Equipo", href: "#equipo" },
        { label: "FAQ", href: "#faq" },
        { label: "Cita", href: "#solicitar-cita" }
      ],
      hero: {
        eyebrow: "Clínica dental privada en Madrid",
        title: "Una clínica dental que transmite confianza antes de la primera cita.",
        description:
          "Aurea Dental Atelier presenta una experiencia premium para odontología general, estética e implantología con un lenguaje calmado, una estructura muy clara y un camino directo hacia la solicitud de cita.",
        supporting:
          "Pensado para clínicas que quieren parecer precisas, humanas y locales sin caer en una plantilla médica fría ni en una estética genérica.",
        primaryCta: "Solicitar cita",
        secondaryCta: "Explorar tratamientos",
        stats: [
          { label: "Valoración inicial", value: "48 h" },
          { label: "Tiempo medio de primera visita", value: "60 min" },
          { label: "Áreas clínicas visibles", value: "6" }
        ],
        trustStrip: [
          "Primera valoración estructurada",
          "Financiación explicada con claridad",
          "Equipo médico visible",
          "Enfoque local en Madrid"
        ],
        imageAlt: "Recepción luminosa de una clínica dental premium"
      },
      trust: {
        eyebrow: "Confianza antes que ruido",
        title: "La web explica por qué elegir la clínica sin obligar al paciente a descifrarla.",
        description:
          "La propuesta combina señales de solvencia médica, lectura comercial clara y un tono tranquilizador para pacientes que comparan varias clínicas antes de pedir cita.",
        points: [
          {
            title: "Tratamientos ordenados por intención real",
            body: "Odontología general, diseño de sonrisa, implantes, ortodoncia y urgencias aparecen con una lógica fácil de escanear."
          },
          {
            title: "Prueba de confianza cerca de la acción",
            body: "Resultados, tecnología, equipo y respuestas a objeciones se colocan junto a los bloques de cita y contacto."
          },
          {
            title: "Captación local sin fricción",
            body: "La estructura refuerza intención geográfica, accesibilidad móvil y un formulario corto orientado a primera visita."
          }
        ]
      },
      treatments: {
        eyebrow: "Tratamientos principales",
        title: "Una carta clínica clara para que el paciente sepa dónde encaja.",
        description:
          "Cada bloque prioriza claridad, beneficio percibido y siguiente paso en lugar de tecnicismos innecesarios.",
        items: [
          {
            title: "Implantes y rehabilitación",
            body: "Para pacientes que necesitan recuperar función, estabilidad y seguridad al sonreír o masticar.",
            highlights: ["Estudio previo digital", "Fases explicadas", "Seguimiento postratamiento"]
          },
          {
            title: "Diseño de sonrisa",
            body: "Carillas, blanqueamiento y ajustes estéticos con una narrativa más calmada y menos agresiva.",
            highlights: ["Plan visual previo", "Acabado natural", "Expectativas alineadas"]
          },
          {
            title: "Ortodoncia invisible",
            body: "Una opción premium para adultos y adolescentes que quieren corregir sin alterar su ritmo diario.",
            highlights: ["Alineadores transparentes", "Control periódico", "Objetivo funcional y estético"]
          },
          {
            title: "Odontología familiar",
            body: "Prevención, revisiones y tratamientos conservadores para mantener la salud oral de toda la unidad familiar.",
            highlights: ["Revisiones planificadas", "Explicación sencilla", "Continuidad de cuidado"]
          }
        ]
      },
      transformations: {
        eyebrow: "Transformaciones de sonrisa",
        title: "Casos presentados como decisiones clínicas bien guiadas, no como promesas vacías.",
        description:
          "La demo propone una sección tipo before/after orientada a confianza. Antes de publicar, aquí deberían entrar casos reales autorizados y revisados clínicamente.",
        note: "Bloques de posicionamiento para la demo. Sustituir por casos reales, fotografías consentidas y resultados verificables antes de publicar.",
        imageAlt: "Consulta dental con instrumental y luz clínica",
        items: [
          {
            label: "Implantes + prótesis",
            title: "Recuperar función y seguridad en una sola narrativa.",
            body: "Ideal para pacientes que llegan con miedo, dudas de tiempo y necesidad de una planificación comprensible.",
            outcome: "Más claridad en fases, tiempos y resultado esperado."
          },
          {
            label: "Alineadores + blanqueamiento",
            title: "Una mejora visible con un lenguaje mucho más sereno.",
            body: "Pensado para perfiles que valoran estética, discreción y seguimiento sin dramatizar el proceso.",
            outcome: "Mejor encaje para demanda estética de ticket medio-alto."
          },
          {
            label: "Odontología restauradora",
            title: "Del problema funcional a la tranquilidad diaria.",
            body: "Para explicar reconstrucciones, coronas o rehabilitación parcial de forma más humana y menos técnica.",
            outcome: "Objeciones resueltas antes de la llamada o la primera visita."
          }
        ]
      },
      reasons: {
        eyebrow: "Por qué elegirnos",
        title: "Posicionamiento premium sin perder calidez clínica.",
        description:
          "La clínica se presenta con suficiente autoridad para justificar confianza y con suficiente claridad para facilitar la conversión.",
        items: [
          {
            title: "Diagnóstico explicado con calma",
            body: "Cada tratamiento se introduce como un proceso guiado, con expectativas realistas y decisión informada."
          },
          {
            title: "Equipo visible y fácil de recordar",
            body: "Los especialistas no se esconden. La web da cara, criterio y áreas de enfoque concretas."
          },
          {
            title: "Experiencia local bien aterrizada",
            body: "Dirección, zonas de cobertura, horarios y accesibilidad aparecen con una lectura útil para captar pacientes cercanos."
          },
          {
            title: "CTA repetida sin presión comercial",
            body: "La solicitud de cita se repite en momentos lógicos con apoyo de señales de confianza y baja fricción."
          }
        ]
      },
      team: {
        eyebrow: "Equipo clínico",
        title: "Un equipo que aporta solvencia, cercanía y especialización visible.",
        description:
          "La página deja claro quién lidera la clínica y cómo se reparte la atención para transmitir continuidad y criterio médico.",
        leadTitle: "Dirección médica",
        leadRole: "Dra. Lucía Serrano",
        leadBio:
          "Odontóloga especializada en rehabilitación estética y planificación integral. Lidera la primera valoración con una mezcla de calma, precisión y explicación clara de cada fase.",
        leadCredentials: ["Implantología oral", "Odontología estética", "Planificación digital"],
        imageAlt: "Equipo clínico posando en una consulta dental luminosa",
        members: [
          {
            name: "Dr. Jaime Roldán",
            role: "Ortodoncia invisible",
            focus: "Alineación y mordida",
            bio: "Se encarga de tratamientos con alineadores y control de evolución para pacientes que buscan corrección discreta."
          },
          {
            name: "Dra. Marta Cifuentes",
            role: "Odontología conservadora",
            focus: "Prevención y restauración",
            bio: "Trabaja la parte preventiva y restauradora con un enfoque muy claro para pacientes familiares y revisiones periódicas."
          },
          {
            name: "Andrea Vela",
            role: "Atención al paciente",
            focus: "Coordinación y seguimiento",
            bio: "Organiza primeras visitas, financiación y seguimiento posterior para que el proceso no se perciba fragmentado."
          }
        ]
      },
      technology: {
        eyebrow: "Tecnología y equipamiento",
        title: "Equipamiento que refuerza precisión y tranquilidad en la decisión.",
        description:
          "La tecnología se presenta como respaldo clínico y claridad diagnóstica, no como una lista vacía de aparatos.",
        items: [
          {
            title: "Radiología digital y diagnóstico visual",
            body: "Permite revisar el caso con más contexto desde la primera visita y explicar mejor el porqué del tratamiento."
          },
          {
            title: "Escáner intraoral",
            body: "Reduce fricción, mejora la experiencia y aporta una sensación de clínica actual y cuidada."
          },
          {
            title: "Planificación guiada",
            body: "Útil para implantes, rehabilitación y tratamientos estéticos donde la previsión visual importa mucho."
          }
        ]
      },
      testimonials: {
        eyebrow: "Confianza social",
        title: "Testimonios con tono realista y próximos al momento de pedir cita.",
        description:
          "Se proponen como bloques de referencia para la demo. En la versión final deben sustituirse por opiniones verificadas o reseñas integradas.",
        disclaimer:
          "Testimonios de muestra para la demo. Antes de publicar, reemplazar por reseñas reales, verificadas y autorizadas.",
        items: [
          {
            name: "Marina G.",
            treatment: "Implantes y rehabilitación",
            quote: "Lo que más me convenció fue la forma de explicarlo. Todo el proceso parecía ordenado, claro y muy poco agresivo."
          },
          {
            name: "Carlos P.",
            treatment: "Alineadores invisibles",
            quote: "Tenía dudas porque venía comparando varias clínicas y aquí entendí rápido qué encajaba conmigo y por qué."
          },
          {
            name: "Elena R.",
            treatment: "Odontología familiar",
            quote: "La sensación es de clínica cuidada y profesional, pero sin distancia. Eso genera mucha tranquilidad."
          }
        ]
      },
      financing: {
        eyebrow: "Financiación y pago",
        title: "Opciones de pago explicadas con la misma claridad que el tratamiento.",
        description:
          "Especialmente útil en implantes, ortodoncia o estética cuando el paciente necesita entender inversión y fases desde el primer contacto.",
        items: [
          {
            title: "Financiación por fases",
            body: "Permite presentar tratamientos largos con un calendario económico más comprensible y menos intimidante."
          },
          {
            title: "Presupuesto detallado",
            body: "La versión final puede mostrar rangos, conceptos incluidos y cómo se organiza la inversión en cada fase."
          },
          {
            title: "Seguimiento administrativo",
            body: "El contacto posterior aclara documentación, pagos y citas sin que el paciente tenga que perseguir respuestas."
          }
        ]
      },
      faq: {
        eyebrow: "Preguntas frecuentes",
        title: "Objeciones resueltas antes de que frenen la solicitud de cita.",
        description:
          "La FAQ trabaja dudas de tiempo, financiación, urgencia y tipo de tratamiento para reducir inseguridad antes del contacto.",
        items: [
          {
            question: "¿La primera valoración sirve solo para revisar o también para plantear tratamiento?",
            answer:
              "La idea es que la primera visita ya sirva para entender el caso, revisar prioridades y explicarte si conviene avanzar, esperar o valorar varias opciones."
          },
          {
            question: "¿Trabajáis solo estética dental?",
            answer:
              "No. La estructura contempla odontología general, restauradora, ortodoncia, implantes y tratamientos estéticos dentro de una misma lectura clínica."
          },
          {
            question: "¿Puedo pedir cita aunque todavía no tenga claro el tratamiento?",
            answer:
              "Sí. De hecho, buena parte del primer contacto está pensada para ordenar dudas y traducir el problema a un siguiente paso clínico comprensible."
          },
          {
            question: "¿La financiación se explica antes de empezar?",
            answer:
              "Sí. Esta demo reserva un bloque específico para inversión, fases y opciones de pago, de modo que el paciente no llegue al final sin contexto."
          },
          {
            question: "¿Cómo se trabaja la urgencia o el dolor?",
            answer:
              "La versión final puede destacar huecos prioritarios, protocolo de urgencias y un CTA específico si la clínica quiere captar también esa intención."
          }
        ]
      },
      appointment: {
        eyebrow: "Solicitar cita",
        title: "Un formulario corto para convertir interés en primera visita útil.",
        description:
          "La acción principal se presenta con señales de tranquilidad, expectativas claras y un formulario accesible pensado para móvil.",
        reassuranceTitle: "Qué se comunica junto al formulario",
        reassurancePoints: [
          "Respuesta por email con el siguiente paso más útil",
          "Mensaje corto y fácil de completar desde móvil",
          "CTA visible sin romper la calma visual de la página",
          "Privacidad y seguimiento explicados de forma clara"
        ],
        expectation: "La solicitud de cita se usa como CTA principal en hero, bloques intermedios y cierre final para sostener la conversión.",
        formIntroEyebrow: "Primera visita",
        formIntroText:
          "Cuéntanos qué te preocupa, el tipo de cita que te interesa y cualquier contexto útil para orientar la respuesta.",
        formMessageLabel: "Motivo de la cita",
        formMessagePlaceholder:
          "Ejemplo: quiero revisar implantes, mejorar estética dental o pedir una primera valoración porque hace tiempo que no voy al dentista.",
        formExpectationText:
          "Te responderemos por email con la mejor orientación inicial, la forma de organizar la visita y el siguiente paso más útil según el caso.",
        formSubmitLabel: "Solicitar cita",
        formSuccessTitle: "Solicitud de cita enviada"
      },
      contact: {
        eyebrow: "Ubicación y contacto",
        title: "Una lectura local preparada para captar pacientes cercanos con más confianza.",
        description:
          "La demo incluye un bloque de dirección, horarios y zonas de referencia para reforzar intención local y facilitar la decisión de contacto.",
        cards: [
          {
            label: "Dirección",
            value: "Barrio de Salamanca, Madrid",
            detail: "Ubicación orientativa para la demo. Pensada para una clínica premium con demanda local y ticket medio-alto."
          },
          {
            label: "Horario",
            value: "Lunes a viernes · 09:30 a 19:30",
            detail: "Puede ampliarse con sábados, urgencias o agenda de revisiones según el modelo real de la clínica."
          },
          {
            label: "Primera respuesta",
            value: "En menos de 48 horas",
            detail: "Señal de confianza útil cerca del formulario y del bloque final de contacto."
          }
        ],
        areasTitle: "Zonas de captación local que encajan bien con esta estructura",
        areas: ["Madrid centro", "Salamanca", "Chamberí", "Chamartín", "Retiro", "Argüelles"]
      },
      finalCta: {
        eyebrow: "Cierre de cita",
        title: "Una clínica más clara, más confiable y más fácil de contactar.",
        description:
          "El cierre recupera confianza, proximidad y CTA principal para evitar que el visitante termine la lectura sin una vía clara de contacto.",
        primaryCta: "Pedir primera cita",
        secondaryCta: "Volver a tratamientos"
      },
      bridge: {
        businessName: "Aurea Dental Atelier",
        sector: "Clínicas dentales"
      }
    },
    en: {
      metadata: {
        title: "Premium dental clinic in Madrid | Bilingual website demo",
        description:
          "Bilingual premium dental clinic demo for Madrid with appointment requests, clear treatments, visible clinical team, and local SEO structure."
      },
      navigation: [
        { label: "Treatments", href: "#tratamientos" },
        { label: "Cases", href: "#transformaciones" },
        { label: "Team", href: "#equipo" },
        { label: "FAQ", href: "#faq" },
        { label: "Appointment", href: "#solicitar-cita" }
      ],
      hero: {
        eyebrow: "Private dental clinic in Madrid",
        title: "A dental clinic that earns trust before the first appointment.",
        description:
          "Aurea Dental Atelier presents a premium experience for general, cosmetic, and implant dentistry with calm brand language, very clear structure, and a direct path to request an appointment.",
        supporting:
          "Built for clinics that want to feel precise, human, and local without falling into a cold medical template or a generic healthcare look.",
        primaryCta: "Request appointment",
        secondaryCta: "Explore treatments",
        stats: [
          { label: "Initial assessment", value: "48 hrs" },
          { label: "Average first visit", value: "60 min" },
          { label: "Visible care areas", value: "6" }
        ],
        trustStrip: [
          "Structured first assessment",
          "Financing explained clearly",
          "Visible clinical team",
          "Strong local intent for Madrid"
        ],
        imageAlt: "Bright reception area in a premium dental clinic"
      },
      trust: {
        eyebrow: "Trust before noise",
        title: "The site explains why to choose the clinic without making patients decode it.",
        description:
          "The proposition combines clinical credibility, clear commercial structure, and a reassuring tone for patients comparing several clinics before booking.",
        points: [
          {
            title: "Treatments organised by real intent",
            body: "General dentistry, smile design, implants, orthodontics, and urgent care are presented in a scan-friendly structure."
          },
          {
            title: "Trust proof close to the action",
            body: "Results, technology, team, and objection handling sit next to the main appointment and contact moments."
          },
          {
            title: "Local acquisition with low friction",
            body: "The structure reinforces geographic intent, mobile accessibility, and a short form focused on the first visit."
          }
        ]
      },
      treatments: {
        eyebrow: "Core treatments",
        title: "A clear clinical offer so patients can quickly see where they fit.",
        description:
          "Each block prioritises clarity, perceived value, and next step instead of unnecessary jargon.",
        items: [
          {
            title: "Implants and rehabilitation",
            body: "For patients who need to recover function, stability, and confidence when smiling or chewing.",
            highlights: ["Digital case review", "Clear treatment phases", "Post-treatment follow-up"]
          },
          {
            title: "Smile design",
            body: "Veneers, whitening, and aesthetic improvements with a calmer narrative and less aggressive sales tone.",
            highlights: ["Visual planning", "Natural finish", "Aligned expectations"]
          },
          {
            title: "Clear aligners",
            body: "A premium option for adults and teenagers who want correction without disrupting their daily rhythm.",
            highlights: ["Transparent aligners", "Regular review", "Functional and aesthetic goals"]
          },
          {
            title: "Family dentistry",
            body: "Preventive, review, and conservative care for households that want continuity and a clearer care journey.",
            highlights: ["Planned check-ups", "Simple explanations", "Ongoing care"]
          }
        ]
      },
      transformations: {
        eyebrow: "Smile transformations",
        title: "Cases presented as well-guided clinical decisions, not empty promises.",
        description:
          "The demo proposes a before/after style section built for trust. Before launch, this area should contain real approved cases reviewed clinically.",
        note: "Demo positioning blocks only. Replace with real cases, consented photography, and verified outcomes before publishing.",
        imageAlt: "Dental consultation room with clinical lighting and equipment",
        items: [
          {
            label: "Implants + prosthetics",
            title: "Recovering function and confidence within one clear narrative.",
            body: "Ideal for patients arriving with fear, timing concerns, and the need for a treatment path they can actually understand.",
            outcome: "More clarity around phases, timing, and expected outcome."
          },
          {
            label: "Aligners + whitening",
            title: "A more visible improvement described in a much calmer way.",
            body: "Designed for patients who care about aesthetics, discretion, and follow-up without turning the process into drama.",
            outcome: "Stronger fit for mid-to-high-ticket cosmetic demand."
          },
          {
            label: "Restorative dentistry",
            title: "From functional problem to everyday reassurance.",
            body: "Useful for crowns, reconstructions, or partial rehabilitation explained in a more human and less technical tone.",
            outcome: "Objections handled before the call or first visit."
          }
        ]
      },
      reasons: {
        eyebrow: "Why choose us",
        title: "Premium positioning without losing clinical warmth.",
        description:
          "The clinic appears authoritative enough to justify trust and clear enough to make conversion easier.",
        items: [
          {
            title: "Diagnosis explained calmly",
            body: "Each treatment is introduced as a guided process with realistic expectations and informed decisions."
          },
          {
            title: "A visible team people can remember",
            body: "The specialists are not hidden. The site gives them a face, an area of focus, and a role in the patient journey."
          },
          {
            title: "Well-grounded local experience",
            body: "Address, service area, opening hours, and accessibility appear in a format that feels useful for nearby patients."
          },
          {
            title: "Repeated CTA without pressure",
            body: "Appointment requests repeat at sensible moments with trust support and low-friction wording."
          }
        ]
      },
      team: {
        eyebrow: "Clinical team",
        title: "A team that brings credibility, warmth, and visible specialisation.",
        description:
          "The page makes it clear who leads the clinic and how care is distributed so the experience feels continuous and professionally guided.",
        leadTitle: "Clinical director",
        leadRole: "Dr Lucía Serrano",
        leadBio:
          "Dentist focused on aesthetic rehabilitation and full-case planning. She leads the first assessment with a mix of calm, precision, and clear explanation of every stage.",
        leadCredentials: ["Oral implantology", "Cosmetic dentistry", "Digital planning"],
        imageAlt: "Clinical team in a bright premium dental practice",
        members: [
          {
            name: "Dr Jaime Roldán",
            role: "Clear aligners",
            focus: "Alignment and bite",
            bio: "He handles aligner treatments and progress reviews for patients looking for discreet correction."
          },
          {
            name: "Dr Marta Cifuentes",
            role: "Conservative dentistry",
            focus: "Prevention and restoration",
            bio: "She covers preventive and restorative care with a very clear approach for family patients and regular reviews."
          },
          {
            name: "Andrea Vela",
            role: "Patient care",
            focus: "Coordination and follow-up",
            bio: "She coordinates first visits, financing, and follow-up so the process never feels fragmented."
          }
        ]
      },
      technology: {
        eyebrow: "Technology and equipment",
        title: "Equipment that reinforces precision and reassurance at the decision stage.",
        description:
          "Technology is framed as clinical support and diagnostic clarity, not as an empty list of machines.",
        items: [
          {
            title: "Digital imaging and visual diagnosis",
            body: "It helps review the case with more context from the first visit and explain the reasoning behind treatment more clearly."
          },
          {
            title: "Intraoral scanning",
            body: "It reduces friction, improves the experience, and makes the clinic feel current and carefully run."
          },
          {
            title: "Guided planning",
            body: "Especially useful for implants, rehabilitation, and cosmetic work where visual predictability matters."
          }
        ]
      },
      testimonials: {
        eyebrow: "Social proof",
        title: "Testimonials written to feel credible and close to the booking decision.",
        description:
          "These are demo placeholders. In the final version they should be replaced with verified reviews or integrated reputation proof.",
        disclaimer:
          "Demo testimonial copy. Replace with real, verified, approved patient reviews before publishing.",
        items: [
          {
            name: "Marina G.",
            treatment: "Implants and rehabilitation",
            quote: "What convinced me most was the way they explained everything. The whole process felt structured, clear, and far less intimidating."
          },
          {
            name: "Carlos P.",
            treatment: "Clear aligners",
            quote: "I had been comparing several clinics and this was the first place where I quickly understood what fit my case and why."
          },
          {
            name: "Elena R.",
            treatment: "Family dentistry",
            quote: "It feels like a carefully run clinic and a professional team, but without distance. That makes a big difference."
          }
        ]
      },
      financing: {
        eyebrow: "Financing and payment",
        title: "Payment options explained with the same clarity as treatment itself.",
        description:
          "Especially useful for implants, orthodontics, or aesthetic work when patients need to understand timing and investment early.",
        items: [
          {
            title: "Phased financing",
            body: "It helps present longer treatments through a financial calendar that feels more understandable and less intimidating."
          },
          {
            title: "Detailed estimates",
            body: "The final version can show ranges, included concepts, and how the investment is organised across each phase."
          },
          {
            title: "Administrative follow-up",
            body: "The contact flow clarifies documents, payments, and appointments without forcing patients to chase answers."
          }
        ]
      },
      faq: {
        eyebrow: "Frequently asked questions",
        title: "Objections answered before they block the appointment request.",
        description:
          "The FAQ handles timing, financing, urgency, and treatment fit so patients feel less uncertain before reaching out.",
        items: [
          {
            question: "Is the first assessment only for review, or can it also shape treatment?",
            answer:
              "The intention is that the first visit already helps clarify the case, define priorities, and explain whether it makes sense to move forward, wait, or compare options."
          },
          {
            question: "Do you only focus on cosmetic dentistry?",
            answer:
              "No. The structure covers general, restorative, orthodontic, implant, and cosmetic care within the same clinical reading."
          },
          {
            question: "Can I request an appointment even if I am not sure what treatment I need?",
            answer:
              "Yes. A good part of the first contact is designed to organise doubts and translate the problem into a clear next clinical step."
          },
          {
            question: "Is financing explained before treatment begins?",
            answer:
              "Yes. The demo reserves a dedicated block for investment, phases, and payment options so patients do not reach the end without context."
          },
          {
            question: "How do you handle urgency or dental pain?",
            answer:
              "The final version can highlight priority slots, emergency workflow, and a dedicated CTA if the clinic also wants to capture urgent intent."
          }
        ]
      },
      appointment: {
        eyebrow: "Request appointment",
        title: "A short form that turns interest into a useful first visit.",
        description:
          "The main action is supported by reassurance, clear expectations, and an accessible form designed to work well on mobile.",
        reassuranceTitle: "What sits next to the form",
        reassurancePoints: [
          "Email reply with the most useful next step",
          "Short message format that is easy to complete on mobile",
          "Visible CTA without breaking the calm visual tone",
          "Privacy and follow-up explained clearly"
        ],
        expectation: "The appointment request acts as the primary CTA in the hero, mid-page sections, and final close so conversion momentum stays consistent.",
        formIntroEyebrow: "First visit",
        formIntroText:
          "Tell us what worries you, what type of appointment you want, and any useful context that helps shape the reply.",
        formMessageLabel: "Reason for the appointment",
        formMessagePlaceholder:
          "Example: I want to review implants, improve my smile aesthetics, or book a first assessment because I have not seen a dentist for a while.",
        formExpectationText:
          "We will reply by email with the best initial guidance, how the visit should be organised, and the most useful next step for your case.",
        formSubmitLabel: "Request appointment",
        formSuccessTitle: "Appointment request sent"
      },
      contact: {
        eyebrow: "Location and contact",
        title: "A local reading designed to capture nearby patients with more confidence.",
        description:
          "The demo includes address, opening hours, and service-area cues to reinforce local intent and make contact feel easier.",
        cards: [
          {
            label: "Address",
            value: "Salamanca district, Madrid",
            detail: "Illustrative location for the demo. Designed for a premium clinic with local demand and mid-to-high ticket positioning."
          },
          {
            label: "Opening hours",
            value: "Monday to Friday · 09:30 to 19:30",
            detail: "This can expand with Saturdays, urgent-care logic, or review scheduling depending on the real practice."
          },
          {
            label: "First reply",
            value: "Within 48 hours",
            detail: "A useful trust signal placed close to the form and the final contact block."
          }
        ],
        areasTitle: "Local capture areas that fit this structure well",
        areas: ["Central Madrid", "Salamanca", "Chamberí", "Chamartín", "Retiro", "Argüelles"]
      },
      finalCta: {
        eyebrow: "Appointment close",
        title: "A clinic that feels clearer, more trustworthy, and easier to contact.",
        description:
          "The final block repeats trust, proximity, and the main CTA so the visitor does not finish the page without a clear route forward.",
        primaryCta: "Request first appointment",
        secondaryCta: "Back to treatments"
      },
      bridge: {
        businessName: "Aurea Dental Atelier",
        sector: "Dental clinics"
      }
    }
  },
  footer: {
    tagline:
      "La demo puede adaptarse a una clínica dental real con copy verificado, casos autorizados, SEO local específico y un sistema de captación alineado con su zona y tratamientos.",
    links: [
      { label: "Tratamientos", href: "#tratamientos" },
      { label: "Equipo", href: "#equipo" },
      { label: "FAQ", href: "#faq" },
      { label: "Contacto", href: buildSimilarRequestHref({ demoSlug: "aurea-dental-demo" }) }
    ]
  }
};
