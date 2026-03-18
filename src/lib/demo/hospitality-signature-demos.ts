type HospitalityStyleId =
  | "fine-dining"
  | "gastrobar"
  | "pub"
  | "cocktail"
  | "rooftop"
  | "sports"
  | "cafe"
  | "wine";

type HospitalityPalette = {
  page: string;
  pageSoft: string;
  surface: string;
  surfaceSoft: string;
  line: string;
  lineStrong: string;
  text: string;
  muted: string;
  accent: string;
  accentSoft: string;
  accentStrong: string;
  accentAlt: string;
  buttonText: string;
};

type HospitalityNavigationItem = {
  label: string;
  href: string;
};

type HospitalityStat = {
  label: string;
  value: string;
};

type HospitalityHighlight = {
  label: string;
  value: string;
};

type HospitalitySignatureItem = {
  name: string;
  category: string;
  description: string;
  price: string;
  image: string;
  note: string;
  tags: string[];
};

type HospitalityMenuEntry = {
  name: string;
  detail: string;
  price: string;
};

type HospitalityMenuCategory = {
  eyebrow: string;
  title: string;
  summary: string;
  items: HospitalityMenuEntry[];
};

type HospitalityStoryMoment = {
  title: string;
  body: string;
};

type HospitalityGalleryItem = {
  title: string;
  caption: string;
  image: string;
  span: string;
};

type HospitalityReservationEvent = {
  title: string;
  meta: string;
  detail: string;
};

type HospitalitySummaryItem = {
  label: string;
  value: string;
};

type HospitalityHour = {
  day: string;
  value: string;
};

type HospitalityContactLink = {
  label: string;
  href: string;
};

type HospitalityTestimonial = {
  quote: string;
  author: string;
  role: string;
};

export type HospitalitySignatureDemoDefinition = {
  kind: "hospitality-nightlife";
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
  navigation: HospitalityNavigationItem[];
  style: {
    id: HospitalityStyleId;
    palette: HospitalityPalette;
    displayFont: string;
    bodyFont: string;
  };
  hero: {
    eyebrow: string;
    title: string;
    statement: string;
    description: string;
    badges: string[];
    stats: HospitalityStat[];
    primaryImage: string;
    secondaryImage: string;
    tertiaryImage: string;
    bookingCard: {
      label: string;
      title: string;
      body: string;
      notes: string[];
    };
  };
  identity: {
    eyebrow: string;
    title: string;
    body: string;
    image: string;
    differentiators: string[];
    quote: {
      body: string;
      name: string;
      role: string;
    };
  };
  signatures: {
    heading: string;
    body: string;
    items: HospitalitySignatureItem[];
  };
  menu: {
    heading: string;
    body: string;
    categories: HospitalityMenuCategory[];
  };
  experience: {
    eyebrow: string;
    title: string;
    body: string;
    image: string;
    highlights: HospitalityHighlight[];
    moments: HospitalityStoryMoment[];
  };
  gallery: {
    heading: string;
    body: string;
    items: HospitalityGalleryItem[];
  };
  reservation: {
    heading: string;
    body: string;
    chips: string[];
    events: HospitalityReservationEvent[];
    summary: HospitalitySummaryItem[];
    hours: HospitalityHour[];
    address: string;
    phone: string;
    email: string;
    ctaLabel: string;
    secondaryCta: string;
    note: string;
    socials: HospitalityContactLink[];
  };
  testimonials: {
    heading: string;
    body: string;
    items: HospitalityTestimonial[];
  };
  footer: {
    tagline: string;
    links: HospitalityContactLink[];
  };
};

type CreateHospitalityDemoInput = Omit<
  HospitalitySignatureDemoDefinition,
  "kind" | "categoryId" | "categorySlug" | "quoteHref" | "backHref" | "identifier"
>;

const hospitalityCategoryId = "cat-restaurante";
const hospitalityCategorySlug = "restaurante";

const defaultNavigation: HospitalityNavigationItem[] = [
  { label: "Concepto", href: "#identity" },
  { label: "Signatures", href: "#signatures" },
  { label: "Atmosfera", href: "#experience" },
  { label: "Galeria", href: "#gallery" },
  { label: "Reservas", href: "#reservation" }
];

function createHospitalityDemo(input: CreateHospitalityDemoInput): HospitalitySignatureDemoDefinition {
  return {
    ...input,
    kind: "hospitality-nightlife",
    identifier: `hospitality-nightlife-${input.slug}`,
    categoryId: hospitalityCategoryId,
    categorySlug: hospitalityCategorySlug,
    quoteHref: `/quote?demo=${encodeURIComponent(input.slug)}`,
    backHref: "/catalogo"
  };
}

