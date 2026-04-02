import { buildSimilarRequestHref } from "@/lib/marketing/similar-request";

export type ToteBagTone = "ivory" | "olive" | "espresso" | "sand" | "sage" | "charcoal";

type TotePromoCard = {
  eyebrow: string;
  title: string;
  body: string;
  ctaLabel: string;
  href: string;
  metric: string;
  tone: "soft" | "warm";
  productId?: string;
};

export type ToteBagProduct = {
  id: string;
  name: string;
  category: string;
  price: string;
  size: string;
  badge: string;
  body: string;
  material: string;
  tone: ToteBagTone;
  monogram: string;
};

type CollectionCard = {
  title: string;
  body: string;
  note: string;
};

type PhilosophyPoint = {
  title: string;
  body: string;
};

type CartItem = {
  productId: string;
  quantity: number;
};

export type ToteBagStoreDemoDefinition = {
  kind: "tote-bag-store";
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
  palette: {
    bg: string;
    bgSoft: string;
    panel: string;
    panelStrong: string;
    line: string;
    lineStrong: string;
    ink: string;
    muted: string;
    accent: string;
    accentStrong: string;
    accentSoft: string;
    ctaInk: string;
  };
  hero: {
    eyebrow: string;
    title: string;
    body: string;
    announcement: string;
    searchPlaceholder: string;
    quickPills: string[];
    promoCards: [TotePromoCard, TotePromoCard];
  };
  collections: {
    heading: string;
    body: string;
    items: CollectionCard[];
  };
  productsHeading: {
    title: string;
    body: string;
  };
  products: ToteBagProduct[];
  productSpotlight: {
    productId: string;
    eyebrow: string;
    title: string;
    body: string;
    price: string;
    bullets: string[];
    specs: Array<{ label: string; value: string }>;
    chips: string[];
    ctaLabel: string;
  };
  philosophy: {
    eyebrow: string;
    title: string;
    body: string;
    points: PhilosophyPoint[];
    metrics: Array<{ label: string; value: string }>;
  };
  cart: {
    title: string;
    body: string;
    items: CartItem[];
    summary: Array<{ label: string; value: string }>;
    ctaLabel: string;
    note: string;
  };
  finalCta: {
    eyebrow: string;
    title: string;
    body: string;
    chips: string[];
    primaryLabel: string;
    secondaryLabel: string;
  };
  footer: {
    tagline: string;
    columns: Array<{
      title: string;
      links: Array<{ label: string; href: string }>;
    }>;
  };
};

const coverImage = "/demos/vetra-tote-store-cover.svg";

