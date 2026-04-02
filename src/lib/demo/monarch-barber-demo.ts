// Primary benchmark for frame composition, autoplay controls, and editorial pacing:
// https://v0.app/templates/dynamic-frame-layout-v1tIli3svjV

type MonarchShowcaseItem = {
  id: string;
  label: string;
  title: string;
  shortLabel: string;
  description: string;
  focus: string;
  atmosphere: string;
  paletteNote: string;
  portraitImage: string;
  detailImage: string;
  interiorImage: string;
  galleryImages: ReadonlyArray<string>;
  chips: ReadonlyArray<string>;
  metrics: ReadonlyArray<{ label: string; value: string }>;
};

type MonarchService = {
  name: string;
  price: string;
  duration: string;
  description: string;
  accent: string;
};

type MonarchAtmosphereCard = {
  title: string;
  body: string;
  image: string;
};

type MonarchTestimonial = {
  quote: string;
  author: string;
  role: string;
};

type MonarchContactNote = {
  title: string;
  body: string;
};

export type MonarchBarberDemoDefinition = {
  kind: "barber-dynamic-frame";
  slug: string;
  identifier: string;
  demoTitle: string;
  demoDescription: string;
  categoryId: string;
  categorySlug: string;
  quoteHref: string;
  backHref: string;
  referenceUrl: string;
  model: {
    id: string;
    name: string;
    slug: string;
    subtitle: string;
    description: string;
    visualStyle: string;
    thumbnailImage: string;
    coverImage: string;
    features: ReadonlyArray<string>;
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
  navigation: ReadonlyArray<{ label: string; href: string }>;
  hero: {
    eyebrow: string;
    title: string;
    description: string;
    supportingCopy: string;
    stats: ReadonlyArray<{ label: string; value: string }>;
    badges: ReadonlyArray<string>;
  };
  showcase: ReadonlyArray<MonarchShowcaseItem>;
  signatureCuts: {
    eyebrow: string;
    title: string;
    description: string;
  };
  atmosphere: {
    eyebrow: string;
    title: string;
    description: string;
    cards: ReadonlyArray<MonarchAtmosphereCard>;
  };
  services: {
    eyebrow: string;
    title: string;
    description: string;
    featured: MonarchService;
    items: ReadonlyArray<MonarchService>;
  };
  about: {
    eyebrow: string;
    title: string;
    narrative: string;
    detail: string;
    pillars: ReadonlyArray<{ title: string; body: string }>;
    quote: string;
    quoteAuthor: string;
  };
  booking: {
    eyebrow: string;
    title: string;
    description: string;
    chips: ReadonlyArray<string>;
    options: ReadonlyArray<{ label: string; values: ReadonlyArray<string> }>;
  };
  testimonials: {
    eyebrow: string;
    title: string;
    description: string;
    stats: ReadonlyArray<string>;
    items: ReadonlyArray<MonarchTestimonial>;
  };
  contact: {
    eyebrow: string;
    title: string;
    description: string;
    address: string;
    locationLabel: string;
    hours: ReadonlyArray<{ day: string; value: string }>;
    phone: string;
    phoneHref: string;
    whatsappHref: string;
    email: string;
    notes: ReadonlyArray<MonarchContactNote>;
  };
  footer: {
    tagline: string;
    links: ReadonlyArray<{ label: string; href: string }>;
  };
};

const sharedPortraits = {
  shadowFade: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=1400&q=80",
  texturedCrop: "https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?auto=format&fit=crop&w=1400&q=80",
  beardTrim: "https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?auto=format&fit=crop&w=1400&q=80",
  classicCut: "https://images.unsplash.com/photo-1504593811423-6dd665756598?auto=format&fit=crop&w=1400&q=80",
  premiumShave: "https://images.unsplash.com/photo-1492562080023-ab3db95bfbce?auto=format&fit=crop&w=1400&q=80",
  lateNight: "https://images.unsplash.com/photo-1517832606299-7ae9b720a186?auto=format&fit=crop&w=1400&q=80"
} as const;

const sharedInteriors = {
  lounge: "https://images.unsplash.com/photo-1524758631624-e2822e304c36?auto=format&fit=crop&w=1400&q=80",
  mirrorLine: "https://images.unsplash.com/photo-1497366754035-f200968a6e72?auto=format&fit=crop&w=1400&q=80",
  storefront: "https://images.unsplash.com/photo-1494526585095-c41746248156?auto=format&fit=crop&w=1400&q=80"
} as const;

export const monarchBarberDemo: MonarchBarberDemoDefinition = {
  kind: "barber-dynamic-frame",
  slug: "monarch-frame-barber-demo",
  identifier: "barber-dynamic-frame-monarch-2026",
  demoTitle: "Monarch Frame Barber Demo",
  demoDescription:
    "A second barber shop demo for the catalog, built around a dynamic frame wall, autoplay image transitions, and a sharper editorial rhythm than a standard landing page.",
  categoryId: "cat-peluqueria",
  categorySlug: "peluqueria",
  quoteHref: "/quote?demo=monarch-frame-barber-demo",
  backHref: "/catalogo",
  referenceUrl: "https://v0.app/templates/dynamic-frame-layout-v1tIli3svjV",
  model: {
    id: "model-monarch-frame-barber",
    name: "Monarch Frame",
    slug: "monarch-frame",
    subtitle: "Dynamic barber showcase with framed image choreography, premium copy, and booking-led structure.",
    description:
      "Designed for barber shops, grooming studios, and appointment-led local businesses that need stronger motion, stronger image pacing, and a more directed editorial feel.",
    visualStyle: "Dynamic frame barber editorial",
    thumbnailImage: sharedPortraits.shadowFade,
    coverImage: sharedPortraits.shadowFade,
    features: ["Dynamic frame wall", "Haircut rotation", "Interior visuals", "Booking CTA"],
    ctaLabel: "View demo"
  },
  pageMeta: {
    businessName: "MONARCH FRAME",
    sector: "peluqueria",
    styleVariant: "dynamic-frame-barber-editorial",
    tagline: "A framed barber showcase built to move, switch, and sell premium grooming with stronger visual rhythm.",
    intro:
      "Monarch Frame adapts the reference’s left-editorial plus right-frame-wall composition into a barber concept where haircuts, beard work, interior mood, and booking intent all change through one synchronized visual system.",
    heroImage: sharedPortraits.shadowFade,
    primaryCta: "Reservar sesion",
    secondaryCta: "Ver galeria"
  },
  navigation: [
    { label: "Showcase", href: "#showcase" },
    { label: "Cuts", href: "#cuts" },
    { label: "Atmosphere", href: "#atmosphere" },
    { label: "Services", href: "#services" },
    { label: "Reserva", href: "#booking" },
    { label: "Contacto", href: "#contact" }
  ],
  hero: {
    eyebrow: "Premium barber shop / grooming studio demo",
    title: "A barber website that behaves like a framed visual editorial.",
    description:
      "Haircuts, beard trims, shave rituals, and studio atmosphere rotate through a synchronized panel system so the page feels directed instead of templated.",
    supportingCopy:
      "The benchmark’s composition becomes a premium barber experience here: left-side narrative, right-side frame choreography, auto-switching visuals, manual look selection, and booking pressure held close to the motion system rather than pushed into a generic CTA row.",
    stats: [
      { label: "average rating", value: "4.9 / 5" },
      { label: "repeat bookings", value: "91%" },
      { label: "signature slots", value: "18 daily" }
    ],
    badges: ["Fade cuts", "Textured crops", "Beard trims", "Premium shave scenes", "Interior mood", "WhatsApp ready"]
  },
  showcase: [
    {
      id: "shadow-fade",
      label: "01 / Shadow Fade",
      shortLabel: "Shadow Fade",
      title: "Fade precision with softer transitions and a sharper silhouette.",
      description:
        "Built for clients who want tight graduation, clean outline work, and a finish that reads polished both in person and on camera.",
      focus: "Clean taper, matte texture, precise outline",
      atmosphere: "Mirror line, low light steel, deliberate waiting-room pace",
      paletteNote: "Steel black, tobacco bronze, cold glass reflections",
      portraitImage: sharedPortraits.shadowFade,
      detailImage: sharedPortraits.texturedCrop,
      interiorImage: sharedInteriors.lounge,
      galleryImages: [sharedPortraits.shadowFade, sharedPortraits.texturedCrop, sharedInteriors.lounge],
      chips: ["Fade cut", "45 min", "Sharp neckline"],
      metrics: [
        { label: "best for", value: "weekly maintenance" },
        { label: "finish", value: "soft matte" },
        { label: "rebook", value: "14 days" }
      ]
    },
    {
      id: "textured-crop",
      label: "02 / Textured Crop",
      shortLabel: "Textured Crop",
      title: "Texture-led shape with a tighter top line and more movement.",
      description:
        "A premium crop direction for clients who want stronger shape, cleaner density, and an editorial finish without heavy shine.",
      focus: "Texture layering, blunt fringe control, dry product finish",
      atmosphere: "Warm wood, product shelf detail, tighter consultation corner",
      paletteNote: "Smoked bronze, wood grain, soft charcoal contrast",
      portraitImage: sharedPortraits.texturedCrop,
      detailImage: sharedPortraits.beardTrim,
      interiorImage: sharedInteriors.mirrorLine,
      galleryImages: [sharedPortraits.texturedCrop, sharedPortraits.beardTrim, sharedInteriors.mirrorLine],
      chips: ["Crop finish", "40 min", "Editorial texture"],
      metrics: [
        { label: "best for", value: "dense hair" },
        { label: "finish", value: "dry texture" },
        { label: "rebook", value: "21 days" }
      ]
    },
    {
      id: "classic-cut",
      label: "03 / Classic Cut",
      shortLabel: "Classic Cut",
      title: "A classic side profile refined with quieter lines and premium control.",
      description:
        "This direction suits clients who want a more timeless cut language while still keeping the overall brand polished and contemporary.",
      focus: "Controlled side part, comb finish, structured weight line",
      atmosphere: "Front counter calm, glass shelving, considered storefront tone",
      paletteNote: "Walnut, brass, soft daylight on darker frames",
      portraitImage: sharedPortraits.classicCut,
      detailImage: sharedPortraits.shadowFade,
      interiorImage: sharedInteriors.storefront,
      galleryImages: [sharedPortraits.classicCut, sharedPortraits.shadowFade, sharedInteriors.storefront],
      chips: ["Classic cut", "50 min", "Executive finish"],
      metrics: [
        { label: "best for", value: "office-ready polish" },
        { label: "finish", value: "controlled shine" },
        { label: "rebook", value: "28 days" }
      ]
    },
    {
      id: "beard-ritual",
      label: "04 / Beard Ritual",
      shortLabel: "Beard Ritual",
      title: "Beard detailing framed like a specialist service, not an add-on.",
      description:
        "Sharper cheek lines, better density balance, and a slower ritual make beard work feel central to the business instead of secondary.",
      focus: "Density balance, cheek line definition, warm towel finish",
      atmosphere: "Closer chair spacing, steamy prep room, darker grooming note",
      paletteNote: "Dark espresso, satin metal, warm towel glow",
      portraitImage: sharedPortraits.beardTrim,
      detailImage: sharedPortraits.premiumShave,
      interiorImage: sharedInteriors.lounge,
      galleryImages: [sharedPortraits.beardTrim, sharedPortraits.premiumShave, sharedInteriors.lounge],
      chips: ["Beard trim", "30 min", "Hot towel add-on"],
      metrics: [
        { label: "best for", value: "shape reset" },
        { label: "finish", value: "natural edge" },
        { label: "rebook", value: "10 days" }
      ]
    },
    {
      id: "premium-shave",
      label: "05 / Premium Shave",
      shortLabel: "Premium Shave",
      title: "A slower hot-towel shave scene with more ritual and more perceived value.",
      description:
        "The page presents the shave as a premium moment: prep, steam, blade work, skin finish, and a room atmosphere that feels deliberate.",
      focus: "Steam prep, straight razor, skin finish, slower service rhythm",
      atmosphere: "Warm light, quieter room, product-led finish station",
      paletteNote: "Burnished copper, warm grey, low-gloss surfaces",
      portraitImage: sharedPortraits.premiumShave,
      detailImage: sharedPortraits.classicCut,
      interiorImage: sharedInteriors.mirrorLine,
      galleryImages: [sharedPortraits.premiumShave, sharedPortraits.classicCut, sharedInteriors.mirrorLine],
      chips: ["Shave ritual", "35 min", "Skin prep"],
      metrics: [
        { label: "best for", value: "occasion service" },
        { label: "finish", value: "clean skin" },
        { label: "rebook", value: "as needed" }
      ]
    },
    {
      id: "after-hours",
      label: "06 / After Hours",
      shortLabel: "After Hours",
      title: "A late-day grooming reset that keeps the brand modern and cinematic.",
      description:
        "This direction leans into confidence, lower light, and a stronger fashion-adjacent finish to stretch the brand beyond a neighborhood barber template.",
      focus: "Restyle reset, beard polish, camera-ready texture",
      atmosphere: "After-hours storefront, amber reflections, quieter booking mood",
      paletteNote: "Black glass, amber glow, deeper gradient depth",
      portraitImage: sharedPortraits.lateNight,
      detailImage: sharedPortraits.texturedCrop,
      interiorImage: sharedInteriors.storefront,
      galleryImages: [sharedPortraits.lateNight, sharedPortraits.texturedCrop, sharedInteriors.storefront],
      chips: ["Restyle", "25 min", "Event polish"],
      metrics: [
        { label: "best for", value: "same-day refresh" },
        { label: "finish", value: "camera-ready" },
        { label: "rebook", value: "weekly" }
      ]
    }
  ],
  signatureCuts: {
    eyebrow: "Signature cuts",
    title: "Each look gets its own frame logic, copy, and atmosphere read.",
    description:
      "Instead of a static gallery, the haircut showcase is tied to the same panel state used in the hero. That keeps the image-changing behavior central to the page and makes each style feel intentionally directed."
  },
  atmosphere: {
    eyebrow: "Shop atmosphere",
    title: "The studio reads like a premium environment before the client books.",
    description:
      "Mirrors, chairs, shelf detail, and waiting-area mood are treated as visual proof. The atmosphere section keeps the same frame language so the room feels part of the product.",
    cards: [
      {
        title: "Chair line and mirror rhythm",
        body: "A tighter sequence of mirror reflections and framed light makes the room feel curated, not crowded.",
        image: sharedInteriors.mirrorLine
      },
      {
        title: "Lounge pace",
        body: "The waiting area feels calm and premium, with enough softness to support ritual-led services and repeat visits.",
        image: sharedInteriors.lounge
      },
      {
        title: "Storefront credibility",
        body: "The exterior read matters. It should signal precision, confidence, and enough design intent to justify a premium booking.",
        image: sharedInteriors.storefront
      }
    ]
  },
  services: {
    eyebrow: "Services",
    title: "Service hierarchy presented with more control than a generic card grid.",
    description:
      "The menu leads with a premium package, then moves into core haircut and grooming services with cleaner pricing cues, sharper copy, and less template noise.",
    featured: {
      name: "The Monarch Session",
      price: "from €72",
      duration: "80 min",
      description:
        "Haircut design, beard sculpt, hot towel prep, styling finish, and a guided product recommendation wrapped into one slower premium appointment.",
      accent: "Signature package"
    },
    items: [
      {
        name: "Precision Haircut",
        price: "from €36",
        duration: "45 min",
        description: "Shape, taper control, neckline refinement, and a polished finish designed around maintenance as well as first impression.",
        accent: "Cut design"
      },
      {
        name: "Fade Reset",
        price: "from €41",
        duration: "50 min",
        description: "For clients who book detail on purpose and want tighter graduation, cleaner blend work, and a stronger silhouette.",
        accent: "Fade specialist"
      },
      {
        name: "Beard Trim + Steam",
        price: "from €24",
        duration: "30 min",
        description: "Density balance, line work, warm towel prep, and a finish that looks sharpened without feeling overdrawn.",
        accent: "Beard craft"
      },
      {
        name: "Premium Shave",
        price: "from €29",
        duration: "35 min",
        description: "A slower straight-razor ritual with steam, skin prep, and a calmer room pace built to lift perceived value quickly.",
        accent: "Classic ritual"
      },
      {
        name: "Styling Reset",
        price: "from €18",
        duration: "20 min",
        description: "Texture, restyle, and event-ready finishing for returning clients or last-minute bookings.",
        accent: "Quick polish"
      }
    ]
  },
  about: {
    eyebrow: "About / craft",
    title: "Precision, ritual, and confidence without small-business cliches.",
    narrative:
      "Monarch Frame positions the studio as a grooming brand with stronger art direction and stronger operational clarity. The goal is not to be louder than every barber shop nearby. It is to feel more controlled.",
    detail:
      "That means fewer generic icons, more framed imagery, tighter language, better section rhythm, and a booking path that stays visible from the opening composition to the closing contact block.",
    pillars: [
      {
        title: "Precision as a visual language",
        body: "Haircut detail, beard structure, and interface spacing all communicate control at the same time."
      },
      {
        title: "Ritual without drag",
        body: "The service language keeps premium grooming present, but the page still moves quickly enough to convert from mobile."
      },
      {
        title: "Confidence in the local read",
        body: "Ratings, hours, address, and WhatsApp access make the demo feel like a real studio with dependable booking behavior."
      }
    ],
    quote: "This concept is built to feel curated and modern, not like a salon landing page with darker colors.",
    quoteAuthor: "Creative direction note"
  },
  booking: {
    eyebrow: "Booking CTA",
    title: "Booking stays close to the visual system and ready for real integration.",
    description:
      "The CTA block is built as a premium module prepared for a real scheduler later. Service, day, time, and barber preference stay visible so the conversion path feels immediate rather than bolted on.",
    chips: ["Booking-ready module", "WhatsApp fallback", "Prepared for scheduler integration"],
    options: [
      { label: "Select service", values: ["Monarch Session", "Precision Haircut", "Fade Reset", "Beard Trim + Steam"] },
      { label: "Choose day", values: ["Thu 12", "Fri 13", "Sat 14", "Tue 17"] },
      { label: "Pick time", values: ["10:15", "12:45", "16:30", "19:00"] },
      { label: "Barber preference", values: ["First available", "Luca", "Adrian", "Mason"] }
    ]
  },
  testimonials: {
    eyebrow: "Trust / ratings",
    title: "Short, polished proof that keeps the business credible.",
    description:
      "The testimonial layer stays understated. Clients mention finish quality, room atmosphere, punctuality, and how easy it is to rebook from the phone.",
    stats: ["438 local reviews", "4.9 Google average", "Fast WhatsApp follow-up"],
    items: [
      {
        quote: "The fade work is clean every time, but the room and pace are what make it feel more premium than a standard barber appointment.",
        author: "Daniel S.",
        role: "Brand strategist"
      },
      {
        quote: "I booked for a beard tidy-up and ended up switching to the full session because the studio presents every service like it matters.",
        author: "Marcus A.",
        role: "Creative producer"
      },
      {
        quote: "It feels curated from the first screen to the chair. That same confidence carries through the haircut and the rebooking flow.",
        author: "Leo C.",
        role: "Private client"
      }
    ]
  },
  contact: {
    eyebrow: "Contact / hours / location",
    title: "Realistic local-business detail, with phone-first and WhatsApp-ready contact.",
    description:
      "The closing section keeps the premium tone but stays practical: direct phone access, WhatsApp booking support, opening hours, and a believable address layer for a modern neighborhood studio.",
    address: "18 Carrer de Bailen, Barcelona 08010",
    locationLabel: "Eixample / Barcelona",
    hours: [
      { day: "Tuesday", value: "10:00 - 20:00" },
      { day: "Wednesday", value: "10:00 - 20:00" },
      { day: "Thursday", value: "10:00 - 21:00" },
      { day: "Friday", value: "10:00 - 21:00" },
      { day: "Saturday", value: "09:30 - 18:00" }
    ],
    phone: "+34 611 28 47 90",
    phoneHref: "tel:+34611284790",
    whatsappHref: "https://wa.me/34611284790?text=I'd%20like%20to%20book%20a%20session%20at%20Monarch%20Frame.",
    email: "hello@velnoriweb.com",
    notes: [
      {
        title: "Arrival feel",
        body: "Five minutes from Passeig de Sant Joan, with enough retail and hospitality context to feel like a credible premium studio."
      },
      {
        title: "Booking behavior",
        body: "Phone and WhatsApp sit next to the booking CTA because some clients still want to confirm details before they commit."
      },
      {
        title: "Studio mood",
        body: "Low-gloss materials, framed mirrors, and a quieter waiting pace support the premium masculine tone without feeling heavy."
      }
    ]
  },
  footer: {
    tagline: "A dynamic barber and grooming demo for the catalog, shaped around changing framed imagery and a more editorial conversion path.",
    links: [
      { label: "Showcase", href: "#showcase" },
      { label: "Cuts", href: "#cuts" },
      { label: "Services", href: "#services" },
      { label: "Contacto", href: "#contact" }
    ]
  }
};
