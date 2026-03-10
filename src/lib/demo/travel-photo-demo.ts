import { productSalesConfig } from "@/lib/demo/product-sales-demo";

type TravelDemoPalette = {
  bg: string;
  bgSoft: string;
  panel: string;
  panelSoft: string;
  line: string;
  ink: string;
  muted: string;
  accent: string;
  accentStrong: string;
  accentSoft: string;
  sand: string;
  coral: string;
  midnight: string;
  glow: string;
  ctaInk: string;
};

type HeroNote = {
  label: string;
  title: string;
  body: string;
};

type GalleryItem = {
  title: string;
  location: string;
  image: string;
  mood: string;
  span: string;
};

type HighlightItem = {
  eyebrow: string;
  title: string;
  body: string;
  metric: string;
  image: string;
};

type CollectionItem = {
  title: string;
  body: string;
  image: string;
  metric: string;
  tags: string[];
};

type ReviewItem = {
  quote: string;
  name: string;
  role: string;
  context: string;
  avatar: string;
};

type StoryStep = {
  label: string;
  title: string;
  body: string;
  image: string;
};

export type TravelPhotoDemoDefinition = {
  kind: "travel-photo-editorial";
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
  palette: TravelDemoPalette;
  demoMeta: {
    title: string;
    description: string;
    adaptableTo: string[];
    modules: string[];
  };
  hero: {
    eyebrow: string;
    title: string;
    statement: string;
    description: string;
    badges: string[];
    stats: Array<{ label: string; value: string }>;
    primaryImage: string;
    secondaryImage: string;
    tertiaryImage: string;
    notes: HeroNote[];
  };
  gallery: {
    heading: string;
    body: string;
    items: GalleryItem[];
  };
  highlights: {
    heading: string;
    body: string;
    items: HighlightItem[];
  };
  collections: {
    heading: string;
    body: string;
    items: CollectionItem[];
  };
  reviews: {
    heading: string;
    body: string;
    items: ReviewItem[];
  };
  story: {
    eyebrow: string;
    title: string;
    body: string;
    steps: StoryStep[];
  };
  finalCta: {
    heading: string;
    body: string;
    chips: string[];
    note: string;
  };
  footer: {
    tagline: string;
    links: Array<{ label: string; href: string }>;
  };
};

