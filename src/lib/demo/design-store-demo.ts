import { buildSimilarRequestHref } from "@/lib/marketing/similar-request";

type DesignStorePalette = {
  bg: string;
  canvas: string;
  canvasSoft: string;
  line: string;
  lineStrong: string;
  ink: string;
  muted: string;
  accent: string;
  accentSoft: string;
  accentStrong: string;
  shadow: string;
  ctaInk: string;
};

export type DesignStoreCategory = "Desk" | "Carry" | "Wear" | "Objects" | "Print";
export type DesignStoreFilter = "All" | DesignStoreCategory;
export type DesignStoreArtifact =
  | "notebook"
  | "poster"
  | "lamp"
  | "sling"
  | "tee"
  | "hoodie"
  | "tray"
  | "mug"
  | "charger"
  | "pen-set"
  | "tote"
  | "wallet"
  | "speaker"
  | "journal-stack"
  | "stand"
  | "cap"
  | "keyring"
  | "sticker-sheet";
export type DesignStoreTone =
  | "bone"
  | "ink"
  | "fog"
  | "ice"
  | "sage"
  | "ember"
  | "sand"
  | "cobalt"
  | "moss"
  | "rose";

export type DesignStoreProduct = {
  id: string;
  name: string;
  category: DesignStoreCategory;
  price: string;
  badge: string;
  description: string;
  material: string;
  shipping: string;
  finish: string;
  artifact: DesignStoreArtifact;
  tone: DesignStoreTone;
  accentLabel: string;
  relatedIds: string[];
};

export type DesignStoreDemoDefinition = {
  kind: "design-store-ecommerce";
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
  palette: DesignStorePalette;
  filters: DesignStoreFilter[];
  hero: {
    eyebrow: string;
    title: string;
    description: string;
    note: string;
  };
  rail: {
    utilityLinks: Array<{ label: string; href: string }>;
    serviceNotes: string[];
  };
  assurance: Array<{ label: string; value: string }>;
  journal: {
    eyebrow: string;
    title: string;
    body: string;
    notes: Array<{ title: string; body: string }>;
  };
  footer: {
    tagline: string;
    groups: Array<{
      title: string;
      links: Array<{ label: string; href: string }>;
    }>;
    disclaimer: string;
  };
  products: DesignStoreProduct[];
};

const coverImage = "/demos/aster-supply-store-cover.svg";

