// Primary benchmark for layout, rhythm, booking intent, and visual direction:
// https://v0.app/templates/barber-shop-website-wSs7MmG483y

type ObsidianService = {
  name: string;
  duration: string;
  price: string;
  description: string;
  accent: string;
};

type ObsidianGalleryItem = {
  title: string;
  caption: string;
  image: string;
  span: "tall" | "wide" | "square";
};

type ObsidianTestimonial = {
  quote: string;
  author: string;
  role: string;
  service: string;
};

type ObsidianBookingOptionGroup = {
  label: string;
  items: ReadonlyArray<string>;
};

type ObsidianContactNote = {
  title: string;
  body: string;
};

export type ObsidianBarberDemoDefinition = {
  kind: "barber-premium-editorial";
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
    stats: ReadonlyArray<{ value: string; label: string }>;
    highlights: ReadonlyArray<string>;
  };
  services: {
    eyebrow: string;
    title: string;
    description: string;
    featured: ObsidianService;
    items: ReadonlyArray<ObsidianService>;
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
  gallery: {
    eyebrow: string;
    title: string;
    description: string;
    items: ReadonlyArray<ObsidianGalleryItem>;
  };
  booking: {
    eyebrow: string;
    title: string;
    description: string;
    flow: ReadonlyArray<ObsidianBookingOptionGroup>;
    assurances: ReadonlyArray<string>;
  };
  testimonials: {
    eyebrow: string;
    title: string;
    description: string;
    metrics: ReadonlyArray<string>;
    items: ReadonlyArray<ObsidianTestimonial>;
  };
  contact: {
    eyebrow: string;
    title: string;
    description: string;
    address: string;
    hours: ReadonlyArray<{ day: string; value: string }>;
    phone: string;
    phoneHref: string;
    whatsappHref: string;
    email: string;
    notes: ReadonlyArray<ObsidianContactNote>;
  };
  footer: {
    tagline: string;
    links: ReadonlyArray<{ label: string; href: string }>;
  };
};

