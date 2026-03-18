import { buildSimilarRequestHref } from "@/lib/marketing/similar-request";

type EventPalette = {
  bg: string;
  bgSoft: string;
  panel: string;
  panelSoft: string;
  line: string;
  lineStrong: string;
  ink: string;
  muted: string;
  accent: string;
  accentStrong: string;
  accentSoft: string;
  burgundy: string;
  gold: string;
  cocoa: string;
  ctaInk: string;
};

type AgendaItem = {
  time: string;
  title: string;
  detail: string;
  track: string;
};

type HeroCallout = {
  label: string;
  title: string;
  body: string;
};

type MomentCard = {
  label: string;
  title: string;
  body: string;
  image: string;
  note: string;
};

type FaqItem = {
  question: string;
  answer: string;
};

type RegistrationField = {
  id: string;
  label: string;
  placeholder: string;
  type: "text" | "email";
};

export type PremiumEventLandingDemoDefinition = {
  kind: "premium-event-landing";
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
  palette: EventPalette;
  marquee: string[];
  hero: {
    eyebrow: string;
    title: string;
    statement: string;
    description: string;
    dateLabel: string;
    location: string;
    attendance: string;
    badges: string[];
    stats: Array<{ label: string; value: string }>;
    image: string;
    callouts: HeroCallout[];
  };
  story: {
    eyebrow: string;
    title: string;
    body: string;
    image: string;
    points: string[];
    quote: {
      body: string;
      name: string;
      role: string;
    };
  };
  agenda: {
    eyebrow: string;
    title: string;
    body: string;
    dayLabel: string;
    items: AgendaItem[];
  };
  moments: {
    eyebrow: string;
    title: string;
    body: string;
    items: MomentCard[];
  };
  venue: {
    eyebrow: string;
    title: string;
    body: string;
    image: string;
    facts: Array<{ label: string; value: string }>;
    details: Array<{ title: string; body: string }>;
  };
  faq: {
    eyebrow: string;
    title: string;
    body: string;
    items: FaqItem[];
  };
  registration: {
    eyebrow: string;
    title: string;
    body: string;
    chips: string[];
    bullets: string[];
    summary: Array<{ label: string; value: string }>;
    note: string;
    ctaLabel: string;
    secondaryCta: string;
    fields: RegistrationField[];
  };
  footer: {
    tagline: string;
    links: Array<{ label: string; href: string }>;
  };
};

const heroImage =
  "https://images.unsplash.com/photo-1511578314322-379afb476865?auto=format&fit=crop&w=1600&q=80";

