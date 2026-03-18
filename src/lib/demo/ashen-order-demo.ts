import { buildSimilarRequestHref } from "@/lib/marketing/similar-request";

type AshenOrderPalette = {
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
  ember: string;
  gold: string;
  ctaInk: string;
};

type MosaicCard = {
  label: string;
  title: string;
  palette: string;
};

type Pillar = {
  title: string;
  body: string;
  signal: string;
};

type ShowcaseCard = {
  label: string;
  title: string;
  body: string;
  note: string;
};

type HouseCard = {
  name: string;
  role: string;
  body: string;
  sigil: string;
};

type FooterLink = {
  label: string;
  href: string;
};

export type AshenOrderDemoDefinition = {
  kind: "immersive-membership-event";
  slug: string;
  identifier: string;
  demoTitle: string;
  demoDescription: string;
  categoryId: string;
  categorySlug: string;
  quoteHref: string;
  similarHref: string;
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
  palette: AshenOrderPalette;
  topBar: {
    brand: string;
    primaryNav: Array<{ label: string; href: string }>;
    utility: string[];
  };
  hero: {
    eyebrow: string;
    titleTop: string;
    titleBottom: string;
    statement: string;
    description: string;
    badges: string[];
    primaryCta: string;
    secondaryCta: string;
    notice: string;
    noticeBody: string;
    mosaic: MosaicCard[];
    rail: string[];
  };
  manifesto: {
    eyebrow: string;
    title: string;
    body: string;
    oath: string;
    metrics: Array<{ value: string; label: string }>;
  };
  pillars: {
    eyebrow: string;
    title: string;
    body: string;
    items: Pillar[];
  };
  showcase: {
    eyebrow: string;
    title: string;
    body: string;
    cards: ShowcaseCard[];
    timeline: Array<{ title: string; body: string }>;
  };
  houses: {
    eyebrow: string;
    title: string;
    body: string;
    items: HouseCard[];
  };
  cta: {
    title: string;
    body: string;
    chips: string[];
    primary: string;
    secondary: string;
  };
  footer: {
    tagline: string;
    links: FooterLink[];
    utility: FooterLink[];
  };
};

const coverImage = "/demos/ashen-order-cover.svg";

