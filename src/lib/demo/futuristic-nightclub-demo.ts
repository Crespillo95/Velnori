import { buildSimilarRequestHref } from "@/lib/marketing/similar-request";

type NightclubPalette = {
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
  cyan: string;
  violet: string;
  rose: string;
  ctaInk: string;
};

type HeroSignal = {
  label: string;
  value: string;
};

type EventCard = {
  date: string;
  label: string;
  title: string;
  body: string;
  timing: string;
  image: string;
  highlights: string[];
};

type ResidentCard = {
  stageName: string;
  role: string;
  sonicProfile: string;
  setTime: string;
  body: string;
  tags: string[];
};

type VipTier = {
  label: string;
  title: string;
  price: string;
  body: string;
  perks: string[];
};

type GalleryCard = {
  label: string;
  title: string;
  detail: string;
  image: string;
  tone: string;
};

type PracticalCard = {
  label: string;
  title: string;
  body: string;
  meta: string;
};

export type FuturisticNightclubDemoDefinition = {
  kind: "futuristic-nightclub";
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
  palette: NightclubPalette;
  marquee: string[];
  hero: {
    eyebrow: string;
    title: string;
    statement: string;
    description: string;
    location: string;
    attendance: string;
    musicLine: string;
    badges: string[];
    signals: HeroSignal[];
    sceneImage: string;
    pulseCards: Array<{ label: string; title: string; body: string }>;
  };
  experience: {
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
  events: {
    eyebrow: string;
    title: string;
    body: string;
    items: EventCard[];
  };
  residents: {
    eyebrow: string;
    title: string;
    body: string;
    stats: Array<{ label: string; value: string }>;
    items: ResidentCard[];
  };
  vip: {
    eyebrow: string;
    title: string;
    body: string;
    image: string;
    chips: string[];
    servicePoints: string[];
    tiers: VipTier[];
  };
  gallery: {
    eyebrow: string;
    title: string;
    body: string;
    items: GalleryCard[];
  };
  practical: {
    eyebrow: string;
    title: string;
    body: string;
    cards: PracticalCard[];
    notes: string[];
  };
  finalCta: {
    eyebrow: string;
    title: string;
    body: string;
    chips: string[];
    primaryCta: string;
    secondaryCta: string;
    tertiaryCta: string;
  };
  footer: {
    tagline: string;
    links: Array<{ label: string; href: string }>;
  };
};

const coverImage = "/demos/noxa-nightclub-cover.svg";
const tunnelImage = "/demos/noxa-nightclub-tunnel.svg";
const vaultImage = "/demos/noxa-nightclub-vault.svg";
const pulseImage = "/demos/noxa-nightclub-pulse.svg";

export const futuristicNightclubDemo: FuturisticNightclubDemoDefinition = {
  kind: "futuristic-nightclub",
  slug: "noxa-club-demo",
  identifier: "noxa-club-demo-2026",
  demoTitle: "Premium Nightclub Demo",
  demoDescription:
    "Demo inmersiva para una discoteca premium futurista con hero de alto impacto, calendario nocturno, residents, reservas VIP y cierre de conversion.",
  categoryId: "cat-eventos",
  categorySlug: "eventos",
  quoteHref: "/quote?demo=noxa-club-demo",
  backHref: "/catalogo",
  model: {
    id: "model-noxa-hyperclub",
    name: "NOXA Hyperclub",
    slug: "noxa-hyperclub",
    subtitle: "Web inmersiva para club premium, venue futurista o nightlife brand con foco en deseo, reserva y posicionamiento.",
    description:
      "Pensada para salas electronicas, hyperclubs y venues que necesitan una presencia visual de referencia: impactante, exclusiva y preparada para vender experiencia.",
    visualStyle: "Cyber luxury nightlife landing",
    thumbnailImage: coverImage,
    coverImage,
    features: ["Hero inmersivo", "Calendario de sesiones", "Residents premium", "VIP y guest list"],
    ctaLabel: "Ver demo"
  },
  pageMeta: {
    businessName: "NOXA",
    sector: "Nightclub premium y venue inmersivo",
    styleVariant: "Cyber nightlife luxury",
    tagline: "Madrid after dark, tuned for guests who want precision, energy and a room with real identity.",
    intro:
      "NOXA es un hyperclub nocturno en Madrid donde luz, sonido y programacion se sincronizan para construir una experiencia intensa, exclusiva y perfectamente controlada.",
    heroImage: coverImage,
    primaryCta: "Reserve a table",
    secondaryCta: "View next sessions"
  },
  navigation: [
    { label: "Experience", href: "#experience" },
    { label: "Sessions", href: "#sessions" },
    { label: "Residents", href: "#residents" },
    { label: "VIP", href: "#vip" },
    { label: "Access", href: "#access" }
  ],
  palette: {
    bg: "#05060d",
    bgSoft: "#0a0e18",
    panel: "rgba(9, 14, 28, 0.72)",
    panelSoft: "rgba(14, 20, 36, 0.72)",
    line: "rgba(184, 198, 255, 0.14)",
    lineStrong: "rgba(184, 198, 255, 0.28)",
    ink: "#f7f8ff",
    muted: "rgba(223, 229, 255, 0.68)",
    accent: "#6af7ff",
    accentStrong: "#ff4fd8",
    accentSoft: "rgba(106, 247, 255, 0.12)",
    cyan: "#6af7ff",
    violet: "#7c5cff",
    rose: "#ff4fd8",
    ctaInk: "#071018"
  },
  marquee: [
    "Madrid",
    "Guest list open",
    "Three rooms",
    "Immersive light system",
    "VIP hosted entry",
    "Table service",
    "Thursday to Sunday"
  ],
  hero: {
    eyebrow: "Hyperclub / Madrid / late hours",
    title: "Step inside Madrid's late-hour signal.",
    statement:
      "Three rooms. Curated capacity. A light system that moves with the bass. NOXA opens from Thursday to Sunday for guests who expect more than a standard night out.",
    description:
      "Check the next sessions, lock your table, join the guest list and move through the night with a clear route from entry to close.",
    location: "Distrito Centro, Madrid",
    attendance: "420 guests / curated capacity",
    musicLine: "Melodic techno, leftfield house and late-night live hybrids",
    badges: ["Guest list", "Priority access", "VIP tables", "Immersive lighting", "Dress code"],
    signals: [
      { label: "Main room", value: "03:40 peak" },
      { label: "Average dwell", value: "5.8h" },
      { label: "VIP suites", value: "12" }
    ],
    sceneImage: coverImage,
    pulseCards: [
      {
        label: "Tonight's signal",
        title: "A room built for impact, not background noise.",
        body: "Laser architecture, dense low-end and a floor designed to peak late without losing control."
      },
      {
        label: "Room logic",
        title: "Main floor, pulse chamber and private mezzanine.",
        body: "Move between the central room, a darker second chamber and elevated VIP sightlines."
      },
      {
        label: "Access modes",
        title: "Guest list, priority pass and hosted table entry.",
        body: "Choose your way in before midnight and arrive with the right access already confirmed."
      }
    ]
  },
  experience: {
    eyebrow: "Club concept",
    title: "NOXA is designed as a full-night environment, not a generic venue hire.",
    body:
      "From the tunnel entry to the final room change, every layer is tuned to keep the night sharp, immersive and unmistakably premium.",
    image: tunnelImage,
    points: [
      "Entry, sound and service are planned as one continuous flow.",
      "The visual system stays dark, clean and controlled instead of turning into flyer noise.",
      "Each section gives guests what they need next: nights, artists, tables and entry details."
    ],
    quote: {
      body: "Queríamos que la página sonara a la misma noche que vive la sala cuando todo entra en su punto.",
      name: "Mara Solis",
      role: "Creative director / NOXA"
    }
  },
  events: {
    eyebrow: "Next sessions",
    title: "Pick the right night before capacity closes.",
    body:
      "Every session has its own tempo, guest profile and room energy. Check what changes each night and book the format that fits your group.",
    items: [
      {
        date: "FRI 04 APR",
        label: "Resident code",
        title: "Pulse Circuit",
        body: "La residencia principal de NOXA cruza techno atmosferico, visuales generativas y un main floor planteado para peak-time largo.",
        timing: "23:45 - 06:00",
        image: pulseImage,
        highlights: ["Aera Voss all night intro", "Laser lattice show", "Guest list priority before 01:00"]
      },
      {
        date: "SAT 12 APR",
        label: "Guest headliner",
        title: "Afterglow Protocol",
        body: "Una sesion mas intensa y mas exclusiva: room split, host team completo y un cierre pensado para ticket alto y mesas grandes.",
        timing: "00:00 - 06:30",
        image: vaultImage,
        highlights: ["International guest live set", "VIP mezzanine open", "Hosted champagne service"]
      },
      {
        date: "WED 30 APR",
        label: "Holiday special",
        title: "Neon Veil",
        body: "Formato extended-hours con escena audiovisual completa, performers y un recorrido de acceso mas ceremonial desde la entrada.",
        timing: "23:30 - 07:00",
        image: coverImage,
        highlights: ["Immersive tunnel entry", "Three-room programming", "Private lounge upgrade"]
      }
    ]
  },
  residents: {
    eyebrow: "Residents and artists",
    title: "Residents shape the night from warm-up to closing pressure.",
    body:
      "NOXA runs on a tight roster of residents and selected guests, each placed with a clear role inside the room progression.",
    stats: [
      { label: "Residents", value: "06" },
      { label: "Guest slots / month", value: "08" },
      { label: "Live hybrids", value: "02" }
    ],
    items: [
      {
        stageName: "Aera Voss",
        role: "Resident / Main room",
        sonicProfile: "Hypnotic techno with high-definition transitions",
        setTime: "01:30 - 03:30",
        body: "Construye el peak central con capas progresivas, tension larga y un groove seco que define el tono premium de NOXA.",
        tags: ["Peak architect", "Melodic pressure", "Visual sync"]
      },
      {
        stageName: "Kairo Vale",
        role: "Resident / Pulse chamber",
        sonicProfile: "Leftfield house, broken rhythm and warm low-end",
        setTime: "00:30 - 02:30",
        body: "Controla la segunda sala con un set mas flexible, pensado para social energy alta y transiciones elegantes.",
        tags: ["Second room", "Warm low-end", "Late switch"]
      },
      {
        stageName: "Nyx Calder",
        role: "Live hybrid / Closing",
        sonicProfile: "Live synth textures, vocal cuts and cinematic club pacing",
        setTime: "04:00 - close",
        body: "Firma los cierres mas memorables del club con un formato medio live que eleva el final de la noche sin romper coherencia.",
        tags: ["Closing set", "Hybrid live", "Cinematic finish"]
      }
    ]
  },
  vip: {
    eyebrow: "VIP and table service",
    title: "Reserve the table that matches how you want to move through the night.",
    body:
      "Choose between main-floor energy, stronger sightlines or a private mezzanine suite with dedicated host service and faster entry.",
    image: vaultImage,
    chips: ["Hosted arrival", "Bottle service", "Private mezzanine", "Fast lane entry"],
    servicePoints: [
      "Tables are built for groups who want pace, privacy or a stronger arrival ritual.",
      "Each tier makes capacity, bottle service and room position clear before you book.",
      "Guest relations confirms requests in priority order and locks the final setup before doors."
    ],
    tiers: [
      {
        label: "Entry tier",
        title: "Orbit Table",
        price: "From 600 EUR",
        body: "Mesa principal para cuatro personas con acceso hosted y situacion cercana al main floor sin perder comodidad.",
        perks: ["4 guests", "Priority lane", "1 premium bottle", "Dedicated host"]
      },
      {
        label: "Signature tier",
        title: "Signal Booth",
        price: "From 1,200 EUR",
        body: "Formato para seis personas con mejor angulo de pista, consumo elevado y una experiencia mas cuidada desde el acceso.",
        perks: ["6 guests", "Hosted check-in", "2 premium bottles", "Private service desk"]
      },
      {
        label: "Private tier",
        title: "Afterglow Suite",
        price: "From 2,400 EUR",
        body: "La opcion mas exclusiva: suite de mezzanine con privacidad, vista completa y configuracion para momentos especiales o clientela premium.",
        perks: ["10 guests", "Private mezzanine", "Curated menu", "Dedicated security escort"]
      }
    ]
  },
  gallery: {
    eyebrow: "Immersive scenes",
    title: "See how the club shifts from arrival to peak hour.",
    body:
      "Arrival, floor pressure, mezzanine and signal walls. Each scene shows a different layer of the room without breaking the flow.",
    items: [
      {
        label: "Arrival",
        title: "Tunnel entry with light choreography",
        detail: "La llegada se siente ceremonial y tecnologica desde el primer metro.",
        image: tunnelImage,
        tone: "Electric entry"
      },
      {
        label: "Main floor",
        title: "A controlled vortex of cyan, magenta and pulse",
        detail: "La escena principal refuerza la lectura de hyperclub sin ruido visual barato.",
        image: coverImage,
        tone: "Peak energy"
      },
      {
        label: "Private layer",
        title: "VIP mezzanine and hosted sightlines",
        detail: "La zona elevada mantiene exclusividad real y un lenguaje mucho mas premium.",
        image: vaultImage,
        tone: "Private access"
      },
      {
        label: "Sound pulse",
        title: "Wave systems, signal walls and late-hour motion",
        detail: "Detalles visuales que traducen sonido y ritmo al lenguaje grafico de la marca.",
        image: pulseImage,
        tone: "Sonic identity"
      }
    ]
  },
  practical: {
    eyebrow: "Access and club details",
    title: "Everything you need before you arrive.",
    body:
      "Location, hours, dress code and entry policy are all visible here so your night stays smooth from booking to door.",
    cards: [
      {
        label: "Location",
        title: "Distrito Centro, Madrid",
        body: "Acceso principal por fachada privada y fast lane diferenciado para ticket priority y reservas de mesa.",
        meta: "Near Gran Via / valet partner"
      },
      {
        label: "Opening hours",
        title: "Thu - Sun / 23:30 - late",
        body: "Programacion extendida los viernes y sabados, con cierres especiales para holiday editions y takeovers.",
        meta: "Doors close at capacity"
      },
      {
        label: "Dress code",
        title: "Dark tailoring / elevated street / no sportswear",
        body: "La seleccion visual y de acceso protege el tono del club y mantiene coherencia con la experiencia premium.",
        meta: "Style-led entry policy"
      },
      {
        label: "Entry logic",
        title: "Guest list, priority pass or table booking",
        body: "Cada modo de acceso tiene una comunicacion clara para evitar friccion y mantener el control del flujo en puerta.",
        meta: "Hosted check-in available"
      }
    ],
    notes: [
      "Guest list review before confirmation",
      "Table requests answered in priority order",
      "Private event buyouts available on selected dates"
    ]
  },
  finalCta: {
    eyebrow: "Final CTA",
    title: "Choose your way in before this session closes.",
    body:
      "Join the list, secure a priority pass or reserve your table. Capacity stays curated and high-demand nights close fast.",
    chips: ["Limited capacity", "Hosted arrival", "Priority response", "Nightlife premium"],
    primaryCta: "Open guest list",
    secondaryCta: "Reserve VIP",
    tertiaryCta: "See entry details"
  },
  footer: {
    tagline:
      "NOXA runs late with curated sessions, elevated service and a room built for guests who want more than a standard club night.",
    links: [
      { label: "Next sessions", href: "#sessions" },
      { label: "Residents", href: "#residents" },
      { label: "VIP tables", href: "#vip" },
      { label: "Access", href: "#access" }
    ]
  }
};