export const toteBagStoreDemo: ToteBagStoreDemoDefinition = {
  kind: "tote-bag-store",
  slug: "vetra-carry-demo",
  identifier: "tote-bag-store-vetra-2026",
  demoTitle: "Premium Tote Store Demo",
  demoDescription:
    "Minimal ecommerce demo for a premium tote bag brand with sidebar-led store composition, curated product grid, and clear purchase hierarchy.",
  categoryId: "cat-ecommerce-venta",
  categorySlug: "ecommerce-venta",
  quoteHref: "/quote?demo=vetra-carry-demo",
  backHref: "/catalogo",
  model: {
    id: "model-vetra-carry",
    name: "Vetra Carry",
    slug: "vetra-carry",
    subtitle: "Modern tote-bag storefront with premium layout, clean merchandising, and a direct path from discovery to cart.",
    description:
      "Built for contemporary accessories brands that need a cleaner, more design-led ecommerce presence than a generic product catalogue.",
    visualStyle: "Minimal premium tote commerce",
    thumbnailImage: coverImage,
    coverImage,
    features: ["Sidebar storefront", "Collection promos", "Product grid", "Product detail"],
    ctaLabel: "View tote demo"
  },
  pageMeta: {
    businessName: "VETRA",
    sector: "E-commerce / tote bags",
    styleVariant: "Minimal direct-to-consumer accessories store",
    tagline: "Premium canvas totes for lighter routines, sharper desks, and everyday carry with restraint.",
    intro:
      "A tote bag ecommerce demo designed to feel like a resolved brand store: calmer hierarchy, product-first composition, and a premium cart experience inspired by modern commerce templates.",
    heroImage: coverImage,
    primaryCta: "Request this storefront",
    secondaryCta: "Browse collection"
  },
  navigation: [
    { label: "Overview", href: "#overview" },
    { label: "Collection", href: "#collection" },
    { label: "Product", href: "#product" },
    { label: "Materials", href: "#materials" },
    { label: "Checkout", href: "#checkout" }
  ],
  palette: {
    bg: "#f4f1ea",
    bgSoft: "#faf8f3",
    panel: "rgba(255,255,255,0.76)",
    panelStrong: "rgba(255,255,255,0.92)",
    line: "rgba(43,39,34,0.09)",
    lineStrong: "rgba(43,39,34,0.16)",
    ink: "#171411",
    muted: "rgba(58,52,46,0.72)",
    accent: "#8f9c73",
    accentStrong: "#4f6142",
    accentSoft: "rgba(143,156,115,0.18)",
    ctaInk: "#fbfaf6"
  },
  hero: {
    eyebrow: "Modern tote bag store",
    title: "Carry less noise. Keep the bag.",
    body:
      "VETRA sells premium everyday totes with a layout that feels like a contemporary store, not a crowded marketplace. Clear promotion blocks, disciplined spacing, and a right-hand cart keep the experience commercial without losing taste.",
    announcement: "New season drop: soft canvas, leather handles, and laptop-ready interiors.",
    searchPlaceholder: "Search collection, size or finish",
    quickPills: ["Japanese canvas", "13-inch laptop fit", "48 h dispatch", "30-day returns"],
    promoCards: [
      {
        eyebrow: "Collection edit",
        title: "Core Tote Collection",
        body: "Four neutral silhouettes built for desk, commute, and weekend carry.",
        ctaLabel: "See collection",
        href: "#collection",
        metric: "Best sellers",
        tone: "soft"
      },
      {
        eyebrow: "Limited drop",
        title: "Structured canvas in olive and bone.",
        body: "A sharper everyday tote with reinforced base, slim profile, and subtle monogram panel.",
        ctaLabel: "Open featured tote",
        href: "#product",
        metric: "New arrival",
        tone: "warm",
        productId: "meridian-canvas-tote"
      }
    ]
  },
  collections: {
    heading: "A cleaner collection flow for a product brand that wants to look ready to sell.",
    body:
      "The store front loads one clear collection pitch, a promotional product story, and a tidy product grid that keeps the bags doing the work.",
    items: [
      {
        title: "Daily Carry",
        body: "Laptop-safe totes with full zip top, structured base, and enough polish for workday use.",
        note: "Office-ready edit"
      },
      {
        title: "Soft Utility",
        body: "Slouchier silhouettes with lighter hardware and a more relaxed shoulder fall.",
        note: "Weekend shapes"
      },
      {
        title: "Travel Canvas",
        body: "Larger carryalls designed around overnight packing, shoes, and quick internal organisation.",
        note: "Short-haul set"
      }
    ]
  },
  productsHeading: {
    title: "Popular collection",
    body: "Minimal cards, product-first silhouettes, and quick shopping cues without discount-store clutter."
  },
  products: [
    {
      id: "meridian-canvas-tote",
      name: "Meridian Canvas Tote",
      category: "Structured daily bag",
      price: "EUR 198",
      size: "M",
      badge: "Best seller",
      body: "Structured daily tote with magnetic top line, padded base, and detachable inside pouch.",
      material: "Organic canvas with vegetable-tanned handles",
      tone: "olive",
      monogram: "VETRA"
    },
    {
      id: "alder-commuter-tote",
      name: "Alder Commuter Tote",
      category: "Laptop tote",
      price: "EUR 214",
      size: "L",
      badge: "13-inch fit",
      body: "Slim commuter profile with reinforced shoulder drop and dedicated laptop sleeve.",
      material: "Dense twill canvas with matte cotton lining",
      tone: "ivory",
      monogram: "Alder"
    },
    {
      id: "sable-weekend-carry",
      name: "Sable Weekend Carry",
      category: "Travel tote",
      price: "EUR 232",
      size: "L",
      badge: "Weekend",
      body: "Wider tote for short trips, extra layers, and cleaner packing than a soft duffel.",
      material: "Waxed cotton canvas with leather base trims",
      tone: "espresso",
      monogram: "Sable"
    },
    {
      id: "fawn-market-tote",
      name: "Fawn Market Tote",
      category: "Soft shoulder bag",
      price: "EUR 176",
      size: "M",
      badge: "Lightweight",
      body: "Open-top carryall with softer body and longer handles for an easier everyday drape.",
      material: "Stonewashed canvas with cotton tape binding",
      tone: "sand",
      monogram: "Fawn"
    },
    {
      id: "morrow-studio-carry",
      name: "Morrow Studio Carry",
      category: "Work tote",
      price: "EUR 206",
      size: "M",
      badge: "New drop",
      body: "Minimal studio tote with internal organiser strip and clean edge-painted handles.",
      material: "Compact duck canvas with bonded pocket panels",
      tone: "sage",
      monogram: "Morrow"
    },
    {
      id: "linea-city-tote",
      name: "Linea City Tote",
      category: "Compact tote",
      price: "EUR 184",
      size: "S",
      badge: "City size",
      body: "Scaled-down tote for daily essentials, paperback, bottle, and small tablet carry.",
      material: "Smooth cotton canvas with hidden snap closure",
      tone: "charcoal",
      monogram: "Linea"
    }
  ],
  productSpotlight: {
    productId: "meridian-canvas-tote",
    eyebrow: "Product view",
    title: "Meridian is the hero tote: structured enough for work, quiet enough for every day.",
    body:
      "The product detail section stays sober and commercial. Materials, fit, colour options, and carry utility are visible in one pass, which keeps the page closer to a premium Shopify build than to an editorial-only landing.",
    price: "EUR 198",
    bullets: [
      "Structured base so the tote keeps its shape on desk or floor.",
      "Interior sleeve fits up to a 13-inch laptop without bulk.",
      "Magnetic closure and zipped pouch keep the opening visually clean.",
      "Canvas and leather palette stays neutral across seasons."
    ],
    specs: [
      { label: "Height", value: "34 cm" },
      { label: "Width", value: "39 cm" },
      { label: "Drop", value: "24 cm" },
      { label: "Weight", value: "620 g" }
    ],
    chips: ["Olive", "Bone", "Espresso"],
    ctaLabel: "Add Meridian to cart"
  },
  philosophy: {
    eyebrow: "Brand and materials",
    title: "A tote brand with a point of view: lighter utility, cleaner finish, better repeat use.",
    body:
      "Below the storefront canvas, the demo slows down and justifies the product. It explains canvas choice, build decisions, and why the bags feel premium without losing everyday practicality.",
    points: [
      {
        title: "Material restraint",
        body: "Dense cotton canvas, matte hardware, and controlled stitching keep the product feeling quiet rather than over-designed."
      },
      {
        title: "Useful details",
        body: "Laptop sleeves, bottle loops, key clips, and reinforced bases are built in, not advertised like gimmicks."
      },
      {
        title: "Everyday lifespan",
        body: "The brand position is durability with refinement: pieces meant to age well across work, travel, and daily use."
      }
    ],
    metrics: [
      { label: "Canvas weight", value: "18 oz" },
      { label: "Reorder rate", value: "36%" },
      { label: "Dispatch", value: "48 h" }
    ]
  },
  cart: {
    title: "My Cart",
    body: "A compact checkout rail that keeps price, quantity, and purchase intent always visible on desktop.",
    items: [
      { productId: "meridian-canvas-tote", quantity: 1 },
      { productId: "alder-commuter-tote", quantity: 1 }
    ],
    summary: [
      { label: "Subtotal", value: "EUR 412" },
      { label: "Shipping", value: "Free" },
      { label: "Tax", value: "Calculated at checkout" }
    ],
    ctaLabel: "Proceed to checkout",
    note: "Demo checkout only. In production this panel can connect to Shopify, Medusa, or a custom cart."
  },
  finalCta: {
    eyebrow: "Clear purchase CTA",
    title: "The closing section behaves like a real store: one product CTA, one business CTA, no fluff.",
    body:
      "This keeps the demo useful inside the catalogue. It shows the commerce direction, but also makes it easy to request a similar build for a real brand.",
    chips: ["Responsive storefront", "Minimal checkout cues", "Product-led hierarchy", "Premium neutral palette"],
    primaryLabel: "Request this demo",
    secondaryLabel: "Browse featured tote"
  },
  footer: {
    tagline:
      "Premium tote-bag ecommerce with a benchmark-led composition: left navigation, centre merchandising, right cart, and calmer brand storytelling below.",
    columns: [
      {
        title: "Shop",
        links: [
          { label: "Collection", href: "#collection" },
          { label: "Product view", href: "#product" },
          { label: "Checkout", href: "#checkout" }
        ]
      },
      {
        title: "Brand",
        links: [
          { label: "Materials", href: "#materials" },
          { label: "Contacto", href: buildSimilarRequestHref({ demoSlug: "vetra-carry-demo" }) },
          { label: "Solicitar llamada", href: "/book" }
        ]
      },
      {
        title: "Support",
        links: [
          { label: "Catalogo", href: "/catalogo" },
          { label: "Pedir propuesta", href: "/quote?demo=vetra-carry-demo" },
          { label: "Contacto", href: "/contact" }
        ]
      }
    ]
  }
};
