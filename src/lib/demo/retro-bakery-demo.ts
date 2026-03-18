type BakeryPalette = {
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
  plum: string;
  berry: string;
  pistachio: string;
  cocoa: string;
  ctaInk: string;
};

type HeroFloat = {
  title: string;
  subtitle: string;
  price: string;
  image: string;
  badge: string;
  position: string;
  delay: number;
  mobile?: boolean;
};

type BestSeller = {
  name: string;
  category: string;
  price: string;
  description: string;
  note: string;
  image: string;
  badge: string;
  tags: string[];
};

type MenuEntry = {
  name: string;
  detail: string;
  price: string;
};

type MenuCollection = {
  title: string;
  eyebrow: string;
  summary: string;
  accent: string;
  items: MenuEntry[];
};

type GalleryCard = {
  title: string;
  caption: string;
  image: string;
  tag: string;
  span: string;
};

type CelebrationOffer = {
  title: string;
  priceFrom: string;
  summary: string;
  points: string[];
};

type Review = {
  quote: string;
  name: string;
  role: string;
};

type ContactLink = {
  label: string;
  href: string;
};

export type RetroBakeryDemoDefinition = {
  kind: "retro-bakery";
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
  palette: BakeryPalette;
  navigation: Array<{ label: string; href: string }>;
  marquee: string[];
  hero: {
    eyebrow: string;
    title: string;
    statement: string;
    description: string;
    badges: string[];
    stats: Array<{ label: string; value: string }>;
    primaryCta: string;
    secondaryCta: string;
    image: string;
    floatingCards: HeroFloat[];
  };
  bestSellers: {
    heading: string;
    body: string;
    items: BestSeller[];
  };
  collections: {
    heading: string;
    body: string;
    kicker: string;
    note: string;
    items: MenuCollection[];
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
  gallery: {
    heading: string;
    body: string;
    items: GalleryCard[];
  };
  celebrations: {
    heading: string;
    body: string;
    chips: string[];
    offers: CelebrationOffer[];
    process: Array<{ title: string; body: string }>;
    cakePreview: {
      label: string;
      title: string;
      detail: string;
      specs: string[];
      pickup: string;
    };
  };
  reviews: {
    heading: string;
    body: string;
    items: Review[];
  };
  contact: {
    heading: string;
    body: string;
    address: string;
    phone: string;
    email: string;
    hours: Array<{ day: string; value: string }>;
    social: ContactLink[];
    badges: string[];
    mapLabel: string;
  };
  footer: {
    tagline: string;
    links: Array<{ label: string; href: string }>;
  };
};

const coverImage =
  "https://images.unsplash.com/photo-1509440159596-0249088772ff?auto=format&fit=crop&w=1400&q=80";

export const retroBakeryDemo: RetroBakeryDemoDefinition = {
  kind: "retro-bakery",
  slug: "butter-bloom-demo",
  identifier: "retro-bakery-demo-butter-bloom-2026",
  demoTitle: "Butter Bloom Demo",
  demoDescription:
    "Retro pastry shop demo with animated marquee energy, editorial product merchandising, celebration-cake conversion, and a bold bakery-first brand voice.",
  categoryId: "cat-restaurante",
  categorySlug: "restaurante",
  quoteHref: "/quote?demo=butter-bloom-demo",
  backHref: "/catalogo",
  model: {
    id: "model-butter-bloom",
    name: "Butter Bloom",
    slug: "butter-bloom",
    subtitle: "Retro pastry showroom with cake-order conversion, playful motion, and a more campaign-led bakery presence.",
    description:
      "Built for pastry shops, dessert brands, and bakery concepts that need something far more magnetic than a standard cafe landing page.",
    visualStyle: "Retro pastry campaign",
    thumbnailImage: coverImage,
    coverImage,
    features: ["Retro hero", "Pastry collections", "Dessert gallery", "Celebration cakes"],
    ctaLabel: "View demo"
  },
  pageMeta: {
    businessName: "Butter Bloom",
    sector: "restaurante",
    styleVariant: "retro-pastry-editorial",
    tagline: "A pastry shop homepage with the mood of a dessert campaign and the conversion logic of a high-intent bakery brand.",
    intro:
      "A bakery-specific reinterpretation of the retro restaurant reference, rebuilt around pastries, signature cakes, coffee pairings, and social-first product storytelling.",
    heroImage: coverImage,
    primaryCta: "Ver novedades",
    secondaryCta: "Encargar una tarta"
  },
  palette: {
    bg: "#240f1f",
    bgSoft: "#341627",
    panel: "rgba(64, 24, 43, 0.82)",
    panelSoft: "rgba(84, 34, 57, 0.66)",
    line: "rgba(255, 233, 215, 0.16)",
    lineStrong: "rgba(255, 233, 215, 0.28)",
    ink: "#fff4ea",
    muted: "rgba(255, 236, 223, 0.72)",
    accent: "#ff8b65",
    accentStrong: "#ffc45a",
    accentSoft: "#ffd6bf",
    plum: "#8e3d68",
    berry: "#d4567e",
    pistachio: "#bfd48e",
    cocoa: "#4b221d",
    ctaInk: "#2f1015"
  },
  navigation: [
    { label: "Best sellers", href: "#best-sellers" },
    { label: "Sweet menu", href: "#collections" },
    { label: "Story", href: "#story" },
    { label: "Gallery", href: "#gallery" },
    { label: "Cake orders", href: "#celebrations" }
  ],
  marquee: [
    "Fresh croissants at 7:30",
    "Custom cakes in 72 hours",
    "Butter cookies + coffee pairing",
    "Birthday tiers, gift boxes, dessert drops",
    "Retro pastry shop energy"
  ],
  hero: {
    eyebrow: "Retro pastry club",
    title: "Pastry drops, cake drama, and coffee worth dressing up for.",
    statement:
      "Butter Bloom turns the bakery homepage into a brand campaign: laminated mornings, glossy cake slices, and gift-box moments built to travel online.",
    description:
      "Daily croissants, signature cakes, seasonal tarts, boxed cookies, and custom celebration orders all live inside one playful, high-conversion pastry world.",
    primaryCta: "Ver novedades",
    secondaryCta: "Planificar una tarta",
    badges: ["Daily bake release 07:30", "Pickup, gift box, local delivery", "Coffee pairing menu all day"],
    stats: [
      { label: "Best-seller pastries daily", value: "180+" },
      { label: "Celebration cakes each week", value: "42" },
      { label: "Average preorder lead time", value: "72h" }
    ],
    image:
      "https://images.unsplash.com/photo-1509440159596-0249088772ff?auto=format&fit=crop&w=1600&q=80",
    floatingCards: [
      {
        title: "Pistachio Swirl",
        subtitle: "Laminated croissant, orange blossom glaze",
        price: "$7",
        badge: "Morning drop",
        image:
          "https://images.unsplash.com/photo-1509440159596-0249088772ff?auto=format&fit=crop&w=900&q=80",
        position: "-left-2 top-8 sm:left-2 lg:-left-10 lg:top-12",
        delay: 0.2
      },
      {
        title: "Ribbon Cake Slice",
        subtitle: "Vanilla sponge, berry cream, satin finish",
        price: "$11",
        badge: "Cake bar",
        image:
          "https://images.unsplash.com/photo-1578985545062-69928b1d9587?auto=format&fit=crop&w=900&q=80",
        position: "right-0 top-[62%] sm:right-4 lg:-right-8 lg:top-[58%]",
        delay: 1.1
      },
      {
        title: "Cookie Tin",
        subtitle: "Brown butter shortbread for gifting",
        price: "$28",
        badge: "Gift box",
        image:
          "https://images.unsplash.com/photo-1499636136210-6f4ee915583e?auto=format&fit=crop&w=900&q=80",
        position: "bottom-0 left-[28%] hidden md:block lg:left-[36%]",
        delay: 0.7,
        mobile: false
      }
    ]
  },
  bestSellers: {
    heading: "Best sellers that look as good as they sell.",
    body:
      "Each product block is built like a hero moment: richer imagery, sharper naming, and just enough motion to make the lineup feel alive.",
    items: [
      {
        name: "Pistachio Cloud Croissant",
        category: "Pastry",
        price: "$7",
        description: "Bronzed layers, pistachio praline center, and a glossy cloud of mascarpone cream.",
        note: "The signature morning sell-out.",
        image:
          "https://images.unsplash.com/photo-1509440159596-0249088772ff?auto=format&fit=crop&w=1200&q=80",
        badge: "Top drop",
        tags: ["Laminated", "Best seller"]
      },
      {
        name: "Cherry Ribbon Cake",
        category: "Cake slice",
        price: "$11",
        description: "Light vanilla sponge, sour cherry compote, and retro shell piping with a satin finish.",
        note: "Photogenic enough for birthdays and feed posts alike.",
        image:
          "https://images.unsplash.com/photo-1578985545062-69928b1d9587?auto=format&fit=crop&w=1200&q=80",
        badge: "Cake bar",
        tags: ["Celebration", "Slice counter"]
      },
      {
        name: "Brown Butter Cookie Stack",
        category: "Cookies",
        price: "$6",
        description: "Crisp edges, deep caramel notes, and enough sea salt to keep the second bite interesting.",
        note: "Packed by the stack or boxed for gifting.",
        image:
          "https://images.unsplash.com/photo-1499636136210-6f4ee915583e?auto=format&fit=crop&w=1200&q=80",
        badge: "Giftable",
        tags: ["Boxed", "Coffee match"]
      },
      {
        name: "Sunrise Citrus Tart",
        category: "Seasonal",
        price: "$9",
        description: "Crisp shell, yuzu-lime curd, torched meringue ribbons, and a confetti finish.",
        note: "Rotates every season with a new fruit palette.",
        image:
          "https://images.unsplash.com/photo-1519915028121-7d3463d20b13?auto=format&fit=crop&w=1200&q=80",
        badge: "Seasonal",
        tags: ["Limited", "Weekend"]
      },
      {
        name: "Mocha Velvet Bun",
        category: "Breakfast",
        price: "$8",
        description: "Soft chocolate dough, espresso glaze, and cocoa nib crunch for the coffee crowd.",
        note: "Built for early meetings and late-morning resets.",
        image:
          "https://images.unsplash.com/photo-1486427944299-d1955d23e34d?auto=format&fit=crop&w=1200&q=80",
        badge: "All-day",
        tags: ["Espresso pair", "Soft bake"]
      }
    ]
  },
  collections: {
    heading: "A sweets menu that feels like a collection drop.",
    body:
      "Instead of a flat list, the pastry range is organized as brand-led collections with strong naming, clear signatures, and coffee-friendly decisions.",
    kicker: "Today's sweet menu",
    note: "Add a coffee flight, boxed upgrade, or custom message card to any preorder.",
    items: [
      {
        title: "Celebration Cakes",
        eyebrow: "Tiered and custom",
        summary: "Signature sponge builds, satin finishes, piped borders, and modern color stories for birthdays and events.",
        accent: "#ff8b65",
        items: [
          { name: "Ribbon Bloom", detail: "Vanilla sponge, berry cream, satin cherries", price: "$78" },
          { name: "Pistachio Disco", detail: "Pistachio sponge, praline crunch, gold leaf", price: "$84" },
          { name: "Cocoa Moon", detail: "Dark chocolate, espresso ganache, glossy shell", price: "$88" }
        ]
      },
      {
        title: "Pastry Bar",
        eyebrow: "Morning showpieces",
        summary: "Laminated staples, weekly specials, and finishing glazes bright enough to stop the scroll.",
        accent: "#ffc45a",
        items: [
          { name: "Cloud Croissant", detail: "Mascarpone, pistachio, orange blossom", price: "$7" },
          { name: "Rose Kouign", detail: "Rose sugar, raspberry jam center", price: "$7" },
          { name: "Caramel Twist", detail: "Salted caramel ribbon, toasted pecan", price: "$8" }
        ]
      },
      {
        title: "Cookie & Boxed Gifts",
        eyebrow: "Desktop to doorstep",
        summary: "Shortbread tins, brownie stacks, and boxed assortments made for corporate gifting and party thank-yous.",
        accent: "#bfd48e",
        items: [
          { name: "Bloom Tin", detail: "12 butter cookies, illustrated sleeve", price: "$28" },
          { name: "Studio Box", detail: "Cookies, tartlets, note card", price: "$36" },
          { name: "Mini Treat Mailer", detail: "Six-piece dessert sampler", price: "$22" }
        ]
      },
      {
        title: "Breakfast & Coffee Pairing",
        eyebrow: "Grab, sip, linger",
        summary: "The breakfast lane keeps the pastry story moving with espresso, seasonal lattes, and quick bundled favorites.",
        accent: "#d4567e",
        items: [
          { name: "Morning Set", detail: "Croissant + flat white + fruit butter", price: "$12" },
          { name: "Cake + Cortado", detail: "Daily cake slice and cortado pairing", price: "$14" },
          { name: "Soft Bun Flight", detail: "Two buns + house mocha", price: "$15" }
        ]
      }
    ]
  },
  story: {
    eyebrow: "Brand story",
    title: "Daily baked, highly styled, never generic.",
    body:
      "Butter Bloom is imagined as a pastry shop that treats every tray like a product launch. The bake stays artisan, the branding stays playful, and the storefront is designed to make premium feel warm instead of stiff.",
    image:
      "https://images.unsplash.com/photo-1517433670267-08bbd4be890f?auto=format&fit=crop&w=1200&q=80",
    points: [
      "Butter-forward doughs laminated and baked fresh each morning",
      "Seasonal color palettes and frosting details that keep the menu collectible",
      "Premium ingredients with a softer, more social-media-native presentation",
      "Retail counter, preorder system, and gift-ready packaging working together"
    ],
    quote: {
      body: "The point is not just selling pastries. It is making the bakery feel like a brand people want to bring to the table, the party, and the group chat.",
      name: "Mina Hart",
      role: "Creative Director"
    }
  },
  gallery: {
    heading: "Built for close-ups, frosting swirls, and save-to-camera-roll moments.",
    body:
      "The gallery leans into what pastry brands need most: texture, packaging, layered color, and a mix of product and store atmosphere that feels ready for social.",
    items: [
      {
        title: "Glossy cake bar",
        caption: "Satin icing, cherry shine, and polished slice presentation.",
        tag: "Cake finish",
        image:
          "https://images.unsplash.com/photo-1578985545062-69928b1d9587?auto=format&fit=crop&w=1400&q=80",
        span: "col-span-12 md:col-span-6 lg:col-span-5"
      },
      {
        title: "Counter pastry drop",
        caption: "The morning shelf read as a launch wall, not a routine display.",
        tag: "Morning release",
        image:
          "https://images.unsplash.com/photo-1509440159596-0249088772ff?auto=format&fit=crop&w=1400&q=80",
        span: "col-span-12 md:col-span-6 lg:col-span-4"
      },
      {
        title: "Cookie box moment",
        caption: "Shortbread stacks styled for gifting, office drops, and thank-you extras.",
        tag: "Packaging",
        image:
          "https://images.unsplash.com/photo-1499636136210-6f4ee915583e?auto=format&fit=crop&w=1400&q=80",
        span: "col-span-12 lg:col-span-3"
      },
      {
        title: "Coffee pairing corner",
        caption: "A tighter espresso-and-pastry frame for quick conversions and casual visits.",
        tag: "Pairing",
        image:
          "https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?auto=format&fit=crop&w=1400&q=80",
        span: "col-span-12 md:col-span-5 lg:col-span-4"
      },
      {
        title: "Frosting close-up",
        caption: "Texture-heavy details that justify premium pricing and repeat orders.",
        tag: "Texture",
        image:
          "https://images.unsplash.com/photo-1559622214-f8a9850965bb?auto=format&fit=crop&w=1400&q=80",
        span: "col-span-12 md:col-span-7 lg:col-span-5"
      },
      {
        title: "Party-ready tiers",
        caption: "Higher-ticket cake work with ribbons, message plaques, and event styling.",
        tag: "Special orders",
        image:
          "https://images.unsplash.com/photo-1535141192574-5d4897c12636?auto=format&fit=crop&w=1400&q=80",
        span: "col-span-12 lg:col-span-3"
      }
    ]
  },
  celebrations: {
    heading: "Celebration cakes, event desserts, and gift boxes that convert harder.",
    body:
      "This section is intentionally sales-forward. It shifts from browsing to order intent with clearer packages, lead times, and event-specific reasons to get in touch.",
    chips: ["Birthdays", "Brand events", "Wedding showers", "Office gifting", "Weekend pickup"],
    offers: [
      {
        title: "Custom Celebration Cakes",
        priceFrom: "From $78",
        summary: "Two-tier and single-tier cakes with color direction, message plaques, and premium finishing details.",
        points: ["Serves 10 to 40", "72-hour lead time", "Flavor consultation included"]
      },
      {
        title: "Dessert Tables",
        priceFrom: "From $160",
        summary: "Mini tartlets, cookie stacks, and cake bars designed for birthdays, showers, and launch nights.",
        points: ["Flexible quantities", "Display styling", "Pickup or courier"]
      },
      {
        title: "Gift Boxes",
        priceFrom: "From $22",
        summary: "Boxed pastry edits with handwritten cards for hosts, clients, teams, and guest gifting.",
        points: ["Ribbon wrap", "Brand card option", "Same-day on select edits"]
      }
    ],
    process: [
      {
        title: "1. Share the celebration",
        body: "Tell the team the date, guest count, mood, and whether you need a cake, dessert table, or boxed gifts."
      },
      {
        title: "2. Get a tailored build",
        body: "You receive flavor suggestions, finish direction, and the cleanest package based on budget and timing."
      },
      {
        title: "3. Pickup with confidence",
        body: "Order notes, pickup window, and packaging details are handled before the final confirmation."
      }
    ],
    cakePreview: {
      label: "Order preview",
      title: "Butter Bloom birthday build",
      detail: "A higher-value order panel that makes the bakery look organized, premium, and easy to book.",
      specs: ["Vanilla-berry sponge for 18", "Shell border + satin cherries", "Tall candle pack + note card"],
      pickup: "Saturday pickup, 10:30 AM"
    }
  },
  reviews: {
    heading: "Playful social proof with enough polish to feel premium.",
    body:
      "Testimonials are styled as part of the brand world instead of bolted on at the end, keeping trust cues visible without flattening the page.",
    items: [
      {
        quote: "The croissant box looked like a campaign launch and somehow tasted even better. We reordered for the team the next week.",
        name: "Talia Reeves",
        role: "Studio manager"
      },
      {
        quote: "Our birthday cake felt custom, not cookie-cutter. The finish was gorgeous and the pickup flow was actually smooth.",
        name: "Rae Coleman",
        role: "Repeat cake client"
      },
      {
        quote: "This kind of bakery brand presence instantly feels more expensive in the right way. It sells product and personality at once.",
        name: "Jon Park",
        role: "Creative consultant"
      }
    ]
  },
  contact: {
    heading: "Visit the shop, grab a box, or line up your next cake order.",
    body:
      "Use realistic placeholder details for the storefront while keeping the section conversion-ready for both walk-ins and higher-value custom work.",
    address: "118 Orchard Lane, Brooklyn, NY 11249",
    phone: "(718) 555-0148",
    email: "hello@velnoriweb.com",
    hours: [
      { day: "Mon - Thu", value: "7:30 AM - 6:30 PM" },
      { day: "Fri", value: "7:30 AM - 7:30 PM" },
      { day: "Sat", value: "8:00 AM - 7:30 PM" },
      { day: "Sun", value: "8:00 AM - 4:00 PM" }
    ],
    social: [
      { label: "Instagram / @butterbloombakes", href: "https://instagram.com" },
      { label: "TikTok / @butterbloombakes", href: "https://tiktok.com" }
    ],
    badges: ["Walk-in pastry counter", "Custom cake pickup", "Local courier for gift boxes"],
    mapLabel: "Three blocks from Bedford Ave, corner storefront with pink awning."
  },
  footer: {
    tagline: "Retro-inspired pastry branding for a bakery that wants to feel collectible, premium, and ready to order.",
    links: [
      { label: "Pastry drop", href: "#best-sellers" },
      { label: "Sweet menu", href: "#collections" },
      { label: "Gallery", href: "#gallery" },
      { label: "Cake orders", href: "#celebrations" },
      { label: "Visit", href: "#visit" }
    ]
  }
};