export const premiumEventLandingDemo: PremiumEventLandingDemoDefinition = {
  kind: "premium-event-landing",
  slug: "web-para-eventos",
  identifier: "premium-event-landing-demo-maison-orbital-2026",
  demoTitle: "Web Para Eventos Demo",
  demoDescription:
    "Landing premium para eventos con atmosfera de lanzamiento, agenda clara, bloques de ponentes y un cierre de registro listo para convertir.",
  categoryId: "cat-eventos",
  categorySlug: "eventos",
  quoteHref: "/quote?demo=web-para-eventos",
  backHref: "/catalogo",
  model: {
    id: "model-maison-orbital-summit",
    name: "Maison Orbital Summit",
    slug: "maison-orbital-summit",
    subtitle: "Landing premium para summits privados, lanzamientos y experiencias de marca con agenda, speakers y registro claro.",
    description:
      "Pensada para eventos de ticket alto, encuentros por invitacion, activaciones y summits que necesitan vender atmosfera y organizacion al mismo tiempo.",
    visualStyle: "Atmospheric event launch landing",
    thumbnailImage: heroImage,
    coverImage: heroImage,
    features: ["Hero atmosferico", "Agenda responsive", "Momentos destacados", "Registro final"],
    ctaLabel: "Ver demo"
  },
  pageMeta: {
    businessName: "Maison Orbital Summit",
    sector: "Summit privado y experiencia de marca",
    styleVariant: "Atmospheric launch editorial",
    tagline: "Una landing de evento que vende atmosfera, exclusividad y claridad de agenda desde el primer scroll.",
    intro:
      "Maison Orbital Summit presenta un evento premium como una experiencia completa: narrativa de marca, programa curado, informacion logistica y registro visible.",
    heroImage,
    primaryCta: "Solicitar invitacion",
    secondaryCta: "Explorar agenda"
  },
  navigation: [
    { label: "Historia", href: "#story" },
    { label: "Agenda", href: "#agenda" },
    { label: "Momentos", href: "#moments" },
    { label: "Venue", href: "#venue" },
    { label: "FAQ", href: "#faq" }
  ],
  palette: {
    bg: "#170d12",
    bgSoft: "#241118",
    panel: "rgba(38, 18, 25, 0.82)",
    panelSoft: "rgba(62, 29, 38, 0.68)",
    line: "rgba(248, 231, 219, 0.14)",
    lineStrong: "rgba(248, 231, 219, 0.24)",
    ink: "#f8efe7",
    muted: "rgba(244, 231, 222, 0.72)",
    accent: "#d98d66",
    accentStrong: "#f2c171",
    accentSoft: "rgba(242, 193, 113, 0.16)",
    burgundy: "#6d2942",
    gold: "#d9b46f",
    cocoa: "#2f1217",
    ctaInk: "#20100d"
  },
  marquee: [
    "18 Oct 2026",
    "Madrid",
    "Invitation-only",
    "Founder sessions",
    "Private dinner",
    "Registration open"
  ],
  hero: {
    eyebrow: "Private summit / Madrid / Autumn edition",
    title: "Una landing de evento debe hacer deseable asistir antes de explicar el programa.",
    statement:
      "Maison Orbital Summit esta planteado como un encuentro privado para fundadores, operadores y socios invitados donde la atmosfera y la agenda tienen el mismo peso.",
    description:
      "La estructura abre con una escena inmersiva, presenta el concepto con claridad, muestra el ritmo del dia y deja el registro siempre visible sin caer en una estetica de ticketing generica.",
    dateLabel: "18 OCT 2026",
    location: "Circulo de Bellas Artes, Madrid",
    attendance: "180 asistentes maximos, por invitacion",
    badges: ["Curated rooms", "Private dinner", "Brand partners", "Limited capacity"],
    stats: [
      { label: "Sesiones curadas", value: "12" },
      { label: "Capacidad", value: "180" },
      { label: "Escenarios", value: "2 salas" }
    ],
    image: heroImage,
    callouts: [
      {
        label: "Guest mix",
        title: "Founders, operators y brand partners en una sola lista curada.",
        body: "La pagina filtra bien el tono del evento para que la audiencia correcta quiera registrarse y la incorrecta no se pierda dentro del recorrido."
      },
      {
        label: "Registration logic",
        title: "CTA visible arriba, en agenda y en el cierre final.",
        body: "Cada bloque refuerza el motivo para asistir y prepara la accion sin esconder el registro al final de una pagina demasiado larga."
      }
    ]
  },
  story: {
    eyebrow: "Event story",
    title: "La historia del evento se siente como una invitacion privada, no como una ficha informativa.",
    body:
      "Este tipo de web necesita vender el marco de la experiencia antes de detallar horarios. La narrativa presenta el concepto, el nivel de invitados, la estetica y el motivo real para reservar una plaza.",
    image:
      "https://images.unsplash.com/photo-1515169067868-5387ec356754?auto=format&fit=crop&w=1400&q=80",
    points: [
      "La portada y la narrativa transmiten exclusividad sin parecer pretenciosas.",
      "La agenda entra cuando ya existe deseo, asi la lectura no se vuelve fria.",
      "Los CTA de registro aparecen con contexto para elevar la calidad de las solicitudes."
    ],
    quote: {
      body: "Necesitabamos que la landing pareciera parte del evento, no solo el lugar donde se compra una entrada.",
      name: "Elena Varga",
      role: "Head of brand experiences"
    }
  },
  agenda: {
    eyebrow: "Agenda",
    title: "El programa principal se presenta como una secuencia editorial clara en desktop y mobile.",
    body:
      "Los bloques de agenda usan tiempos, formato y detalle suficiente para orientar sin obligar al usuario a descargar un PDF o interpretar una tabla densa.",
    dayLabel: "Sabado 18 Oct / Main day",
    items: [
      {
        time: "16:30",
        title: "Arrival reception",
        detail: "Check-in privado, coffee service y apertura de networking en el foyer principal.",
        track: "Access"
      },
      {
        time: "17:15",
        title: "Opening keynote",
        detail: "Una sesion corta para fijar tema, tono y criterio del encuentro antes de abrir conversaciones mas densas.",
        track: "Stage A"
      },
      {
        time: "18:00",
        title: "Operator roundtables",
        detail: "Mesas cerradas con grupos pequenos para debatir crecimiento, marca y operaciones con mejor profundidad.",
        track: "Salon rooms"
      },
      {
        time: "19:30",
        title: "Partner dialogues",
        detail: "Conversaciones guiadas con hosts invitados y marcas colaboradoras en formato entrevista.",
        track: "Stage B"
      },
      {
        time: "21:00",
        title: "Private dinner",
        detail: "Cena de cierre con seating curado, brindis final y espacio de relacion mas relajado.",
        track: "Dining hall"
      },
      {
        time: "22:30",
        title: "Late gathering",
        detail: "Cierre suave con musica, sobremesa y activacion para confirmar interes en la siguiente edicion.",
        track: "Rooftop"
      }
    ]
  },
  moments: {
    eyebrow: "Speakers and featured moments",
    title: "Speakers, conversaciones y escenas destacadas tienen presencia propia dentro del relato.",
    body:
      "No se trata de llenar la pagina con headshots. Cada tarjeta explica por que ese momento merece la asistencia y que papel juega dentro del evento.",
    items: [
      {
        label: "Keynote host",
        title: "Founders opening session",
        body: "Una apertura de tono estrategico para enmarcar el dia con ideas claras en lugar de una bienvenida generica.",
        image:
          "https://images.unsplash.com/photo-1492684223066-81342ee5ff30?auto=format&fit=crop&w=1200&q=80",
        note: "Stage-led moment"
      },
      {
        label: "Featured conversation",
        title: "Operator roundtable series",
        body: "Sesiones cerradas con sillas limitadas para que el valor del encuentro no se pierda en una agenda demasiado masiva.",
        image:
          "https://images.unsplash.com/photo-1511795409834-ef04bbd61622?auto=format&fit=crop&w=1200&q=80",
        note: "Small group format"
      },
      {
        label: "Closing scene",
        title: "Dinner and closing toasts",
        body: "La experiencia social final actua como pieza de memorabilidad y como incentivo para reservar con tiempo.",
        image:
          "https://images.unsplash.com/photo-1528605248644-14dd04022da1?auto=format&fit=crop&w=1200&q=80",
        note: "High-memory close"
      }
    ]
  },
  venue: {
    eyebrow: "Venue and logistics",
    title: "Lugar, acceso y operativa aparecen con la misma elegancia que la parte visual.",
    body:
      "La experiencia se sostiene cuando el usuario entiende rapido donde es, como se accede, que incluye la entrada y que expectativa debe tener al llegar.",
    image:
      "https://images.unsplash.com/photo-1519167758481-83f550bb49b3?auto=format&fit=crop&w=1400&q=80",
    facts: [
      { label: "Venue", value: "Circulo de Bellas Artes" },
      { label: "Ciudad", value: "Madrid" },
      { label: "Formato", value: "Invitation-only" },
      { label: "Registro", value: "Digital + onsite" }
    ],
    details: [
      {
        title: "Arrival flow",
        body: "El acceso se resuelve con confirmacion previa, fast check-in y senaletica clara para mantener la sensacion premium desde la llegada."
      },
      {
        title: "Guest services",
        body: "La web deja espacio para detallar hospitality, transfers, dress code, contenido posterior y cualquier condicion especial."
      },
      {
        title: "Partner visibility",
        body: "Sponsors y partners pueden integrarse con sobriedad, sin romper el sistema visual ni empujar la landing hacia un directorio."
      }
    ]
  },
  faq: {
    eyebrow: "Attendance info",
    title: "Las preguntas frecuentes cierran objeciones sin enfriar el tono del evento.",
    body:
      "El FAQ responde invitaciones, cambios, accesos y contenido posterior para que el usuario no tenga que salir de la pagina antes de registrarse.",
    items: [
      {
        question: "La asistencia es abierta o por invitacion?",
        answer: "El evento funciona con plazas limitadas y una combinacion de invitacion directa y solicitud revisada por el equipo."
      },
      {
        question: "Puedo transferir mi plaza?",
        answer: "Las plazas confirmadas pueden reasignarse dentro de una ventana definida, manteniendo la validacion del perfil asistente."
      },
      {
        question: "Habra contenido o resumen posterior?",
        answer: "Si. Los asistentes reciben una seleccion editorial del contenido, fotos y enlaces clave despues del cierre."
      },
      {
        question: "Que incluye el registro?",
        answer: "Acceso al programa principal, hospitality de bienvenida, dinner close y soporte previo al evento para dudas logisticas."
      }
    ]
  },
  registration: {
    eyebrow: "Registration CTA",
    title: "El cierre final convierte la curiosidad en registro con una accion clara y un tono premium.",
    body:
      "La ultima seccion combina resumen del evento, formulario corto y una llamada a la accion que puede conectarse despues con Luma, Eventbrite, Typeform o un CRM propio.",
    chips: ["Invitation request", "Fast confirmation", "Limited capacity", "Brand-safe flow"],
    bullets: [
      "Formulario breve para no romper conversion.",
      "Perfecto para invitacion privada, lista de espera o venta directa.",
      "Visible y legible tambien en pantallas pequenas."
    ],
    summary: [
      { label: "Fecha", value: "18 Oct 2026" },
      { label: "Horario", value: "16:30 - 23:30" },
      { label: "Ciudad", value: "Madrid" }
    ],
    note: "Este bloque ya puede captar solicitudes por email y despues puede ampliarse con ticketing, automatizaciones y confirmacion avanzada.",
    ctaLabel: "Solicitar invitacion",
    secondaryCta: "Quiero una web asi",
    fields: [
      {
        id: "event-name",
        label: "Nombre",
        placeholder: "Tu nombre",
        type: "text"
      },
      {
        id: "event-email",
        label: "Email",
        placeholder: "nombre@empresa.com",
        type: "email"
      },
      {
        id: "event-company",
        label: "Empresa",
        placeholder: "Marca o proyecto",
        type: "text"
      }
    ]
  },
  footer: {
    tagline:
      "Demo premium para summits, launch events y experiencias de marca que necesitan una landing con atmosfera, agenda clara y una capa de registro mucho mas cuidada.",
    links: [
      { label: "Volver al catálogo", href: "/catalogo" },
      { label: "Pedir algo similar", href: buildSimilarRequestHref({ demoSlug: "web-para-eventos" }) },
      { label: "Reservar llamada", href: "/book" },
      { label: "Catalogo", href: "/catalogo" }
    ]
  }
};