export const designStoreDemo: DesignStoreDemoDefinition = {
  kind: "design-store-ecommerce",
  slug: "aster-supply-store",
  identifier: "design-store-aster-supply-2026",
  demoTitle: "Design Store Commerce Demo",
  demoDescription:
    "Minimal concept-store ecommerce demo with a dense product grid, opacity-based filtering, premium hover motion, and a refined quick-view modal.",
  categoryId: "cat-ecommerce-venta",
  categorySlug: "ecommerce-venta",
  quoteHref: "/quote?demo=aster-supply-store",
  backHref: "/catalogo",
  model: {
    id: "model-aster-supply",
    name: "Aster Supply",
    slug: "aster-supply",
    subtitle: "Concept-store commerce for design objects, lifestyle accessories, and brand merchandise with cleaner interactive merchandising.",
    description:
      "Built for brands that need a store to feel curated, design-led, and digitally native without drifting into generic Shopify aesthetics.",
    visualStyle: "Minimal concept-store ecommerce",
    thumbnailImage: coverImage,
    coverImage,
    features: ["Interactive filters", "Quick view modal", "Related products", "Curated product grid"],
    ctaLabel: "View demo"
  },
  pageMeta: {
    businessName: "Aster Supply",
    sector: "E-commerce / design objects",
    styleVariant: "Minimal concept-store grid",
    tagline: "Curated objects, restrained motion, and a storefront that feels deliberate at every scroll depth.",
    intro:
      "A design-led ecommerce demo inspired by modern concept stores: dense whitespace, a product-first grid, opacity filtering, light motion, and a fast quick-view layer for purchase intent.",
    heroImage: coverImage,
    primaryCta: "Shop the edit",
    secondaryCta: "Open quick view"
  },
  navigation: [
    { label: "Store", href: "#store" },
    { label: "Filters", href: "#filters" },
    { label: "Journal", href: "#journal" },
    { label: "Footer", href: "#footer" }
  ],
  palette: {
    bg: "#eeece7",
    canvas: "#fbfaf7",
    canvasSoft: "rgba(255,255,255,0.8)",
    line: "rgba(17,17,17,0.08)",
    lineStrong: "rgba(17,17,17,0.16)",
    ink: "#111111",
    muted: "rgba(17,17,17,0.48)",
    accent: "#111111",
    accentSoft: "rgba(17,17,17,0.06)",
    accentStrong: "#050505",
    shadow: "rgba(15,15,15,0.08)",
    ctaInk: "#f8f7f2"
  },
  filters: ["All", "Desk", "Carry", "Wear", "Objects", "Print"],
  hero: {
    eyebrow: "Store / Spring edit",
    title: "Curated design objects for desk, carry, and studio.",
    description:
      "Aster Supply arranges small goods, paper objects, and soft merchandise like an edited archive, not a crowded marketplace.",
    note: "Switch categories to push the grid into focus mode. Non-matching items stay present so the spatial rhythm never collapses."
  },
  rail: {
    utilityLinks: [
      { label: "Member access", href: "#footer" },
      { label: "Shipping notes", href: "#journal" },
      { label: "Store journal", href: "#journal" },
      { label: "Request similar", href: buildSimilarRequestHref({ demoSlug: "aster-supply-store" }) }
    ],
    serviceNotes: ["48-hour dispatch on stocked goods", "Gift-ready packaging included", "Studio support from Madrid to EU"]
  },
  assurance: [
    { label: "Dispatch", value: "48 h" },
    { label: "Returns", value: "21 days" },
    { label: "Packaging", value: "Gift-ready" }
  ],
  journal: {
    eyebrow: "Journal / Notes",
    title: "The store behaves like a visual edit, but still sells with clarity.",
    body:
      "Filters, hover behavior, and quick view all stay lightweight so the grid remains the hero. The feeling is closer to browsing a tightly curated brand archive than a broad catalog.",
    notes: [
      {
        title: "Opacity filtering keeps layout memory intact",
        body: "Instead of hard-hiding products, the grid softens non-matching items and preserves the overall composition."
      },
      {
        title: "Motion is noticeable but controlled",
        body: "Cards lift, a product occasionally shakes, and the quick view enters cleanly without turning the interface playful."
      },
      {
        title: "Copy stays brief and product-led",
        body: "Names, materials, and purchase signals are short so the visual identity does the heavy lifting."
      }
    ]
  },
  footer: {
    tagline: "Aster Supply is a concept-store demo for brands that want sharper merchandising, quieter interaction, and a more current ecommerce feel.",
    groups: [
      {
        title: "Shop",
        links: [
          { label: "Desk", href: "#filters" },
          { label: "Carry", href: "#filters" },
          { label: "Wear", href: "#filters" },
          { label: "Objects", href: "#filters" }
        ]
      },
      {
        title: "Service",
        links: [
          { label: "Shipping", href: "#journal" },
          { label: "Returns", href: "#journal" },
          { label: "Packaging", href: "#journal" },
          { label: "Support", href: "#footer" }
        ]
      },
      {
        title: "Next step",
        links: [
          { label: "Pedir algo similar", href: buildSimilarRequestHref({ demoSlug: "aster-supply-store" }) },
          { label: "Solicitar llamada", href: "/book" },
          { label: "Volver al catalogo", href: "/catalogo" }
        ]
      }
    ],
    disclaimer: "Demo store only. Checkout, inventory sync, and CMS states would connect to the production commerce stack."
  },
  products: [
    {
      id: "mono-notebook",
      name: "Mono Notebook",
      category: "Desk",
      price: "EUR 34",
      badge: "Core",
      description: "A ruled notebook with a soft-touch cover and low-contrast spine mark.",
      material: "Recycled stock / stitched bind",
      shipping: "Ships in 48 h",
      finish: "Bone cover",
      artifact: "notebook",
      tone: "bone",
      accentLabel: "Quiet staple",
      relatedIds: ["index-journal-set", "wire-stand", "form-pen-set"]
    },
    {
      id: "signal-grid-poster",
      name: "Signal Grid Poster",
      category: "Print",
      price: "EUR 42",
      badge: "Edition",
      description: "A soft-spectrum print with an off-center grid and dry matte stock.",
      material: "200 gsm archival paper",
      shipping: "Flat-packed",
      finish: "Ice gradient",
      artifact: "poster",
      tone: "ice",
      accentLabel: "Limited wall piece",
      relatedIds: ["marker-sheet-01", "mono-notebook", "glass-speaker"]
    },
    {
      id: "orbit-lamp-mini",
      name: "Orbit Lamp Mini",
      category: "Objects",
      price: "EUR 118",
      badge: "New",
      description: "A compact desk lamp with a smoked dome and directional stem.",
      material: "Powder-coated aluminum",
      shipping: "Ships in 3-5 days",
      finish: "Moss dome",
      artifact: "lamp",
      tone: "moss",
      accentLabel: "Desk light",
      relatedIds: ["stack-tray", "glass-speaker", "axis-charger"]
    },
    {
      id: "field-sling",
      name: "Field Sling",
      category: "Carry",
      price: "EUR 84",
      badge: "Carry",
      description: "A compact sling for cables, cards, and one clean daily carry loadout.",
      material: "Ripstop shell / webbing strap",
      shipping: "Ships in 48 h",
      finish: "Fog nylon",
      artifact: "sling",
      tone: "fog",
      accentLabel: "Daily carry",
      relatedIds: ["soft-shell-tote", "archive-card-wallet", "line-keyring"]
    },
    {
      id: "quiet-tee",
      name: "Quiet Tee",
      category: "Wear",
      price: "EUR 46",
      badge: "Uniform",
      description: "A heavyweight tee with a single chest mark and washed finish.",
      material: "240 gsm cotton jersey",
      shipping: "Ships in 48 h",
      finish: "Soft sand wash",
      artifact: "tee",
      tone: "sand",
      accentLabel: "Daily uniform",
      relatedIds: ["draft-hoodie", "studio-cap", "soft-shell-tote"]
    },
    {
      id: "draft-hoodie",
      name: "Draft Hoodie",
      category: "Wear",
      price: "EUR 92",
      badge: "Studio",
      description: "A relaxed hoodie with tonal front type and brushed interior weight.",
      material: "420 gsm fleece",
      shipping: "Ships in 48 h",
      finish: "Ink fleece",
      artifact: "hoodie",
      tone: "ink",
      accentLabel: "Layer piece",
      relatedIds: ["quiet-tee", "studio-cap", "glass-speaker"]
    },
    {
      id: "stack-tray",
      name: "Stack Tray",
      category: "Desk",
      price: "EUR 58",
      badge: "Desk",
      description: "A shallow tray for pens, cards, and the objects you refuse to hide.",
      material: "Anodized alloy",
      shipping: "Ships in 48 h",
      finish: "Graphite shell",
      artifact: "tray",
      tone: "ink",
      accentLabel: "Desktop anchor",
      relatedIds: ["wire-stand", "form-pen-set", "orbit-lamp-mini"]
    },
    {
      id: "dot-mug",
      name: "Dot Mug",
      category: "Objects",
      price: "EUR 28",
      badge: "Gift",
      description: "A matte ceramic mug with one cobalt dot and a wider morning handle.",
      material: "Stoneware",
      shipping: "Ships in 48 h",
      finish: "Bone glaze",
      artifact: "mug",
      tone: "bone",
      accentLabel: "Desk ritual",
      relatedIds: ["mono-notebook", "glass-speaker", "marker-sheet-01"]
    },
    {
      id: "axis-charger",
      name: "Axis Charger",
      category: "Objects",
      price: "EUR 74",
      badge: "Tech",
      description: "A wireless desk charger with a soft matte top and braided cable.",
      material: "Silicone top / aluminum base",
      shipping: "Ships in 48 h",
      finish: "Cobalt ring",
      artifact: "charger",
      tone: "cobalt",
      accentLabel: "Tech object",
      relatedIds: ["glass-speaker", "orbit-lamp-mini", "wire-stand"]
    },
    {
      id: "form-pen-set",
      name: "Form Pen Set",
      category: "Desk",
      price: "EUR 36",
      badge: "Set",
      description: "Three weighted pens housed in a slim sleeve with tactile clip edges.",
      material: "Coated brass",
      shipping: "Ships in 48 h",
      finish: "Fog metal",
      artifact: "pen-set",
      tone: "fog",
      accentLabel: "Writing tools",
      relatedIds: ["mono-notebook", "stack-tray", "wire-stand"]
    },
    {
      id: "soft-shell-tote",
      name: "Soft Shell Tote",
      category: "Carry",
      price: "EUR 68",
      badge: "Carry",
      description: "A lightweight tote with a structured base and long woven straps.",
      material: "Coated canvas",
      shipping: "Ships in 48 h",
      finish: "Ice blue shell",
      artifact: "tote",
      tone: "ice",
      accentLabel: "Easy carry",
      relatedIds: ["field-sling", "archive-card-wallet", "quiet-tee"]
    },
    {
      id: "archive-card-wallet",
      name: "Archive Card Wallet",
      category: "Carry",
      price: "EUR 32",
      badge: "Small",
      description: "A compact wallet with one visible edge line and a clean pull tab.",
      material: "Vegetable-tanned leather",
      shipping: "Ships in 48 h",
      finish: "Rose edge paint",
      artifact: "wallet",
      tone: "rose",
      accentLabel: "Pocket piece",
      relatedIds: ["field-sling", "line-keyring", "soft-shell-tote"]
    },
    {
      id: "glass-speaker",
      name: "Glass Speaker",
      category: "Objects",
      price: "EUR 126",
      badge: "Audio",
      description: "A compact Bluetooth speaker with a translucent shell and soft glow core.",
      material: "Polycarbonate / rubber base",
      shipping: "Ships in 3-5 days",
      finish: "Ice lens",
      artifact: "speaker",
      tone: "ice",
      accentLabel: "Sound object",
      relatedIds: ["axis-charger", "orbit-lamp-mini", "dot-mug"]
    },
    {
      id: "index-journal-set",
      name: "Index Journal Set",
      category: "Desk",
      price: "EUR 48",
      badge: "Pack",
      description: "A two-volume set for lists, drafts, and cleaner long-form notes.",
      material: "Uncoated stock",
      shipping: "Ships in 48 h",
      finish: "Sand and bone set",
      artifact: "journal-stack",
      tone: "sand",
      accentLabel: "Desk pair",
      relatedIds: ["mono-notebook", "form-pen-set", "marker-sheet-01"]
    },
    {
      id: "wire-stand",
      name: "Wire Stand",
      category: "Desk",
      price: "EUR 52",
      badge: "Desk",
      description: "A folded stand for phone, notes, or one postcard you keep in view.",
      material: "Brushed steel",
      shipping: "Ships in 48 h",
      finish: "Fog metal",
      artifact: "stand",
      tone: "fog",
      accentLabel: "Open display",
      relatedIds: ["stack-tray", "axis-charger", "mono-notebook"]
    },
    {
      id: "marker-sheet-01",
      name: "Marker Sheet 01",
      category: "Print",
      price: "EUR 18",
      badge: "Print",
      description: "A loose sheet of abstract markers and color notes on coated stock.",
      material: "Printed art stock",
      shipping: "Flat-packed",
      finish: "Rose and ember marks",
      artifact: "sticker-sheet",
      tone: "ember",
      accentLabel: "Print add-on",
      relatedIds: ["signal-grid-poster", "index-journal-set", "dot-mug"]
    },
    {
      id: "studio-cap",
      name: "Studio Cap",
      category: "Wear",
      price: "EUR 38",
      badge: "Wear",
      description: "A low-profile cap with tonal stitch and minimal side embroidery.",
      material: "Washed twill",
      shipping: "Ships in 48 h",
      finish: "Moss twill",
      artifact: "cap",
      tone: "moss",
      accentLabel: "Low-profile cap",
      relatedIds: ["quiet-tee", "draft-hoodie", "line-keyring"]
    },
    {
      id: "line-keyring",
      name: "Line Keyring",
      category: "Carry",
      price: "EUR 24",
      badge: "Small",
      description: "A steel ring with one oversized connector and matte black latch.",
      material: "Powder-coated steel",
      shipping: "Ships in 48 h",
      finish: "Blackened steel",
      artifact: "keyring",
      tone: "ink",
      accentLabel: "Utility piece",
      relatedIds: ["archive-card-wallet", "field-sling", "studio-cap"]
    }
  ]
};