export const ashenOrderDemo: AshenOrderDemoDefinition = {
  kind: "immersive-membership-event",
  slug: "ashen-order",
  identifier: "immersive-membership-event-ashen-order-2026",
  demoTitle: "Immersive Membership Landing Demo",
  demoDescription:
    "Landing premium inspirada en un universo fantasy-gaming: hero heráldico, navegación editorial, worldbuilding, pilares de valor y CTA final integrados con estética cinematográfica.",
  categoryId: "cat-eventos",
  categorySlug: "eventos",
  quoteHref: "/quote?demo=ashen-order",
  similarHref: buildSimilarRequestHref({
    demoSlug: "ashen-order",
    modelName: "The Ashen Order"
  }),
  backHref: "/catalogo",
  model: {
    id: "model-ashen-order-citadel",
    name: "The Ashen Order",
    slug: "ashen-order-citadel",
    subtitle: "Landing inmersiva para membership launches, universos narrativos y experiencias premium con identidad propia.",
    description:
      "Pensada para proyectos donde la atmosfera vende tanto como la oferta: hubs creativos, comunidades privadas, lanzamientos de universo y experiencias con worldbuilding real.",
    visualStyle: "Heraldic cinematic membership landing",
    thumbnailImage: coverImage,
    coverImage,
    features: ["Hero heráldico", "Worldbuilding editorial", "Pilares de valor", "CTA final premium"],
    ctaLabel: "Ver demo"
  },
  pageMeta: {
    businessName: "The Ashen Order",
    sector: "Immersive gaming guild launch",
    styleVariant: "Dark heraldic cinematic landing",
    tagline:
      "Una landing de universo premium donde marca, atmósfera y conversión comparten el mismo nivel de dirección de arte.",
    intro:
      "The Ashen Order plantea una guild house ficticia para jugadores, creadores y hosts de eventos narrativos. La demo replica una composición muy controlada: navegación limpia, hero iconográfico, ritmo editorial y bloques de worldbuilding que convierten identidad en interés inmediato.",
    heroImage: coverImage,
    primaryCta: "Enter the citadel",
    secondaryCta: "Read the charter"
  },
  navigation: [
    { label: "Manifesto", href: "#manifesto" },
    { label: "Pillars", href: "#pillars" },
    { label: "World", href: "#world" },
    { label: "Houses", href: "#houses" },
    { label: "Join", href: "#join" }
  ],
  palette: {
    bg: "#050505",
    bgSoft: "#0d0a08",
    panel: "rgba(14, 10, 7, 0.82)",
    panelSoft: "rgba(28, 20, 14, 0.72)",
    line: "rgba(224, 179, 103, 0.16)",
    lineStrong: "rgba(239, 210, 160, 0.3)",
    ink: "#f4ecdd",
    muted: "rgba(231, 220, 201, 0.72)",
    accent: "#db9835",
    accentStrong: "#f0c67b",
    accentSoft: "rgba(224, 166, 67, 0.16)",
    ember: "#8c4a18",
    gold: "#e0b367",
    ctaInk: "#180f08"
  },
  topBar: {
    brand: "The Ashen Order",
    primaryNav: [
      { label: "Home", href: "#top" },
      { label: "Guild Hall", href: "#manifesto" },
      { label: "Circles", href: "#houses" },
      { label: "Services", href: "#world" },
      { label: "Contact", href: "#join" }
    ],
    utility: ["Signal", "Vault"]
  },
  hero: {
    eyebrow: "Private guild launch / cinematic landing / members-only atmosphere",
    titleTop: "THE",
    titleBottom: "ASHEN ORDER",
    statement:
      "A premium gaming realm for players, builders, and hosts who want their world to feel legendary before the first signup.",
    description:
      "The composition mirrors the benchmark logic: icon-first hero, disciplined contrast, a dark portrait wall, precise navigation and CTAs that stay inside the atmosphere instead of breaking it.",
    badges: ["Live lore drops", "Member circles", "Seasonal summons", "Creator dispatches"],
    primaryCta: "Enter the citadel",
    secondaryCta: "View member circles",
    notice: "Entry notice",
    noticeBody:
      "Applications open for launch cohorts, founder passes and private briefings. The action stays visible without turning the page into a noisy signup funnel.",
    mosaic: [
      { label: "Vanguard", title: "Frontline strategy", palette: "ember" },
      { label: "Oracle", title: "Lore and signal", palette: "coal" },
      { label: "Wilds", title: "World discovery", palette: "gold" },
      { label: "Sentinel", title: "Members-only access", palette: "ember" },
      { label: "Archive", title: "Drops and dispatches", palette: "coal" },
      { label: "Crown", title: "Host circle", palette: "gold" },
      { label: "Ember", title: "Live sessions", palette: "ember" },
      { label: "Banner", title: "Seasonal rituals", palette: "coal" },
      { label: "Forge", title: "Creator tracks", palette: "gold" }
    ],
    rail: ["Home", "Lore", "Circles", "Join"]
  },
  manifesto: {
    eyebrow: "Manifesto",
    title: "Built for worlds that need myth, hierarchy and commercial clarity at once.",
    body:
      "The Ashen Order is presented as a high-end guild house: part community, part event engine, part entertainment brand. Every block is designed to feel intentional, as if a real art director shaped the story arc from emblem to CTA.",
    oath:
      "\"We do not launch with noise. We launch with symbols, ritual, curation and enough restraint to make the world feel inevitable.\"",
    metrics: [
      { value: "04", label: "Distinct member circles with different levels of access and tone" },
      { value: "12", label: "Seasonal drops, dispatches and live rituals mapped across the first campaign" },
      { value: "1", label: "Single visual doctrine from hero crest to footer CTA" }
    ]
  },
  pillars: {
    eyebrow: "Pillars of value",
    title: "The page sells more than access. It sells belonging, status and anticipation.",
    body:
      "These pillars translate benchmark energy into a structured commercial landing: atmosphere first, hierarchy second, conversion always present.",
    items: [
      {
        title: "Iconic arrival",
        body: "A crest-led hero makes the brand legible before the user reads the first sentence. The wordmark, the dark mosaic and the controlled glow do the heavy lifting.",
        signal: "Hero identity"
      },
      {
        title: "Narrative sequencing",
        body: "The scroll moves from myth to offer, from offer to circles, and from circles to invitation. Nothing feels like a generic SaaS block stack.",
        signal: "Story rhythm"
      },
      {
        title: "High-signal conversion",
        body: "CTAs are integrated as part of the world: entry, charter, circles and summons. The commercial action stays elegant and visible.",
        signal: "Premium CTA logic"
      }
    ]
  },
  showcase: {
    eyebrow: "Worldbuilding",
    title: "A showcase section should deepen the universe, not interrupt it.",
    body:
      "The world layer introduces systems, highlights and launch rituals with enough density to feel real, while still preserving a clean landing rhythm on desktop and mobile.",
    cards: [
      {
        label: "Guild Hall",
        title: "A central space for dispatches, drops and controlled access.",
        body:
          "This block frames the product or membership core: where the community gathers, where updates land and where the brand mythology becomes a usable system.",
        note: "Ideal for premium product launches and gated ecosystems."
      },
      {
        label: "War Table",
        title: "Highlights presented like operations, not like generic feature cards.",
        body:
          "Features become strategic rituals: founder briefings, creator rooms, seasonal campaigns and private recaps. The naming itself reinforces identity.",
        note: "Benchmark-inspired composition with stricter hierarchy."
      },
      {
        label: "Signal Room",
        title: "A controlled communication layer for lore, access and anticipation.",
        body:
          "Updates, application windows and member dispatches live inside the same visual doctrine, so the page feels authored from top to bottom.",
        note: "Useful for communities, entertainment drops and immersive brands."
      }
    ],
    timeline: [
      {
        title: "Season I: The Crest",
        body: "Reveal the emblem, establish the order and frame the first intake with a clear narrative premise."
      },
      {
        title: "Season II: The Summons",
        body: "Introduce live rituals, creator dispatches and tiered circles without flattening the experience into a membership grid."
      },
      {
        title: "Season III: The Keep",
        body: "Expand toward a richer platform, premium events or recurring releases while keeping the initial myth intact."
      }
    ]
  },
  houses: {
    eyebrow: "Member circles",
    title: "Different houses create texture, hierarchy and a reason to keep scrolling.",
    body:
      "Instead of generic personas, the page presents circles with narrative identity. That creates stronger memorability and a more premium feel than standard segmentation blocks.",
    items: [
      {
        name: "Vanguard Circle",
        role: "Founding members",
        body: "Early access, strategic briefings and first rights on live sessions. The commercial premium tier sits here.",
        sigil: "I"
      },
      {
        name: "Oracle Circle",
        role: "Lore and editorial",
        body: "Dispatches, story capsules and archive access for members who want the universe as much as the event.",
        sigil: "II"
      },
      {
        name: "Forge Circle",
        role: "Creators and hosts",
        body: "Private workshops, collab tracks and showcase opportunities framed like a curated guild, not an open directory.",
        sigil: "III"
      },
      {
        name: "Ember Circle",
        role: "Live rituals",
        body: "The experience tier for launches, nights, screenings or immersive gatherings with strong art direction.",
        sigil: "IV"
      }
    ]
  },
  cta: {
    title: "If the atmosphere is right, the CTA feels like an invitation, not a push.",
    body:
      "This closing panel is designed to convert without leaving the universe. It keeps the heraldic tone, the golden accent and the same sense of restraint as the opening hero.",
    chips: ["Premium benchmark fidelity", "Original brand system", "Catalog-ready demo"],
    primary: "Request a similar landing",
    secondary: "Explore more demos"
  },
  footer: {
    tagline: "A benchmark-inspired demo for immersive brands, launches and worlds that need real direction of art.",
    links: [
      { label: "Manifesto", href: "#manifesto" },
      { label: "Pillars", href: "#pillars" },
      { label: "World", href: "#world" },
      { label: "Houses", href: "#houses" }
    ],
    utility: [
      { label: "Privacy", href: "/politica-de-privacidad" },
      { label: "Cookies", href: "/politica-de-cookies" },
      { label: "Contact", href: "/contact" }
    ]
  }
};
