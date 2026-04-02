import { buildSimilarRequestHref } from "@/lib/marketing/similar-request";

type LuxuryPalette = {
  bg: string;
  paper: string;
  panel: string;
  panelStrong: string;
  line: string;
  ink: string;
  muted: string;
  soft: string;
  accent: string;
  accentSoft: string;
  inverted: string;
};

export type LuxuryCommerceProduct = {
  id: string;
  name: string;
  category: string;
  price: string;
  image: string;
  alt: string;
  badge: string;
  description: string;
  material: string;
  mood: string;
};

type EditorialFeature = {
  title: string;
  body: string;
  image: string;
  alt: string;
};

type ServicePillar = {
  title: string;
  body: string;
};

type JournalEntry = {
  category: string;
  title: string;
  body: string;
  image: string;
  alt: string;
};

type Boutique = {
  city: string;
  address: string;
  body: string;
  image: string;
  alt: string;
};

export type LuxuryEditorialEcommerceDemoDefinition = {
  kind: "luxury-editorial-ecommerce";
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
  palette: LuxuryPalette;
  ticker: string[];
  navigation: Array<{ label: string; href: string }>;
  hero: {
    eyebrow: string;
    title: string;
    description: string;
    statement: string;
    image: string;
    alt: string;
    note: {
      label: string;
      title: string;
      body: string;
    };
    stats: Array<{ label: string; value: string }>;
  };
  featuredCollection: {
    eyebrow: string;
    title: string;
    body: string;
    hero: EditorialFeature;
    supporting: EditorialFeature[];
    bullets: string[];
  };
  selection: {
    eyebrow: string;
    title: string;
    body: string;
    featuredIds: string[];
  };
  story: {
    eyebrow: string;
    title: string;
    body: string;
    image: string;
    alt: string;
    metrics: Array<{ label: string; value: string }>;
    quote: {
      body: string;
      name: string;
      role: string;
    };
  };
  servicePillars: {
    eyebrow: string;
    title: string;
    body: string;
    items: ServicePillar[];
  };
  journal: {
    eyebrow: string;
    title: string;
    body: string;
    items: JournalEntry[];
  };
  boutiques: {
    eyebrow: string;
    title: string;
    body: string;
    items: Boutique[];
  };
  collectionPage: {
    eyebrow: string;
    title: string;
    body: string;
    filters: string[];
    highlight: {
      title: string;
      body: string;
      image: string;
      alt: string;
    };
  };
  productPage: {
    productId: string;
    eyebrow: string;
    body: string;
    gallery: Array<{ image: string; alt: string }>;
    details: Array<{ label: string; value: string }>;
    notes: string[];
    sizes: string[];
    shipping: string[];
  };
  aboutPage: {
    eyebrow: string;
    title: string;
    body: string;
    image: string;
    alt: string;
    values: Array<{ title: string; body: string }>;
    timeline: Array<{ year: string; title: string; body: string }>;
  };
  footer: {
    tagline: string;
    links: Array<{ label: string; href: string }>;
  };
  products: LuxuryCommerceProduct[];
};

const heroImage =
  "https://images.unsplash.com/photo-1563671889-7bfa8c578a7c?auto=format&fit=crop&w=1600&q=80";

