import { buildSimilarRequestHref } from "@/lib/marketing/similar-request";

type ArchitecturalPalette = {
  bg: string;
  bgSoft: string;
  bgStrong: string;
  panel: string;
  panelSoft: string;
  line: string;
  lineStrong: string;
  ink: string;
  muted: string;
  accent: string;
  accentSoft: string;
  accentStrong: string;
  steel: string;
  sand: string;
  moss: string;
  ctaInk: string;
};

type HeroStat = {
  label: string;
  value: string;
};

type Spotlight = {
  label: string;
  value: string;
};

type BentoCard = {
  id: string;
  eyebrow: string;
  title: string;
  body: string;
  metric: string;
  image: string;
  tone: "light" | "dark" | "warm";
  span: "hero" | "tall" | "wide" | "card";
};

type CollectionCard = {
  name: string;
  category: string;
  price: string;
  body: string;
  image: string;
  tags: string[];
};

type ProductDetail = {
  eyebrow: string;
  title: string;
  body: string;
  price: string;
  availability: string;
  image: string;
  specs: Array<{ label: string; value: string }>;
  finishes: string[];
  inclusions: string[];
};

type PhilosophyPoint = {
  title: string;
  body: string;
};

export type PremiumArchitecturalEcommerceDemoDefinition = {
  kind: "architectural-ecommerce-premium";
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
  palette: ArchitecturalPalette;
  hero: {
    eyebrow: string;
    wordmark: string;
    title: string;
    statement: string;
    description: string;
    badges: string[];
    stats: HeroStat[];
    spotlight: Spotlight[];
    sceneImage: string;
  };
  bento: {
    heading: string;
    body: string;
    cards: BentoCard[];
  };
  collections: {
    heading: string;
    body: string;
    items: CollectionCard[];
  };
  productDetail: ProductDetail;
  philosophy: {
    eyebrow: string;
    title: string;
    body: string;
    image: string;
    points: PhilosophyPoint[];
    quote: {
      body: string;
      name: string;
      role: string;
    };
  };
  cta: {
    eyebrow: string;
    title: string;
    body: string;
    chips: string[];
  };
  footer: {
    tagline: string;
    links: Array<{ label: string; href: string }>;
  };
};

const sceneImage = "/demos/kova-habitat-scene.svg";
const nightImage = "/demos/kova-habitat-night.svg";
const loungeImage = "/demos/kova-lounge-system.svg";
const materialImage = "/demos/kova-material-study.svg";

