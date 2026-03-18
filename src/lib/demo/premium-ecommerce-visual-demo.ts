import { minimalShopDemo, type MinimalShopDemoDefinition } from "@/lib/demo/minimal-shop-demo";
import { buildSimilarRequestHref } from "@/lib/marketing/similar-request";

export const premiumEcommerceVisualDemo: MinimalShopDemoDefinition = {
  ...minimalShopDemo,
  slug: "ecommerce-visual",
  identifier: "minimal-shop-demo-maison-velore-2026",
  demoTitle: "E-commerce Visual Demo",
  demoDescription:
    "Premium front-end ecommerce demo with launch-led storytelling, curated merchandising, and a calmer conversion path for design-led product brands.",
  quoteHref: "/quote?demo=ecommerce-visual",
  backHref: "/catalogo",
  model: {
    ...minimalShopDemo.model,
    id: "model-maison-velore",
    name: "Maison Velore",
    slug: "maison-velore",
    subtitle: "Design-led ecommerce for premium product brands that need stronger product storytelling and a cleaner path to purchase.",
    description:
      "Built for skincare, wellness, fragrance, or lifestyle brands that need a storefront with stronger visual direction and more premium merchandising.",
    ctaLabel: "View ecommerce demo"
  },
  pageMeta: {
    ...minimalShopDemo.pageMeta,
    businessName: "Maison Velore",
    sector: "Premium product brand",
    styleVariant: "Editorial launch commerce",
    tagline: "Product storytelling, sharper merchandising, and a storefront designed to feel like a brand world.",
    intro:
      "A premium ecommerce homepage demo shaped around a launch collection, calmer product pacing, and trust blocks that support purchase without flattening the identity.",
    primaryCta: "Pedir este ecommerce",
    secondaryCta: "Ver la campana"
  },
  navigation: [
    { label: "Collection", href: "#featured" },
    { label: "Edit", href: "#collections" },
    { label: "Brand", href: "#story" },
    { label: "Proof", href: "#reviews" }
  ],
  hero: {
    ...minimalShopDemo.hero,
    eyebrow: "Visual commerce for premium brands",
    title: "A storefront where product desire and conversion stay in balance.",
    statement:
      "Designed for premium product brands that need their website to feel curated, tactile, and commercially confident from the first scroll.",
    description:
      "Maison Velore turns a launch collection into a guided brand experience with stronger imagery, calmer whitespace, clearer merchandising, and direct purchase cues that still feel refined.",
    badges: ["Launch collection", "48-hour dispatch", "Secure checkout", "Gift-ready packaging"],
    stats: [
      { label: "Average order", value: "EUR 146" },
      { label: "Repeat rate", value: "38%" },
      { label: "Studio dispatch", value: "48 h" }
    ],
    spotlight: [
      { label: "Collection focus", value: "Hero rituals" },
      { label: "Visual mode", value: "Editorial launch" },
      { label: "Conversion tone", value: "Quiet confidence" }
    ]
  },
  featuredProducts: {
    ...minimalShopDemo.featuredProducts,
    heading: "Featured products arranged like a premium launch edit, not a crowded storefront.",
    body:
      "The grid prioritises one hero product, supporting essentials, and enough asymmetry to make the collection feel curated rather than mechanically repeated.",
    items: [
      {
        ...minimalShopDemo.featuredProducts.items[0],
        category: "Hero cleanser",
        badge: "Launch focus",
        description: "A low-foam cleanser positioned as the ritual entry point for customers discovering the brand for the first time.",
        note: "Entry product"
      },
      {
        ...minimalShopDemo.featuredProducts.items[1],
        category: "Barrier serum",
        badge: "Best seller",
        description: "A concentrated serum that carries the strongest conversion role with more perceived value and clearer proof language.",
        note: "Top reorder"
      },
      {
        ...minimalShopDemo.featuredProducts.items[2],
        category: "Daily cream",
        badge: "Core routine",
        description: "The support product that rounds out the collection and keeps the merchandising feeling complete rather than promotional.",
        note: "Cross-sell pair"
      },
      {
        ...minimalShopDemo.featuredProducts.items[3],
        category: "Night finish",
        badge: "Limited drop",
        description: "A richer evening product used to introduce scarcity, small-batch framing, and a stronger premium ceiling.",
        note: "Seasonal release"
      }
    ]
  },
  collections: {
    ...minimalShopDemo.collections,
    heading: "Collection blocks work like guided shopping paths with stronger visual storytelling.",
    body:
      "Each card behaves like a launch module so the user can move from curiosity to intent without the page feeling like a standard category grid.",
    items: [
      {
        ...minimalShopDemo.collections.items[0],
        eyebrow: "Launch edit",
        title: "Daily Reset",
        body: "A two-step ritual built to convert first-time visitors with a clean entry point and low-friction product story.",
        note: "Hero collection",
        tags: ["First purchase", "Best seller", "Soft finish"]
      },
      {
        ...minimalShopDemo.collections.items[1],
        eyebrow: "High-intent ritual",
        title: "Barrier Repair",
        body: "A stronger value edit for customers who need a more specific outcome and a premium rationale for purchase.",
        note: "Serum-led path",
        tags: ["Recovery", "Proof-led", "Layerable"]
      },
      {
        ...minimalShopDemo.collections.items[2],
        eyebrow: "Gift and travel",
        title: "Carry Set",
        body: "A compact collection designed to introduce bundling, gifting, and add-to-cart logic without breaking the brand tone.",
        note: "Bundle mechanic",
        tags: ["Gift-ready", "Travel sizes", "Limited"]
      }
    ]
  },
  valueProps: {
    ...minimalShopDemo.valueProps,
    heading: "Differentiators sit inside the brand system instead of feeling bolted on after the design.",
    body:
      "Shipping, packaging, product quality, and reassurance blocks are integrated into the page so trust supports conversion without dropping the storefront into discount language.",
    items: [
      {
        ...minimalShopDemo.valueProps.items[0],
        title: "Small-batch production language",
        body: "The collection feels considered and premium because every release is framed like a deliberate product decision.",
        metric: "Small batch"
      },
      {
        ...minimalShopDemo.valueProps.items[1],
        title: "Fast dispatch without cheap urgency",
        body: "Operational clarity is visible early in the page so shipping becomes reassuring instead of noisy.",
        metric: "48 h"
      },
      {
        ...minimalShopDemo.valueProps.items[2],
        title: "Refill and repeat-purchase logic",
        body: "The page supports retention by making replenishment and long-term use part of the visual story.",
        metric: "Refill-ready"
      },
      {
        ...minimalShopDemo.valueProps.items[3],
        title: "Returns framed as confidence",
        body: "The return policy reads like a premium reassurance cue rather than a defensive disclaimer.",
        metric: "30 days"
      }
    ]
  },
  story: {
    ...minimalShopDemo.story,
    eyebrow: "Brand story",
    title: "The brand section slows the pace just enough to justify the premium price point.",
    body:
      "This is where material quality, product ritual, packaging, and brand point of view get space to raise perceived value before the next conversion moment.",
    points: [
      "Whitespace is used to make product presentation feel more deliberate and more expensive.",
      "The mix of packshots, scene imagery, and editorial cards gives the homepage rhythm without turning it noisy.",
      "The structure keeps product, brand story, and reassurance close enough together to move users toward checkout."
    ],
    quote: {
      body: "We wanted the storefront to feel like a launch campaign first, while still keeping the path to purchase immediate.",
      name: "Leonie Hart",
      role: "Founder, Maison Velore"
    }
  },
  campaign: {
    ...minimalShopDemo.campaign,
    eyebrow: "Launch momentum",
    title: "A collection drop with sharper visual recall.",
    body:
      "This transition block adds pace, scale, and a stronger campaign tone so the storefront feels active and current without becoming loud.",
    ticker: ["Launch edit", "Gift-ready", "Refill-ready", "Quiet luxury", "Secure checkout"]
  },
  proof: {
    ...minimalShopDemo.proof,
    heading: "Reviews, trust, and shipping proof are visible without disrupting the premium atmosphere.",
    body:
      "The proof system keeps social validation, fulfilment confidence, and brand signals in view so hesitation drops while the storefront still feels controlled.",
    stats: [
      { label: "Verified reviews", value: "1,284" },
      { label: "Average order", value: "EUR 146" },
      { label: "Dispatch window", value: "48 h" }
    ],
    testimonials: [
      {
        quote: "The site feels like a premium brand campaign, but it still makes the products easy to compare and buy.",
        name: "Mara Lewis",
        role: "Repeat customer"
      },
      {
        quote: "It has the discipline of luxury branding without sacrificing the commercial clarity you need from a real ecommerce homepage.",
        name: "Evan Clarke",
        role: "Brand consultant"
      }
    ],
    trustMarks: ["Secure checkout", "48-hour dispatch", "Gift-ready packaging", "Refill program"]
  },
  newsletter: {
    ...minimalShopDemo.newsletter,
    eyebrow: "Final buy CTA",
    heading: "Move the last screen from passive interest to purchase intent.",
    body:
      "The closing block can drive a launch edit, a featured collection, or a waitlist moment while keeping the overall storefront polished and premium.",
    placeholder: "Use this final panel to push the featured collection, a limited drop, or the hero product set.",
    buttonLabel: "Shop the launch edit",
    ctaHref: "#featured",
    chips: ["Launch access", "Priority dispatch", "Gift-ready", "Best sellers"],
    disclaimer: "Demo CTA only. In production this block can connect to checkout, Klaviyo, or the preferred conversion flow."
  },
  footer: {
    ...minimalShopDemo.footer,
    tagline:
      "A premium ecommerce demo for product brands that need stronger merchandising, sharper brand storytelling, and a storefront that feels finished enough to sell.",
    links: [
      { label: "Volver al catalogo", href: "/catalogo" },
      { label: "Pedir algo similar", href: buildSimilarRequestHref({ demoSlug: "ecommerce-visual" }) },
      { label: "Solicitar llamada", href: "/book" },
      { label: "Catalog", href: "/catalogo" }
    ]
  }
};
