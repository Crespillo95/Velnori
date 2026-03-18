import { buildSimilarRequestHref } from "@/lib/marketing/similar-request";

type MinimalShopPalette = {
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
  sage: string;
  sand: string;
  cocoa: string;
  ctaInk: string;
};

type PackshotKind = "bottle" | "pump" | "jar" | "dropper";

type PackshotStyle = {
  kind: PackshotKind;
  shell: string;
  shellSoft: string;
  cap: string;
  label: string;
  glow: string;
  cardBackground: string;
};

type FeaturedProduct = {
  id: string;
  name: string;
  category: string;
  price: string;
  badge: string;
  description: string;
  note: string;
  packshot: PackshotStyle;
};

type CollectionCard = {
  eyebrow: string;
  title: string;
  body: string;
  note: string;
  accent: string;
  image: string;
  tags: string[];
};

type ValueProp = {
  id: "materials" | "shipping" | "returns" | "refill";
  title: string;
  body: string;
  metric: string;
};

type Testimonial = {
  quote: string;
  name: string;
  role: string;
};

export type MinimalShopDemoDefinition = {
  kind: "minimal-shop-ecommerce";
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
  palette: MinimalShopPalette;
  hero: {
    eyebrow: string;
    title: string;
    statement: string;
    description: string;
    badges: string[];
    stats: Array<{ label: string; value: string }>;
    spotlight: Array<{ label: string; value: string }>;
    sceneImage: string;
    detailImage: string;
  };
  featuredProducts: {
    heading: string;
    body: string;
    items: FeaturedProduct[];
  };
  collections: {
    heading: string;
    body: string;
    items: CollectionCard[];
  };
  valueProps: {
    heading: string;
    body: string;
    items: ValueProp[];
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
  campaign: {
    eyebrow: string;
    title: string;
    body: string;
    ticker: string[];
  };
  proof: {
    heading: string;
    body: string;
    stats: Array<{ label: string; value: string }>;
    testimonials: Testimonial[];
    trustMarks: string[];
  };
  newsletter: {
    eyebrow?: string;
    heading: string;
    body: string;
    placeholder: string;
    buttonLabel: string;
    ctaHref?: string;
    chips: string[];
    disclaimer: string;
  };
  footer: {
    tagline: string;
    links: Array<{ label: string; href: string }>;
  };
};

const sceneImage = "/demos/serein-atelier-scene.svg";
const detailImage = "/demos/serein-atelier-closeup.svg";
const coverImage = "/demos/serein-minimal-shop-cover.svg";

export const minimalShopDemo: MinimalShopDemoDefinition = {
  kind: "minimal-shop-ecommerce",
  slug: "serein-atelier-demo",
  identifier: "minimal-shop-demo-serein-atelier-2026",
  demoTitle: "Minimal Shop Campaign Demo",
  demoDescription:
    "Elevated skincare storefront demo with campaign-style hero composition, art-directed product merchandising, richer motion, and a more editorial ecommerce rhythm.",
  categoryId: "cat-ecommerce-venta",
  categorySlug: "ecommerce-venta",
  quoteHref: "/quote?demo=serein-atelier-demo",
  backHref: "/catalogo",
  model: {
    id: "model-serein-atelier",
    name: "Serein Atelier",
    slug: "serein-atelier",
    subtitle: "Minimal skincare storefront with editorial pacing, clean product emphasis, and premium conversion cues.",
    description:
      "Built for elevated skincare, wellness, or beauty brands that need a cleaner storefront language than a generic catalog template.",
    visualStyle: "Minimal premium storefront",
    thumbnailImage: coverImage,
    coverImage,
    features: ["Hero commerce", "Product grid", "Collections", "Editorial story"],
    ctaLabel: "View demo"
  },
  pageMeta: {
    businessName: "Serein Atelier",
    sector: "E-commerce / sale",
    styleVariant: "Editorial campaign commerce",
    tagline: "Quiet formulas, campaign-level composition, and a storefront built to feel like a brand world.",
    intro:
      "A modern skincare homepage demo shaped around immersive product framing, premium motion, and a softer luxury tone built for conversion.",
    heroImage: sceneImage,
    primaryCta: "Comprar la coleccion",
    secondaryCta: "Ver campana"
  },
  navigation: [
    { label: "Shop", href: "#featured" },
    { label: "Collections", href: "#collections" },
    { label: "Story", href: "#story" },
    { label: "Campaign", href: "#campaign" },
    { label: "Reviews", href: "#reviews" }
  ],
  palette: {
    bg: "#f7f3ed",
    bgSoft: "#fbf8f4",
    bgStrong: "#ece5dc",
    panel: "rgba(255, 252, 247, 0.84)",
    panelSoft: "rgba(248, 242, 234, 0.72)",
    line: "rgba(82, 66, 52, 0.11)",
    lineStrong: "rgba(82, 66, 52, 0.18)",
    ink: "#1b1713",
    muted: "rgba(49, 40, 32, 0.72)",
    accent: "#9da58f",
    accentSoft: "rgba(157, 165, 143, 0.18)",
    accentStrong: "#6e7660",
    sage: "#cfd7c1",
    sand: "#dbc9b6",
    cocoa: "#7d6654",
    ctaInk: "#f8f5ef"
  },
  hero: {
    eyebrow: "Minimal skincare storefront",
    title: "Skincare pared back, then art directed to sell.",
    statement: "A high-end storefront for formulas designed to earn repeat purchase, not just first-click attention.",
    description:
      "Serein Atelier frames skincare like a campaign page rather than a template catalog. The result is calmer in language, richer in composition, and sharper in its path from curiosity to cart.",
    badges: ["New drop", "48-hour dispatch", "Refill-ready bottles", "30-day returns"],
    stats: [
      { label: "Average review", value: "4.9 / 5" },
      { label: "Repeat customers", value: "41%" },
      { label: "Ships from", value: "Madrid studio" }
    ],
    spotlight: [
      { label: "Formula focus", value: "Barrier repair" },
      { label: "Launch mode", value: "Quiet campaign" },
      { label: "Collection pacing", value: "3 core rituals" }
    ],
    sceneImage,
    detailImage
  },
  featuredProducts: {
    heading: "Featured essentials arranged like a premium edit, not a crowded storefront.",
    body:
      "The merchandising is intentionally uneven: one hero product, supporting tiles with more tension, and enough hover polish to keep the shop feeling designed instead of assembled.",
    items: [
      {
        id: "veil-cleanser",
        name: "Veil Cleanser",
        category: "Daily cleanse",
        price: "€32",
        badge: "New",
        description: "A low-foam gel cleanser designed for daily reset and a softer morning routine.",
        note: "Studio launch",
        packshot: {
          kind: "pump",
          shell: "#e7ddd1",
          shellSoft: "#f8f2ea",
          cap: "#b29e87",
          label: "#7f6b56",
          glow: "rgba(219, 201, 182, 0.46)",
          cardBackground: "linear-gradient(180deg,#f8f3ec,#eee6dc)"
        }
      },
      {
        id: "phase-serum",
        name: "Phase Serum",
        category: "Barrier serum",
        price: "€54",
        badge: "Best seller",
        description: "A concentrated serum made to strengthen the barrier and calm visible stress with a polished satin finish.",
        note: "Most reordered",
        packshot: {
          kind: "dropper",
          shell: "#d8e0cf",
          shellSoft: "#f4f8ee",
          cap: "#6f7660",
          label: "#6f7660",
          glow: "rgba(157, 165, 143, 0.42)",
          cardBackground: "linear-gradient(180deg,#f5f6f0,#e6eadf)"
        }
      },
      {
        id: "form-cream",
        name: "Form Cream",
        category: "Daily moisture",
        price: "€48",
        badge: "Core ritual",
        description: "A dense but weightless cream with a finish that keeps the routine polished and visually quiet.",
        note: "Pairs with serum",
        packshot: {
          kind: "jar",
          shell: "#e9e0d6",
          shellSoft: "#faf6f1",
          cap: "#8f7764",
          label: "#8f7764",
          glow: "rgba(143, 119, 100, 0.3)",
          cardBackground: "linear-gradient(180deg,#faf6f2,#efe6dd)"
        }
      },
      {
        id: "night-oil",
        name: "Night Oil",
        category: "Overnight finish",
        price: "€62",
        badge: "Limited",
        description: "A richer finishing oil for evening recovery and a slower end-of-day ritual with more ceremony.",
        note: "Small-batch release",
        packshot: {
          kind: "bottle",
          shell: "#d6c5b7",
          shellSoft: "#f2e8e0",
          cap: "#7d6654",
          label: "#7d6654",
          glow: "rgba(125, 102, 84, 0.34)",
          cardBackground: "linear-gradient(180deg,#f7f0ea,#eadfd3)"
        }
      }
    ]
  },
  collections: {
    heading: "Collections act like shopping paths with stronger editorial framing.",
    body:
      "Each block has its own cadence, crop, and visual weight so the page feels paced like a campaign rather than repeating one category-card pattern.",
    items: [
      {
        eyebrow: "Morning layer",
        title: "Daily Reset",
        body: "A calmer two-step routine for clean skin, fast mornings, and consistent texture.",
        note: "Cleanser, serum, cream",
        accent: "#d8e0cf",
        image: detailImage,
        tags: ["Everyday", "Balanced", "Soft finish"]
      },
      {
        eyebrow: "Barrier support",
        title: "Repair Edit",
        body: "Built for compromised, dry, or reactive skin that needs repair without visual noise.",
        note: "Serum-led ritual",
        accent: "#c6d0bc",
        image: sceneImage,
        tags: ["Recovery", "Fragrance-free", "Layerable"]
      },
      {
        eyebrow: "Travel ready",
        title: "Carry Set",
        body: "A compact trio prepared for short stays, hand luggage, and hotel-bathroom lighting.",
        note: "Limited seasonal bundle",
        accent: "#e3d3c5",
        image: detailImage,
        tags: ["Mini sizes", "Giftable", "Quiet luxury"]
      }
    ]
  },
  valueProps: {
    heading: "Short, believable promises positioned where trust actually helps conversion.",
    body:
      "Instead of hiding reassurance at the end, the page folds operations and quality signals into the visual system so trust feels designed in, not bolted on.",
    items: [
      {
        id: "materials",
        title: "Formulated in small batches",
        body: "Every release is framed as a considered product decision, not a mass-market restock.",
        metric: "Small batch"
      },
      {
        id: "shipping",
        title: "48-hour dispatch on in-stock items",
        body: "Fast shipping is presented as a clean operational detail, not a loud promotional banner.",
        metric: "48 h"
      },
      {
        id: "refill",
        title: "Refill-ready packaging",
        body: "Reusable bottle language adds long-term value and supports a more premium perception.",
        metric: "Refill option"
      },
      {
        id: "returns",
        title: "30-day easy returns",
        body: "A clear returns promise reduces hesitation without forcing the interface into a discount tone.",
        metric: "30 days"
      }
    ]
  },
  story: {
    eyebrow: "Editorial product story",
    title: "The homepage behaves like a refined store counter: tactile, calm, and slightly cinematic.",
    body:
      "This section slows the rhythm just enough for the brand to explain sourcing, texture, packaging, and ritual without losing the customer. It is aspirational, but still unmistakably commercial.",
    image: detailImage,
    points: [
      "Whitespace is used as part of the product presentation, not just empty space.",
      "Crops, overlays, and mixed panel sizes keep the page moving without turning noisy.",
      "Typography and composition create a premium beauty direction without copying a generic Shopify theme."
    ],
    quote: {
      body: "We wanted the feeling of a luxury counter campaign, translated into a homepage that still sells quickly.",
      name: "Leonie Hart",
      role: "Creative director, Serein Atelier"
    }
  },
  campaign: {
    eyebrow: "Campaign strip",
    title: "Quiet release. Strong visual memory.",
    body:
      "A pacing section designed to break the scroll with more attitude: larger type, subtle drift, and a stronger sense of drop energy between the softer editorial blocks.",
    ticker: ["Refill-ready", "Barrier-first", "Quiet campaign", "Design-led skincare", "Limited seasonal release"]
  },
  proof: {
    heading: "Social proof stays understated, but it still feels earned and visible.",
    body:
      "Reviews, reorder behavior, and trust marks are treated like part of the composition. They support the luxury tone instead of breaking it with noisy widgets or crowded badges.",
    stats: [
      { label: "Verified reviews", value: "1,284" },
      { label: "Average reorder window", value: "43 days" },
      { label: "Return rate", value: "1.7%" }
    ],
    testimonials: [
      {
        quote: "The site feels expensive in the right way. The products are easy to understand, and the journey to checkout is almost effortless.",
        name: "Mara Lewis",
        role: "Repeat customer"
      },
      {
        quote: "It reads like an editorial beauty brand but still behaves like a serious storefront. That balance is hard to get right.",
        name: "Evan Clarke",
        role: "Brand consultant"
      }
    ],
    trustMarks: ["Dermatologist reviewed", "Cruelty free", "Refill program", "Secure checkout ready"]
  },
  newsletter: {
    heading: "Join the private list for replenishment notes and quiet product releases.",
    body:
      "Positioned as a premium invitation instead of a pop-up discount. The block is built for early access, restocks, and brand notes without damaging the campaign tone.",
    placeholder: "Email address",
    buttonLabel: "Join the list",
    chips: ["Early access", "Restock notices", "Monthly notes"],
    disclaimer:
      "Este bloque ya puede captar leads por email y despues puede ampliarse con la herramienta de newsletter o CRM que prefiera el proyecto."
  },
  footer: {
    tagline: "A premium ecommerce demo for skincare, wellness, and beauty brands that need stronger art direction, richer motion, and a more campaign-led storefront.",
    links: [
      { label: "Volver al catalogo", href: "/catalogo" },
      { label: "Pedir algo similar", href: buildSimilarRequestHref({ demoSlug: "serein-atelier-demo" }) },
      { label: "Solicitar llamada", href: "/book" },
      { label: "Catalog", href: "/catalogo" }
    ]
  }
};