export const premiumArchitecturalEcommerceDemo: PremiumArchitecturalEcommerceDemoDefinition = {
  kind: "architectural-ecommerce-premium",
  slug: "kova-habitat-demo",
  identifier: "premium-architectural-ecommerce-kova-habitat-2026",
  demoTitle: "Architectural E-commerce Demo",
  demoDescription:
    "Design-led ecommerce demo for contemporary outdoor living brands, with monumental hero composition, modular bento merchandising, and premium product storytelling.",
  categoryId: "cat-ecommerce-venta",
  categorySlug: "ecommerce-venta",
  quoteHref: "/quote?demo=kova-habitat-demo",
  backHref: "/catalogo",
  model: {
    id: "model-kova-habitat",
    name: "KOVA Habitat",
    slug: "kova-habitat",
    subtitle: "Architectural commerce for contemporary outdoor living, modular objects, and premium field systems.",
    description:
      "Built for design-first brands that sell refined outdoor products, compact shelters, and lifestyle systems with a more editorial commercial language.",
    visualStyle: "Architectural minimal ecommerce",
    thumbnailImage: sceneImage,
    coverImage: sceneImage,
    features: ["Monumental hero", "Bento grid", "Collection edit", "Product detail"],
    ctaLabel: "View demo"
  },
  pageMeta: {
    businessName: "KOVA Habitat",
    sector: "E-commerce / living design",
    styleVariant: "Editorial architectural commerce",
    tagline: "Quiet objects, modular shelters, and a storefront designed like a contemporary product brand.",
    intro:
      "A premium ecommerce demo for brands selling outdoor systems, modular living objects, and architectural product collections with more atmosphere and more control than a generic store.",
    heroImage: sceneImage,
    primaryCta: "Request this direction",
    secondaryCta: "View collection"
  },
  navigation: [
    { label: "System", href: "#system" },
    { label: "Collection", href: "#collection" },
    { label: "Product", href: "#product" },
    { label: "Philosophy", href: "#philosophy" },
    { label: "Contact", href: "#cta" }
  ],
  palette: {
    bg: "#f5f1eb",
    bgSoft: "#faf7f2",
    bgStrong: "#e7e0d6",
    panel: "rgba(255,255,255,0.68)",
    panelSoft: "rgba(248,244,238,0.82)",
    line: "rgba(19,18,17,0.11)",
    lineStrong: "rgba(19,18,17,0.18)",
    ink: "#111110",
    muted: "rgba(17,17,16,0.66)",
    accent: "#915a38",
    accentSoft: "rgba(145,90,56,0.12)",
    accentStrong: "#5a3722",
    steel: "#7d8a94",
    sand: "#d4cabd",
    moss: "#687161",
    ctaInk: "#f8f4ef"
  },
  hero: {
    eyebrow: "Architectural ecommerce",
    wordmark: "KOVA",
    title: "Objects for quieter terrain.",
    statement: "A premium storefront for modular shelters, field seating, and technical outdoor systems.",
    description:
      "KOVA Habitat frames product like a design collection instead of a crowded catalogue. Monumental imagery, tight copy, and restrained merchandising make the brand feel architectural, current, and immediately sellable.",
    badges: ["Build-to-order", "Material samples in 48 h", "EU assembly partners", "8-year structural warranty"],
    stats: [
      { label: "Sample kit", value: "48 h" },
      { label: "Recycled aluminium", value: "92%" },
      { label: "Build cycle", value: "8 weeks" }
    ],
    spotlight: [
      { label: "Launch edit", value: "Shelter S.01" },
      { label: "Material mode", value: "Corten / veil / stone" },
      { label: "Commercial tone", value: "Quiet confidence" }
    ],
    sceneImage
  },
  bento: {
    heading: "A modular grid that sells the collection like a design system, not a product dump.",
    body:
      "The middle of the page behaves like a curated showroom: one dominant architectural object, two supporting commerce cards, and a tighter rhythm of material, technology, and lifestyle proof.",
    cards: [
      {
        id: "shelter",
        eyebrow: "Hero architecture",
        title: "Shelter S.01",
        body: "A compact outdoor room for terraces, hospitality decks, and retreat landscapes.",
        metric: "From EUR 28,600",
        image: sceneImage,
        tone: "light",
        span: "hero"
      },
      {
        id: "materials",
        eyebrow: "Material lab",
        title: "Corten skin, marine veil, thermal stone.",
        body: "Finish studies are part of the product story, not hidden in a PDF spec sheet.",
        metric: "12 finish combinations",
        image: materialImage,
        tone: "dark",
        span: "tall"
      },
      {
        id: "lounge",
        eyebrow: "Field seating",
        title: "Low modules for terraces and roof gardens.",
        body: "Deep cushions, powder-coated frames, and restrained geometry for premium exterior use.",
        metric: "3-piece system",
        image: loungeImage,
        tone: "warm",
        span: "card"
      },
      {
        id: "night",
        eyebrow: "Ambient mode",
        title: "Light, glow, and evening hospitality.",
        body: "Night renders introduce warmth, hospitality, and lived-in atmosphere without leaving the visual language.",
        metric: "2700K integrated lighting",
        image: nightImage,
        tone: "dark",
        span: "wide"
      }
    ]
  },
  collections: {
    heading: "Collection blocks stay sparse, visual, and commercially decisive.",
    body:
      "Each edit is framed like a launch module so the shopper understands category, mood, and value before entering a detailed product conversation.",
    items: [
      {
        name: "Terrain Series",
        category: "Shelters",
        price: "From EUR 28,600",
        body: "Compact outdoor rooms designed for private estates, design hotels, and refined hospitality terraces.",
        image: sceneImage,
        tags: ["Flagship", "Build-to-order", "Architectural"]
      },
      {
        name: "Field Seating",
        category: "Outdoor lounge",
        price: "From EUR 4,900",
        body: "Low-profile seating modules with deeper proportions and a restrained silhouette made for long exterior use.",
        image: loungeImage,
        tags: ["Best seller", "Contract-ready", "Replaceable covers"]
      },
      {
        name: "Material Editions",
        category: "Accessories / finishes",
        price: "From EUR 680",
        body: "Swatch-led lighting and accent objects built to connect the larger shelter system with smaller commercial add-ons.",
        image: materialImage,
        tags: ["Accessory lane", "Finish-led", "Cross-sell"]
      }
    ]
  },
  productDetail: {
    eyebrow: "Product detail",
    title: "Shelter S.01",
    body:
      "The product section behaves like a premium PDP: one dominant visual, concise specification blocks, finish logic, and a commercial CTA designed for a serious enquiry or guided configuration.",
    price: "EUR 28,600",
    availability: "Lead time: 8 weeks from material approval",
    image: nightImage,
    specs: [
      { label: "Footprint", value: "3.6 m x 4.4 m" },
      { label: "Envelope", value: "Powder-coated aluminium + thermal veil" },
      { label: "Power", value: "Integrated low-voltage lighting" },
      { label: "Use case", value: "Private outdoor room / hospitality suite" }
    ],
    finishes: ["Oxide bronze", "Graphite frame", "Limestone deck"],
    inclusions: ["Site consultation call", "Material sample box", "Delivery coordination", "Assembly guide"]
  },
  philosophy: {
    eyebrow: "Brand philosophy",
    title: "The brand story justifies the price point by slowing the page down at the right moment.",
    body:
      "This section turns the demo from a simple showroom into a serious brand site. It gives space to process, materials, and the point of view behind the objects before the final commercial ask.",
    image: materialImage,
    points: [
      {
        title: "Objects are composed around spatial calm.",
        body: "Whitespace, scale, and tight copy make each product feel deliberate rather than over-explained."
      },
      {
        title: "Materials are treated as a selling surface.",
        body: "Finishes, textures, and construction details become part of the visual hierarchy instead of technical residue."
      },
      {
        title: "Commerce stays present without becoming aggressive.",
        body: "The path to enquiry is clear, but the design never collapses into loud store behaviour."
      }
    ],
    quote: {
      body: "We wanted the site to feel like a product world first and an ecommerce experience second, while still making serious buying intent easy to act on.",
      name: "Mila Serrat",
      role: "Founder, KOVA Habitat"
    }
  },
  cta: {
    eyebrow: "Commercial CTA",
    title: "Use this direction when the product is strong enough to deserve more restraint.",
    body:
      "The demo is built for brands selling design-led outdoor objects, modular living systems, hospitality editions, or premium architectural accessories that need to look expensive before they ever talk price.",
    chips: ["Design commerce", "Outdoor premium", "Hospitality-ready", "SEO-ready"]
  },
  footer: {
    tagline:
      "A premium ecommerce demo for contemporary living brands that need monumental composition, modular merchandising, and a storefront serious enough to sell high-value product.",
    links: [
      { label: "Back to catalog", href: "/catalogo" },
      { label: "Request something similar", href: buildSimilarRequestHref({ demoSlug: "kova-habitat-demo" }) },
      { label: "Book a call", href: "/book" },
      { label: "Contact", href: "/contact" }
    ]
  }
};
