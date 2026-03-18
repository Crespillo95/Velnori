import { buildSimilarRequestHref } from "@/lib/marketing/similar-request";

type ShopifyPremiumPalette = {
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
  stage: string;
  stageSoft: string;
  ctaInk: string;
};

export type ShopifyPremiumFurnitureKind = "chair" | "sofa" | "bench" | "lamp" | "table" | "shelf";
export type ShopifyPremiumTone = "olive" | "walnut" | "stone" | "sand" | "charcoal" | "clay";

export type ShopifyPremiumProduct = {
  id: string;
  name: string;
  category: string;
  collection: string;
  price: string;
  badge: string;
  description: string;
  note: string;
  material: string;
  dimensions: string;
  shipping: string;
  kind: ShopifyPremiumFurnitureKind;
  tone: ShopifyPremiumTone;
  accent: string;
  colors: string[];
};

type CategoryCard = {
  eyebrow: string;
  title: string;
  body: string;
  href: string;
  kind: ShopifyPremiumFurnitureKind;
  tone: ShopifyPremiumTone;
};

type Review = {
  quote: string;
  author: string;
  role: string;
};

export type ShopifyPremiumEcommerceDemoDefinition = {
  kind: "shopify-premium-ecommerce";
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
  palette: ShopifyPremiumPalette;
  navigation: Array<{ label: string; href: string }>;
  home: {
    eyebrow: string;
    title: string;
    statement: string;
    description: string;
    sidebarLabel: string;
    sidebarLinks: string[];
    stageLabel: string;
    stageProductId: string;
    stats: Array<{ label: string; value: string }>;
  };
  categories: {
    heading: string;
    body: string;
    items: CategoryCard[];
  };
  benefits: {
    heading: string;
    body: string;
    items: Array<{ title: string; body: string; metric: string }>;
  };
  story: {
    eyebrow: string;
    title: string;
    body: string;
    points: string[];
    quote: {
      body: string;
      name: string;
      role: string;
    };
  };
  proof: {
    heading: string;
    body: string;
    stats: Array<{ label: string; value: string }>;
    reviews: Review[];
  };
  collectionPage: {
    eyebrow: string;
    title: string;
    body: string;
    filters: string[];
    highlight: {
      title: string;
      body: string;
      chips: string[];
      kind: ShopifyPremiumFurnitureKind;
      tone: ShopifyPremiumTone;
    };
  };
  productPage: {
    productId: string;
    eyebrow: string;
    body: string;
    gallery: Array<{ label: string; scene: "studio" | "warm" | "detail" | "shadow" }>;
    details: Array<{ label: string; value: string }>;
    notes: string[];
  };
  aboutPage: {
    eyebrow: string;
    title: string;
    body: string;
    values: Array<{ title: string; body: string }>;
    timeline: Array<{ year: string; title: string; body: string }>;
  };
  footer: {
    tagline: string;
    links: Array<{ label: string; href: string }>;
  };
  products: ShopifyPremiumProduct[];
};

const coverImage = "/demos/liora-form-cover.svg";