export const luxuryEditorialEcommerceDemo: LuxuryEditorialEcommerceDemoDefinition = {
  kind: "luxury-editorial-ecommerce",
  slug: "maison-ava-editorial-demo",
  identifier: "auren-luxury-fashion-house-2026",
  demoTitle: "Luxury Fashion House Demo",
  demoDescription:
    "Premium luxury fashion ecommerce demo with campaign-led storytelling, refined product presentation, and a boutique purchase path inspired by modern fashion houses.",
  categoryId: "cat-ecommerce-venta",
  categorySlug: "ecommerce-venta",
  quoteHref: "/quote?demo=maison-ava-editorial-demo",
  backHref: "/catalogo",
  model: {
    id: "model-auren-house",
    name: "Auren",
    slug: "auren",
    subtitle: "Luxury fashion commerce with campaign hierarchy, disciplined merchandising, and a boutique-grade purchase atmosphere.",
    description:
      "Built for premium fashion, ready-to-wear, leather goods, or capsule brands that need an online boutique with strong art direction and commercial clarity.",
    visualStyle: "Luxury fashion house ecommerce",
    thumbnailImage: heroImage,
    coverImage: heroImage,
    features: ["Campaign hero", "Curated arrivals", "Product detail", "Brand editorial"],
    ctaLabel: "View demo"
  },
  pageMeta: {
    businessName: "Auren",
    sector: "Tiendas online",
    styleVariant: "Luxury fashion ecommerce",
    tagline: "A digital fashion house shaped by restraint, tailoring, and commerce that still feels editorial.",
    intro:
      "A premium ecommerce demo for a luxury fashion brand with a campaign-led hero, disciplined product rhythm, and a purchase flow that feels like a boutique rather than a crowded store.",
    heroImage,
    primaryCta: "Shop new arrivals",
    secondaryCta: "View the campaign"
  },
  palette: {
    bg: "#f2ede7",
    paper: "#faf7f2",
    panel: "rgba(255,255,255,0.76)",
    panelStrong: "#111111",
    line: "rgba(17,17,17,0.12)",
    ink: "#111111",
    muted: "rgba(17,17,17,0.62)",
    soft: "#ded6ca",
    accent: "#9f8566",
    accentSoft: "rgba(159,133,102,0.14)",
    inverted: "#f5f1ea"
  },
  ticker: [
    "Complimentary delivery on orders over €450",
    "30-day returns",
    "Made in limited atelier runs",
    "Private client appointments available"
  ],
  navigation: [
    { label: "Home", href: "/" },
    { label: "Shop", href: "/collection" },
    { label: "Collections", href: "/about" },
    { label: "About", href: "/about" }
  ],
  hero: {
    eyebrow: "Auren Spring Residence",
    title: "Modern tailoring for a quieter luxury.",
    description:
      "Auren frames outerwear, refined separates, leather goods, and editorial accessories inside a storefront designed to feel like a campaign first and commerce second.",
    statement:
      "Large-scale imagery, disciplined whitespace, precise type, and a slower pace through the collection raise perceived value without obscuring the path to buy.",
    image: heroImage,
    alt: "Luxury fashion campaign portrait in a trench coat against a stone facade",
    note: {
      label: "Campaign note",
      title: "Residence 03",
      body: "An opening look built around sand tailoring, polished leather, and a restrained urban palette."
    },
    stats: [
      { label: "Seasonal drops", value: "4" },
      { label: "Italian ateliers", value: "3" },
      { label: "Private fittings", value: "Daily" }
    ]
  },
  featuredCollection: {
    eyebrow: "Collections",
    title: "The homepage moves like a lookbook with commercial discipline.",
    body:
      "One dominant story leads, supporting modules carry materials and service, and every block keeps the storefront feeling exclusive rather than over-merchandised.",
    hero: {
      title: "Residence tailoring",
      body: "Soft structure, clean shoulders, and tonal layering for city dressing with a sharper silhouette.",
      image:
        "https://images.unsplash.com/photo-1618886614638-80e3c103d31a?auto=format&fit=crop&w=1400&q=80",
      alt: "Luxury black tailoring editorial portrait"
    },
    supporting: [
      {
        title: "Leather and object",
        body: "Accessories sit inside the same visual world, so small goods feel as elevated as the ready-to-wear.",
        image:
          "https://images.unsplash.com/photo-1575201046471-082b5c1a1e79?auto=format&fit=crop&w=1200&q=80",
        alt: "Editorial arrangement of premium accessories and magazines"
      },
      {
        title: "Private wardrobe edit",
        body: "Capsule releases are presented as complete looks instead of isolated SKUs, preserving a fashion-house tone.",
        image:
          "https://images.unsplash.com/photo-1617114919297-3c8ddb01f599?auto=format&fit=crop&w=1200&q=80",
        alt: "Contemporary menswear jacket styled in warm neutral tones"
      }
    ],
    bullets: [
      "Hero campaign first, product grid second.",
      "Room around every garment to keep the page expensive.",
      "Service and fulfilment visible without discount language."
    ]
  },
  selection: {
    eyebrow: "New arrivals",
    title: "Pieces released with enough room to be desired.",
    body:
      "The product grid behaves like a curated arrival rail: clean imagery, minimal copy, and enough hierarchy to make every piece feel considered.",
    featuredIds: ["residence-trench", "noir-suit", "marais-jacket", "atelier-boots"]
  },
  story: {
    eyebrow: "House perspective",
    title: "Auren sells the wardrobe as a point of view, not just inventory.",
    body:
      "The brand section justifies the ticket through finishing, material choice, limited runs, and a slower merchandising tempo. It adds heritage cues without becoming nostalgic or ornate.",
    image:
      "https://images.unsplash.com/photo-1512436991641-6745cdb1723f?auto=format&fit=crop&w=1400&q=80",
    alt: "Luxury atelier scene with garments in soft natural light",
    metrics: [
      { label: "Average order", value: "€780" },
      { label: "Best-selling category", value: "Outerwear" },
      { label: "Dispatch window", value: "48 hours" }
    ],
    quote: {
      body: "The site needed the calm of a flagship store while still making the next purchase feel immediate.",
      name: "Elian Morel",
      role: "Creative director"
    }
  },
  servicePillars: {
    eyebrow: "House services",
    title: "Commerce remains clear, but the surrounding signals stay luxury.",
    body:
      "Every reassurance block is phrased like part of the brand experience, not like low-cost ecommerce utility copy.",
    items: [
      {
        title: "Private client appointments",
        body: "One-to-one online or in-person guidance for event dressing, gifting, and wardrobe curation."
      },
      {
        title: "Complimentary delivery",
        body: "Premium presentation, tracked dispatch, and signature arrival across Europe on core orders."
      },
      {
        title: "Aftercare and alterations",
        body: "Finishing advice, fit review, and a service layer that supports long-term ownership."
      }
    ]
  },
  journal: {
    eyebrow: "Editorial",
    title: "Campaign notes, materials, and the wider universe of the house.",
    body:
      "The final content blocks keep the experience within a fashion-world cadence, balancing desire, credibility, and product storytelling.",
    items: [
      {
        category: "Campaign",
        title: "Why the new season opens with sand tailoring and polished black accents.",
        body: "A closer look at proportion, layering, and how the collection sharpens daywear without losing softness.",
        image:
          "https://images.unsplash.com/photo-1563671889-7bfa8c578a7c?auto=format&fit=crop&w=1200&q=80",
        alt: "Editorial trench coat portrait in an urban setting"
      },
      {
        category: "Materials",
        title: "Leather objects arranged as part of the wardrobe, not a separate category.",
        body: "Accessories are shot and written with the same gravity as tailoring to keep the house coherent.",
        image:
          "https://images.unsplash.com/photo-1594223274512-ad4803739b7c?auto=format&fit=crop&w=1200&q=80",
        alt: "Premium leather detail with embossed finishing"
      },
      {
        category: "Travel edit",
        title: "Compact looks for city arrival, evening reservations, and gallery weekends.",
        body: "A capsule designed around movement, low volume, and elevated essentials that travel well.",
        image:
          "https://images.unsplash.com/photo-1529139574466-a303027c1d8b?auto=format&fit=crop&w=1200&q=80",
        alt: "Luxury accessories arranged for travel"
      }
    ]
  },
  boutiques: {
    eyebrow: "Boutiques",
    title: "The world behind the screen feels permanent and credible.",
    body:
      "Physical spaces add trust, service, and a stronger sense of house identity. They reinforce that the store is part of a wider brand system.",
    items: [
      {
        city: "Paris",
        address: "8 Rue du Mont-Thabor",
        body: "Private appointments, capsule previews, and evening fittings in a quiet salon format.",
        image:
          "https://images.unsplash.com/photo-1505693416388-ac5ce068fe85?auto=format&fit=crop&w=1200&q=80",
        alt: "Luxury boutique interior in Paris"
      },
      {
        city: "Milan",
        address: "24 Via Gesu",
        body: "Leather goods, tailoring adjustments, and a curated seasonal rail for core clients.",
        image:
          "https://images.unsplash.com/photo-1512917774080-9991f1c4c750?auto=format&fit=crop&w=1200&q=80",
        alt: "Elegant Milan showroom interior"
      },
      {
        city: "Madrid",
        address: "17 Calle Claudio Coello",
        body: "Editorial launches, private shopping, and discreet aftercare for signature pieces.",
        image:
          "https://images.unsplash.com/photo-1460317442991-0ec209397118?auto=format&fit=crop&w=1200&q=80",
        alt: "Warm premium boutique interior"
      }
    ]
  },
  collectionPage: {
    eyebrow: "Collection",
    title: "A catalog view that keeps the tone of a fashion house intact.",
    body:
      "The collection page stays image-led and breathable, using filters and product logic without slipping into a busy marketplace feel.",
    filters: ["All pieces", "Outerwear", "Tailoring", "Accessories", "Footwear"],
    highlight: {
      title: "Residence drop",
      body: "A compact release of outerwear, dark tailoring, leather pieces, and polished accessories designed to work as complete looks.",
      image:
        "https://images.unsplash.com/photo-1618886614638-80e3c103d31a?auto=format&fit=crop&w=1600&q=80",
      alt: "Luxury tailoring campaign portrait"
    }
  },
  productPage: {
    productId: "residence-trench",
    eyebrow: "Product detail",
    body:
      "The product page uses large-scale imagery, focused specification, and a direct purchase panel while keeping the atmosphere controlled and premium.",
    gallery: [
      {
        image:
          "https://images.unsplash.com/photo-1563671889-7bfa8c578a7c?auto=format&fit=crop&w=1400&q=80",
        alt: "Residence trench in the campaign setting"
      },
      {
        image:
          "https://images.unsplash.com/photo-1633821879282-0c4e91f96232?auto=format&fit=crop&w=1200&q=80",
        alt: "Close view of a sand trench coat"
      },
      {
        image:
          "https://images.unsplash.com/photo-1651491646869-3f18f4d30be0?auto=format&fit=crop&w=1200&q=80",
        alt: "Trench coat styled with a compact leather bag"
      }
    ],
    details: [
      { label: "Fabric", value: "Water-repellent cotton twill with soft structure" },
      { label: "Made in", value: "Northern Italy, limited atelier run" },
      { label: "Fit", value: "Relaxed line with optional belt shaping" },
      { label: "Service", value: "Complimentary fitting consultation available" }
    ],
    notes: [
      "Designed to layer over knitwear, evening tailoring, or lighter separates through transitional months.",
      "Internal finishing and tonal hardware keep the silhouette sharp without visible excess.",
      "Pairs naturally with the Noir suit, Atelier boots, and compact leather objects."
    ],
    sizes: ["XS", "S", "M", "L"],
    shipping: ["Complimentary delivery over €450", "30-day returns", "Alteration guidance included"]
  },
  aboutPage: {
    eyebrow: "About Auren",
    title: "A fashion house built around restraint, proportion, and long-term wear.",
    body:
      "The about view carries more editorial weight than a generic brand page. It explains the house logic, release cadence, materials, and service philosophy in a way that strengthens both desire and trust.",
    image:
      "https://images.unsplash.com/photo-1518546305927-5a555bb7020d?auto=format&fit=crop&w=1400&q=80",
    alt: "Craftsmanship detail in a luxury atelier",
    values: [
      {
        title: "Measured releases",
        body: "Collections arrive as edited drops, which protects clarity and avoids the feeling of endless stock."
      },
      {
        title: "Service as part of the product",
        body: "Packaging, fittings, aftercare, and client guidance are treated as part of the brand system."
      },
      {
        title: "Material permanence",
        body: "Pieces are chosen for texture, structure, and wearability across multiple seasons rather than trend cycles."
      }
    ],
    timeline: [
      {
        year: "2018",
        title: "First appointment salon",
        body: "Auren begins with private outerwear fittings and a small line of tailored separates."
      },
      {
        year: "2023",
        title: "Leather objects introduced",
        body: "The house expands into compact accessories and travel pieces built around the same tonal language."
      },
      {
        year: "2026",
        title: "Digital flagship refined",
        body: "The online storefront evolves into a campaign-led commerce experience built for premium conversion."
      }
    ]
  },
  footer: {
    tagline:
      "A luxury fashion ecommerce concept designed to feel like a real boutique: campaign-first, commercially clear, and polished enough to sell a higher ticket.",
    links: [
      { label: "Catalogo", href: "/catalogo" },
      { label: "Contacto", href: buildSimilarRequestHref({ demoSlug: "maison-ava-editorial-demo" }) },
      { label: "Solicitar llamada", href: "/book" },
      { label: "Contacto", href: "/contact" }
    ]
  },
  products: [
    {
      id: "residence-trench",
      name: "Residence Trench",
      category: "Outerwear",
      price: "€1,280",
      image: heroImage,
      alt: "Luxury trench coat styled in an urban editorial scene",
      badge: "New arrival",
      description: "A longline trench with softened structure, tonal finish, and a quieter statement for city dressing.",
      material: "Cotton twill",
      mood: "Editorial opening look"
    },
    {
      id: "noir-suit",
      name: "Noir Suit",
      category: "Tailoring",
      price: "€1,540",
      image:
        "https://images.unsplash.com/photo-1618886614638-80e3c103d31a?auto=format&fit=crop&w=1200&q=80",
      alt: "Black luxury suit styled as a fashion editorial portrait",
      badge: "Signature tailoring",
      description: "Clean black tailoring designed for sharper evening wear, private dinners, and formal city use.",
      material: "Wool blend",
      mood: "Evening line"
    },
    {
      id: "marais-jacket",
      name: "Marais Jacket",
      category: "Outerwear",
      price: "€690",
      image:
        "https://images.unsplash.com/photo-1617114919297-3c8ddb01f599?auto=format&fit=crop&w=1200&q=80",
      alt: "Warm-toned jacket styled with denim and refined accessories",
      badge: "Capsule piece",
      description: "A compact jacket with warmer tone and a more relaxed line to soften the tailoring-heavy edit.",
      material: "Soft nappa",
      mood: "Weekend capsule"
    },
    {
      id: "atelier-boots",
      name: "Atelier Boots",
      category: "Footwear",
      price: "€420",
      image:
        "https://images.unsplash.com/photo-1479064555552-3ef4979f8908?auto=format&fit=crop&w=1200&q=80",
      alt: "Brown leather boots photographed in a minimal premium composition",
      badge: "House staple",
      description: "Polished leather boots that anchor the wardrobe with a more permanent, dressed silhouette.",
      material: "Full-grain leather",
      mood: "Core footwear"
    },
    {
      id: "edition-sling",
      name: "Edition Sling",
      category: "Accessories",
      price: "€560",
      image:
        "https://images.unsplash.com/photo-1575201046471-082b5c1a1e79?auto=format&fit=crop&w=1200&q=80",
      alt: "Luxury accessory arranged on magazines in an editorial flatlay",
      badge: "Limited object",
      description: "A compact leather bag presented as part of the editorial world rather than a simple add-on.",
      material: "Smooth calfskin",
      mood: "Editorial accessory"
    },
    {
      id: "monogram-wallet",
      name: "Monogram Wallet",
      category: "Leather goods",
      price: "€310",
      image:
        "https://images.unsplash.com/photo-1594223274512-ad4803739b7c?auto=format&fit=crop&w=1200&q=80",
      alt: "Premium leather detail with monogram embossing",
      badge: "Gift piece",
      description: "A compact leather object used to widen the ticket range while keeping the same finish language.",
      material: "Embossed leather",
      mood: "Gift-ready"
    }
  ]
};
