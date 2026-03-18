import { buildSimilarRequestHref } from "@/lib/marketing/similar-request";

type RestaurantPalette = {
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
  olive: string;
  saffron: string;
  cocoa: string;
  ctaInk: string;
};

type SignatureDish = {
  name: string;
  course: string;
  description: string;
  price: string;
  image: string;
  note: string;
  tags: string[];
};

type MenuEntry = {
  name: string;
  detail: string;
  price: string;
};

type MenuCategory = {
  eyebrow: string;
  title: string;
  summary: string;
  items: MenuEntry[];
};

type GalleryItem = {
  title: string;
  caption: string;
  image: string;
  span: string;
};

type ContactLink = {
  label: string;
  href: string;
};

export type PremiumRestaurantDemoDefinition = {
  kind: "premium-restaurant-editorial";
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
  palette: RestaurantPalette;
  marquee: string[];
  hero: {
    eyebrow: string;
    title: string;
    statement: string;
    description: string;
    badges: string[];
    stats: Array<{ label: string; value: string }>;
    image: string;
    secondaryImage: string;
    bookingCard: {
      label: string;
      title: string;
      body: string;
      notes: string[];
    };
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
  signatures: {
    heading: string;
    body: string;
    items: SignatureDish[];
  };
  menu: {
    heading: string;
    body: string;
    categories: MenuCategory[];
  };
  gallery: {
    heading: string;
    body: string;
    items: GalleryItem[];
  };
  booking: {
    heading: string;
    body: string;
    chips: string[];
    bullets: string[];
    summary: Array<{ label: string; value: string }>;
    note: string;
    ctaLabel: string;
    secondaryCta: string;
  };
  contact: {
    heading: string;
    body: string;
    address: string;
    phone: string;
    email: string;
    hours: Array<{ day: string; value: string }>;
    social: ContactLink[];
    badges: string[];
  };
  footer: {
    tagline: string;
    links: Array<{ label: string; href: string }>;
  };
};

const heroImage =
  "https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?auto=format&fit=crop&w=1600&q=80";

export const premiumRestaurantDemo: PremiumRestaurantDemoDefinition = {
  kind: "premium-restaurant-editorial",
  slug: "web-para-restaurantes",
  identifier: "premium-restaurant-demo-maison-verre-2026",
  demoTitle: "Web Para Restaurantes Demo",
  demoDescription:
    "Demo premium para restaurantes con atmosfera marcada, menu editorial, galeria inmersiva y una capa de reserva mucho mas cuidada.",
  categoryId: "cat-restaurante",
  categorySlug: "restaurante",
  quoteHref: "/quote?demo=web-para-restaurantes",
  backHref: "/catalogo",
  model: {
    id: "model-maison-verre",
    name: "Maison Verre",
    slug: "maison-verre",
    subtitle: "Web premium para restaurantes con menu claro, identidad fuerte y reserva visible en todo el recorrido.",
    description:
      "Pensada para bistros, dining rooms y hospitality brands que necesitan vender apetito, atmosfera y credibilidad desde la primera pantalla.",
    visualStyle: "Retro hospitality editorial",
    thumbnailImage: heroImage,
    coverImage: heroImage,
    features: ["Hero atmosferico", "Signature dishes", "Menu preview", "Booking CTA"],
    ctaLabel: "Ver demo"
  },
  pageMeta: {
    businessName: "Maison Verre",
    sector: "Restaurant and hospitality",
    styleVariant: "Retro hospitality editorial",
    tagline: "Una web de restaurante que vende apetito, identidad y reserva sin parecer delivery ni plantilla de carta.",
    intro:
      "Maison Verre toma la referencia retro-hospitality y la lleva hacia un bistro premium con menu claro, fotografia dominante y un sistema de reserva elegante.",
    heroImage,
    primaryCta: "Reservar mesa",
    secondaryCta: "Explorar menu"
  },
  navigation: [
    { label: "Concepto", href: "#story" },
    { label: "Signatures", href: "#signatures" },
    { label: "Menu", href: "#menu" },
    { label: "Gallery", href: "#gallery" },
    { label: "Visit", href: "#contact" }
  ],
  palette: {
    bg: "#160d0b",
    bgSoft: "#241411",
    panel: "rgba(33, 19, 15, 0.82)",
    panelSoft: "rgba(56, 31, 25, 0.7)",
    line: "rgba(245, 229, 216, 0.14)",
    lineStrong: "rgba(245, 229, 216, 0.24)",
    ink: "#f8efe6",
    muted: "rgba(243, 229, 218, 0.72)",
    accent: "#cf7d4c",
    accentStrong: "#efbb68",
    accentSoft: "rgba(239, 187, 104, 0.16)",
    olive: "#717554",
    saffron: "#d0a54d",
    cocoa: "#2f1712",
    ctaInk: "#1f100c"
  },
  marquee: [
    "Woodfire dining",
    "Seasonal tasting",
    "Cocktail pairings",
    "Open kitchen",
    "Reservations recommended",
    "Madrid nights"
  ],
  hero: {
    eyebrow: "Maison Verre / Madrid / Evening dining",
    title: "Un restaurante premium necesita una web que abra el apetito antes de hablar de reservas.",
    statement:
      "Maison Verre se presenta como un dining room contemporaneo con tono retro, cocina de fuego, carta corta y una atmosfera pensada para cenas lentas, celebraciones y noches de ciudad.",
    description:
      "La portada mezcla imagen dominante, identidad clara, highlights de menu y reserva visible para que la experiencia se sienta mas cercana a hospitality premium que a una pagina generica de comida.",
    badges: ["Seasonal menu", "Woodfire kitchen", "Cocktail pairing", "Private dining"],
    stats: [
      { label: "Signature courses", value: "9" },
      { label: "Average evening", value: "2.5 h" },
      { label: "Seatings per night", value: "2 turns" }
    ],
    image: heroImage,
    secondaryImage:
      "https://images.unsplash.com/photo-1414235077428-338989a2e8c0?auto=format&fit=crop&w=1400&q=80",
    bookingCard: {
      label: "Tonight at Maison Verre",
      title: "Dinner reservations open from 19:30",
      body: "A compact reservation panel inside the hero keeps booking intent visible without flattening the restaurant mood.",
      notes: ["Bar seats", "Main dining room", "Chef counter"]
    }
  },
  story: {
    eyebrow: "Concept of the place",
    title: "El concepto del restaurante se lee como una invitacion sensorial, no como una ficha corporativa.",
    body:
      "Esta capa editorial explica cocina, ritmo y contexto para que el visitante entienda rapido por que el lugar merece una reserva. No se limita a decir que el restaurante existe; vende la experiencia de estar dentro.",
    image:
      "https://images.unsplash.com/photo-1552566626-52f8b828add9?auto=format&fit=crop&w=1400&q=80",
    points: [
      "La historia del lugar se presenta con textura, criterio y suficiente aire para elevar percepcion.",
      "La mezcla de fotografia de sala y detalle de plato refuerza identidad sin saturar la pagina.",
      "El CTA de reserva se mantiene cerca del relato para aprovechar el momento de deseo."
    ],
    quote: {
      body: "Queriamos que la web se sintiera como el primer paso dentro del comedor, no como una lista de platos pegada a internet.",
      name: "Adrian Moreau",
      role: "Founder and chef"
    }
  },
  signatures: {
    heading: "Los platos signature se presentan como piezas de marca, no solo como items de menu.",
    body:
      "Cada bloque combina fotografia, naming, detalle y precio para vender identidad culinaria con la misma claridad con la que empuja la reserva.",
    items: [
      {
        name: "Coal-roasted amberjack",
        course: "Signature plate",
        description: "Amberjack al fuego con citrus, hinojo y aceite de oliva tostado, pensado para abrir la cena con tension y frescura.",
        price: "34 EUR",
        image:
          "https://images.unsplash.com/photo-1544025162-d76694265947?auto=format&fit=crop&w=1200&q=80",
        note: "Most booked first order",
        tags: ["Seafood", "Fire-led", "Guest favorite"]
      },
      {
        name: "Short rib glazed in sherry",
        course: "Main course",
        description: "Coccion lenta, glaseado oscuro y pure ahumado para una pieza principal con mas peso visual y mas margen de ticket.",
        price: "38 EUR",
        image:
          "https://images.unsplash.com/photo-1559847844-5315695dadae?auto=format&fit=crop&w=1200&q=80",
        note: "Chef counter highlight",
        tags: ["Woodfire", "Slow cook", "Pairing-ready"]
      },
      {
        name: "Burnt vanilla custard",
        course: "Final course",
        description: "Crema de vainilla tostada, caramelo amargo y sal marina como cierre fotografiable y facil de recordar.",
        price: "14 EUR",
        image:
          "https://images.unsplash.com/photo-1488477181946-6428a0291777?auto=format&fit=crop&w=1200&q=80",
        note: "Dessert signature",
        tags: ["Dessert", "Table finish", "House classic"]
      }
    ]
  },
  menu: {
    heading: "El menu completo se ordena por categorias claras para que la lectura funcione igual de bien en desktop y mobile.",
    body:
      "La carta se muestra en bloques limpios y respirados, evitando tanto la densidad de una carta PDF como la superficialidad de un simple resumen.",
    categories: [
      {
        eyebrow: "To start",
        title: "Raw and small plates",
        summary: "Entradas cortas y mas faciles de compartir para marcar ritmo desde el principio.",
        items: [
          {
            name: "Oysters with burnt lemon",
            detail: "Seis piezas, granita salina y mignonette suave.",
            price: "24 EUR"
          },
          {
            name: "Tomato tart with anchovy",
            detail: "Masa fina, ricotta batida y anchoa de verano.",
            price: "19 EUR"
          },
          {
            name: "Charred lettuce salad",
            detail: "Lechuga a la brasa, parmesano curado y vinagreta de mostaza.",
            price: "17 EUR"
          }
        ]
      },
      {
        eyebrow: "From the fire",
        title: "Main room signatures",
        summary: "Platos principales construidos para ticket medio alto y mas memorabilidad de sala.",
        items: [
          {
            name: "Coal-roasted amberjack",
            detail: "Citrus, hinojo y aceite tostado.",
            price: "34 EUR"
          },
          {
            name: "Short rib glazed in sherry",
            detail: "Pure ahumado y jugo reducido.",
            price: "38 EUR"
          },
          {
            name: "Woodfire cauliflower",
            detail: "Tahini oscuro, zaatar y aceite picante.",
            price: "24 EUR"
          }
        ]
      },
      {
        eyebrow: "Last course",
        title: "Dessert and pairings",
        summary: "Un cierre mas limpio para sobremesa, cocktail o mesa de celebracion.",
        items: [
          {
            name: "Burnt vanilla custard",
            detail: "Caramelo amargo y sal marina.",
            price: "14 EUR"
          },
          {
            name: "Dark chocolate tart",
            detail: "Ganache suave y aceite de oliva.",
            price: "15 EUR"
          },
          {
            name: "Late service pairing",
            detail: "Cocktail de noche o vino dulce sugerido por sala.",
            price: "12 EUR"
          }
        ]
      }
    ]
  },
  gallery: {
    heading: "La galeria refuerza ambiente, servicio y textura en lugar de limitarse a acumular imagenes.",
    body:
      "El recorrido visual combina comedor, barra, detalle de plato y escenas de luz para hacer deseable la visita antes de llegar al bloque de contacto.",
    items: [
      {
        title: "Main room atmosphere",
        caption: "Sala principal con luz baja, mesas apretadas y una energia mas nocturna.",
        image:
          "https://images.unsplash.com/photo-1559339352-11d035aa65de?auto=format&fit=crop&w=1400&q=80",
        span: "lg:col-span-7"
      },
      {
        title: "Bar and pairings",
        caption: "Cocktails, apertivos y ritmo de barra para ampliar el valor percibido de la reserva.",
        image:
          "https://images.unsplash.com/photo-1470337458703-46ad1756a187?auto=format&fit=crop&w=1400&q=80",
        span: "lg:col-span-5"
      },
      {
        title: "Open kitchen details",
        caption: "Cocina abierta, pases y detalle tecnico para reforzar seriedad culinaria.",
        image:
          "https://images.unsplash.com/photo-1559339352-11d035aa65de?auto=format&fit=crop&w=1200&q=80",
        span: "lg:col-span-5"
      },
      {
        title: "Private table mood",
        caption: "Escena de mesa privada para cenas lentas, celebraciones y hospitality premium.",
        image:
          "https://images.unsplash.com/photo-1424847651672-bf20a4b0982b?auto=format&fit=crop&w=1400&q=80",
        span: "lg:col-span-7"
      }
    ]
  },
  booking: {
    heading: "La reserva aparece como el CTA natural del recorrido, no como un formulario aislado sin contexto.",
    body:
      "El cierre combina horarios, tipos de mesa, informacion util y una llamada clara a reservar. Puede conectarse despues con Cover, SevenRooms, OpenTable o un sistema propio.",
    chips: ["Dinner reservations", "Private dining", "Chef counter", "Cocktail tables"],
    bullets: [
      "CTA de reserva visible en hero, mitad de pagina y cierre.",
      "Perfecto para salas premium, bistros y conceptos hospitality con ticket medio alto.",
      "La capa comercial no rompe la direccion visual ni empuja el sitio hacia delivery."
    ],
    summary: [
      { label: "Dinner service", value: "19:30 - 23:30" },
      { label: "Private dining", value: "14 guests" },
      { label: "Reservations", value: "Recommended" }
    ],
    note: "Demo CTA only. Este bloque puede integrarse despues con tu sistema real de reservas y confirmacion.",
    ctaLabel: "Reservar mesa",
    secondaryCta: "Quiero una web asi"
  },
  contact: {
    heading: "Direccion, horarios y contacto cierran la experiencia con la misma precision que el resto del sitio.",
    body:
      "La parte final resuelve dudas practicas sin perder tono de marca. El objetivo es dejar claro como ir, cuando reservar y como contactar sin caer en un footer generico.",
    address: "Calle del Barquillo 18, Madrid",
    phone: "+34 91 480 28 14",
    email: "hello@velnoriweb.com",
    hours: [
      { day: "Tue - Wed", value: "19:30 - 23:00" },
      { day: "Thu - Sat", value: "19:30 - 00:00" },
      { day: "Sun", value: "13:30 - 16:00 / 19:30 - 22:30" }
    ],
    social: [
      { label: "Instagram", href: "#" },
      { label: "Maps", href: "#" },
      { label: "Reservar", href: "#booking" }
    ],
    badges: ["Walk-ins limited", "Smart casual", "Group bookings on request"]
  },
  footer: {
    tagline:
      "Demo premium para restaurantes y hospitality brands que necesitan una presencia mas atmosferica, mas clara y mucho mejor preparada para reservas.",
    links: [
      { label: "Volver al catálogo", href: "/catalogo" },
      { label: "Pedir algo similar", href: buildSimilarRequestHref({ demoSlug: "web-para-restaurantes" }) },
      { label: "Reservar llamada", href: "/book" },
      { label: "Catalogo", href: "/catalogo" }
    ]
  }
};