export const shopifyPremiumEcommerceDemo: ShopifyPremiumEcommerceDemoDefinition = {
  kind: "shopify-premium-ecommerce",
  slug: "liora-form-demo",
  identifier: "shopify-premium-ecommerce-liora-form-2026",
  demoTitle: "Shopify Premium Furniture Demo",
  demoDescription:
    "Modern premium ecommerce demo for a design-led furniture brand, with a split hero, curated collection flow, and a polished Shopify-style product journey.",
  categoryId: "cat-ecommerce-venta",
  categorySlug: "ecommerce-venta",
  quoteHref: "/quote?demo=liora-form-demo",
  backHref: "/catalogo",
  model: {
    id: "model-liora-form",
    name: "Liora Form",
    slug: "liora-form",
    subtitle: "Shopify-style premium commerce for furniture, lighting, and interiors with cleaner merchandising and stronger purchase clarity.",
    description:
      "Built for DTC furniture and home brands that need the trust, hierarchy, and conversion feel of a polished Shopify storefront without looking generic.",
    visualStyle: "Premium Shopify furniture commerce",
    thumbnailImage: coverImage,
    coverImage,
    features: ["Split hero", "Collection grid", "Product detail", "Brand story"],
    ctaLabel: "View demo"
  },
  pageMeta: {
    businessName: "Liora Form",
    sector: "E-commerce / furniture",
    styleVariant: "Shopify premium storefront",
    tagline: "Quiet design objects, clear buying signals, and a storefront built to feel ready for real commerce.",
    intro:
      "A premium ecommerce demo inspired by the structure of a modern Shopify furniture brand: split-screen hero, curated shopping paths, clean product cards, strong purchase cues, and a calmer premium tone.",
    heroImage: coverImage,
    primaryCta: "Shop the new arrivals",
    secondaryCta: "Open collection"
  },
  palette: {
    bg: "#efe9df",
    bgSoft: "#f7f3ec",
    bgStrong: "#d9d0c4",
    panel: "rgba(255,255,255,0.72)",
    panelSoft: "rgba(249,245,239,0.9)",
    line: "rgba(37,30,24,0.1)",
    lineStrong: "rgba(37,30,24,0.18)",
    ink: "#181411",
    muted: "rgba(41,33,28,0.68)",
    accent: "#46513b",
    accentSoft: "rgba(70,81,59,0.14)",
    accentStrong: "#242a1f",
    stage: "#d9d2ca",
    stageSoft: "#e6e0d8",
    ctaInk: "#f7f2ea"
  },
  navigation: [
    { label: "Home", href: "" },
    { label: "Collection", href: "/collection" },
    { label: "Product", href: "/product" },
    { label: "About", href: "/about" }
  ],
  home: {
    eyebrow: "Latest edit",
    title: "Furniture with restraint, sold with clarity.",
    statement: "A premium storefront for lounge pieces, clean lighting, and home objects designed to look composed before they ever feel promotional.",
    description:
      "Liora Form follows a Shopify premium rhythm: a split hero, a clear featured product, guided shopping paths, and product cards that feel merchandised rather than dumped into a catalogue.",
    sidebarLabel: "Shop",
    sidebarLinks: ["New arrivals", "Lounge chairs", "Sofas", "Tables", "Lighting", "Storage", "Objects"],
    stageLabel: "Latest drop",
    stageProductId: "ridge-lounge-chair",
    stats: [
      { label: "Lead time", value: "5-7 days" },
      { label: "Returns", value: "30 days" },
      { label: "Orders over EUR 900", value: "White glove" }
    ]
  },
  categories: {
    heading: "The storefront moves visitors from brand impression to product intent without losing its calm.",
    body:
      "Category cards behave like guided collection entries. The hierarchy stays familiar enough to feel buyable, but controlled enough to read like a premium DTC brand rather than a giant marketplace.",
    items: [
      {
        eyebrow: "Living room edit",
        title: "Soft seating with lower lines and warmer finishes.",
        body: "Pieces that anchor the room fast and carry the strongest premium signal on first visit.",
        href: "/collection",
        kind: "chair",
        tone: "olive"
      },
      {
        eyebrow: "Lighting",
        title: "Table lamps and floor accents that quiet the whole page.",
        body: "The collection includes smaller objects to build trust, gifting, and lower-friction first purchases.",
        href: "/collection",
        kind: "lamp",
        tone: "sand"
      },
      {
        eyebrow: "Storage and surfaces",
        title: "Shelves, side tables, and utility pieces with showroom discipline.",
        body: "Functional products are still merchandised like design objects, so the brand tone never collapses.",
        href: "/collection",
        kind: "shelf",
        tone: "walnut"
      }
    ]
  },
  benefits: {
    heading: "Trust cues are visible early, but styled like part of the brand.",
    body:
      "Shipping, craftsmanship, and service language sit inside the same visual system as the merchandising. That keeps the experience commercial without making it feel loud.",
    items: [
      {
        title: "Faster fulfilment without urgency gimmicks",
        body: "Lead times and white-glove delivery appear exactly where a shopper expects them, so confidence goes up before checkout.",
        metric: "5-7 days"
      },
      {
        title: "Materials explained in plain language",
        body: "Oak, brushed steel, stone-washed linen, and full-grain leather are framed as reasons to buy, not just technical specs.",
        metric: "Material-led"
      },
      {
        title: "Returns framed as confidence",
        body: "The return policy supports premium buying behaviour instead of reading like a defensive legal note.",
        metric: "30 days"
      }
    ]
  },
  story: {
    eyebrow: "Brand point of view",
    title: "The brand section justifies the price by slowing the pace at the right moment.",
    body:
      "This is where the storefront stops behaving like a product feed and starts selling taste, process, and confidence. The structure keeps the story close to the products so it supports purchase instead of distracting from it.",
    points: [
      "Whitespace and framing make each object feel more expensive before the customer ever opens the product page.",
      "The mix of large stages, clean cards, and restrained copy keeps the store readable on desktop and practical on mobile.",
      "The page feels like a real store because brand, navigation, merchandising, and trust all pull in the same direction."
    ],
    quote: {
      body: "We wanted a storefront that felt composed like an interior, but still worked like a high-performing ecommerce site.",
      name: "Elena Voss",
      role: "Founder, Liora Form"
    }
  },
  proof: {
    heading: "Product proof, delivery clarity, and social trust are always close to the next CTA.",
    body:
      "The proof system supports conversion in the same premium tone as the rest of the page: customer feedback, service standards, and best-seller cues are present, but they never overpower the brand.",
    stats: [
      { label: "Verified reviews", value: "1,842" },
      { label: "Repeat customers", value: "39%" },
      { label: "Average order", value: "EUR 684" }
    ],
    reviews: [
      {
        quote: "The store feels as polished as the furniture itself. It is the kind of DTC experience that makes price feel justified.",
        author: "Marta R.",
        role: "Interior stylist"
      },
      {
        quote: "Everything is easy to browse, but nothing feels generic. It has the commercial clarity of Shopify with much better taste.",
        author: "Daniel H.",
        role: "Repeat customer"
      },
      {
        quote: "The product page gave us dimensions, delivery, and material details exactly when we needed them. No friction, no clutter.",
        author: "Sophie K.",
        role: "Hospitality buyer"
      }
    ]
  },
  collectionPage: {
    eyebrow: "Collection view",
    title: "A catalogue grid that feels merchandised, not assembled.",
    body:
      "The collection page keeps familiar ecommerce behaviour - filters, category chips, product cards, and a strong highlight block - while preserving the premium minimal tone set on the homepage.",
    filters: ["All", "Lounge", "Lighting", "Storage", "Tables", "Objects"],
    highlight: {
      title: "A furniture collection staged like a seasonal edit.",
      body: "The hero module introduces the edit, sets the tone, and gives the shopper one guided starting point before the full grid begins.",
      chips: ["New season", "Best seller", "Ready to ship", "Oak and leather"],
      kind: "sofa",
      tone: "charcoal"
    }
  },
  productPage: {
    productId: "ridge-lounge-chair",
    eyebrow: "Featured product",
    body:
      "The product page prioritises the things a real shopper needs to decide: hero image, materials, scale, delivery, reassurance, and a direct path to cart.",
    gallery: [
      { label: "Front profile", scene: "studio" },
      { label: "Warm light", scene: "warm" },
      { label: "Material detail", scene: "detail" },
      { label: "Shadow stage", scene: "shadow" }
    ],
    details: [
      { label: "Frame", value: "Solid oak with brushed steel joins" },
      { label: "Upholstery", value: "Full-grain leather in olive matte" },
      { label: "Seat height", value: "39 cm relaxed lounge sit" },
      { label: "Assembly", value: "Arrives ready to place" }
    ],
    notes: [
      "White-glove delivery included on orders over EUR 900.",
      "Made in small production batches with weekly dispatch windows.",
      "Material swatches can be requested before purchase."
    ]
  },
  aboutPage: {
    eyebrow: "About the brand",
    title: "A furniture brand story built to support premium conversion, not wander away from it.",
    body:
      "The about page gives the collection context: how the pieces are developed, why the materials matter, and what kind of spaces the brand is trying to shape. It keeps the tone editorial, but the path back to product is always visible.",
    values: [
      {
        title: "Objects with lower visual noise",
        body: "Every piece is designed to hold a room quietly, so the brand feels current without chasing trend language."
      },
      {
        title: "Commercial clarity in the right places",
        body: "Service details, lead times, and purchase cues are integrated early so the customer never needs to hunt for confidence."
      },
      {
        title: "Collections, not clutter",
        body: "The range stays intentionally focused. That tighter assortment makes the store feel curated and easier to trust."
      }
    ],
    timeline: [
      {
        year: "2019",
        title: "The first interior edit",
        body: "Liora Form began with a compact collection of lounge seating and low tables for apartment living."
      },
      {
        year: "2023",
        title: "Lighting and storage added",
        body: "The assortment expanded into smaller objects that increased repeat purchase and gifting behaviour."
      },
      {
        year: "2026",
        title: "Retail-ready digital flagship",
        body: "The ecommerce experience was reworked around premium Shopify logic: cleaner hierarchy, stronger trust, and a calmer brand world."
      }
    ]
  },
  footer: {
    tagline: "Premium Shopify-style commerce for furniture and interiors brands that need stronger product storytelling and cleaner conversion.",
    links: [
      { label: "Collection", href: "/collection" },
      { label: "Product", href: "/product" },
      { label: "About", href: "/about" },
      { label: "Request similar", href: buildSimilarRequestHref({ demoSlug: "liora-form-demo" }) }
    ]
  },
  products: [
    {
      id: "ridge-lounge-chair",
      name: "Ridge Lounge Chair",
      category: "Lounge",
      collection: "Lounge",
      price: "EUR 860",
      badge: "Best seller",
      description: "A lower lounge chair with an enveloping leather shell, rounded arms, and a compact footprint that still reads high-end.",
      note: "Hero conversion product",
      material: "Oak and full-grain leather",
      dimensions: "74 x 79 x 72 cm",
      shipping: "Ships in 5-7 days",
      kind: "chair",
      tone: "olive",
      accent: "Quiet statement",
      colors: ["Olive", "Charcoal", "Clay"]
    },
    {
      id: "still-bench",
      name: "Still Bench",
      category: "Entry pieces",
      collection: "Objects",
      price: "EUR 540",
      badge: "New drop",
      description: "A slim upholstered bench for bedrooms, hallways, and dressing areas with a softer, quieter silhouette.",
      note: "Secondary entry product",
      material: "Ash frame and boucle seat",
      dimensions: "128 x 42 x 46 cm",
      shipping: "Ships in 7 days",
      kind: "bench",
      tone: "sand",
      accent: "Soft utility",
      colors: ["Sand", "Stone"]
    },
    {
      id: "mora-table-lamp",
      name: "Mora Table Lamp",
      category: "Lighting",
      collection: "Lighting",
      price: "EUR 210",
      badge: "Giftable",
      description: "A compact stone lamp that adds a lower-friction price point without breaking the premium furniture brand language.",
      note: "Add-to-cart builder",
      material: "Powder stone composite",
      dimensions: "30 x 30 x 44 cm",
      shipping: "Ships in 3 days",
      kind: "lamp",
      tone: "stone",
      accent: "Small purchase, strong recall",
      colors: ["Stone", "Sand"]
    },
    {
      id: "span-side-table",
      name: "Span Side Table",
      category: "Surfaces",
      collection: "Tables",
      price: "EUR 320",
      badge: "Fast ship",
      description: "A round side table with a weighted base and softer edge profile built to pair easily across the rest of the collection.",
      note: "Cross-sell anchor",
      material: "Brushed steel and stained oak",
      dimensions: "48 x 48 x 52 cm",
      shipping: "Ships in 4 days",
      kind: "table",
      tone: "walnut",
      accent: "Pairs with lounge seating",
      colors: ["Walnut", "Charcoal"]
    },
    {
      id: "frame-sofa",
      name: "Frame Sofa",
      category: "Lounge",
      collection: "Lounge",
      price: "EUR 1,980",
      badge: "Premium edit",
      description: "A modular sofa with deeper seating and a more architectural base for customers shopping above the core chair price point.",
      note: "Higher-ticket hero",
      material: "Stone-washed linen and oak base",
      dimensions: "228 x 92 x 74 cm",
      shipping: "Ships in 2 weeks",
      kind: "sofa",
      tone: "charcoal",
      accent: "Higher ticket anchor",
      colors: ["Charcoal", "Clay", "Sand"]
    },
    {
      id: "line-wall-shelf",
      name: "Line Wall Shelf",
      category: "Storage",
      collection: "Storage",
      price: "EUR 280",
      badge: "Studio favourite",
      description: "A shallow wall shelf designed to hold books, ceramics, and framed objects without overcomplicating the silhouette.",
      note: "Completes room look",
      material: "Walnut veneer and powder steel",
      dimensions: "96 x 22 x 28 cm",
      shipping: "Ships in 5 days",
      kind: "shelf",
      tone: "walnut",
      accent: "Layering piece",
      colors: ["Walnut", "Stone"]
    }
  ]
};
