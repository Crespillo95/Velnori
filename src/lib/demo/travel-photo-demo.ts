import { buildSimilarRequestHref } from "@/lib/marketing/similar-request";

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

const heroImage =
  "https://images.unsplash.com/photo-1511578314322-379afb476865?auto=format&fit=crop&w=1600&q=80";

export const travelPhotoDemo: TravelPhotoDemoDefinition = {
  kind: "travel-photo-editorial",
  slug: "atlas-memoir-demo",
  identifier: "travel-photo-demo-atlas-memoir",
  demoTitle: "Premium Event And Experience Storytelling Demo",
  demoDescription:
    "Demo premium para estudios visuales, wedding weekends, retreats y eventos de marca con direccion editorial, prueba social integrada y cierre comercial claro.",
  categoryId: "cat-eventos",
  categorySlug: "eventos",
  quoteHref: "/quote?demo=atlas-memoir-demo",
  backHref: "/catalogo",
  model: {
    id: "model-atlas-memoir",
    name: "Atlas Memoir",
    slug: "atlas-memoir",
    subtitle: "Modelo premium para eventos, retreats y marcas experienciales con relato visual, prueba integrada y captacion de proyectos.",
    description:
      "Pensado para estudios de fotografia, wedding weekends, venues, experiencias de viaje y marcas que necesitan vender atmosfera, criterio y confianza antes de la llamada.",
    visualStyle: "Editorial event storytelling",
    thumbnailImage:
      "https://images.unsplash.com/photo-1511578314322-379afb476865?auto=format&fit=crop&w=1200&q=80",
    coverImage: heroImage,
    features: ["Hero editorial", "Coberturas", "Prueba social", "Solicitud de proyecto"],
    ctaLabel: "Ver demo"
  },
  pageMeta: {
    businessName: "Atlas Memoir Atelier",
    sector: "Eventos y experiencias",
    styleVariant: "Editorial event storytelling",
    tagline: "Una demo pensada para vender atmosfera, cobertura y solicitud de proyecto con una presencia mucho mas premium.",
    intro:
      "Atlas Memoir convierte fotografia, agenda, prueba social y consulta en una sola pieza comercial para negocios que venden experiencias vividas.",
    heroImage,
    primaryCta: "Solicitar una web similar",
    secondaryCta: "Explorar coberturas"
  },
  navigation: [
    { label: "Coberturas", href: "#showcase" },
    { label: "Formatos", href: "#formats" },
    { label: "Prueba", href: "#proof" },
    { label: "Proceso", href: "#process" },
    { label: "Cierre", href: "#inquiry" }
  ],
  palette: {
    bg: "#070d12",
    bgSoft: "#0e1620",
    panel: "rgba(11, 18, 26, 0.86)",
    panelSoft: "rgba(16, 25, 35, 0.72)",
    line: "rgba(226, 216, 202, 0.14)",
    ink: "#f6f1ea",
    muted: "rgba(236, 228, 218, 0.72)",
    accent: "#efb06f",
    accentStrong: "#ff8660",
    accentSoft: "rgba(239, 176, 111, 0.16)",
    sand: "#d7c1a1",
    coral: "#ff8f6f",
    midnight: "#203347",
    glow: "rgba(239, 176, 111, 0.3)",
    ctaInk: "#120d0a"
  },
  demoMeta: {
    title: "Una demo premium para negocios que venden momentos, no solo imagenes",
    description:
      "La estructura mezcla portada editorial, formatos de cobertura, prueba social y solicitud de proyecto para que la experiencia se vea deseable y comercial a la vez.",
    adaptableTo: ["Wedding weekends", "Brand launches", "Luxury retreats", "Venues", "Studios de fotografia"],
    modules: ["Hero inmersivo", "Coberturas destacadas", "Formatos vendibles", "Prueba social", "Cierre de proyecto"]
  },
  hero: {
    eyebrow: "Editorial event storytelling",
    title: "La web debe vender la atmosfera antes de que llegue la primera invitacion.",
    statement:
      "Atlas Memoir presenta eventos, retreats y experiencias como una marca premium: imagen dominante, lectura clara y una solicitud de proyecto que no parece un formulario generico.",
    description:
      "La demo esta construida para estudios visuales y negocios experienciales que necesitan parecer mas caros, mas curados y mas serios desde el primer scroll. No funciona como una galeria suelta: funciona como una herramienta de venta.",
    badges: ["Wedding weekends", "Brand dinners", "Retreat journals", "Venue launches"],
    stats: [
      { label: "Entrega editorial inicial", value: "72h" },
      { label: "Capas de prueba", value: "3" },
      { label: "Ritmo de cierre", value: "1 flujo claro" }
    ],
    primaryImage: heroImage,
    secondaryImage:
      "https://images.unsplash.com/photo-1492684223066-81342ee5ff30?auto=format&fit=crop&w=1400&q=80",
    tertiaryImage:
      "https://images.unsplash.com/photo-1519741497674-611481863552?auto=format&fit=crop&w=1200&q=80",
    notes: [
      {
        label: "Project filter",
        title: "La demo no busca visitas vacias. Busca solicitudes mejor filtradas.",
        body: "Direccion visual, agenda, prueba y CTA trabajan juntas para que el cliente entienda rapido si este nivel encaja con su evento."
      },
      {
        label: "Guest proof",
        title: "Los comentarios viven dentro del recorrido, no aparcados al final.",
        body: "La prueba social se integra como parte del ambiente y refuerza el valor sin romper la composicion premium."
      },
      {
        label: "Coverage logic",
        title: "Cada bloque vende una clase concreta de proyecto.",
        body: "Wedding weekends, brand launches y retreats aparecen como ofertas claras, no como una coleccion desordenada de albums."
      }
    ]
  },
  gallery: {
    heading: "Coberturas que se sienten vivas, no subidas a una carpeta.",
    body:
      "La seleccion visual esta ordenada para vender tipo de proyecto, tono y nivel de experiencia. Cada imagen actua como prueba de atmosfera y de direccion visual.",
    items: [
      {
        title: "Weekend story",
        location: "Costa Brava wedding weekend",
        image:
          "https://images.unsplash.com/photo-1519741497674-611481863552?auto=format&fit=crop&w=1600&q=80",
        mood: "Warm light / private celebration / editorial pace",
        span: "lg:col-span-7"
      },
      {
        title: "Launch dinner",
        location: "Madrid brand gathering",
        image:
          "https://images.unsplash.com/photo-1492684223066-81342ee5ff30?auto=format&fit=crop&w=1400&q=80",
        mood: "Night energy / premium crowd / brand presence",
        span: "lg:col-span-5"
      },
      {
        title: "Quiet frame",
        location: "Retreat details and room notes",
        image:
          "https://images.unsplash.com/photo-1517457373958-b7bdd4587205?auto=format&fit=crop&w=1400&q=80",
        mood: "Texture / pause / memory cues",
        span: "lg:col-span-4"
      },
      {
        title: "Afterglow archive",
        location: "Multi-day retreat finale",
        image:
          "https://images.unsplash.com/photo-1527631746610-bca00a040d60?auto=format&fit=crop&w=1600&q=80",
        mood: "Sunset / shared moment / soft close",
        span: "lg:col-span-8"
      }
    ]
  },
  highlights: {
    heading: "Formatos que si ayudan a vender este tipo de negocio.",
    body:
      "La pagina no se apoya solo en fotos bonitas. Presenta formatos concretos para que wedding planners, venues, estudios y marcas sepan exactamente que clase de presencia pueden comprar.",
    items: [
      {
        eyebrow: "Wedding weekends",
        title: "Cobertura premium para celebraciones de varios dias con atmosfera, itinerario y detalle editorial.",
        body:
          "Ideal para studios y planners que quieren mostrar mas que una boda aislada: welcome dinner, ceremony, afterparty y toda la capa emocional del fin de semana.",
        metric: "3-day narrative flow",
        image:
          "https://images.unsplash.com/photo-1519225421980-715cb0215aed?auto=format&fit=crop&w=1400&q=80"
      },
      {
        eyebrow: "Brand launches",
        title: "Una presencia mas afilada para cenas privadas, activaciones y eventos de marca.",
        body:
          "La lectura mezcla crowd energy, detalle de producto y direccion de marca para que el proyecto se perciba mas cuidado y mas vendible.",
        metric: "Event recap with intent",
        image:
          "https://images.unsplash.com/photo-1511578314322-379afb476865?auto=format&fit=crop&w=1400&q=80"
      },
      {
        eyebrow: "Retreat journals",
        title: "Retiros y experiencias guiadas con una capa visual que sostiene deseo y conversion.",
        body:
          "Sirve para experiencias wellness, viaje de autor o grupos privados donde el tono debe sentirse curado, calmado y claramente premium.",
        metric: "Atmosphere-led inquiry",
        image:
          "https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?auto=format&fit=crop&w=1400&q=80"
      }
    ]
  },
  collections: {
    heading: "Sistemas de pagina para vender mas valor por proyecto.",
    body:
      "Estas piezas funcionan como formatos vendibles dentro del catalogo. No son albums neutrales: cada una responde a una necesidad comercial concreta.",
    items: [
      {
        title: "Destination weekends",
        body:
          "Portada cinematica, agenda ligera, cobertura por jornadas y cierre a consulta para planners, estudios y celebraciones privadas.",
        image:
          "https://images.unsplash.com/photo-1500534314209-a25ddb2bd429?auto=format&fit=crop&w=1400&q=80",
        metric: "Landing + journal + inquiry",
        tags: ["Wedding weekends", "Private events", "Planners"]
      },
      {
        title: "Brand gatherings",
        body:
          "Formato pensado para recaps de marca, openings, dinners y activaciones donde la energia del evento debe convertirse en reputacion y futuras solicitudes.",
        image:
          "https://images.unsplash.com/photo-1519167758481-83f550bb49b3?auto=format&fit=crop&w=1400&q=80",
        metric: "Showcase + highlights + proof",
        tags: ["Launches", "Openings", "Brand teams"]
      },
      {
        title: "Retreat editions",
        body:
          "Una lectura mas pausada para viajes curados, wellness escapes y experiencias multisesion con espacio para notas, fotos y cierre comercial.",
        image:
          "https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&w=1400&q=80",
        metric: "Editorial diary + booking CTA",
        tags: ["Retreats", "Travel brands", "Hosts"]
      }
    ]
  },
  reviews: {
    heading: "Prueba social integrada dentro del recorrido.",
    body:
      "Los testimonios ayudan a vender confianza, pero aqui se presentan con contexto visual y tono premium para no parecer una seccion de plantilla.",
    items: [
      {
        quote: "La web transmitia exactamente el nivel del fin de semana: intimo, cuidado y mucho mas premium de lo que suele verse en este sector.",
        name: "Emma Lewis",
        role: "Wedding planner",
        context: "Costa Brava weekend",
        avatar:
          "https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=300&q=80"
      },
      {
        quote: "Por fin teniamos una forma seria de presentar los eventos de marca sin reducirlo todo a una galeria suelta.",
        name: "Daniel Ross",
        role: "Brand partnerships lead",
        context: "Madrid launch dinner",
        avatar:
          "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=300&q=80"
      },
      {
        quote: "Nos ayudo a vender la atmosfera del retreat antes de hablar de plazas, agenda o precios.",
        name: "Sofia Hart",
        role: "Retreat host",
        context: "Mallorca wellness edition",
        avatar:
          "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?auto=format&fit=crop&w=300&q=80"
      }
    ]
  },
  story: {
    eyebrow: "Commercial flow",
    title: "De la primera imagen a la solicitud cualificada.",
    body:
      "El recorrido esta pensado para que un visitante vea nivel, entienda el formato de proyecto y llegue al contacto con una idea mas clara del encaje.",
    steps: [
      {
        label: "01 / Positioning",
        title: "Abrir con una portada que haga parecer el negocio mas curado y mas caro.",
        body:
          "La primera escena no es decorativa. Marca nivel, tipo de cliente y tono de experiencia antes de entrar en albums, detalle o prueba social.",
        image:
          "https://images.unsplash.com/photo-1505764706515-aa95265c5abc?auto=format&fit=crop&w=1200&q=80"
      },
      {
        label: "02 / Proof",
        title: "Mostrar formatos reales de cobertura y dejar claro para que tipo de proyecto sirve.",
        body:
          "La demo no mezcla todo sin criterio. Organiza wedding weekends, launches y retreats como ofertas visuales separadas y mas faciles de comprar.",
        image:
          "https://images.unsplash.com/photo-1500534623283-312aade485b7?auto=format&fit=crop&w=1200&q=80"
      },
      {
        label: "03 / Inquiry",
        title: "Cerrar con una llamada a proyecto que se siente premium y no administrativa.",
        body:
          "El cierre traduce deseo en accion: deja claro quien deberia pedir este enfoque y como convertir interes visual en una consulta real.",
        image:
          "https://images.unsplash.com/photo-1516589091380-5d601c7b9d5f?auto=format&fit=crop&w=1200&q=80"
      }
    ]
  },
  finalCta: {
    heading: "Una direccion premium para estudios, planners, venues y marcas experienciales.",
    body:
      "Atlas Memoir ya no funciona como una galeria bonita. Funciona como una web que vende atmosfera, prueba, formato de proyecto y siguiente paso con mucha mas claridad comercial.",
    chips: ["Studios visuales", "Wedding weekends", "Retreat brands", "Venues", "Brand events"],
    note:
      "Puede adaptarse como web de estudio, showcase de venue, recap de marca o landing editorial para experiencias de varios dias."
  },
  footer: {
    tagline: "Premium event and experience storytelling demo for Velnori catalog.",
    links: [
      { label: "Volver al sector", href: "/catalogo" },
      { label: "Pedir algo similar", href: buildSimilarRequestHref({ demoSlug: "atlas-memoir-demo" }) }
    ]
  }
};