export const obsidianBarberDemo: ObsidianBarberDemoDefinition = {
  kind: "barber-premium-editorial",
  slug: "obsidian-house-barber-demo",
  identifier: "barber-premium-editorial-obsidian-2026",
  demoTitle: "Obsidian House Barber Demo",
  demoDescription:
    "Premium barber shop and grooming studio demo shaped around a darker editorial identity, strong booking intent, WhatsApp contact direction, and a more refined section rhythm.",
  categoryId: "cat-peluqueria",
  categorySlug: "peluqueria",
  quoteHref: "/quote?demo=obsidian-house-barber-demo",
  backHref: "/catalogo",
  model: {
    id: "model-obsidian-house-barber",
    name: "Obsidian House",
    slug: "obsidian-house",
    subtitle: "Editorial barber shop concept with premium service hierarchy and an explicit booking path.",
    description:
      "Designed for premium barber shops, men’s grooming studios, and appointment-led local brands that need stronger visual authority than a generic salon template.",
    visualStyle: "Midnight editorial booking",
    thumbnailImage:
      "https://images.unsplash.com/photo-1517832606299-7ae9b720a186?auto=format&fit=crop&w=1400&q=80",
    coverImage:
      "https://images.unsplash.com/photo-1517832606299-7ae9b720a186?auto=format&fit=crop&w=1600&q=80",
    features: ["Haircuts", "Beard rituals", "Booking flow", "WhatsApp CTA"],
    ctaLabel: "View demo"
  },
  pageMeta: {
    businessName: "OBSIDIAN HOUSE",
    sector: "peluqueria",
    styleVariant: "premium-editorial-barber",
    tagline: "A darker, sharper barber demo built to turn style-led traffic into booked appointments.",
    intro:
      "Obsidian House translates the reference direction into a more premium 2026 presentation with stronger image pacing, more deliberate typography, and a booking-first conversion path.",
    heroImage:
      "https://images.unsplash.com/photo-1517832606299-7ae9b720a186?auto=format&fit=crop&w=1600&q=80",
    primaryCta: "Reservar cita",
    secondaryCta: "Ver servicios"
  },
  navigation: [
    { label: "Home", href: "#top" },
    { label: "Services", href: "#services" },
    { label: "About", href: "#about" },
    { label: "Gallery", href: "#gallery" },
    { label: "Reviews", href: "#reviews" },
    { label: "Contacto", href: "#contact" }
  ],
  hero: {
    eyebrow: "Premium barber shop / grooming studio",
    title: "Modern barbering with a sharper booking signal.",
    description:
      "For shops that sell ritual, precision, and confidence, the website should feel as considered as the chair experience itself.",
    supportingCopy:
      "Obsidian House frames the business around service clarity, a strong gallery rhythm, and a booking flow that feels central instead of secondary. It keeps the energy of the benchmark while pushing the execution into a more polished editorial space.",
    stats: [
      { value: "4.9/5", label: "average rating" },
      { value: "92%", label: "repeat clients" },
      { value: "18", label: "curated daily slots" }
    ],
    highlights: ["Fade architecture", "Hot towel finishes", "Beard sculpting", "WhatsApp follow-up"]
  },
  services: {
    eyebrow: "Services",
    title: "A service menu that feels considered, premium, and ready to convert.",
    description:
      "Instead of a flat row of generic cards, the structure gives priority to flagship services first, then lets supporting treatments and upgrades sit underneath with clean pricing cues.",
    featured: {
      name: "The House Ritual",
      duration: "75 min",
      price: "from €68",
      description:
        "A full appointment that combines haircut design, beard detailing, hot towel prep, and styled finish for clients who want the complete Obsidian experience.",
      accent: "Signature booking"
    },
    items: [
      {
        name: "Precision Haircut",
        duration: "45 min",
        price: "from €36",
        description: "Shape, texture, outline refinement, and a finished style built around maintenance, not just the moment.",
        accent: "Cut design"
      },
      {
        name: "Fade Architecture",
        duration: "50 min",
        price: "from €42",
        description: "Clean transitions, controlled silhouette, and a sharper graduation line for clients who book detail on purpose.",
        accent: "Fade specialist"
      },
      {
        name: "Beard Sculpt",
        duration: "30 min",
        price: "from €24",
        description: "Density balancing, line work, and finishing product that keep the beard intentional rather than overworked.",
        accent: "Beard craft"
      },
      {
        name: "Hot Towel Shave",
        duration: "35 min",
        price: "from €29",
        description: "A slower ritual with warm towels, skin prep, and a clean shave finish that lifts perceived value instantly.",
        accent: "Classic ritual"
      },
      {
        name: "Camera-Ready Styling",
        duration: "25 min",
        price: "from €18",
        description: "A quick reset before events, shoots, or meetings when the client wants polish without a full appointment.",
        accent: "Quick polish"
      }
    ]
  },
  about: {
    eyebrow: "About the studio",
    title: "Crafted like a private grooming house, not a walk-in commodity.",
    narrative:
      "Obsidian House positions the brand around ritual, precision, and a calm confidence. The goal is not to sound louder than every barber shop in the city. It is to feel more resolved.",
    detail:
      "That means a cleaner service hierarchy, less template noise, stronger visual pacing, and more deliberate trust signals around specialist work, rebooking, and atmosphere.",
    pillars: [
      {
        title: "Precision first",
        body: "Every touchpoint communicates control, from service naming to the way haircut detail and beard balance are presented."
      },
      {
        title: "Ritual over rush",
        body: "The brand language gives space to premium treatments, so clients understand why this experience sits above a default neighborhood cut."
      },
      {
        title: "Local credibility",
        body: "Reviews, hours, location cues, and WhatsApp access make the concept feel like a real studio with dependable booking behavior."
      }
    ],
    quote:
      "We built this concept to feel like a barber brand with standards, not a small-business theme with scissors icons.",
    quoteAuthor: "Creative direction note"
  },
  gallery: {
    eyebrow: "Gallery",
    title: "Image-led sections with enough tension to feel designed.",
    description:
      "The gallery keeps the benchmark’s showcase intent but pushes harder on art direction, scale shifts, and a more editorial crop language.",
    items: [
      {
        title: "Contour and texture",
        caption: "A tighter crop that sells finish quality immediately.",
        image: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=1200&q=80",
        span: "tall"
      },
      {
        title: "Chair-side atmosphere",
        caption: "The room should feel considered before the client even opens the booking flow.",
        image: "https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?auto=format&fit=crop&w=1200&q=80",
        span: "wide"
      },
      {
        title: "Beard detailing",
        caption: "Sharper service imagery helps beard work feel premium rather than add-on.",
        image: "https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?auto=format&fit=crop&w=1200&q=80",
        span: "square"
      },
      {
        title: "Fade finish",
        caption: "Built to showcase clean graduation and silhouette control.",
        image: "https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?auto=format&fit=crop&w=1200&q=80",
        span: "square"
      },
      {
        title: "After-hours polish",
        caption: "Lifestyle framing keeps the brand masculine, modern, and aspirational.",
        image: "https://images.unsplash.com/photo-1492562080023-ab3db95bfbce?auto=format&fit=crop&w=1200&q=80",
        span: "wide"
      }
    ]
  },
  booking: {
    eyebrow: "Booking",
    title: "A booking block that makes appointments feel like the natural next step.",
    description:
      "The interface preview is structured around the way clients actually decide: choose a service, pick a day, lock a time, then confirm whether to see a specific barber or the first available specialist.",
    flow: [
      {
        label: "Select service",
        items: ["Precision Haircut", "Fade Architecture", "House Ritual", "Beard Sculpt"]
      },
      {
        label: "Choose date",
        items: ["Thu 12", "Fri 13", "Sat 14", "Mon 16"]
      },
      {
        label: "Pick time",
        items: ["10:00", "12:30", "16:00", "18:30"]
      },
      {
        label: "Barber preference",
        items: ["First available", "Rafael", "Mason", "Joel"]
      }
    ],
    assurances: ["Instant confirmation flow", "WhatsApp follow-up available", "Prepared for real scheduler integration"]
  },
  testimonials: {
    eyebrow: "Feedback & rating",
    title: "Social proof that feels concise, believable, and premium.",
    description:
      "The review layer is short on purpose. Clients care about finish quality, atmosphere, punctuality, and whether rebooking feels obvious.",
    metrics: ["420+ local reviews", "4.9 average rating", "Fast rebooking from mobile"],
    items: [
      {
        quote:
          "The haircut is consistently sharp, but what really stands out is how measured the whole experience feels from arrival to finish.",
        author: "Daniel S.",
        role: "Brand strategist",
        service: "Precision Haircut"
      },
      {
        quote:
          "The beard work looks natural, not overdrawn. It feels premium because the detail is controlled all the way through.",
        author: "Marcus A.",
        role: "Creative producer",
        service: "Beard Sculpt"
      },
      {
        quote:
          "I booked for the fade and stayed for the full ritual. The service feels thought through, and rebooking is effortless.",
        author: "Leo C.",
        role: "Private client",
        service: "House Ritual"
      }
    ]
  },
  contact: {
    eyebrow: "Contact",
    title: "Location, hours, and direct contact shaped like a real premium local business.",
    description:
      "The closing section keeps conversion practical: address-style detail, opening times, phone access, and a WhatsApp lane for fast appointment questions.",
    address: "14 Calle de Fernando VI, Madrid 28004",
    hours: [
      { day: "Tuesday", value: "10:00 - 20:00" },
      { day: "Wednesday", value: "10:00 - 20:00" },
      { day: "Thursday", value: "10:00 - 21:00" },
      { day: "Friday", value: "10:00 - 21:00" },
      { day: "Saturday", value: "09:30 - 18:00" }
    ],
    phone: "+34 91 555 18 22",
    phoneHref: "tel:+34915551822",
    whatsappHref: "https://wa.me/34915551822?text=I'd%20like%20to%20book%20an%20appointment%20at%20Obsidian%20House.",
    email: "hello@velnoriweb.com",
    notes: [
      {
        title: "Neighbourhood fit",
        body: "Positioned for clients who value polished service, fast access, and a studio atmosphere that feels quieter than the street outside."
      },
      {
        title: "Arrival",
        body: "Five minutes from Chueca, close to retail and hospitality traffic, with enough context to feel like a credible local flagship."
      },
      {
        title: "Client handling",
        body: "Phone and WhatsApp sit alongside booking so the experience supports both quick scheduling and higher-touch grooming enquiries."
      }
    ]
  },
  footer: {
    tagline: "A premium barber and grooming demo for the catalog, built to feel more art-directed and booking-focused than a default local-business site.",
    links: [
      { label: "Services", href: "#services" },
      { label: "Gallery", href: "#gallery" },
      { label: "Reviews", href: "#reviews" },
      { label: "Contacto", href: "#contact" }
    ]
  }
};