export const hospitalitySignatureDemos = [
  createHospitalityDemo({
    slug: "fine-dining-contemporaneo",
    demoTitle: "Web Fine Dining Contemporaneo",
    demoDescription:
      "Demo premium de fine dining contemporaneo con direccion editorial sobria, hero inmersivo, menu degustacion destacado y reservas listas para convertir.",
    model: {
      id: "model-aurelia-dining",
      name: "Aurelia Dining House",
      slug: "aurelia-dining-house",
      subtitle: "Fine dining contemporaneo con lujo sobrio, cocina de temporada y narrativa de sala cuidadosamente coreografiada.",
      description:
        "Una propuesta pensada para restaurantes de ticket alto que necesitan vender atmosfera, cocina, criterio y reserva directa sin parecer una web genérica de hostelería.",
      visualStyle: "Editorial charcoal luxury",
      thumbnailImage:
        "https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?auto=format&fit=crop&w=1600&q=80",
      coverImage:
        "https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?auto=format&fit=crop&w=1600&q=80",
      features: ["Hero inmersivo", "Menu degustacion", "Galeria editorial", "Reserva premium"],
      ctaLabel: "Ver demo"
    },
    pageMeta: {
      businessName: "Aurelia Dining House",
      sector: "Fine dining contemporaneo",
      styleVariant: "Editorial charcoal luxury",
      tagline: "Una presencia digital que proyecta nivel antes de la primera reserva.",
      intro:
        "Aurelia Dining House presenta un restaurante de alta gama con tono editorial, contraste sobrio y un recorrido que pone cocina, sala y ritual en primer plano.",
      heroImage:
        "https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?auto=format&fit=crop&w=1600&q=80",
      primaryCta: "Reservar experiencia",
      secondaryCta: "Ver menu degustacion"
    },
    navigation: defaultNavigation,
    style: {
      id: "fine-dining",
      palette: {
        page: "#0f0d0d",
        pageSoft: "#171414",
        surface: "rgba(25, 21, 21, 0.82)",
        surfaceSoft: "rgba(39, 33, 32, 0.72)",
        line: "rgba(236, 225, 209, 0.12)",
        lineStrong: "rgba(236, 225, 209, 0.22)",
        text: "#f6f0e6",
        muted: "rgba(246, 240, 230, 0.7)",
        accent: "#c7a15e",
        accentSoft: "rgba(199, 161, 94, 0.14)",
        accentStrong: "#e8c98b",
        accentAlt: "#64513d",
        buttonText: "#18110d"
      },
      displayFont: "\"Cormorant Garamond\", \"Iowan Old Style\", Georgia, serif",
      bodyFont: "\"Avenir Next\", \"Plus Jakarta Sans\", \"Segoe UI\", sans-serif"
    },
    hero: {
      eyebrow: "Aurelia Dining House / Madrid / Tasting room",
      title: "La elegancia no se explica. Se percibe en cada capa.",
      statement:
        "La demo presenta un fine dining contemporaneo donde la fotografía, la tipografía y la reserva trabajan juntas para elevar el valor percibido desde el primer scroll.",
      description:
        "El hero mezcla una portada inmersiva, una capa de disponibilidad y un sistema de señales discretas que comunica nivel sin recurrir a clichés visuales.",
      badges: ["Menu degustacion", "Chef's counter", "Maridaje opcional", "Private dining"],
      stats: [
        { label: "Pases del menu", value: "11" },
        { label: "Meses de cambio", value: "4" },
        { label: "Reservas abiertas", value: "30 dias" }
      ],
      primaryImage:
        "https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?auto=format&fit=crop&w=1600&q=80",
      secondaryImage:
        "https://images.unsplash.com/photo-1414235077428-338989a2e8c0?auto=format&fit=crop&w=1400&q=80",
      tertiaryImage:
        "https://images.unsplash.com/photo-1552566626-52f8b828add9?auto=format&fit=crop&w=1400&q=80",
      bookingCard: {
        label: "Tonight at Aurelia",
        title: "Mesa para una cena que merece planificación.",
        body: "La reserva aparece temprano con el tono correcto: premium, directa y alineada con la atmósfera.",
        notes: ["19:30 · 20:00 · 21:00", "Menu vegetal disponible", "Dress code relajado"]
      }
    },
    identity: {
      eyebrow: "Concepto",
      title: "Fuego lento, servicio afinado y una sala que baja el ritmo de la ciudad.",
      body:
        "Aurelia se posiciona como una dirección de alta cocina contemporánea donde producto, técnica y hospitalidad se perciben como una sola experiencia. El bloque de identidad vende criterio, no biografía corporativa.",
      image:
        "https://images.unsplash.com/photo-1514933651103-005eec06c04b?auto=format&fit=crop&w=1400&q=80",
      differentiators: [
        "Cocina de producto con cambios estacionales muy visibles.",
        "Sala silenciosa con iluminación baja y servicio preciso.",
        "Experiencia escalable entre dinner date, negocio y celebración.",
        "Narrativa de chef sin sobrecargar el recorrido comercial."
      ],
      quote: {
        body: "Queríamos una casa contemporánea con la concentración de un tasting room y la calidez de una conversación larga.",
        name: "Lucio Bernal",
        role: "Chef partner"
      }
    },
    signatures: {
      heading: "Signature passes",
      body: "Piezas icónicas pensadas para sugerir sofisticación y apetito sin convertir la portada en una carta interminable.",
      items: [
        {
          name: "Carabinero a la brasa",
          category: "Sea",
          description: "Glaseado corto, mantequilla tostada y cítrico amargo para abrir el recorrido con tensión y profundidad.",
          price: "34 EUR",
          image:
            "https://images.unsplash.com/photo-1544025162-d76694265947?auto=format&fit=crop&w=1200&q=80",
          note: "Disponible en menu y a la carta",
          tags: ["Brasa", "Seasonal", "Chef favorite"]
        },
        {
          name: "Pichon, cacao y zanahoria",
          category: "Land",
          description: "Cocción rosada con jugo reducido y fondo especiado, servido con verduras glaseadas de temporada.",
          price: "41 EUR",
          image:
            "https://images.unsplash.com/photo-1547592180-85f173990554?auto=format&fit=crop&w=1200&q=80",
          note: "Pase central del menu",
          tags: ["Tasting", "Signature", "Low light plating"]
        },
        {
          name: "Crema helada de vainilla quemada",
          category: "Dessert",
          description: "Final sobrio con texturas frías, caramelo ligero y un contrapunto salino que cierra el ritmo sin exceso.",
          price: "16 EUR",
          image:
            "https://images.unsplash.com/photo-1488477181946-6428a0291777?auto=format&fit=crop&w=1200&q=80",
          note: "Disponible con maridaje dulce",
          tags: ["Dessert", "Refined", "Season finish"]
        }
      ]
    },
    menu: {
      heading: "Menu con jerarquia",
      body: "La carta se presenta por bloques claros para facilitar decisión, reforzar el ticket medio y mantener una lectura premium en móvil.",
      categories: [
        {
          eyebrow: "Prelude",
          title: "Aperitivos y crudos",
          summary: "Entradas delicadas para abrir el recorrido con acidez, frescura y detalle de producto.",
          items: [
            { name: "Ostra, manzana verde y kombu", detail: "Golpe salino con textura limpia y acabado herbáceo.", price: "9 EUR" },
            { name: "Tartar de lubina curada", detail: "Cítricos blancos, aceite suave y hoja fresca de temporada.", price: "18 EUR" },
            { name: "Brioche de mantequilla tostada", detail: "Servido caliente con crema ahumada y hierbas finas.", price: "12 EUR" }
          ]
        },
        {
          eyebrow: "Middle",
          title: "Pases principales",
          summary: "Piezas cortas, intensas y muy fotografiables, pensadas para invitar a reservar más que a comparar precios.",
          items: [
            { name: "Arroz meloso de gamba roja", detail: "Fondo profundo y punto final de lima deshidratada.", price: "29 EUR" },
            { name: "Rodaballo, pil-pil ligero y puerro joven", detail: "Textura limpia con salsa montada al momento.", price: "36 EUR" },
            { name: "Solomillo de vaca madurada", detail: "Jugo reducido, chalota confitada y patata prensada.", price: "42 EUR" }
          ]
        },
        {
          eyebrow: "Closing",
          title: "Postres y maridaje",
          summary: "Cierre corto y afinado para elevar el recuerdo de marca y el ritual de sobremesa.",
          items: [
            { name: "Chocolate, aceite y sal marina", detail: "Postre oscuro con textura cremosa y final persistente.", price: "15 EUR" },
            { name: "Yuzu, almendra y merengue seco", detail: "Lectura más aérea con acidez precisa.", price: "14 EUR" },
            { name: "Maridaje de cuatro copas", detail: "Selección guiada para el menu degustacion.", price: "48 EUR" }
          ]
        }
      ]
    },
    experience: {
      eyebrow: "Atmosfera",
      title: "La experiencia se diseña como una secuencia, no como una suma de secciones.",
      body:
        "Este bloque traduce ambiente, servicio y ritmo de sala en un storytelling visual que hace creíble el negocio y ayuda a justificar el posicionamiento premium.",
      image:
        "https://images.unsplash.com/photo-1559339352-11d035aa65de?auto=format&fit=crop&w=1600&q=80",
      highlights: [
        { label: "Luz", value: "Ámbar baja" },
        { label: "Sala", value: "48 cubiertos" },
        { label: "Ritual", value: "2h 15 min" },
        { label: "Privado", value: "8 pax" }
      ],
      moments: [
        { title: "Recepción medida", body: "Entrada limpia con host discreto y transición directa a barra o mesa." },
        { title: "Servicio sin ruido", body: "Cambios de cubertería, explicación de pases y maridaje con timing controlado." },
        { title: "Sobremesa larga", body: "La web deja claro que la experiencia admite conversación, no rotación agresiva." }
      ]
    },
    gallery: {
      heading: "Visual story",
      body: "Una composición editorial que alterna sala, detalle, producto y servicio para vender contexto además de plato.",
      items: [
        {
          title: "Dining room",
          caption: "Mesa vestida con contraste bajo y materiales cálidos.",
          image: "https://images.unsplash.com/photo-1466978913421-dad2ebd01d17?auto=format&fit=crop&w=1400&q=80",
          span: "lg:col-span-7"
        },
        {
          title: "Open kitchen",
          caption: "La cocina se deja ver como señal de oficio, no como espectáculo invasivo.",
          image: "https://images.unsplash.com/photo-1559339352-11d035aa65de?auto=format&fit=crop&w=1400&q=80",
          span: "lg:col-span-5"
        },
        {
          title: "Table ritual",
          caption: "Cristalería, vajilla y silencio visual para reforzar percepción premium.",
          image: "https://images.unsplash.com/photo-1414235077428-338989a2e8c0?auto=format&fit=crop&w=1400&q=80",
          span: "lg:col-span-4"
        },
        {
          title: "Night arrival",
          caption: "La atmósfera de llegada funciona como promesa emocional del servicio.",
          image: "https://images.unsplash.com/photo-1514933651103-005eec06c04b?auto=format&fit=crop&w=1400&q=80",
          span: "lg:col-span-8"
        }
      ]
    },
    reservation: {
      heading: "Reservas con intención",
      body: "Toda la capa de contacto está diseñada para convertir con tono premium, sin romper el mundo visual del restaurante.",
      chips: ["Reserva directa", "Comidas privadas", "Gift dining", "Grupos reducidos"],
      events: [
        { title: "Chef's counter Thursdays", meta: "Jueves · 20:30", detail: "Seis plazas frente a cocina con pase ampliado y maridaje." },
        { title: "Private dining series", meta: "Bajo consulta", detail: "Sala privada para presentaciones, cenas de marca y celebraciones discretas." }
      ],
      summary: [
        { label: "Direccion", value: "Calle del Almirante 24, Madrid" },
        { label: "Telefono", value: "+34 910 245 618" },
        { label: "Correo", value: "reservas@aureliadining.com" }
      ],
      hours: [
        { day: "Lunes", value: "Cerrado" },
        { day: "Martes - Jueves", value: "19:30 - 23:30" },
        { day: "Viernes - Sabado", value: "13:30 - 16:00 · 19:30 - 00:00" },
        { day: "Domingo", value: "13:30 - 16:30" }
      ],
      address: "Calle del Almirante 24, Madrid",
      phone: "+34 910 245 618",
      email: "reservas@aureliadining.com",
      ctaLabel: "Reservar mesa",
      secondaryCta: "Solicitar evento privado",
      note: "Se recomienda reservar con antelación para el tasting room y las mesas de viernes noche.",
      socials: [
        { label: "Instagram", href: "#" },
        { label: "WhatsApp", href: "#" },
        { label: "Maps", href: "#" }
      ]
    },
    testimonials: {
      heading: "Prueba social discreta",
      body: "Pocos testimonios, bien escogidos y con un tono alineado con una marca que no necesita gritar su calidad.",
      items: [
        { quote: "La web transmite exactamente lo que ocurre dentro: calma, precisión y deseo de reservar.", author: "Sofia Vela", role: "Cliente habitual" },
        { quote: "Pasó de parecer un restaurante correcto a sentirse como una dirección imprescindible para una cena especial.", author: "Javier Prieto", role: "Consultor gastronómico" },
        { quote: "En móvil sigue viéndose impecable y la reserva aparece cuando debe, sin romper la atmósfera.", author: "Marina Robles", role: "Eventos privados" }
      ]
    },
    footer: {
      tagline: "Fine dining contemporaneo con foco en percepción, atmósfera y conversión elegante.",
      links: [
        { label: "Menu degustacion", href: "#menu" },
        { label: "Reservas", href: "#reservation" },
        { label: "Galeria", href: "#gallery" },
        { label: "Pedir algo similar", href: "/quote?demo=fine-dining-contemporaneo" }
      ]
    }
  }),
  createHospitalityDemo({
    slug: "gastrobar-urbano-premium",
    demoTitle: "Web Gastrobar Urbano Premium",
    demoDescription:
      "Demo comercial para gastrobar moderno con estructura dinámica, sensación urbana refinada, platos de share y reservas/eventos bien visibles.",
    model: {
      id: "model-brasa-sombra",
      name: "Brasa Sombra",
      slug: "brasa-sombra",
      subtitle: "Gastrobar urbano con energía controlada, cocina abierta y una narrativa visual más dinámica.",
      description:
        "Pensada para espacios que mezclan barra, cena social y eventos de marca, con una estética contemporánea que debe sentirse costosa y rápida a la vez.",
      visualStyle: "Anthracite copper editorial pulse",
      thumbnailImage:
        "https://images.unsplash.com/photo-1514933651103-005eec06c04b?auto=format&fit=crop&w=1600&q=80",
      coverImage:
        "https://images.unsplash.com/photo-1514933651103-005eec06c04b?auto=format&fit=crop&w=1600&q=80",
      features: ["Hero urbano", "Shared plates", "Agenda semanal", "Reserva de grupos"],
      ctaLabel: "Ver demo"
    },
    pageMeta: {
      businessName: "Brasa Sombra",
      sector: "Gastrobar urbano",
      styleVariant: "Anthracite copper editorial pulse",
      tagline: "Una demo para vender ambiente social, barra y reservas de grupo con credibilidad premium.",
      intro:
        "Brasa Sombra traduce un gastrobar contemporáneo a una presencia digital rápida, modular y sofisticada, con protagonismo de cocina, barra y programación semanal.",
      heroImage:
        "https://images.unsplash.com/photo-1514933651103-005eec06c04b?auto=format&fit=crop&w=1600&q=80",
      primaryCta: "Reservar mesa alta",
      secondaryCta: "Explorar carta"
    },
    navigation: defaultNavigation,
    style: {
      id: "gastrobar",
      palette: {
        page: "#141314",
        pageSoft: "#1d1919",
        surface: "rgba(30, 24, 24, 0.84)",
        surfaceSoft: "rgba(47, 37, 36, 0.72)",
        line: "rgba(246, 233, 224, 0.11)",
        lineStrong: "rgba(246, 233, 224, 0.2)",
        text: "#f7efe9",
        muted: "rgba(247, 239, 233, 0.72)",
        accent: "#b66e4d",
        accentSoft: "rgba(182, 110, 77, 0.14)",
        accentStrong: "#d79a79",
        accentAlt: "#6c2330",
        buttonText: "#140f0d"
      },
      displayFont: "\"Baskerville\", \"Palatino Linotype\", serif",
      bodyFont: "\"Neue Haas Grotesk Text Pro\", \"Avenir Next\", \"Segoe UI\", sans-serif"
    },
    hero: {
      eyebrow: "Brasa Sombra / Chamberi / Urban gastrobar",
      title: "Ciudad, cocina abierta y una barra que ya vende plan.",
      statement:
        "La composición apuesta por bloques asimétricos, headlines cortos y señales de agenda para transmitir un gastrobar activo, contemporáneo y comercialmente listo.",
      description:
        "La interfaz respira como una marca lifestyle: reservas tempranas, programación visible y fotografía con contraste suficiente para ser vendible en catálogo.",
      badges: ["Shared plates", "DJ Thursday", "Afterwork", "Private booths"],
      stats: [
        { label: "Plazas barra", value: "22" },
        { label: "Eventos semana", value: "4" },
        { label: "Ticket medio", value: "38 EUR" }
      ],
      primaryImage:
        "https://images.unsplash.com/photo-1514933651103-005eec06c04b?auto=format&fit=crop&w=1600&q=80",
      secondaryImage:
        "https://images.unsplash.com/photo-1559339352-11d035aa65de?auto=format&fit=crop&w=1400&q=80",
      tertiaryImage:
        "https://images.unsplash.com/photo-1470337458703-46ad1756a187?auto=format&fit=crop&w=1400&q=80",
      bookingCard: {
        label: "Plan de hoy",
        title: "Afterwork, dinner set y música a partir de las 22:30.",
        body: "Una capa rápida de highlights convierte la home en una agenda comercial sin perder dirección de arte.",
        notes: ["Mesas altas", "Grupos 8-18 pax", "Zona lounge"]
      }
    },
    identity: {
      eyebrow: "Identidad",
      title: "Un local donde la cocina y la barra comparten protagonismo.",
      body:
        "El bloque de identidad presenta Brasa Sombra como un gastrobar premium que funciona igual de bien para un afterwork cuidado, una cena informal de alto ticket o una presentación de marca.",
      image:
        "https://images.unsplash.com/photo-1470337458703-46ad1756a187?auto=format&fit=crop&w=1400&q=80",
      differentiators: [
        "Layout visual más dinámico para reforzar energía urbana.",
        "Programación semanal integrada como parte del discurso comercial.",
        "Carta de compartir con foco en platos memorables y barra viva.",
        "CTA de grupos y eventos desde secciones tempranas."
      ],
      quote: {
        body: "Queríamos una web que se sintiera como el local a las nueve de la noche: afilado, apetecible y social.",
        name: "Irene Lago",
        role: "Creative host"
      }
    },
    signatures: {
      heading: "Shared signatures",
      body: "Platos y cócteles pensados para reforzar consumo social, imagen de marca y ticket medio.",
      items: [
        {
          name: "Croqueta de short rib",
          category: "Kitchen",
          description: "Crujiente fino, interior untuoso y salsa de vino tinto para compartir en dos o repetir en cuatro.",
          price: "14 EUR",
          image:
            "https://images.unsplash.com/photo-1544025162-d76694265947?auto=format&fit=crop&w=1200&q=80",
          note: "Top seller de barra",
          tags: ["Share", "Urban classic", "Copper plate"]
        },
        {
          name: "Tomate ahumado con stracciatella",
          category: "Cold",
          description: "Lectura fresca y luminosa con aceite especiado y hierbas para equilibrar la carta.",
          price: "16 EUR",
          image:
            "https://images.unsplash.com/photo-1540189549336-e6e99c3679fe?auto=format&fit=crop&w=1200&q=80",
          note: "Perfecto para terrace hour",
          tags: ["Fresh", "Seasonal", "Lifestyle"]
        },
        {
          name: "Copper Highball",
          category: "Bar",
          description: "Whisky suave, soda mineral y cítrico tostado servido como firma de la casa.",
          price: "15 EUR",
          image:
            "https://images.unsplash.com/photo-1514362545857-3bc16c4c7d1b?auto=format&fit=crop&w=1200&q=80",
          note: "Best pairing con cocina de brasa",
          tags: ["Cocktail", "Night start", "Signature serve"]
        }
      ]
    },
    menu: {
      heading: "Carta modular",
      body: "La estructura ayuda a escanear rápido en móvil y permite destacar categorías con intención comercial clara.",
      categories: [
        {
          eyebrow: "Para abrir",
          title: "Plates to share",
          summary: "Comida pensada para socializar sin sacrificar sensación premium.",
          items: [
            { name: "Gilda templada con anchoa", detail: "Versión ampliada con piparra encurtida y aceite picante.", price: "7 EUR" },
            { name: "Patata rota con crema agria ahumada", detail: "Crujiente exterior y acabado fresco.", price: "11 EUR" },
            { name: "Brioche de pastrami braseado", detail: "Pieza corta y muy fotografiable para mesa compartida.", price: "15 EUR" }
          ]
        },
        {
          eyebrow: "Principal",
          title: "Brasa y cocina",
          summary: "Platos de barra larga y dinner set para grupos pequeños.",
          items: [
            { name: "Pulpo glaseado y maiz tostado", detail: "Acabado de brasa con fondo ligeramente dulce.", price: "24 EUR" },
            { name: "Secreto iberico lacado", detail: "Jugo reducido y verdes amargos.", price: "22 EUR" },
            { name: "Arroz de setas y pecorino", detail: "Opción contundente para compartir al centro.", price: "19 EUR" }
          ]
        },
        {
          eyebrow: "Bar program",
          title: "Cócteles y vinos",
          summary: "La bebida se integra en la propuesta como parte del ambiente y de la venta del plan.",
          items: [
            { name: "Ruby Spritz", detail: "Aperitivo vínico con piel de naranja y amaro.", price: "13 EUR" },
            { name: "Smoked Paloma", detail: "Tequila, pomelo y sal ahumada.", price: "14 EUR" },
            { name: "Copa del día", detail: "Selección rotativa de vinos por copas.", price: "6 EUR" }
          ]
        }
      ]
    },
    experience: {
      eyebrow: "Ambiente",
      title: "Diseñado para reservar mesa y volver a pensar en el sitio durante la semana.",
      body:
        "La narrativa de ambiente combina afterwork, cena y música sin derivar hacia un lenguaje de club. El resultado se siente premium y vendible para grupos, marcas y público lifestyle.",
      image:
        "https://images.unsplash.com/photo-1504674900247-0877df9cc836?auto=format&fit=crop&w=1600&q=80",
      highlights: [
        { label: "Mood", value: "Ciudad nocturna" },
        { label: "Formatos", value: "Cena + copas" },
        { label: "Reserva grupos", value: "Hasta 18" },
        { label: "Terraza", value: "Sí" }
      ],
      moments: [
        { title: "Afterwork filtrado", body: "El diseño prioriza un público que busca energía pero también cuidado en marca y servicio." },
        { title: "Dinner social", body: "Mesas altas, booths y platos de compartir convierten la experiencia en algo flexible." },
        { title: "Agenda semanal", body: "La web deja espacio a activaciones, live sessions y eventos privados sin parecer un tablón." }
      ]
    },
    gallery: {
      heading: "Collage urbano",
      body: "Se alternan detalles de barra, platos y escenas del local para reforzar pulso social y dirección de arte.",
      items: [
        {
          title: "Bar line",
          caption: "La barra funciona como icono del negocio y como motor de consumo.",
          image: "https://images.unsplash.com/photo-1514933651103-005eec06c04b?auto=format&fit=crop&w=1400&q=80",
          span: "lg:col-span-5"
        },
        {
          title: "Dinner crowd",
          caption: "Ambiente vivo, luz controlada y una sensación de plan ya en marcha.",
          image: "https://images.unsplash.com/photo-1470337458703-46ad1756a187?auto=format&fit=crop&w=1400&q=80",
          span: "lg:col-span-7"
        },
        {
          title: "Signature pours",
          caption: "Bebida presentada con la misma intención visual que la cocina.",
          image: "https://images.unsplash.com/photo-1514362545857-3bc16c4c7d1b?auto=format&fit=crop&w=1400&q=80",
          span: "lg:col-span-7"
        },
        {
          title: "Open plates",
          caption: "Cocina reconocible, urbana y adaptada al ritmo del local.",
          image: "https://images.unsplash.com/photo-1540189549336-e6e99c3679fe?auto=format&fit=crop&w=1400&q=80",
          span: "lg:col-span-5"
        }
      ]
    },
    reservation: {
      heading: "Reservas, grupos y agenda",
      body: "Conversión clara para cenas, birthdays, presentaciones de marca y mesas de empresa con una lectura rápida desde móvil.",
      chips: ["Afterwork", "Dinner sets", "Private booth", "Brand takeovers"],
      events: [
        { title: "Thursday selectors", meta: "Jueves · 22:30", detail: "Sesión de house suave con capacidad limitada y reserva de mesa." },
        { title: "Brand dinner format", meta: "Bajo solicitud", detail: "Activaciones para marcas lifestyle con menú social y barra dedicada." }
      ],
      summary: [
        { label: "Direccion", value: "Calle Santa Feliciana 11, Madrid" },
        { label: "Telefono", value: "+34 910 884 321" },
        { label: "Correo", value: "hola@brasasombra.com" }
      ],
      hours: [
        { day: "Lunes - Martes", value: "18:00 - 00:00" },
        { day: "Miercoles - Jueves", value: "18:00 - 01:00" },
        { day: "Viernes - Sabado", value: "13:30 - 02:00" },
        { day: "Domingo", value: "13:30 - 18:30" }
      ],
      address: "Calle Santa Feliciana 11, Madrid",
      phone: "+34 910 884 321",
      email: "hola@brasasombra.com",
      ctaLabel: "Reservar grupo",
      secondaryCta: "Consultar evento",
      note: "Las reservas de grupo incluyen propuesta de platos al centro y coordinación de barra.",
      socials: [
        { label: "Instagram", href: "#" },
        { label: "TikTok", href: "#" },
        { label: "Maps", href: "#" }
      ]
    },
    testimonials: {
      heading: "Opiniones seleccionadas",
      body: "Testimonios más cercanos al mundo lifestyle que al listado masivo de reseñas.",
      items: [
        { quote: "Se siente como un sitio al que apetece ir antes incluso de decidir qué pedir.", author: "Paula Rios", role: "PR de moda" },
        { quote: "El enfoque de grupos está resuelto con mucha claridad y sin perder estilo.", author: "Daniel Vera", role: "Founder events studio" },
        { quote: "Una web que captura muy bien la mezcla entre cocina, barra y ciudad.", author: "Elena Casas", role: "Clienta de afterwork" }
      ]
    },
    footer: {
      tagline: "Gastrobar contemporaneo con diseño comercial orientado a atmósfera y reserva de grupos.",
      links: [
        { label: "Carta", href: "#menu" },
        { label: "Agenda", href: "#reservation" },
        { label: "Galeria", href: "#gallery" },
        { label: "Pedir algo similar", href: "/quote?demo=gastrobar-urbano-premium" }
      ]
    }
  }),
  createHospitalityDemo({
    slug: "pub-elegante-clasico-renovado",
    demoTitle: "Web Pub Elegante Clasico Renovado",
    demoDescription:
      "Demo para pub elegante con materiales cálidos, storytelling clásico-renovado, carta corta, música en vivo y reservas de salón.",
    model: {
      id: "model-lantern-room",
      name: "The Lantern Room",
      slug: "the-lantern-room",
      subtitle: "Pub elegante con madera oscura, conversación larga y un tono clásico reinterpretado para hoy.",
      description:
        "Ideal para pubs premium, taverns cuidadas y espacios donde la calidez debe sentirse sofisticada, no anticuada.",
      visualStyle: "Bottle green amber heritage",
      thumbnailImage:
        "https://images.unsplash.com/photo-1470337458703-46ad1756a187?auto=format&fit=crop&w=1600&q=80",
      coverImage:
        "https://images.unsplash.com/photo-1470337458703-46ad1756a187?auto=format&fit=crop&w=1600&q=80",
      features: ["Hero cálido", "Whisky & taps", "Live sessions", "Reservas de salón"],
      ctaLabel: "Ver demo"
    },
    pageMeta: {
      businessName: "The Lantern Room",
      sector: "Pub elegante",
      styleVariant: "Bottle green amber heritage",
      tagline: "Calidez premium, carácter clásico y una conversión más afinada para cenas, cócteles y música en vivo.",
      intro:
        "The Lantern Room convierte el imaginario clásico del pub en una demo comercial refinada, acogedora y con mejor estructura para reservas, agenda y comunidad local.",
      heroImage:
        "https://images.unsplash.com/photo-1470337458703-46ad1756a187?auto=format&fit=crop&w=1600&q=80",
      primaryCta: "Reservar salón",
      secondaryCta: "Ver whisky & kitchen"
    },
    navigation: defaultNavigation,
    style: {
      id: "pub",
      palette: {
        page: "#151713",
        pageSoft: "#1c2118",
        surface: "rgba(28, 31, 24, 0.82)",
        surfaceSoft: "rgba(43, 50, 37, 0.72)",
        line: "rgba(230, 221, 204, 0.12)",
        lineStrong: "rgba(230, 221, 204, 0.22)",
        text: "#f1ebdf",
        muted: "rgba(241, 235, 223, 0.74)",
        accent: "#a8793b",
        accentSoft: "rgba(168, 121, 59, 0.14)",
        accentStrong: "#d8a969",
        accentAlt: "#284132",
        buttonText: "#17120d"
      },
      displayFont: "\"Cormorant Infant\", \"Baskerville\", serif",
      bodyFont: "\"Avenir Next\", \"Franklin Gothic Medium\", sans-serif"
    },
    hero: {
      eyebrow: "The Lantern Room / Salamanca / Heritage pub",
      title: "Un pub elegante puede sentirse íntimo, actual y claramente vendible.",
      statement:
        "La demo recurre a un lenguaje visual más cálido y contenido, con madera oscura, verde botella y detalles ámbar que sugieren calidad sin nostalgia artificial.",
      description:
        "La navegación y los CTA acompañan al visitante hacia reservas de salón, agenda de música y carta líquida sin romper el tono acogedor del lugar.",
      badges: ["Whisky list", "Live piano", "Sunday roast", "Private room"],
      stats: [
        { label: "Etiquetas", value: "120+" },
        { label: "Sesiones en vivo", value: "3 / semana" },
        { label: "Salón privado", value: "14 pax" }
      ],
      primaryImage:
        "https://images.unsplash.com/photo-1470337458703-46ad1756a187?auto=format&fit=crop&w=1600&q=80",
      secondaryImage:
        "https://images.unsplash.com/photo-1510812431401-41d2bd2722f3?auto=format&fit=crop&w=1400&q=80",
      tertiaryImage:
        "https://images.unsplash.com/photo-1466978913421-dad2ebd01d17?auto=format&fit=crop&w=1400&q=80",
      bookingCard: {
        label: "Tonight in the room",
        title: "Cena lenta, piano en directo y última mesa junto a biblioteca.",
        body: "El panel de hero mezcla disponibilidad, ambiente y producto para hacer creíble la visita.",
        notes: ["Reserva por hora", "Booths tapizados", "Walk-ins limitados"]
      }
    },
    identity: {
      eyebrow: "Casa",
      title: "Más club social que bar de paso.",
      body:
        "El posicionamiento se apoya en conversación, detalle y hospitalidad. La identidad del local se cuenta con calma, de forma que la web atrae al público correcto y eleva la percepción de precio.",
      image:
        "https://images.unsplash.com/photo-1466978913421-dad2ebd01d17?auto=format&fit=crop&w=1400&q=80",
      differentiators: [
        "Estética cálida y premium, lejos del pub genérico.",
        "Bloques de agenda y salón privado orientados a conversión.",
        "Carta líquida tratada como colección curada, no listado extenso.",
        "Experiencia creíble para reuniones, citas y sobremesas largas."
      ],
      quote: {
        body: "Queríamos un pub con memoria, pero también con una lectura visual limpia y contemporánea.",
        name: "Tomás Herrero",
        role: "Founder"
      }
    },
    signatures: {
      heading: "House favourites",
      body: "Una selección corta que equilibra bar food refinado, clásico de domingo y coctelería de baja intensidad.",
      items: [
        {
          name: "Beef & ale pie",
          category: "Kitchen",
          description: "Masa fina, fondo oscuro y carne cocinada lentamente hasta quedar melosa.",
          price: "22 EUR",
          image:
            "https://images.unsplash.com/photo-1547592180-85f173990554?auto=format&fit=crop&w=1200&q=80",
          note: "Comfort classic renovado",
          tags: ["Heritage", "Dinner", "Signature"]
        },
        {
          name: "Smoked Old Fashioned",
          category: "Bar",
          description: "Versión elegante con humo suave, hielo claro y piel de naranja tostada.",
          price: "15 EUR",
          image:
            "https://images.unsplash.com/photo-1510812431401-41d2bd2722f3?auto=format&fit=crop&w=1200&q=80",
          note: "Servido en mesa",
          tags: ["Whisky", "Ritual", "Amber"]
        },
        {
          name: "Sticky toffee date pudding",
          category: "Dessert",
          description: "Textura húmeda, crema fría y caramelo tibio como cierre cálido de la visita.",
          price: "11 EUR",
          image:
            "https://images.unsplash.com/photo-1488477181946-6428a0291777?auto=format&fit=crop&w=1200&q=80",
          note: "Perfecto para compartir",
          tags: ["Warm dessert", "House classic", "Comfort"]
        }
      ]
    },
    menu: {
      heading: "Kitchen & cellar",
      body: "Carta compacta con lectura clara para comida, tarde, música en vivo y noche de cócteles.",
      categories: [
        {
          eyebrow: "Pub table",
          title: "Para compartir",
          summary: "Snacks y platos de centro pensados para una sobremesa larga.",
          items: [
            { name: "Scotch egg crujiente", detail: "Yema suave, mostaza antigua y mezcla de hojas.", price: "9 EUR" },
            { name: "Mushroom toast", detail: "Setas a la mantequilla, pan tostado y hierbas frescas.", price: "13 EUR" },
            { name: "Fish croquettes", detail: "Piezas ligeras con crema de eneldo y limón.", price: "12 EUR" }
          ]
        },
        {
          eyebrow: "Main room",
          title: "Platos de sala",
          summary: "Principales de cocción lenta y comfort food elevada.",
          items: [
            { name: "Roast chicken supreme", detail: "Jugo oscuro, coles y puré sedoso.", price: "24 EUR" },
            { name: "Short rib on mash", detail: "Cocción larga con salsa espesa y cebolleta encurtida.", price: "26 EUR" },
            { name: "Sunday roast board", detail: "Versión para dos con guarniciones clásicas.", price: "42 EUR" }
          ]
        },
        {
          eyebrow: "Cellar",
          title: "Whisky y cócteles",
          summary: "Selección curada para reforzar el carácter del local y justificar repetición.",
          items: [
            { name: "Whisky tasting flight", detail: "Tres pours guiados con ficha de cata breve.", price: "21 EUR" },
            { name: "Amber Martini", detail: "Gin seco, vermut dorado y twist cítrico.", price: "14 EUR" },
            { name: "Zero proof Collins", detail: "Alternativa fresca con botánicos y soda.", price: "9 EUR" }
          ]
        }
      ]
    },
    experience: {
      eyebrow: "Ritmo",
      title: "Una casa para volver más de una vez por semana.",
      body:
        "La experiencia se articula entre tardes lentas, cenas de conversación y sesiones en vivo de aforo contenido. La web lo ordena con elegancia y foco comercial.",
      image:
        "https://images.unsplash.com/photo-1510812431401-41d2bd2722f3?auto=format&fit=crop&w=1600&q=80",
      highlights: [
        { label: "Materiales", value: "Nogal y latón" },
        { label: "Música", value: "Piano & jazz" },
        { label: "Privado", value: "Sí" },
        { label: "Sobremesa", value: "Core feature" }
      ],
      moments: [
        { title: "Golden hour", body: "La luz cálida y el mobiliario trabajan como promesa visual del sitio." },
        { title: "Piano nights", body: "Programación regular sin convertir la marca en un venue ruidoso." },
        { title: "Library room", body: "Un espacio reservado para pequeñas celebraciones y cenas de empresa." }
      ]
    },
    gallery: {
      heading: "Warm frames",
      body: "Detalle de vidrio, madera, barra y sobremesa para transmitir refugio sofisticado.",
      items: [
        {
          title: "Bottle glow",
          caption: "Iluminación ámbar y materiales táctiles para crear intimidad.",
          image: "https://images.unsplash.com/photo-1510812431401-41d2bd2722f3?auto=format&fit=crop&w=1400&q=80",
          span: "lg:col-span-8"
        },
        {
          title: "Heritage bar",
          caption: "Una barra que parece tener historia, aunque la experiencia se sienta actual.",
          image: "https://images.unsplash.com/photo-1470337458703-46ad1756a187?auto=format&fit=crop&w=1400&q=80",
          span: "lg:col-span-4"
        },
        {
          title: "Dining corner",
          caption: "Escala humana y mesas preparadas para conversaciones largas.",
          image: "https://images.unsplash.com/photo-1466978913421-dad2ebd01d17?auto=format&fit=crop&w=1400&q=80",
          span: "lg:col-span-5"
        },
        {
          title: "Night pour",
          caption: "La colección líquida se convierte en parte del imaginario del local.",
          image: "https://images.unsplash.com/photo-1514933651103-005eec06c04b?auto=format&fit=crop&w=1400&q=80",
          span: "lg:col-span-7"
        }
      ]
    },
    reservation: {
      heading: "Reservas y música",
      body: "Un cierre pensado para sala principal, salón privado y programación semanal sin fricción de uso en móvil.",
      chips: ["Salón privado", "Piano nights", "Whisky tasting", "Sunday roast"],
      events: [
        { title: "Thursday piano supper", meta: "Jueves · 21:00", detail: "Cena con repertorio acústico en el salón principal." },
        { title: "Whisky library tasting", meta: "Dos sábados al mes", detail: "Cata guiada para grupos de ocho a doce personas." }
      ],
      summary: [
        { label: "Direccion", value: "Calle Villalar 7, Madrid" },
        { label: "Telefono", value: "+34 911 024 672" },
        { label: "Correo", value: "bookings@thelanternroom.es" }
      ],
      hours: [
        { day: "Lunes - Jueves", value: "17:30 - 00:30" },
        { day: "Viernes", value: "17:30 - 01:30" },
        { day: "Sabado", value: "13:00 - 01:30" },
        { day: "Domingo", value: "13:00 - 19:00" }
      ],
      address: "Calle Villalar 7, Madrid",
      phone: "+34 911 024 672",
      email: "bookings@thelanternroom.es",
      ctaLabel: "Reservar mesa",
      secondaryCta: "Bloquear salón privado",
      note: "Las sesiones en vivo mantienen aforo contenido y reserva recomendada a partir de las 20:30.",
      socials: [
        { label: "Instagram", href: "#" },
        { label: "Spotify", href: "#" },
        { label: "Maps", href: "#" }
      ]
    },
    testimonials: {
      heading: "Voz de sala",
      body: "Testimonios breves y creíbles, alineados con una marca acogedora y adulta.",
      items: [
        { quote: "Tiene esa mezcla rara de bar de barrio bueno y club privado contemporáneo.", author: "Claudia Nieto", role: "Cliente local" },
        { quote: "La reserva del salón privado está resuelta de forma clara y muy elegante.", author: "Rafa Campos", role: "Corporate host" },
        { quote: "Se percibe calidez premium, no nostalgia vacía. Eso vale mucho.", author: "Nora Valdés", role: "Brand consultant" }
      ]
    },
    footer: {
      tagline: "Pub elegante con calidez real, identidad clara y mejor conversión para reservas y agenda.",
      links: [
        { label: "Whisky & kitchen", href: "#menu" },
        { label: "Música", href: "#reservation" },
        { label: "Galeria", href: "#gallery" },
        { label: "Pedir algo similar", href: "/quote?demo=pub-elegante-clasico-renovado" }
      ]
    }
  }),
  createHospitalityDemo({
    slug: "cocktail-bar-nocturno-sofisticado",
    demoTitle: "Web Cocktail Bar Nocturno Sofisticado",
    demoDescription:
      "Demo premium para cocktail bar nocturno con contraste alto, atmósfera fotogénica, cartas de autor y reservas de barra o booth.",
    model: {
      id: "model-velour-afterdark",
      name: "Velour Afterdark",
      slug: "velour-afterdark",
      subtitle: "Nightlife sofisticado con fotografía protagonista, cócteles de autor y una interfaz de alta tensión visual.",
      description:
        "Una propuesta para cocktail bars premium que necesitan transmitir exclusividad, mood nocturno y deseo de visita sin caer en neón vulgar ni efectos excesivos.",
      visualStyle: "Midnight noir luminous accents",
      thumbnailImage:
        "https://images.unsplash.com/photo-1514362545857-3bc16c4c7d1b?auto=format&fit=crop&w=1600&q=80",
      coverImage:
        "https://images.unsplash.com/photo-1514362545857-3bc16c4c7d1b?auto=format&fit=crop&w=1600&q=80",
      features: ["Hero night mood", "Signature cocktails", "Booth reservations", "Late sessions"],
      ctaLabel: "Ver demo"
    },
    pageMeta: {
      businessName: "Velour Afterdark",
      sector: "Cocktail bar nocturno",
      styleVariant: "Midnight noir luminous accents",
      tagline: "Una demo para vender noche, ritual y reserva premium con mucha más intención visual.",
      intro:
        "Velour Afterdark construye una dirección nightlife sofisticada con contraste alto, capas luminosas sutiles y un sistema de reserva listo para booths, barra y grupos seleccionados.",
      heroImage:
        "https://images.unsplash.com/photo-1514362545857-3bc16c4c7d1b?auto=format&fit=crop&w=1600&q=80",
      primaryCta: "Reservar booth",
      secondaryCta: "Ver cocktail list"
    },
    navigation: defaultNavigation,
    style: {
      id: "cocktail",
      palette: {
        page: "#090b12",
        pageSoft: "#111522",
        surface: "rgba(16, 21, 33, 0.82)",
        surfaceSoft: "rgba(23, 30, 47, 0.72)",
        line: "rgba(223, 233, 255, 0.12)",
        lineStrong: "rgba(223, 233, 255, 0.22)",
        text: "#f6f7fb",
        muted: "rgba(246, 247, 251, 0.72)",
        accent: "#8aa3ff",
        accentSoft: "rgba(138, 163, 255, 0.14)",
        accentStrong: "#c6d3ff",
        accentAlt: "#7c6cc9",
        buttonText: "#0a0d14"
      },
      displayFont: "\"Didot\", \"Bodoni MT\", serif",
      bodyFont: "\"Avenir Next\", \"Helvetica Neue\", sans-serif"
    },
    hero: {
      eyebrow: "Velour Afterdark / Justicia / Cocktail room",
      title: "La noche también se puede vender con contención.",
      statement:
        "Aquí la dirección de arte evita el neón fácil y apuesta por un lujo oscuro, limpio y fotogénico, donde cada CTA parece parte del ambiente.",
      description:
        "El resultado es una demo creíble para un cocktail bar de ticket alto que necesita proyectar exclusividad, diseño y reservas filtradas.",
      badges: ["Author cocktails", "Late reservations", "DJ sets", "Guest shifts"],
      stats: [
        { label: "Booths", value: "6" },
        { label: "Kitchen closes", value: "00:30" },
        { label: "Last booking", value: "01:00" }
      ],
      primaryImage:
        "https://images.unsplash.com/photo-1514362545857-3bc16c4c7d1b?auto=format&fit=crop&w=1600&q=80",
      secondaryImage:
        "https://images.unsplash.com/photo-1510812431401-41d2bd2722f3?auto=format&fit=crop&w=1400&q=80",
      tertiaryImage:
        "https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?auto=format&fit=crop&w=1400&q=80",
      bookingCard: {
        label: "After midnight",
        title: "Booths limitados y barra viva hasta cierre.",
        body: "La capa de reserva transmite exclusividad sin intimidar: pocas plazas, timing claro y contacto directo.",
        notes: ["Entrada por lista", "Bottle service discreto", "Booths de 4 a 8"]
      }
    },
    identity: {
      eyebrow: "Mood",
      title: "Coctelería de autor, textura nocturna y música que sostiene la escena.",
      body:
        "Velour se presenta como un cocktail bar donde la percepción de lujo no depende del exceso, sino de ritmo, iluminación, servicio y detalle de producto. El bloque posiciona el local como destino, no como parada casual.",
      image:
        "https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?auto=format&fit=crop&w=1400&q=80",
      differentiators: [
        "Contraste alto con acentos luminosos muy medidos.",
        "Narrativa pensada para nightlife premium, no club generalista.",
        "Reserva de booth y barra integrada en la primera mitad de la página.",
        "Visuales muy fotogénicos sin motion invasivo."
      ],
      quote: {
        body: "Queríamos que la web sonara a terciopelo, hielo claro y conversación a media luz.",
        name: "Mara Olmos",
        role: "Bar director"
      }
    },
    signatures: {
      heading: "Night signatures",
      body: "Cócteles y small bites que elevan el imaginario del local y funcionan como gancho visual directo.",
      items: [
        {
          name: "Velour Martini",
          category: "Signature",
          description: "Gin delicado, vermut seco, pera blanca y un acabado limpio servido en copa de perfil largo.",
          price: "16 EUR",
          image:
            "https://images.unsplash.com/photo-1514362545857-3bc16c4c7d1b?auto=format&fit=crop&w=1200&q=80",
          note: "El clásico de la casa",
          tags: ["Crystal", "Cold serve", "House icon"]
        },
        {
          name: "Black sesame sour",
          category: "Twist",
          description: "Textura cremosa, sésamo negro y cítrico suave con un acabado oscuro muy fotogénico.",
          price: "15 EUR",
          image:
            "https://images.unsplash.com/photo-1504674900247-0877df9cc836?auto=format&fit=crop&w=1200&q=80",
          note: "Favorito de noche",
          tags: ["Textural", "Night menu", "Minimal garnish"]
        },
        {
          name: "Caviar brioche bite",
          category: "Pairing",
          description: "Bocado salino para acompañar la primera ronda y reforzar el ticket premium.",
          price: "13 EUR",
          image:
            "https://images.unsplash.com/photo-1540189549336-e6e99c3679fe?auto=format&fit=crop&w=1200&q=80",
          note: "Perfecto para booth service",
          tags: ["Small bite", "Pairing", "Luxury touch"]
        }
      ]
    },
    menu: {
      heading: "Carta de noche",
      body: "La información se ordena para que el visitante entienda rápido cómo reservar, qué esperar y qué tono tiene la experiencia.",
      categories: [
        {
          eyebrow: "Early night",
          title: "Aperitivo y entrada",
          summary: "Opciones más ligeras para primera hora y encuentros de after dinner.",
          items: [
            { name: "French 75 velvet", detail: "Burbuja seca, limón fino y textura elegante.", price: "14 EUR" },
            { name: "Cold sake spritz", detail: "Perfil más limpio con notas de pera y soda.", price: "13 EUR" },
            { name: "Ostra con granizado de vodka", detail: "Servicio de una pieza muy fotogénica.", price: "8 EUR" }
          ]
        },
        {
          eyebrow: "After dark",
          title: "House cocktails",
          summary: "Recetas propias para la franja fuerte de la noche, con mayor peso visual y aromático.",
          items: [
            { name: "Noir Manhattan", detail: "Rye, amaro oscuro y cereza amarga.", price: "16 EUR" },
            { name: "Blue fig gimlet", detail: "Ginebra, higo y lima con perfil seco.", price: "15 EUR" },
            { name: "Cacao Negroni", detail: "Twist amargo con cacao tostado.", price: "16 EUR" }
          ]
        },
        {
          eyebrow: "Late menu",
          title: "Bites y reserves",
          summary: "Piezas cortas y formatos de grupo para últimas horas y reservas de booth.",
          items: [
            { name: "Jamón ibérico board", detail: "Tabla premium con pan crujiente y aceite.", price: "28 EUR" },
            { name: "Booth pairing set", detail: "Cuatro cócteles de firma y seis bites seleccionados.", price: "76 EUR" },
            { name: "Zero proof dark fizz", detail: "Opción sin alcohol con especias frías y soda.", price: "10 EUR" }
          ]
        }
      ]
    },
    experience: {
      eyebrow: "Nightlife",
      title: "Todo el recorrido sugiere exclusividad sin caer en artificio.",
      body:
        "La sección de atmósfera trabaja sobre música, luz y servicio para presentar una noche sofisticada, fotogénica y creíble para un cliente real del vertical.",
      image:
        "https://images.unsplash.com/photo-1510812431401-41d2bd2722f3?auto=format&fit=crop&w=1600&q=80",
      highlights: [
        { label: "Luz", value: "Midnight blue" },
        { label: "Música", value: "Selectors & jazz house" },
        { label: "Reserva", value: "Booth / barra" },
        { label: "Dress code", value: "Smart evening" }
      ],
      moments: [
        { title: "First pour", body: "La web anticipa la primera copa como ritual de entrada al mundo del local." },
        { title: "Prime hour", body: "Se sugiere densidad social sin caer en el caos visual de un club." },
        { title: "Late exit", body: "El último tramo mantiene deseo y orden para reservas futuras o eventos privados." }
      ]
    },
    gallery: {
      heading: "Night frames",
      body: "Un collage oscuro y pulido donde la bebida, la textura y la luz construyen la marca.",
      items: [
        {
          title: "House pour",
          caption: "El ritual de barra se presenta como parte central de la experiencia.",
          image: "https://images.unsplash.com/photo-1514362545857-3bc16c4c7d1b?auto=format&fit=crop&w=1400&q=80",
          span: "lg:col-span-6"
        },
        {
          title: "Velvet booth",
          caption: "Booths bajos, luz controlada y separación suficiente para conversaciones largas.",
          image: "https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?auto=format&fit=crop&w=1400&q=80",
          span: "lg:col-span-6"
        },
        {
          title: "Late menu",
          caption: "Small bites y servicio de mesa para grupos seleccionados.",
          image: "https://images.unsplash.com/photo-1540189549336-e6e99c3679fe?auto=format&fit=crop&w=1400&q=80",
          span: "lg:col-span-4"
        },
        {
          title: "Midnight room",
          caption: "La sala se siente exclusiva sin necesidad de artificios de club masivo.",
          image: "https://images.unsplash.com/photo-1514933651103-005eec06c04b?auto=format&fit=crop&w=1400&q=80",
          span: "lg:col-span-8"
        }
      ]
    },
    reservation: {
      heading: "Reservas de barra y booth",
      body: "La conversión se centra en pocas plazas, timing claro y posibilidad de eventos privados o guest shifts.",
      chips: ["Booths limitados", "Guest bartenders", "Bottle service", "Late bookings"],
      events: [
        { title: "Guest shift series", meta: "Un martes al mes", detail: "Invitados internacionales con menú corto de noche." },
        { title: "Private after dark", meta: "Bajo solicitud", detail: "Formato para marcas, listening sessions y small press dinners." }
      ],
      summary: [
        { label: "Direccion", value: "Calle Barquillo 18, Madrid" },
        { label: "Telefono", value: "+34 912 660 715" },
        { label: "Correo", value: "book@velourafterdark.com" }
      ],
      hours: [
        { day: "Martes - Jueves", value: "19:00 - 02:00" },
        { day: "Viernes - Sabado", value: "19:00 - 03:00" },
        { day: "Domingo - Lunes", value: "Cerrado" }
      ],
      address: "Calle Barquillo 18, Madrid",
      phone: "+34 912 660 715",
      email: "book@velourafterdark.com",
      ctaLabel: "Reservar booth",
      secondaryCta: "Solicitar evento nocturno",
      note: "La reserva anticipada garantiza booth y acceso prioritario a cambios de guest shift.",
      socials: [
        { label: "Instagram", href: "#" },
        { label: "Spotify", href: "#" },
        { label: "WhatsApp", href: "#" }
      ]
    },
    testimonials: {
      heading: "Social proof curado",
      body: "Pocos testimonios para reforzar el tono de exclusividad y no banalizar la marca.",
      items: [
        { quote: "Se siente nocturno y premium sin un solo recurso vulgar.", author: "Alejandra Soler", role: "Creative producer" },
        { quote: "La reserva de booths y la narrativa visual están especialmente bien resueltas.", author: "Diego Vives", role: "Hospitality consultant" },
        { quote: "Tiene esa tensión visual de marca seria, no de club improvisado.", author: "Clara Tello", role: "Cliente frecuente" }
      ]
    },
    footer: {
      tagline: "Cocktail bar nocturno con alta deseabilidad visual, reservas filtradas y tono premium real.",
      links: [
        { label: "Cocktail list", href: "#menu" },
        { label: "Booths", href: "#reservation" },
        { label: "Visual story", href: "#gallery" },
        { label: "Pedir algo similar", href: "/quote?demo=cocktail-bar-nocturno-sofisticado" }
      ]
    }
  }),
  createHospitalityDemo({
    slug: "rooftop-bar-moderno-premium",
    demoTitle: "Web Rooftop Bar Moderno Premium",
    demoDescription:
      "Demo aspiracional para rooftop bar con skyline, sunset mood, reservas de terraza, eventos privados y storytelling espacioso.",
    model: {
      id: "model-altura-26",
      name: "Altura 26",
      slug: "altura-26",
      subtitle: "Rooftop bar contemporáneo con aire, skyline y una sensación aspiracional muy controlada.",
      description:
        "Una dirección pensada para rooftops premium que deben vender atardecer, vistas, coctelería y bookings de grupo desde la primera pantalla.",
      visualStyle: "Sunset stone skyline",
      thumbnailImage:
        "https://images.unsplash.com/photo-1504674900247-0877df9cc836?auto=format&fit=crop&w=1600&q=80",
      coverImage:
        "https://images.unsplash.com/photo-1504674900247-0877df9cc836?auto=format&fit=crop&w=1600&q=80",
      features: ["Hero panorámico", "Sunset bookings", "Skyline story", "Eventos privados"],
      ctaLabel: "Ver demo"
    },
    pageMeta: {
      businessName: "Altura 26",
      sector: "Rooftop bar moderno",
      styleVariant: "Sunset stone skyline",
      tagline: "Una demo que vende vistas, aire y exclusividad con mucho más criterio que un template estándar.",
      intro:
        "Altura 26 presenta un rooftop bar aspiracional con composición espaciosa, fondos luminosos y una estructura de conversión pensada para atardeceres, cenas y eventos privados.",
      heroImage:
        "https://images.unsplash.com/photo-1504674900247-0877df9cc836?auto=format&fit=crop&w=1600&q=80",
      primaryCta: "Reservar sunset table",
      secondaryCta: "Ver sesiones"
    },
    navigation: defaultNavigation,
    style: {
      id: "rooftop",
      palette: {
        page: "#f3efe8",
        pageSoft: "#ebe4da",
        surface: "rgba(255, 251, 246, 0.82)",
        surfaceSoft: "rgba(247, 239, 228, 0.76)",
        line: "rgba(103, 88, 72, 0.15)",
        lineStrong: "rgba(103, 88, 72, 0.25)",
        text: "#1f1b18",
        muted: "rgba(31, 27, 24, 0.72)",
        accent: "#d18459",
        accentSoft: "rgba(209, 132, 89, 0.16)",
        accentStrong: "#eaab7f",
        accentAlt: "#7f98a7",
        buttonText: "#fff9f3"
      },
      displayFont: "\"Canela\", \"Baskerville\", serif",
      bodyFont: "\"Avenir Next\", \"Suisse Intl\", sans-serif"
    },
    hero: {
      eyebrow: "Altura 26 / Rooftop / Sunset skyline",
      title: "El mejor rooftop no vende solo vistas. Vende deseo de estar arriba.",
      statement:
        "La demo utiliza una composición más abierta, con mayor respiración visual y piezas de información compactas que dejan que la imagen y la sensación de altura hagan el trabajo pesado.",
      description:
        "El tono es luminoso, aspiracional y calmado, con CTAs claros para reservas de terraza, brunch tardío, sunset cocktails y eventos privados.",
      badges: ["Skyline views", "Sunset DJ", "Private terrace", "Golden hour menu"],
      stats: [
        { label: "Altura", value: "26ª planta" },
        { label: "Mejor hora", value: "20:15" },
        { label: "Capacidad", value: "96 pax" }
      ],
      primaryImage:
        "https://images.unsplash.com/photo-1504674900247-0877df9cc836?auto=format&fit=crop&w=1600&q=80",
      secondaryImage:
        "https://images.unsplash.com/photo-1509042239860-f550ce710b93?auto=format&fit=crop&w=1400&q=80",
      tertiaryImage:
        "https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?auto=format&fit=crop&w=1400&q=80",
      bookingCard: {
        label: "Sunset window",
        title: "Las mesas más solicitadas se abren cada semana.",
        body: "La información crítica aparece pronto: vistas, timing y modalidad de reserva sin saturar la parte superior.",
        notes: ["Mesa terraza", "Zona lounge", "Eventos de marca"]
      }
    },
    identity: {
      eyebrow: "Altura",
      title: "Un rooftop para llegar con calma y quedarse más de lo previsto.",
      body:
        "Altura 26 se presenta como un sky bar contemporáneo donde terraza, skyline y sesión suave construyen una experiencia exclusiva y relajada. La identidad trabaja desde el aire y la amplitud, no desde el exceso decorativo.",
      image:
        "https://images.unsplash.com/photo-1509042239860-f550ce710b93?auto=format&fit=crop&w=1400&q=80",
      differentiators: [
        "Composición espaciosa con sensación real de altura.",
        "Sunset bookings priorizadas como motor de conversión.",
        "Programación lifestyle sin contaminar la estética premium.",
        "Bloques de evento privado listos para marcas y celebraciones."
      ],
      quote: {
        body: "Queríamos que la web sonara a brisa, ciudad al fondo y primera copa antes del anochecer.",
        name: "Álvaro Serra",
        role: "General manager"
      }
    },
    signatures: {
      heading: "Sunset signatures",
      body: "Platos y mezclas diseñados para vender momento, luz y ticket medio desde un primer vistazo.",
      items: [
        {
          name: "Citrus skyline spritz",
          category: "Sunset",
          description: "Burbuja seca, cítricos blancos y amaro ligero para la primera ronda en terraza.",
          price: "14 EUR",
          image:
            "https://images.unsplash.com/photo-1514362545857-3bc16c4c7d1b?auto=format&fit=crop&w=1200&q=80",
          note: "Perfect serve de golden hour",
          tags: ["Skyline", "Spritz", "Light mood"]
        },
        {
          name: "Tuna crudo tostada",
          category: "Kitchen",
          description: "Pieza fresca, limpia y muy visual para compartir con vistas a la ciudad.",
          price: "19 EUR",
          image:
            "https://images.unsplash.com/photo-1544025162-d76694265947?auto=format&fit=crop&w=1200&q=80",
          note: "Recomendado para terraza",
          tags: ["Fresh", "Share", "Premium"]
        },
        {
          name: "Stone peach pavlova",
          category: "Dessert",
          description: "Final ligero con fruta de hueso, crema aireada y un acabado limpio.",
          price: "12 EUR",
          image:
            "https://images.unsplash.com/photo-1488477181946-6428a0291777?auto=format&fit=crop&w=1200&q=80",
          note: "Ideal para brunch tardío",
          tags: ["Airy", "Seasonal", "Soft finish"]
        }
      ]
    },
    menu: {
      heading: "Sky menu",
      body: "Carta clara, visual y ligera para que el usuario entienda rápido qué reservar y en qué momento del día encaja el espacio.",
      categories: [
        {
          eyebrow: "Golden hour",
          title: "Cócteles de terraza",
          summary: "Mezclas pensadas para la franja más aspiracional del local.",
          items: [
            { name: "Apricot highball", detail: "Perfil fresco y seco para empezar la tarde.", price: "13 EUR" },
            { name: "White vermouth tonic", detail: "Más ligero, botánico y muy fácil de repetir.", price: "12 EUR" },
            { name: "Sunset paloma", detail: "Tequila suave, pomelo rosa y sal cítrica.", price: "14 EUR" }
          ]
        },
        {
          eyebrow: "Lounge kitchen",
          title: "Platos de compartir",
          summary: "Piezas cortas y visuales que acompañan terraza, sesión y conversación.",
          items: [
            { name: "Brioche de bogavante", detail: "Mantequilla, cítrico y hierba fresca.", price: "18 EUR" },
            { name: "Tacos de lubina y lima", detail: "Lectura fresca y ligera para primeras rondas.", price: "16 EUR" },
            { name: "Coliflor dorada con tahini", detail: "Opción vegetal con muy buena presencia en mesa.", price: "14 EUR" }
          ]
        },
        {
          eyebrow: "Late skyline",
          title: "Sesiones y groups",
          summary: "Formatos para reservas más largas, celebraciones y pequeñas marcas.",
          items: [
            { name: "Table set para 4", detail: "Cócteles de bienvenida y selección de platos al centro.", price: "94 EUR" },
            { name: "Bottle & bites", detail: "Servicio de mesa para zona lounge.", price: "140 EUR" },
            { name: "Brunch rooftop", detail: "Formato de fin de semana con reserva anticipada.", price: "29 EUR" }
          ]
        }
      ]
    },
    experience: {
      eyebrow: "Skyline story",
      title: "La atmósfera depende tanto de la vista como del ritmo con el que se presenta.",
      body:
        "La sección combina atardecer, sesión suave, materiales claros y una lectura espaciosa para reforzar exclusividad sin necesidad de efectos visuales pesados.",
      image:
        "https://images.unsplash.com/photo-1504674900247-0877df9cc836?auto=format&fit=crop&w=1600&q=80",
      highlights: [
        { label: "Mood", value: "Sunset lounge" },
        { label: "Privados", value: "Sí" },
        { label: "Terraza", value: "Panorámica" },
        { label: "Dress", value: "Smart casual" }
      ],
      moments: [
        { title: "Golden hour arrival", body: "Las primeras capturas visuales están pensadas para convertir sin necesidad de demasiado copy." },
        { title: "Skyline dinner", body: "La noche se plantea como extensión natural del sunset, no como un cambio brusco de identidad." },
        { title: "Private terrace", body: "Eventos privados y celebraciones encuentran hueco sin parecer una nota secundaria." }
      ]
    },
    gallery: {
      heading: "Open air collage",
      body: "Vistas, detalle de mesa, sesiones y servicio construyen un relato premium y aspiracional.",
      items: [
        {
          title: "Panoramic table",
          caption: "Una mesa bien resuelta vende tanto como la propia skyline.",
          image: "https://images.unsplash.com/photo-1504674900247-0877df9cc836?auto=format&fit=crop&w=1400&q=80",
          span: "lg:col-span-8"
        },
        {
          title: "Lounge corner",
          caption: "Zona baja para reservas suaves y groups.",
          image: "https://images.unsplash.com/photo-1509042239860-f550ce710b93?auto=format&fit=crop&w=1400&q=80",
          span: "lg:col-span-4"
        },
        {
          title: "Skyline serve",
          caption: "La bebida se integra como símbolo de momento y no solo como producto.",
          image: "https://images.unsplash.com/photo-1514362545857-3bc16c4c7d1b?auto=format&fit=crop&w=1400&q=80",
          span: "lg:col-span-5"
        },
        {
          title: "Sunset deck",
          caption: "El espacio se presenta como destino para ciudad, marca y celebración.",
          image: "https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?auto=format&fit=crop&w=1400&q=80",
          span: "lg:col-span-7"
        }
      ]
    },
    reservation: {
      heading: "Bookings de terraza",
      body: "Reservas claras para mesa sunset, zona lounge, brunch de fin de semana y eventos privados.",
      chips: ["Sunset tables", "Rooftop brunch", "Private terrace", "Brand events"],
      events: [
        { title: "Sunset sessions", meta: "Viernes y sábado", detail: "Selectors suaves y servicio extendido en golden hour." },
        { title: "Private rooftop format", meta: "Bajo consulta", detail: "Presentaciones de marca, cenas privadas y celebraciones con skyline." }
      ],
      summary: [
        { label: "Direccion", value: "Gran Via 92, Madrid" },
        { label: "Telefono", value: "+34 919 200 426" },
        { label: "Correo", value: "hello@altura26.com" }
      ],
      hours: [
        { day: "Lunes - Jueves", value: "18:00 - 00:30" },
        { day: "Viernes", value: "18:00 - 02:00" },
        { day: "Sabado", value: "13:00 - 02:00" },
        { day: "Domingo", value: "13:00 - 23:00" }
      ],
      address: "Gran Via 92, Madrid",
      phone: "+34 919 200 426",
      email: "hello@altura26.com",
      ctaLabel: "Reservar sunset",
      secondaryCta: "Solicitar rooftop privado",
      note: "La disponibilidad de sunset cambia por clima y aforo; el CTA prioriza las franjas más rentables.",
      socials: [
        { label: "Instagram", href: "#" },
        { label: "Maps", href: "#" },
        { label: "WhatsApp", href: "#" }
      ]
    },
    testimonials: {
      heading: "Percepción premium",
      body: "Prueba social breve para reforzar exclusividad, vistas y facilidad de reserva.",
      items: [
        { quote: "Parece un rooftop real listo para venderse mañana mismo.", author: "Belén Roca", role: "Creative strategist" },
        { quote: "La sensación de aire y skyline está muy bien conseguida también en móvil.", author: "Aitor Monge", role: "Growth lead" },
        { quote: "Transmite más valor que la mayoría de templates del sector.", author: "Marta Vidal", role: "Brand manager" }
      ]
    },
    footer: {
      tagline: "Rooftop bar aspiracional con composición abierta, sunset bookings y conversión premium.",
      links: [
        { label: "Sky menu", href: "#menu" },
        { label: "Bookings", href: "#reservation" },
        { label: "Visual story", href: "#gallery" },
        { label: "Pedir algo similar", href: "/quote?demo=rooftop-bar-moderno-premium" }
      ]
    }
  }),
  createHospitalityDemo({
    slug: "sports-bar-premium-experience",
    demoTitle: "Web Sports Bar Premium Experience",
    demoDescription:
      "Demo para sports bar premium con energía alta controlada, bloques de eventos, pantallas, grupos y reservas matchday sin estética deportiva barata.",
    model: {
      id: "model-northline-social-club",
      name: "Northline Social Club",
      slug: "northline-social-club",
      subtitle: "Sports bar premium donde el directo, la comida y la reserva de grupos se sienten sofisticados.",
      description:
        "Pensado para sports bars de nuevo nivel, con diseño sólido, modularidad alta y una jerarquía clara para calendario de partidos, eventos y hospitality.",
      visualStyle: "Monochrome brass live match",
      thumbnailImage:
        "https://images.unsplash.com/photo-1543353071-873f17a7a088?auto=format&fit=crop&w=1600&q=80",
      coverImage:
        "https://images.unsplash.com/photo-1543353071-873f17a7a088?auto=format&fit=crop&w=1600&q=80",
      features: ["Game hub", "Reservas de grupo", "Pantallas premium", "Corporate nights"],
      ctaLabel: "Ver demo"
    },
    pageMeta: {
      businessName: "Northline Social Club",
      sector: "Sports bar premium",
      styleVariant: "Monochrome brass live match",
      tagline: "Un sports bar puede ser energético, elegante y comercialmente muy eficaz a la vez.",
      intro:
        "Northline Social Club replantea el sports bar con una dirección visual más limpia, modular y adulta, preparada para calendario, grupos, brunch de partido y corporate watch parties.",
      heroImage:
        "https://images.unsplash.com/photo-1543353071-873f17a7a088?auto=format&fit=crop&w=1600&q=80",
      primaryCta: "Reservar match table",
      secondaryCta: "Ver próximos eventos"
    },
    navigation: defaultNavigation,
    style: {
      id: "sports",
      palette: {
        page: "#0f1318",
        pageSoft: "#151d24",
        surface: "rgba(20, 26, 34, 0.84)",
        surfaceSoft: "rgba(31, 39, 50, 0.74)",
        line: "rgba(230, 232, 236, 0.12)",
        lineStrong: "rgba(230, 232, 236, 0.22)",
        text: "#f4f5f7",
        muted: "rgba(244, 245, 247, 0.72)",
        accent: "#c39b5c",
        accentSoft: "rgba(195, 155, 92, 0.14)",
        accentStrong: "#e2bf83",
        accentAlt: "#4a6374",
        buttonText: "#10151b"
      },
      displayFont: "\"Avenir Next Condensed\", \"Arial Narrow\", sans-serif",
      bodyFont: "\"Avenir Next\", \"Inter\", sans-serif"
    },
    hero: {
      eyebrow: "Northline Social Club / Castellana / Live match house",
      title: "Energía alta, diseño controlado y reservas pensadas para vivir el partido bien.",
      statement:
        "La demo convierte un sports bar en una experiencia premium: agenda de partidos, grupos, gastronomía y pantallas tratadas con jerarquía visual adulta.",
      description:
        "Se evita cualquier estética deportiva barata. Todo apunta a hospitalidad, evento social y reserva rentable, tanto en desktop como en móvil.",
      badges: ["4K screens", "Group booths", "Corporate watch", "Game brunch"],
      stats: [
        { label: "Pantallas", value: "18" },
        { label: "Booths", value: "10" },
        { label: "Partidos top", value: "Cada semana" }
      ],
      primaryImage:
        "https://images.unsplash.com/photo-1543353071-873f17a7a088?auto=format&fit=crop&w=1600&q=80",
      secondaryImage:
        "https://images.unsplash.com/photo-1514933651103-005eec06c04b?auto=format&fit=crop&w=1400&q=80",
      tertiaryImage:
        "https://images.unsplash.com/photo-1552566626-52f8b828add9?auto=format&fit=crop&w=1400&q=80",
      bookingCard: {
        label: "Next big game",
        title: "Champions night con booths reservables y kitchen abierta hasta tarde.",
        body: "El hero prioriza reservas, agenda y aforo para grupos antes de que el usuario tenga que buscar nada.",
        notes: ["Booths 4-10", "Corporate tables", "Audio sync"]
      }
    },
    identity: {
      eyebrow: "Formato",
      title: "Más hospitality que estadio, más club social que bar temático.",
      body:
        "Northline se plantea como un sports bar premium donde la retransmisión se integra con un servicio de sala bien resuelto, cocina sólida y opciones reales para grupos, cumpleaños y empresa.",
      image:
        "https://images.unsplash.com/photo-1552566626-52f8b828add9?auto=format&fit=crop&w=1400&q=80",
      differentiators: [
        "Jerarquía visual clara para calendario, reservas y eventos.",
        "Estética sobria con acentos metálicos, sin clichés deportivos.",
        "Layout robusto para pantallas, brunch de partido y corporate hospitality.",
        "Móvil resuelto para reservas rápidas antes de un encuentro."
      ],
      quote: {
        body: "Queríamos un lugar para ver el partido muy bien, pero también para querer quedarse después.",
        name: "Adrián Peña",
        role: "Operations director"
      }
    },
    signatures: {
      heading: "Matchday favourites",
      body: "Comida y bebida pensadas para groups, visuales limpios y un ticket medio más alto que el sports bar convencional.",
      items: [
        {
          name: "Dry aged smash duo",
          category: "Kitchen",
          description: "Burger doble con queso madurado, cebolla planchada y salsa club propia.",
          price: "18 EUR",
          image:
            "https://images.unsplash.com/photo-1568901346375-23c9450c58cd?auto=format&fit=crop&w=1200&q=80",
          note: "Best seller de partido",
          tags: ["Matchday", "Premium comfort", "Club sauce"]
        },
        {
          name: "Crispy chicken board",
          category: "Share",
          description: "Formato para mesa de cuatro con dips bien presentados y acabado seco y crujiente.",
          price: "24 EUR",
          image:
            "https://images.unsplash.com/photo-1562967916-eb82221dfb92?auto=format&fit=crop&w=1200&q=80",
          note: "Ideal para group table",
          tags: ["Share", "Game night", "High repeat"]
        },
        {
          name: "Northline lager flight",
          category: "Bar",
          description: "Trío de cervezas seleccionadas para acompañar partidos largos y cocina contundente.",
          price: "12 EUR",
          image:
            "https://images.unsplash.com/photo-1510812431401-41d2bd2722f3?auto=format&fit=crop&w=1200&q=80",
          note: "Curated tap selection",
          tags: ["Draft", "Flight", "Game pairing"]
        }
      ]
    },
    menu: {
      heading: "Game menu",
      body: "La estructura prioriza velocidad de escaneo, claridad para grupos y ofertas de evento sin ruido visual.",
      categories: [
        {
          eyebrow: "Fast starters",
          title: "Antes del partido",
          summary: "Bocados fáciles de compartir y servir rápido antes del kickoff.",
          items: [
            { name: "Club nachos premium", detail: "Queso real, pulled beef y pico de gallo fresco.", price: "16 EUR" },
            { name: "Pretzel bites", detail: "Con mostaza antigua y queso caliente.", price: "10 EUR" },
            { name: "Crab toasts", detail: "Versión elevada para mesas VIP.", price: "15 EUR" }
          ]
        },
        {
          eyebrow: "Main screen",
          title: "Core kitchen",
          summary: "Platos consistentes, fáciles de repetir y pensados para consumo en grupo.",
          items: [
            { name: "Steak sandwich club", detail: "Pan tostado, chimichurri suave y patatas finas.", price: "19 EUR" },
            { name: "Loaded potato skillet", detail: "Patata crujiente con cheddar y bacon ahumado.", price: "14 EUR" },
            { name: "Grilled salmon bowl", detail: "Opción más ligera para almuerzos o corporate tables.", price: "21 EUR" }
          ]
        },
        {
          eyebrow: "Events",
          title: "Formato grupo",
          summary: "Sets cerrados para cumpleaños, empresa y grandes citas deportivas.",
          items: [
            { name: "Booth package", detail: "Mesa reservada, welcome round y surtido para compartir.", price: "96 EUR" },
            { name: "Corporate watch night", detail: "Formato para empresa con servicio dedicado.", price: "A medida" },
            { name: "Sunday brunch & game", detail: "Reserva temprana con menú brunch de partido.", price: "29 EUR" }
          ]
        }
      ]
    },
    experience: {
      eyebrow: "Live match",
      title: "La experiencia se vende desde la visibilidad, el sonido y la reserva correcta.",
      body:
        "El bloque de atmósfera presenta Northline como una casa de partido premium, preparada para encuentros grandes, grupos y hospitalidad corporativa sin perder estilo.",
      image:
        "https://images.unsplash.com/photo-1543353071-873f17a7a088?auto=format&fit=crop&w=1600&q=80",
      highlights: [
        { label: "Audio", value: "Sync premium" },
        { label: "Groups", value: "2-24 pax" },
        { label: "Corporate", value: "Sí" },
        { label: "Match brunch", value: "Weekend" }
      ],
      moments: [
        { title: "Kickoff ready", body: "La información de partido y reserva se detecta al instante." },
        { title: "Half-time service", body: "Cocina y barra trabajan para mantener ritmo y ticket medio." },
        { title: "Post-game social", body: "El local se siente apto también para quedarse después del resultado." }
      ]
    },
    gallery: {
      heading: "Live room story",
      body: "Pantallas, booths, cocina y grupos construyen una historia más premium del vertical sports bar.",
      items: [
        {
          title: "Main screen room",
          caption: "Se prioriza visibilidad sin sacrificar sensación de club.",
          image: "https://images.unsplash.com/photo-1543353071-873f17a7a088?auto=format&fit=crop&w=1400&q=80",
          span: "lg:col-span-7"
        },
        {
          title: "Booth setup",
          caption: "Reservas claras para grupos y celebraciones.",
          image: "https://images.unsplash.com/photo-1552566626-52f8b828add9?auto=format&fit=crop&w=1400&q=80",
          span: "lg:col-span-5"
        },
        {
          title: "Game kitchen",
          caption: "Comida robusta y bien resuelta para alto volumen sin perder tono premium.",
          image: "https://images.unsplash.com/photo-1568901346375-23c9450c58cd?auto=format&fit=crop&w=1400&q=80",
          span: "lg:col-span-5"
        },
        {
          title: "Club bar",
          caption: "La barra sigue siendo parte del plan antes y después del partido.",
          image: "https://images.unsplash.com/photo-1514933651103-005eec06c04b?auto=format&fit=crop&w=1400&q=80",
          span: "lg:col-span-7"
        }
      ]
    },
    reservation: {
      heading: "Partidos, grupos y corporate tables",
      body: "Un bloque de conversión muy claro para grandes citas deportivas, brunches y reservas de empresa.",
      chips: ["Match tables", "Booths", "Corporate watch", "Sunday brunch"],
      events: [
        { title: "Champions premium nights", meta: "Midweek", detail: "Audio completo, booths de grupo y kitchen extendida." },
        { title: "Formula & fight weekends", meta: "Sábados y domingos", detail: "Programación especial con brunch y reservas anticipadas." }
      ],
      summary: [
        { label: "Direccion", value: "Paseo de la Castellana 118, Madrid" },
        { label: "Telefono", value: "+34 910 112 909" },
        { label: "Correo", value: "reservas@northlinesocialclub.com" }
      ],
      hours: [
        { day: "Lunes - Jueves", value: "17:00 - 00:30" },
        { day: "Viernes", value: "17:00 - 01:30" },
        { day: "Sabado", value: "13:00 - 01:30" },
        { day: "Domingo", value: "13:00 - 23:30" }
      ],
      address: "Paseo de la Castellana 118, Madrid",
      phone: "+34 910 112 909",
      email: "reservas@northlinesocialclub.com",
      ctaLabel: "Reservar partido",
      secondaryCta: "Solicitar mesa corporate",
      note: "Las citas grandes se abren con antelación y el sistema prioriza reservas de grupo y booths premium.",
      socials: [
        { label: "Instagram", href: "#" },
        { label: "WhatsApp", href: "#" },
        { label: "Maps", href: "#" }
      ]
    },
    testimonials: {
      heading: "Reviews con criterio",
      body: "Opiniones que refuerzan experiencia, servicio y claridad de reservas, no solo entusiasmo deportivo.",
      items: [
        { quote: "Consigue energía de partido sin caer en estética deportiva barata.", author: "Hugo León", role: "Growth partner" },
        { quote: "Muy bien resuelta la parte de grupos y corporate tables.", author: "María Egea", role: "People & culture lead" },
        { quote: "Se siente como hospitality premium alrededor del directo.", author: "Sergio Blasco", role: "Cliente habitual" }
      ]
    },
    footer: {
      tagline: "Sports bar premium con jerarquía clara, agenda robusta y reservas rentables para grupos.",
      links: [
        { label: "Game menu", href: "#menu" },
        { label: "Próximos eventos", href: "#reservation" },
        { label: "Visual story", href: "#gallery" },
        { label: "Pedir algo similar", href: "/quote?demo=sports-bar-premium-experience" }
      ]
    }
  }),
  createHospitalityDemo({
    slug: "cafeteria-brunch-sofisticada",
    demoTitle: "Web Cafeteria Brunch Sofisticada",
    demoDescription:
      "Demo premium para cafetería y brunch con tono claro, pulido, lifestyle, reservas suaves y una marca fresca pero vendible.",
    model: {
      id: "model-luma-atelier-cafe",
      name: "Luma Atelier Cafe",
      slug: "luma-atelier-cafe",
      subtitle: "Cafe y brunch con luz natural, marca pulida y una experiencia lifestyle claramente premium.",
      description:
        "Pensada para cafeterías sofisticadas, spaces de brunch y marcas de hospitality diurna que necesitan proyectar gusto, ritmo y reserva ligera.",
      visualStyle: "Soft editorial daylight",
      thumbnailImage:
        "https://images.unsplash.com/photo-1509042239860-f550ce710b93?auto=format&fit=crop&w=1600&q=80",
      coverImage:
        "https://images.unsplash.com/photo-1509042239860-f550ce710b93?auto=format&fit=crop&w=1600&q=80",
      features: ["Hero claro", "Brunch signatures", "Daylight gallery", "Takeover bookings"],
      ctaLabel: "Ver demo"
    },
    pageMeta: {
      businessName: "Luma Atelier Cafe",
      sector: "Cafeteria y brunch sofisticada",
      styleVariant: "Soft editorial daylight",
      tagline: "Una demo luminosa, pulida y lifestyle para vender brunch, café y pequeñas reuniones con mucha más intención.",
      intro:
        "Luma Atelier Cafe plantea una cafetería premium con lenguaje claro, fotografía diurna, ritmo editorial suave y foco en brunch, takeovers y reservas de mesa.",
      heroImage:
        "https://images.unsplash.com/photo-1509042239860-f550ce710b93?auto=format&fit=crop&w=1600&q=80",
      primaryCta: "Reservar brunch",
      secondaryCta: "Ver specials"
    },
    navigation: defaultNavigation,
    style: {
      id: "cafe",
      palette: {
        page: "#fbf7f1",
        pageSoft: "#f3ece2",
        surface: "rgba(255, 250, 244, 0.82)",
        surfaceSoft: "rgba(249, 241, 231, 0.8)",
        line: "rgba(104, 89, 70, 0.14)",
        lineStrong: "rgba(104, 89, 70, 0.24)",
        text: "#1d1a16",
        muted: "rgba(29, 26, 22, 0.7)",
        accent: "#bc8d63",
        accentSoft: "rgba(188, 141, 99, 0.16)",
        accentStrong: "#d8a77f",
        accentAlt: "#8ca39c",
        buttonText: "#fffaf3"
      },
      displayFont: "\"Libre Baskerville\", \"Baskerville\", serif",
      bodyFont: "\"Avenir Next\", \"Suisse Intl\", sans-serif"
    },
    hero: {
      eyebrow: "Luma Atelier Cafe / Chamberi / Daylight brunch",
      title: "Una cafetería premium debe sentirse fresca, cuidada y lista para reservar desde móvil.",
      statement:
        "La composición apuesta por claridad, luz y detalle de marca para posicionar el local en un territorio más lifestyle que cafetería genérica.",
      description:
        "El recorrido comercial mezcla brunch, café de especialidad, eventos de mañana y una galería diurna muy controlada para elevar percepción.",
      badges: ["Specialty coffee", "All-day brunch", "Creative mornings", "Petite events"],
      stats: [
        { label: "Cafés al día", value: "230" },
        { label: "Brunch tables", value: "34" },
        { label: "Pastry hour", value: "08:00" }
      ],
      primaryImage:
        "https://images.unsplash.com/photo-1509042239860-f550ce710b93?auto=format&fit=crop&w=1600&q=80",
      secondaryImage:
        "https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?auto=format&fit=crop&w=1400&q=80",
      tertiaryImage:
        "https://images.unsplash.com/photo-1521017432531-fbd92d768814?auto=format&fit=crop&w=1400&q=80",
      bookingCard: {
        label: "Morning window",
        title: "Brunch seats, pastry hour y bookings para workshops de mañana.",
        body: "El CTA aparece muy pronto para captar intención en móvil sin restar frescura al diseño.",
        notes: ["Walk-ins suaves", "Mesa para 2-6", "Eventos diurnos"]
      }
    },
    identity: {
      eyebrow: "Marca",
      title: "Café de especialidad, brunch delicado y una marca que se siente vivida.",
      body:
        "Luma se posiciona como un espacio de mañana con alto cuidado visual, producto reconocible y un tono lifestyle maduro. La identidad se centra en experiencia, no en relleno descriptivo.",
      image:
        "https://images.unsplash.com/photo-1521017432531-fbd92d768814?auto=format&fit=crop&w=1400&q=80",
      differentiators: [
        "Paleta clara con contraste suficiente y nada blandengue.",
        "Brunch y specialty coffee presentados con sensibilidad editorial.",
        "Sección de eventos diurnos útil para workshops y brand mornings.",
        "Móvil muy trabajado para reservas rápidas y navegación táctil."
      ],
      quote: {
        body: "Queríamos una web que oliera a café recién molido y a luz de las once de la mañana.",
        name: "Julia Fresneda",
        role: "Founder"
      }
    },
    signatures: {
      heading: "Day signatures",
      body: "Piezas cortas que venden sabor, luz y un ticket medio más alto sin volver la web repetitiva.",
      items: [
        {
          name: "Citrus ricotta toast",
          category: "Brunch",
          description: "Pan de masa madre, ricotta batida, cítrico y miel floral con acabado muy limpio.",
          price: "13 EUR",
          image:
            "https://images.unsplash.com/photo-1525351484163-7529414344d8?auto=format&fit=crop&w=1200&q=80",
          note: "Signature de mañana",
          tags: ["Brunch", "Light", "Fresh plate"]
        },
        {
          name: "Maple shakshuka verde",
          category: "Kitchen",
          description: "Huevos, hierbas y espinaca especiada en una versión más clara y sofisticada.",
          price: "15 EUR",
          image:
            "https://images.unsplash.com/photo-1521017432531-fbd92d768814?auto=format&fit=crop&w=1200&q=80",
          note: "Best seller de brunch",
          tags: ["All day", "Brunch icon", "Lifestyle"]
        },
        {
          name: "Luma latte",
          category: "Coffee",
          description: "Blend de la casa con leche sedosa y una línea visual reconocible en taza.",
          price: "4.8 EUR",
          image:
            "https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?auto=format&fit=crop&w=1200&q=80",
          note: "Roast propio",
          tags: ["Coffee", "House roast", "Daily ritual"]
        }
      ]
    },
    menu: {
      heading: "Brunch y coffee flow",
      body: "Carta ordenada para navegar fácil entre café, cocina ligera, bakery y formatos de evento.",
      categories: [
        {
          eyebrow: "Coffee bar",
          title: "Especialidad y bakery",
          summary: "El primer bloque vende producto diario y fideliza visita recurrente.",
          items: [
            { name: "Flat white house roast", detail: "Blend con perfil achocolatado y dulzor limpio.", price: "3.9 EUR" },
            { name: "Cardamom bun", detail: "Masa suave con especia ligera y glaseado fino.", price: "4.5 EUR" },
            { name: "Banana tahini loaf", detail: "Cake húmedo para desayuno o media tarde.", price: "5.2 EUR" }
          ]
        },
        {
          eyebrow: "Brunch room",
          title: "Platos del día",
          summary: "Opciones reconocibles, bien fotografiables y fáciles de reservar en grupo pequeño.",
          items: [
            { name: "Soft eggs & brown butter", detail: "Huevos suaves, pan tostado y mantequilla avellanada.", price: "12 EUR" },
            { name: "Salmon dill bun", detail: "Bollo tostado, salmón curado y crema de eneldo.", price: "16 EUR" },
            { name: "Granola peach bowl", detail: "Fruta fresca, yogur espeso y crunch casero.", price: "10 EUR" }
          ]
        },
        {
          eyebrow: "Creative mornings",
          title: "Reservas y takeovers",
          summary: "Pequeños formatos para marcas, workshops y desayunos de equipo.",
          items: [
            { name: "Table for six brunch set", detail: "Reserva con selección de platos y bebidas.", price: "98 EUR" },
            { name: "Coffee tasting morning", detail: "Cata guiada para grupos reducidos.", price: "22 EUR" },
            { name: "Brand breakfast", detail: "Formato cerrado para equipos o presentaciones suaves.", price: "A medida" }
          ]
        }
      ]
    },
    experience: {
      eyebrow: "Daylight",
      title: "El ambiente se siente ligero, pero no ligero de valor.",
      body:
        "La dirección visual combina iluminación clara, materiales suaves y una narrativa de mañana cuidada para que la marca se vea fresca, premium y creíble como negocio real.",
      image:
        "https://images.unsplash.com/photo-1509042239860-f550ce710b93?auto=format&fit=crop&w=1600&q=80",
      highlights: [
        { label: "Mood", value: "Soft daylight" },
        { label: "Formato", value: "Brunch all day" },
        { label: "Events", value: "Workshops" },
        { label: "Pet friendly", value: "Sí" }
      ],
      moments: [
        { title: "Morning rush", body: "Se sugiere agilidad para café diario sin perder tono editorial." },
        { title: "Brunch rhythm", body: "La web ayuda a pasar de café rápido a reserva de mesa con naturalidad." },
        { title: "Creative takeovers", body: "Hay espacio para colaboraciones, presentaciones y mornings de marca." }
      ]
    },
    gallery: {
      heading: "Daylight gallery",
      body: "Mesas claras, detalle de producto y escenas de mañana construyen un relato lifestyle muy vendible.",
      items: [
        {
          title: "Coffee moment",
          caption: "El café se trata como objeto de deseo cotidiano.",
          image: "https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?auto=format&fit=crop&w=1400&q=80",
          span: "lg:col-span-4"
        },
        {
          title: "Brunch light",
          caption: "Fotografía brillante, limpia y pensada para percepción premium.",
          image: "https://images.unsplash.com/photo-1521017432531-fbd92d768814?auto=format&fit=crop&w=1400&q=80",
          span: "lg:col-span-8"
        },
        {
          title: "Counter line",
          caption: "La barra y bakery ayudan a hacer creíble la operación diaria del negocio.",
          image: "https://images.unsplash.com/photo-1509042239860-f550ce710b93?auto=format&fit=crop&w=1400&q=80",
          span: "lg:col-span-7"
        },
        {
          title: "Table setting",
          caption: "Un estilo calmado y fotogénico, ajustado a mobile-first sin saturar.",
          image: "https://images.unsplash.com/photo-1525351484163-7529414344d8?auto=format&fit=crop&w=1400&q=80",
          span: "lg:col-span-5"
        }
      ]
    },
    reservation: {
      heading: "Brunch bookings y mornings",
      body: "Conversión ligera pero visible para brunch, tastings y desayunos de marca o equipo.",
      chips: ["Brunch booking", "Coffee tastings", "Workshops", "Brand mornings"],
      events: [
        { title: "Saturday tasting table", meta: "Sábados · 10:00", detail: "Cata de café y pastry flight para grupos de seis a diez." },
        { title: "Creative breakfast", meta: "Bajo consulta", detail: "Espacio reservado para equipos, presentaciones o workshops cortos." }
      ],
      summary: [
        { label: "Direccion", value: "Calle Fernandez de la Hoz 34, Madrid" },
        { label: "Telefono", value: "+34 912 140 887" },
        { label: "Correo", value: "hello@lumaateliercafe.com" }
      ],
      hours: [
        { day: "Lunes - Viernes", value: "08:00 - 18:30" },
        { day: "Sabado", value: "09:00 - 18:30" },
        { day: "Domingo", value: "09:00 - 17:00" }
      ],
      address: "Calle Fernandez de la Hoz 34, Madrid",
      phone: "+34 912 140 887",
      email: "hello@lumaateliercafe.com",
      ctaLabel: "Reservar brunch",
      secondaryCta: "Consultar morning event",
      note: "El CTA principal se sitúa pronto en móvil para captar brunch y grupos pequeños con baja fricción.",
      socials: [
        { label: "Instagram", href: "#" },
        { label: "Pinterest", href: "#" },
        { label: "Maps", href: "#" }
      ]
    },
    testimonials: {
      heading: "Se siente real",
      body: "Pocas voces, suficientes para reforzar tono lifestyle y credibilidad comercial.",
      items: [
        { quote: "Tiene mucha más intención que una web bonita de café. Parece una marca lista para crecer.", author: "Ana Pardo", role: "Brand designer" },
        { quote: "En móvil la reserva y el menú están exactamente donde deben.", author: "Carla Riu", role: "Cliente brunch" },
        { quote: "La mezcla entre claridad, producto y lifestyle está muy conseguida.", author: "Luis Merino", role: "Operator" }
      ]
    },
    footer: {
      tagline: "Cafetería y brunch sofisticada con claridad visual, tono lifestyle y conversión ligera bien resuelta.",
      links: [
        { label: "Brunch", href: "#menu" },
        { label: "Morning events", href: "#reservation" },
        { label: "Gallery", href: "#gallery" },
        { label: "Pedir algo similar", href: "/quote?demo=cafeteria-brunch-sofisticada" }
      ]
    }
  }),
  createHospitalityDemo({
    slug: "wine-bar-tapas-contemporaneo",
    demoTitle: "Web Wine Bar Tapas Contemporaneo",
    demoDescription:
      "Demo premium para wine bar y tapas bar contemporáneo con sofisticación mediterránea, producto curado, reservas íntimas y storytelling refinado.",
    model: {
      id: "model-bodega-nival",
      name: "Bodega Nival",
      slug: "bodega-nival",
      subtitle: "Wine bar contemporáneo con alma mediterránea, luz baja y una narrativa de producto muy cuidada.",
      description:
        "Pensado para wine bars y tapas bars premium que deben vender intimidad, selección, producto y reserva de mesa con una estética madura.",
      visualStyle: "Mediterranean noir cellar",
      thumbnailImage:
        "https://images.unsplash.com/photo-1510812431401-41d2bd2722f3?auto=format&fit=crop&w=1600&q=80",
      coverImage:
        "https://images.unsplash.com/photo-1510812431401-41d2bd2722f3?auto=format&fit=crop&w=1600&q=80",
      features: ["Wine-led hero", "Tapas signatures", "Cellar story", "Intimate bookings"],
      ctaLabel: "Ver demo"
    },
    pageMeta: {
      businessName: "Bodega Nival",
      sector: "Wine bar y tapas contemporaneo",
      styleVariant: "Mediterranean noir cellar",
      tagline: "Producto, vino y atmósfera íntima presentados con una dirección premium real.",
      intro:
        "Bodega Nival mezcla sofisticación mediterránea y tono urbano para construir un wine bar íntimo, refinado y comercialmente listo para reservas, catas y cenas ligeras.",
      heroImage:
        "https://images.unsplash.com/photo-1510812431401-41d2bd2722f3?auto=format&fit=crop&w=1600&q=80",
      primaryCta: "Reservar mesa íntima",
      secondaryCta: "Ver vinos por copa"
    },
    navigation: defaultNavigation,
    style: {
      id: "wine",
      palette: {
        page: "#140f12",
        pageSoft: "#1a1418",
        surface: "rgba(31, 23, 28, 0.82)",
        surfaceSoft: "rgba(48, 34, 40, 0.72)",
        line: "rgba(239, 229, 220, 0.12)",
        lineStrong: "rgba(239, 229, 220, 0.22)",
        text: "#f5ede6",
        muted: "rgba(245, 237, 230, 0.74)",
        accent: "#a56f57",
        accentSoft: "rgba(165, 111, 87, 0.14)",
        accentStrong: "#d2a187",
        accentAlt: "#7d3942",
        buttonText: "#160f0d"
      },
      displayFont: "\"Cormorant Garamond\", \"Garamond\", serif",
      bodyFont: "\"Avenir Next\", \"IBM Plex Sans\", sans-serif"
    },
    hero: {
      eyebrow: "Bodega Nival / Salesas / Contemporary cellar",
      title: "Un wine bar premium debe sugerir intimidad antes de hablar de botellas.",
      statement:
        "La demo trabaja con una paleta oscura, acentos vinosos y una composición más cercana a una casa de producto que a una taberna genérica.",
      description:
        "El recorrido vende selección, tapas contemporáneas, catas pequeñas y reservas íntimas con un tono refinado y mediterráneo.",
      badges: ["200 referencias", "By the glass", "Chef tapas", "Tastings"],
      stats: [
        { label: "Copas rotativas", value: "16" },
        { label: "Mesas", value: "18" },
        { label: "Catas", value: "Semanales" }
      ],
      primaryImage:
        "https://images.unsplash.com/photo-1510812431401-41d2bd2722f3?auto=format&fit=crop&w=1600&q=80",
      secondaryImage:
        "https://images.unsplash.com/photo-1514933651103-005eec06c04b?auto=format&fit=crop&w=1400&q=80",
      tertiaryImage:
        "https://images.unsplash.com/photo-1544025162-d76694265947?auto=format&fit=crop&w=1400&q=80",
      bookingCard: {
        label: "Tonight by the glass",
        title: "Mesa íntima, barra de vino y cata corta bajo reserva.",
        body: "El panel superior ayuda a reservar con rapidez sin diluir el imaginario de bodega contemporánea.",
        notes: ["Mesa 2-4", "Catas guiadas", "Barra de vinos"]
      }
    },
    identity: {
      eyebrow: "Producto",
      title: "Vino por copa, tapas de criterio y un espacio que invita a quedarse cerca.",
      body:
        "Bodega Nival se construye como un wine bar contemporáneo de tono íntimo y refinado. La identidad vende producto curado, conversación y baja densidad, ideal para citas, amigos o pequeñas catas.",
      image:
        "https://images.unsplash.com/photo-1514933651103-005eec06c04b?auto=format&fit=crop&w=1400&q=80",
      differentiators: [
        "Estética mediterránea oscura con elegancia urbana.",
        "Producto y vino tratados con jerarquía visual y comercial.",
        "Capas claras para copas, tapas, catas y reservas pequeñas.",
        "Sección de ambiente íntimo muy útil para posicionamiento premium."
      ],
      quote: {
        body: "Queríamos una casa de vino contemporánea, íntima y con una lectura visual muy limpia.",
        name: "Valeria Navas",
        role: "Sommelier partner"
      }
    },
    signatures: {
      heading: "Por copa y por deseo",
      body: "Vino y tapas con mejor presentación, pensados para vender producto y atmósfera al mismo tiempo.",
      items: [
        {
          name: "Anchovy brioche",
          category: "Tapas",
          description: "Brioche tostado, mantequilla ahumada y anchoa fina con final salino preciso.",
          price: "9 EUR",
          image:
            "https://images.unsplash.com/photo-1540189549336-e6e99c3679fe?auto=format&fit=crop&w=1200&q=80",
          note: "Perfecto con blancos por copa",
          tags: ["Tapas", "Mediterranean", "Small luxury"]
        },
        {
          name: "Txuleta tartare toast",
          category: "House",
          description: "Carne cortada a cuchillo, yema curada y pan crujiente de formato corto.",
          price: "15 EUR",
          image:
            "https://images.unsplash.com/photo-1544025162-d76694265947?auto=format&fit=crop&w=1200&q=80",
          note: "Top pairing con tintos ligeros",
          tags: ["Signature", "Wine pairing", "Refined bite"]
        },
        {
          name: "Orange skin vermouth",
          category: "By the glass",
          description: "Servicio de aperitivo con piel de cítrico y perfil vinoso elegante.",
          price: "8 EUR",
          image:
            "https://images.unsplash.com/photo-1510812431401-41d2bd2722f3?auto=format&fit=crop&w=1200&q=80",
          note: "Apertura ideal de mesa",
          tags: ["By the glass", "Aperitif", "Cellar mood"]
        }
      ]
    },
    menu: {
      heading: "Carta corta, producto largo",
      body: "La estructura permite leer rápido copas, tapas y formatos de cata sin perder sensación premium.",
      categories: [
        {
          eyebrow: "By the glass",
          title: "Selección rotativa",
          summary: "Copas y aperitivos para empezar la noche con claridad y curiosidad.",
          items: [
            { name: "Blanco atlántico del día", detail: "Copa fría con acidez viva y final salino.", price: "6.5 EUR" },
            { name: "Rosado gastronómico", detail: "Más serio y seco, ideal para tapas.", price: "7 EUR" },
            { name: "Tinto de parcela", detail: "Selección rotativa en servicio corto.", price: "8.5 EUR" }
          ]
        },
        {
          eyebrow: "Tapas room",
          title: "Platos pequeños",
          summary: "Formato ligero y refinado para citas, sobremesas y consumo pausado.",
          items: [
            { name: "Ostra con aceite de hinojo", detail: "Pieza limpia con perfil herbal.", price: "7 EUR" },
            { name: "Gilda reposada", detail: "Versión precisa y bien presentada del clásico.", price: "5 EUR" },
            { name: "Seta asada con crema de queso", detail: "Bocado tibio con textura suave.", price: "11 EUR" }
          ]
        },
        {
          eyebrow: "Cellar rituals",
          title: "Catas y formatos",
          summary: "La oferta de catas y maridajes añade profundidad comercial sin alargar demasiado la home.",
          items: [
            { name: "Flight de tres copas", detail: "Recorrido guiado por regiones y estilos.", price: "19 EUR" },
            { name: "Cata privada para 6", detail: "Formato íntimo con tapas seleccionadas.", price: "A medida" },
            { name: "Chef pairing evening", detail: "Una noche al mes con menú corto y copa guiada.", price: "58 EUR" }
          ]
        }
      ]
    },
    experience: {
      eyebrow: "Intimidad",
      title: "Una atmósfera de baja voz, luz templada y producto bien contado.",
      body:
        "La experiencia se presenta como un refugio urbano para vino, conversación y cenas cortas de alto gusto. El diseño editorial sostiene intimidad y credibilidad comercial.",
      image:
        "https://images.unsplash.com/photo-1510812431401-41d2bd2722f3?auto=format&fit=crop&w=1600&q=80",
      highlights: [
        { label: "Mood", value: "Mediterranean noir" },
        { label: "Catas", value: "Semanales" },
        { label: "Mesas", value: "Íntimas" },
        { label: "Ticket medio", value: "36 EUR" }
      ],
      moments: [
        { title: "Primera copa", body: "La web anticipa la sensación de descubrir algo bien elegido." },
        { title: "Tapas de ritmo corto", body: "El producto acompaña al vino sin competir con él." },
        { title: "Cata pequeña", body: "Eventos íntimos y catas privadas aparecen como extensión natural del local." }
      ]
    },
    gallery: {
      heading: "Cellar frames",
      body: "Vino, detalle de barra y pequeñas tapas construyen un relato íntimo y refinado.",
      items: [
        {
          title: "Wine line",
          caption: "La botella y la copa funcionan como iconografía principal del negocio.",
          image: "https://images.unsplash.com/photo-1510812431401-41d2bd2722f3?auto=format&fit=crop&w=1400&q=80",
          span: "lg:col-span-5"
        },
        {
          title: "Counter intimacy",
          caption: "Barra corta y conversación cercana como parte central de la experiencia.",
          image: "https://images.unsplash.com/photo-1514933651103-005eec06c04b?auto=format&fit=crop&w=1400&q=80",
          span: "lg:col-span-7"
        },
        {
          title: "Tapas detail",
          caption: "Producto pequeño y muy bien tratado para reforzar ticket medio.",
          image: "https://images.unsplash.com/photo-1540189549336-e6e99c3679fe?auto=format&fit=crop&w=1400&q=80",
          span: "lg:col-span-7"
        },
        {
          title: "Late pour",
          caption: "Luz baja y servicio de vino como promesa emocional del local.",
          image: "https://images.unsplash.com/photo-1414235077428-338989a2e8c0?auto=format&fit=crop&w=1400&q=80",
          span: "lg:col-span-5"
        }
      ]
    },
    reservation: {
      heading: "Mesa íntima y catas",
      body: "Bloque final orientado a reservas de pareja, grupos pequeños y experiencias guiadas por copa.",
      chips: ["By the glass", "Intimate tables", "Private tastings", "Chef pairings"],
      events: [
        { title: "Cellar Thursdays", meta: "Jueves · 20:30", detail: "Catas guiadas con tres copas y cuatro tapas." },
        { title: "Private wine circle", meta: "Bajo consulta", detail: "Reservas para pequeños grupos con selección a medida." }
      ],
      summary: [
        { label: "Direccion", value: "Calle Orellana 10, Madrid" },
        { label: "Telefono", value: "+34 911 889 507" },
        { label: "Correo", value: "hola@bodeganival.com" }
      ],
      hours: [
        { day: "Martes - Jueves", value: "18:30 - 00:00" },
        { day: "Viernes - Sabado", value: "18:30 - 01:00" },
        { day: "Domingo - Lunes", value: "Cerrado" }
      ],
      address: "Calle Orellana 10, Madrid",
      phone: "+34 911 889 507",
      email: "hola@bodeganival.com",
      ctaLabel: "Reservar mesa",
      secondaryCta: "Solicitar cata privada",
      note: "La reserva está pensada para mesas pequeñas y formatos de cata con ticket premium.",
      socials: [
        { label: "Instagram", href: "#" },
        { label: "Maps", href: "#" },
        { label: "Newsletter", href: "#" }
      ]
    },
    testimonials: {
      heading: "Proof con tono correcto",
      body: "Opiniones contenidas que refuerzan intimidad, selección y calidad percibida.",
      items: [
        { quote: "Transmite muy bien esa mezcla de vino serio y ambiente íntimo que cuesta tanto explicar.", author: "Sara Baeza", role: "Sommelier" },
        { quote: "La parte de catas y reservas pequeñas está especialmente bien vendida.", author: "Pablo Cerezo", role: "Hospitality advisor" },
        { quote: "Parece un negocio real, no una demo montada deprisa.", author: "Inés Calvo", role: "Cliente de wine bars" }
      ]
    },
    footer: {
      tagline: "Wine bar contemporaneo con sofisticación mediterránea, producto curado y reservas íntimas bien resueltas.",
      links: [
        { label: "Vinos por copa", href: "#menu" },
        { label: "Catas", href: "#reservation" },
        { label: "Galeria", href: "#gallery" },
        { label: "Pedir algo similar", href: "/quote?demo=wine-bar-tapas-contemporaneo" }
      ]
    }
  })
] as const satisfies readonly HospitalitySignatureDemoDefinition[];

export const hospitalitySignatureDemoMap = new Map(
  hospitalitySignatureDemos.map((demo) => [demo.slug, demo] as const)
);

export function getHospitalitySignatureDemoBySlug(slug: string) {
  return hospitalitySignatureDemoMap.get(slug) ?? null;
}