export const travelPhotoDemo: TravelPhotoDemoDefinition = {
  kind: "travel-photo-editorial",
  slug: "atlas-memoir-demo",
  identifier: "travel-photo-demo-atlas-memoir",
  demoTitle: "Travel And Event Photo Demo",
  demoDescription:
    "Demo editorial premium para estudios de fotografia, experiencias y eventos con hero inmersivo, galerias, comentarios y cierre comercial pensado para catalogo.",
  categoryId: productSalesConfig.categoryId,
  categorySlug: productSalesConfig.categorySlug,
  quoteHref: "/quote?demo=atlas-memoir-demo",
  backHref: productSalesConfig.backHref,
  model: {
    id: "model-atlas-memoir",
    name: "Atlas Memoir",
    slug: "atlas-memoir",
    subtitle: "Modelo para travel photography, eventos y experiencias con galeria editorial y comentarios integrados.",
    description:
      "Pensado para estudios visuales, marcas de viaje, venues y negocios experienciales que necesitan vender atmosfera, recuerdos y calidad de cobertura.",
    visualStyle: "Cinematic travel editorial",
    thumbnailImage:
      "https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?auto=format&fit=crop&w=1200&q=80",
    coverImage:
      "https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?auto=format&fit=crop&w=1600&q=80",
    features: ["Galerias", "Experiencias", "Resenas", "Colecciones"],
    ctaLabel: "Ver demo"
  },
  pageMeta: {
    businessName: "Atlas Memoir Studio",
    sector: "Viajes y eventos",
    styleVariant: "Editorial cinematic",
    tagline: "Fotos, recuerdos y comentarios convertidos en una web que se siente viva.",
    intro:
      "Una demo pensada para marcas y estudios que venden atmosfera, cobertura visual, colecciones y recuerdos compartidos.",
    heroImage:
      "https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?auto=format&fit=crop&w=1600&q=80",
    primaryCta: "Solicitar una web similar",
    secondaryCta: "Explorar colecciones"
  },
  navigation: [
    { label: "Galeria", href: "#galeria" },
    { label: "Experiencias", href: "#experiencias" },
    { label: "Resenas", href: "#resenas" },
    { label: "Cierre", href: "#cierre" }
  ],
  palette: {
    bg: "#080d12",
    bgSoft: "#0f1720",
    panel: "rgba(13, 20, 29, 0.84)",
    panelSoft: "rgba(18, 27, 39, 0.66)",
    line: "rgba(232, 223, 210, 0.14)",
    ink: "#f7f2eb",
    muted: "rgba(236, 228, 217, 0.72)",
    accent: "#efb06f",
    accentStrong: "#ff7f5a",
    accentSoft: "rgba(239, 176, 111, 0.16)",
    sand: "#d9c3a4",
    coral: "#ff8f6a",
    midnight: "#21344a",
    glow: "rgba(239, 176, 111, 0.28)",
    ctaInk: "#110f0d"
  },
  demoMeta: {
    title: "Una demo para fotografia de viaje, eventos y relatos visuales",
    description:
      "Muestra como una web puede mezclar galeria, storytelling, comentarios y cierre comercial sin caer en un blog generico.",
    adaptableTo: ["Fotografos de viaje", "Eventos premium", "Retreats", "Wedding weekends", "Travel brands"],
    modules: ["Hero inmersivo", "Galeria curada", "Comentarios", "Albums", "CTA comercial"]
  },
  hero: {
    eyebrow: "Travel memories and live moments",
    title: "Where journeys become visual stories worth keeping.",
    statement: "Una composicion viva para presentar fotos, eventos y recuerdos con presencia premium.",
    description:
      "La demo combina imagen dominante, capas editoriales, reseñas cortas y una lectura muy rapida para vender estilo, experiencia y calidad visual desde el primer scroll.",
    badges: ["Travel editorials", "Event highlights", "Albums and guest notes"],
    stats: [
      { label: "Colecciones destacadas", value: "12" },
      { label: "Historias visuales", value: "36" },
      { label: "Momentos guardados", value: "240+" }
    ],
    primaryImage:
      "https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?auto=format&fit=crop&w=1600&q=80",
    secondaryImage:
      "https://images.unsplash.com/photo-1511578314322-379afb476865?auto=format&fit=crop&w=1400&q=80",
    tertiaryImage:
      "https://images.unsplash.com/photo-1511795409834-ef04bbd61622?auto=format&fit=crop&w=1200&q=80",
    notes: [
      {
        label: "Guest note",
        title: "Mallorca weekend retreat",
        body: "\"Cada foto nos devolvio la atmosfera real del viaje, no solo el lugar.\""
      },
      {
        label: "Editorial frame",
        title: "Lisbon rooftop opening",
        body: "Cobertura con luz calida, retratos espontaneos y escenas pensadas para social y web."
      },
      {
        label: "Collection",
        title: "City, coast and afterglow",
        body: "Albums que alternan destino, detalle y reaccion para una navegacion mucho mas aspiracional."
      }
    ]
  },
  gallery: {
    heading: "Featured photo gallery",
    body:
      "Un bloque visual con ritmo de portada editorial: imagen dominante, apoyos atmosfericos y captions cortos para leer valor sin friccion.",
    items: [
      {
        title: "Golden route",
        location: "Santorini sunrise session",
        image:
          "https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&w=1600&q=80",
        mood: "Soft light / sea line / slow reveal",
        span: "lg:col-span-7"
      },
      {
        title: "After hours",
        location: "Brand dinner launch",
        image:
          "https://images.unsplash.com/photo-1492684223066-81342ee5ff30?auto=format&fit=crop&w=1400&q=80",
        mood: "Urban light / live atmosphere",
        span: "lg:col-span-5"
      },
      {
        title: "Quiet detail",
        location: "Editorial room notes",
        image:
          "https://images.unsplash.com/photo-1517457373958-b7bdd4587205?auto=format&fit=crop&w=1400&q=80",
        mood: "Objects / texture / memory cues",
        span: "lg:col-span-4"
      },
      {
        title: "Movement archive",
        location: "Festival crowd and portraits",
        image:
          "https://images.unsplash.com/photo-1493225457124-a3eb161ffa5f?auto=format&fit=crop&w=1600&q=80",
        mood: "Live energy / cinematic blur",
        span: "lg:col-span-8"
      }
    ]
  },
  highlights: {
    heading: "Highlighted events and experiences",
    body:
      "Cada tarjeta presenta un tipo de cobertura o experiencia: destino, atmsofera, ritmo visual y el motivo por el que este formato funciona comercialmente.",
    items: [
      {
        eyebrow: "Travel journal",
        title: "Destination stories that feel curated, not uploaded.",
        body:
          "Ideal para marcas de viaje, retreats y photographers que necesitan presentar cada jornada como una pieza aspiracional.",
        metric: "Albums by route",
        image:
          "https://images.unsplash.com/photo-1469474968028-56623f02e42e?auto=format&fit=crop&w=1400&q=80"
      },
      {
        eyebrow: "Event coverage",
        title: "Launches, dinners and gatherings with atmosphere first.",
        body:
          "La navegacion combina fotos hero, highlights y comentarios breves para que el visitante entienda energia y nivel de experiencia rapido.",
        metric: "Highlights by moment",
        image:
          "https://images.unsplash.com/photo-1519167758481-83f550bb49b3?auto=format&fit=crop&w=1400&q=80"
      },
      {
        eyebrow: "Editorial memories",
        title: "A place for photos, reactions and short stories to live together.",
        body:
          "No es un blog. Es una capa editorial ligera que convierte una galeria en una demo de valor mucho mas completa.",
        metric: "Comments and notes",
        image:
          "https://images.unsplash.com/photo-1527631746610-bca00a040d60?auto=format&fit=crop&w=1400&q=80"
      }
    ]
  },
  collections: {
    heading: "Destinations, albums and memory collections",
    body:
      "Las cards reemplazan producto por colecciones vivas: destinos, eventos, albums y escenas listas para explorar con una lectura rapida.",
    items: [
      {
        title: "Journeys",
        body: "Bloques para destinos, rutas y weekend escapes con fotos hero, microcopy y CTA de reserva o contacto.",
        image:
          "https://images.unsplash.com/photo-1500534314209-a25ddb2bd429?auto=format&fit=crop&w=1400&q=80",
        metric: "City, coast, desert",
        tags: ["Travel brands", "Retreats", "Tours"]
      },
      {
        title: "Events",
        body: "Cards para highlights de lanzamiento, bodas, cenas privadas y encuentros con narrativa visual de alto impacto.",
        image:
          "https://images.unsplash.com/photo-1519741497674-611481863552?auto=format&fit=crop&w=1400&q=80",
        metric: "Opening, wedding, summit",
        tags: ["Venues", "Studios", "Event teams"]
      },
      {
        title: "Guest notes",
        body: "Resenas cortas, avatares y contexto para integrar percepcion real dentro del recorrido sin romper la composicion.",
        image:
          "https://images.unsplash.com/photo-1511632765486-a01980e01a18?auto=format&fit=crop&w=1400&q=80",
        metric: "Quotes inside the flow",
        tags: ["Comments", "Reviews", "Social proof layout"]
      }
    ]
  },
  reviews: {
    heading: "Comments and experience reviews",
    body:
      "Una seccion de ejemplo para mostrar como este tipo de web puede presentar comentarios con una capa visual integrada y mucho mas elegante.",
    items: [
      {
        quote: "La seleccion de imagenes nos hizo revivir el viaje entero en menos de dos minutos.",
        name: "Emma Lewis",
        role: "Travel diary client",
        context: "Lisbon city escape",
        avatar:
          "https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=300&q=80"
      },
      {
        quote: "No parecia una simple galeria. Se sentia como entrar otra vez en la noche del evento.",
        name: "Daniel Ross",
        role: "Brand event attendee",
        context: "Madrid launch dinner",
        avatar:
          "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=300&q=80"
      },
      {
        quote: "El ritmo entre fotos, frases y detalles hace que quieras seguir bajando y ver todo el album.",
        name: "Sofia Hart",
        role: "Retreat organizer",
        context: "Mallorca wellness retreat",
        avatar:
          "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?auto=format&fit=crop&w=300&q=80"
      }
    ]
  },
  story: {
    eyebrow: "Editorial storytelling",
    title: "From first frame to shared memory.",
    body:
      "La narrativa se reparte en tres pasos simples para que el visitante entienda propuesta, cobertura y recuerdo sin perder el caracter visual de la demo.",
    steps: [
      {
        label: "01 / Arrival",
        title: "Set the mood with a dominant image and precise copy.",
        body:
          "El hero vende aspiracion, atmosfera y calidad de mirada en pocos segundos. Es la entrada que hace que el resto se sienta deseable.",
        image:
          "https://images.unsplash.com/photo-1505764706515-aa95265c5abc?auto=format&fit=crop&w=1200&q=80"
      },
      {
        label: "02 / Presence",
        title: "Mix highlights, albums and guest comments in the same journey.",
        body:
          "Las capas editoriales permiten mostrar variedad sin saturar: fotos, reseñas, eventos y colecciones conviven en una misma lectura premium.",
        image:
          "https://images.unsplash.com/photo-1500534623283-312aade485b7?auto=format&fit=crop&w=1200&q=80"
      },
      {
        label: "03 / Conversion",
        title: "Close with a clear business angle for bookings or project requests.",
        body:
          "La demo termina explicando de forma clara para quien sirve este enfoque y como convertir interes visual en una solicitud real.",
        image:
          "https://images.unsplash.com/photo-1516589091380-5d601c7b9d5f?auto=format&fit=crop&w=1200&q=80"
      }
    ]
  },
  finalCta: {
    heading: "A premium demo for travel brands, photographers and event businesses.",
    body:
      "Este cierre funciona como pieza comercial dentro del catalogo: enseña estilo, estructura, motion y una direccion clara para negocios que venden experiencias visuales.",
    chips: ["Travel brands", "Photographers", "Venues", "Retreats", "Experience-led companies"],
    note:
      "Puede adaptarse como web de estudio, landing de evento, portfolio con comentarios o showroom para una marca de experiencias."
  },
  footer: {
    tagline: "Editorial travel and event showcase demo for Velnori catalog.",
    links: [
      { label: "Back to category", href: productSalesConfig.backHref },
      { label: "Request this direction", href: "/quote?demo=atlas-memoir-demo" }
    ]
  }
};
