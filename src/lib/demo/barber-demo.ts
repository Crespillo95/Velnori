export type BarberThemePresetKey =
  | "classicBarberShop"
  | "urbanFadeStudio"
  | "groomingLounge"
  | "beardSpecialist"
  | "premiumUnisex";

type BarberThemePreset = {
  label: string;
  note: string;
  useCase: string;
  palette: {
    bg: string;
    bgSoft: string;
    panel: string;
    panelSoft: string;
    line: string;
    ink: string;
    muted: string;
    accent: string;
    accentStrong: string;
    accentSoft: string;
    steel: string;
    gold: string;
    wood: string;
    glow: string;
    ctaInk: string;
  };
};

type ExperienceCard = {
  title: string;
  body: string;
  kicker: string;
};

type ServiceItem = {
  name: string;
  description: string;
  priceFrom: number;
  durationMinutes: number;
};

type ServiceCategory = {
  id: string;
  label: string;
  description: string;
  items: ReadonlyArray<ServiceItem>;
};

type LookbookItem = {
  title: string;
  image: string;
  focus: string;
  result: string;
  caption: string;
};

type BarberProfile = {
  name: string;
  role: string;
  bio: string;
  image: string;
  specialties: ReadonlyArray<string>;
};

type ProductStory = {
  eyebrow: string;
  title: string;
  body: string;
  benefit: string;
};

type Testimonial = {
  quote: string;
  author: string;
  role: string;
  service: string;
};

type ContactLink = {
  label: string;
  href: string;
};

export type BarberDemoDefinition = {
  kind: "barber-shop";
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
  themePresets: Record<BarberThemePresetKey, BarberThemePreset>;
  activeTheme: BarberThemePresetKey;
  navigation: ReadonlyArray<{ label: string; href: string }>;
  demoMeta: {
    title: string;
    description: string;
    adaptableTo: ReadonlyArray<string>;
    integrations: ReadonlyArray<string>;
  };
  hero: {
    eyebrow: string;
    title: string;
    statement: string;
    description: string;
    badges: ReadonlyArray<string>;
    stats: ReadonlyArray<{ label: string; value: string }>;
  };
  experience: {
    heading: string;
    body: string;
    cards: ReadonlyArray<ExperienceCard>;
  };
  services: {
    heading: string;
    body: string;
    categories: ReadonlyArray<ServiceCategory>;
  };
  lookbook: {
    heading: string;
    body: string;
    items: ReadonlyArray<LookbookItem>;
  };
  team: {
    heading: string;
    body: string;
    items: ReadonlyArray<BarberProfile>;
  };
  products: {
    heading: string;
    body: string;
    items: ReadonlyArray<ProductStory>;
  };
  testimonials: {
    heading: string;
    body: string;
    items: ReadonlyArray<Testimonial>;
  };
  booking: {
    heading: string;
    body: string;
    chips: ReadonlyArray<string>;
    preview: {
      services: ReadonlyArray<string>;
      dates: ReadonlyArray<string>;
      times: ReadonlyArray<string>;
      barbers: ReadonlyArray<string>;
    };
  };
  contact: {
    heading: string;
    body: string;
    address: string;
    phone: string;
    email: string;
    hours: ReadonlyArray<{ day: string; value: string }>;
    socialLinks: ReadonlyArray<ContactLink>;
    mapLabel: string;
    notes: ReadonlyArray<{ title: string; body: string }>;
  };
  footer: {
    tagline: string;
    links: ReadonlyArray<{ label: string; href: string }>;
  };
};

export const barberThemePresets: Record<BarberThemePresetKey, BarberThemePreset> = {
  classicBarberShop: {
    label: "Classic Shop",
    note: "Más herencia, nogal oscuro y contraste cálido para una barbería premium clásica.",
    useCase: "Classic barber shop / heritage club",
    palette: {
      bg: "#090808",
      bgSoft: "#141110",
      panel: "rgba(22, 18, 16, 0.88)",
      panelSoft: "rgba(28, 22, 20, 0.68)",
      line: "rgba(228, 201, 164, 0.14)",
      ink: "#f4efe9",
      muted: "rgba(244, 239, 233, 0.68)",
      accent: "#d7b07d",
      accentStrong: "#a97447",
      accentSoft: "rgba(215, 176, 125, 0.16)",
      steel: "#9ba3aa",
      gold: "#e1c08d",
      wood: "#5e4432",
      glow: "rgba(210, 167, 110, 0.28)",
      ctaInk: "#15100d"
    }
  },
  urbanFadeStudio: {
    label: "Urban Fade",
    note: "Más acero, más contraste y una lectura más rápida para estudios de corte y fade.",
    useCase: "Urban fade studio / city barber",
    palette: {
      bg: "#070809",
      bgSoft: "#121518",
      panel: "rgba(18, 21, 24, 0.88)",
      panelSoft: "rgba(23, 28, 31, 0.68)",
      line: "rgba(211, 220, 227, 0.12)",
      ink: "#f3f4f4",
      muted: "rgba(233, 237, 239, 0.68)",
      accent: "#c39a6b",
      accentStrong: "#7d5a3b",
      accentSoft: "rgba(195, 154, 107, 0.16)",
      steel: "#9da7af",
      gold: "#cfa977",
      wood: "#4d3a2c",
      glow: "rgba(195, 154, 107, 0.24)",
      ctaInk: "#120e0b"
    }
  },
  groomingLounge: {
    label: "Grooming Lounge",
    note: "Más lujo silencioso para lounges de grooming, shaving y memberships.",
    useCase: "Luxury men's grooming lounge",
    palette: {
      bg: "#080707",
      bgSoft: "#13100f",
      panel: "rgba(24, 20, 19, 0.9)",
      panelSoft: "rgba(31, 25, 23, 0.7)",
      line: "rgba(229, 208, 175, 0.14)",
      ink: "#f7f2ec",
      muted: "rgba(247, 242, 236, 0.7)",
      accent: "#dfb57c",
      accentStrong: "#9f744a",
      accentSoft: "rgba(223, 181, 124, 0.18)",
      steel: "#a1a7ad",
      gold: "#e8bf85",
      wood: "#614632",
      glow: "rgba(223, 181, 124, 0.3)",
      ctaInk: "#15100c"
    }
  },
  beardSpecialist: {
    label: "Beard Specialist",
    note: "Dirección más oscura y terrenal para marcas centradas en barba, shave y cuidado.",
    useCase: "Modern beard specialist / shave studio",
    palette: {
      bg: "#090707",
      bgSoft: "#151110",
      panel: "rgba(24, 19, 18, 0.9)",
      panelSoft: "rgba(31, 24, 23, 0.68)",
      line: "rgba(220, 192, 161, 0.14)",
      ink: "#f5efea",
      muted: "rgba(245, 239, 234, 0.68)",
      accent: "#c88d5f",
      accentStrong: "#8c5937",
      accentSoft: "rgba(200, 141, 95, 0.16)",
      steel: "#a59b94",
      gold: "#d6a77a",
      wood: "#6b4a35",
      glow: "rgba(200, 141, 95, 0.28)",
      ctaInk: "#160f0c"
    }
  },
  premiumUnisex: {
    label: "Unisex Concept",
    note: "Más contemporáneo y versátil para conceptos premium mixtos con identidad de barber.",
    useCase: "Premium unisex barber concept",
    palette: {
      bg: "#080809",
      bgSoft: "#121315",
      panel: "rgba(20, 22, 24, 0.88)",
      panelSoft: "rgba(25, 29, 32, 0.68)",
      line: "rgba(215, 209, 203, 0.12)",
      ink: "#f1efed",
      muted: "rgba(241, 239, 237, 0.68)",
      accent: "#c7a37c",
      accentStrong: "#87694c",
      accentSoft: "rgba(199, 163, 124, 0.16)",
      steel: "#9ca3aa",
      gold: "#d9b289",
      wood: "#58463a",
      glow: "rgba(199, 163, 124, 0.26)",
      ctaInk: "#15110e"
    }
  }
};

const barberDemoBase: BarberDemoDefinition = {
  kind: "barber-shop",
  slug: "northline-barber-demo",
  identifier: "barber-demo-premium-2026",
  demoTitle: "Barber Shop Demo",
  demoDescription:
    "Demo premium para barberías y grooming lounges con hero inmersivo, servicios claros, equipo, booking y presets de marca listos para catálogo.",
  categoryId: "cat-peluqueria",
  categorySlug: "peluqueria",
  quoteHref: "/quote?demo=northline-barber-demo",
  backHref: "/catalogo/peluqueria",
  model: {
    id: "model-northline-barber",
    name: "Northline Barber Club",
    slug: "northline-barber-club",
    subtitle: "Modelo premium para barber shop con identidad masculina, booking claro y presencia editorial.",
    description:
      "Pensado para barberías de ticket medio/alto, fade studios y grooming lounges que quieren vender imagen, precisión y reserva desde una sola experiencia.",
    visualStyle: "Premium barber orbit",
    thumbnailImage:
      "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=1200&q=80",
    coverImage:
      "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=1400&q=80",
    features: ["Precision fades", "Beard grooming", "Hot towel shave", "Booking"],
    ctaLabel: "Ver demo"
  },
  pageMeta: {
    businessName: "NORTHLINE BARBER CLUB",
    sector: "peluqueria",
    styleVariant: "premium-barber-orbit",
    tagline: "Fades precisos, beard craft y una presencia digital pensada para reservar con intención.",
    intro:
      "Una demo diseñada para barber shops premium, estudios de fade y grooming lounges que necesitan una presencia más cinematográfica sin perder claridad comercial.",
    heroImage:
      "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=1400&q=80",
    primaryCta: "Ver servicios",
    secondaryCta: "Reservar ahora"
  },
  themePresets: barberThemePresets,
  activeTheme: "classicBarberShop",
  navigation: [
    { label: "Concepto", href: "#experience" },
    { label: "Servicios", href: "#services" },
    { label: "Lookbook", href: "#lookbook" },
    { label: "Barberos", href: "#team" },
    { label: "Contacto", href: "#contact" }
  ],
  demoMeta: {
    title: "Premium Barber Shop Demo",
    description:
      "Showcase demo para el catálogo principal, construido para impresionar a potenciales clientes del sector y para poder adaptarse rápido a distintas marcas de barbería premium.",
    adaptableTo: [
      "Classic barber shop",
      "Urban fade studio",
      "Luxury men's grooming lounge",
      "Modern beard specialist",
      "Premium unisex barber concept"
    ],
    integrations: ["Booking system", "CMS / servicios", "CRM / leads", "Equipo / perfiles", "Calendario y reminders"]
  },
  hero: {
    eyebrow: "Demo premium barbería / grooming",
    title: "Precision fades, beard craft and a barber brand built to book.",
    statement:
      "Una primera impresión masculina, afilada y premium para barberías que quieren parecer más exclusivas y reservar mejor.",
    description:
      "Northline Barber Club toma la energía orbital del reference y la traduce a barber culture: cortes precisos, beard work, hot towel rituals, producto premium y señales de booking siempre visibles.",
    badges: ["Precision fades", "Beard specialists", "Hot towel shave", "Premium grooming", "Walk-ins & appointments"],
    stats: [
      { label: "reseñas promedio", value: "4.9/5" },
      { label: "rebooking", value: "87%" },
      { label: "slots premium / día", value: "18" }
    ]
  },
  experience: {
    heading: "Craft, ritual and booking clarity in the same read.",
    body:
      "La demo está pensada para que un cliente entienda rápido qué tipo de barbería es, qué servicios ofrece, por qué se siente premium y cómo reservar sin fricción.",
    cards: [
      {
        title: "Haircuts",
        body: "Cortes de precisión con silhouette limpia, acabado controlado y lectura clara del nivel técnico del equipo.",
        kicker: "Cut craft"
      },
      {
        title: "Beard grooming",
        body: "Shape, líneas, densidad y detalle para que la barba se vea tan trabajada como el corte.",
        kicker: "Beard work"
      },
      {
        title: "Classic shaves",
        body: "Hot towel, preparación de piel y ritual más pausado para elevar valor percibido y ticket medio.",
        kicker: "Shave ritual"
      },
      {
        title: "Styling and care",
        body: "Producto premium, scalp reset y finishing pensado para que el resultado dure fuera de la barbería.",
        kicker: "Grooming finish"
      }
    ]
  },
  services: {
    heading: "Servicios con jerarquía clara, precios visibles y estructura lista para CMS o booking backend.",
    body:
      "La parrilla de servicios está organizada para vender especialidad y facilitar decisión. Cada bloque se puede sustituir luego por contenido de base de datos, CMS o sistema de reservas.",
    categories: [
      {
        id: "haircuts",
        label: "Haircuts",
        description: "Cortes premium con balance entre shape, textura y mantenimiento real.",
        items: [
          {
            name: "Precision haircut",
            description: "Corte completo con consultoría rápida, detalle de contornos y styling final.",
            priceFrom: 28,
            durationMinutes: 40
          },
          {
            name: "Executive crop",
            description: "Versión más limpia y sofisticada para clientes de oficina, eventos o perfil clásico premium.",
            priceFrom: 34,
            durationMinutes: 45
          }
        ]
      },
      {
        id: "skin-fades",
        label: "Skin fades",
        description: "Transiciones nítidas, contraste limpio y lectura muy clara en foto y en persona.",
        items: [
          {
            name: "Skin fade signature",
            description: "Fade completo con estructura precisa, línea frontal y texturizado superior.",
            priceFrom: 31,
            durationMinutes: 45
          },
          {
            name: "Burst or taper fade",
            description: "Acabado más personalizado para perfiles que buscan una lectura más contemporánea.",
            priceFrom: 33,
            durationMinutes: 50
          }
        ]
      },
      {
        id: "beard",
        label: "Beard trim",
        description: "Shape, longitud, simetría y definición para barba corta, media o larga.",
        items: [
          {
            name: "Beard sculpt",
            description: "Recorte, definición de línea y acabado con producto de grooming premium.",
            priceFrom: 18,
            durationMinutes: 25
          },
          {
            name: "Beard and line-up",
            description: "Servicio rápido para refrescar contornos, pómulo, cuello y densidad visual.",
            priceFrom: 15,
            durationMinutes: 20
          }
        ]
      },
      {
        id: "shave",
        label: "Hot towel shave",
        description: "Un ritual clásico reinterpretado con sensación premium y ejecución contemporánea.",
        items: [
          {
            name: "Hot towel straight shave",
            description: "Toalla caliente, preparación de piel, afeitado y cierre calmante.",
            priceFrom: 24,
            durationMinutes: 30
          },
          {
            name: "Head shave ritual",
            description: "Afeitado de cabeza con vapor, navaja y cuidado posterior de acabado limpio.",
            priceFrom: 29,
            durationMinutes: 35
          }
        ]
      },
      {
        id: "styling",
        label: "Styling",
        description: "Texture, volumen y acabado para contenido, eventos o imagen diaria más cuidada.",
        items: [
          {
            name: "Texture styling",
            description: "Aplicación y trabajo de producto según densidad, caída y objetivo del look.",
            priceFrom: 12,
            durationMinutes: 15
          },
          {
            name: "Camera-ready finish",
            description: "Pulido final pensado para shootings, entrevistas, eventos o presencia profesional.",
            priceFrom: 16,
            durationMinutes: 20
          }
        ]
      },
      {
        id: "treatments",
        label: "Grooming treatments",
        description: "Servicios de cuidado para cuero cabelludo, textura y comodidad general.",
        items: [
          {
            name: "Scalp reset",
            description: "Limpieza profunda y masaje para reducir buildup y recuperar frescura del cuero cabelludo.",
            priceFrom: 19,
            durationMinutes: 20
          },
          {
            name: "Recovery grooming ritual",
            description: "Hidratación, beard oil y steam towel para clientes con piel o barba más seca.",
            priceFrom: 21,
            durationMinutes: 25
          }
        ]
      }
    ]
  },
  lookbook: {
    heading: "Cortes, fades y beard work presentados como resultados premium, no como una galería genérica.",
    body:
      "La sección visual está construida para enseñar nivel técnico, estilo y valor percibido. Cada tarjeta habla de resultado, no solo de imagen.",
    items: [
      {
        title: "Shadow fade",
        image: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=1200&q=80",
        focus: "Skin fade / contour work",
        result: "Laterales ultra limpios, parte superior con textura y una lectura visual premium.",
        caption: "Diseñado para clientes que quieren precisión visible sin sacrificar naturalidad."
      },
      {
        title: "Textured crop",
        image: "https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?auto=format&fit=crop&w=1200&q=80",
        focus: "Crop / matte finish",
        result: "Más estructura, mejor densidad visual y styling fácil durante la semana.",
        caption: "Una propuesta urbana que funciona igual de bien en oficina, noche o contenido."
      },
      {
        title: "Beard definition",
        image: "https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?auto=format&fit=crop&w=1200&q=80",
        focus: "Beard sculpt / line-up",
        result: "Barba más densa visualmente, mejor simetría y contorno mucho más limpio.",
        caption: "Ideal para convertir un mantenimiento básico en un servicio de mayor valor."
      },
      {
        title: "Executive slick",
        image: "https://images.unsplash.com/photo-1504593811423-6dd665756598?auto=format&fit=crop&w=1200&q=80",
        focus: "Classic cut / grooming finish",
        result: "Forma sólida, acabado elegante y una imagen más madura y controlada.",
        caption: "Pensado para clientes que priorizan presencia profesional sin perder estilo."
      }
    ]
  },
  team: {
    heading: "Barberos presentados como especialistas con criterio, no como una ficha corporativa más.",
    body:
      "Los perfiles están preparados para integrarse luego con base de datos o CMS, manteniendo especialidad, bio corta y señales de confianza propias del sector premium.",
    items: [
      {
        name: "Marco Vale",
        role: "Creative director",
        bio: "Especialista en cortes de precisión, shape control y lectura premium de marca dentro de la barbería.",
        image: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=900&q=80",
        specialties: ["Precision cuts", "Executive styles", "Consultation-led service"]
      },
      {
        name: "Iker Stone",
        role: "Fade specialist",
        bio: "Enfocado en skin fades, transitions limpias y acabados que se ven impecables tanto de cerca como en contenido.",
        image: "https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?auto=format&fit=crop&w=900&q=80",
        specialties: ["Skin fades", "Burst fades", "Texture finishing"]
      },
      {
        name: "Rafi Cole",
        role: "Beard and shave lead",
        bio: "Trabaja barba, hot towel rituals y cuidado facial con una ejecución más lenta y una percepción mucho más premium.",
        image: "https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?auto=format&fit=crop&w=900&q=80",
        specialties: ["Beard sculpt", "Hot towel shave", "Grooming rituals"]
      }
    ]
  },
  products: {
    heading: "Producto y grooming con una lectura de valor clara, no como un simple extra en caja.",
    body:
      "La sección presenta producto, tratamiento y ritual de cuidado como parte de la identidad premium del negocio, preparada para conectar luego a e-commerce ligero o inventario.",
    items: [
      {
        eyebrow: "Matte finish",
        title: "Signature styling clay",
        body: "Arcilla mate de fijación limpia para textura, control y volumen sin brillo artificial.",
        benefit: "Más densidad visual y styling consistente fuera de la barbería."
      },
      {
        eyebrow: "Beard care",
        title: "Warm beard oil ritual",
        body: "Aplicación de aceite con toalla tibia para suavizar, controlar y dar una sensación más cuidada al servicio.",
        benefit: "Barba más disciplinada, piel menos seca y un cierre más premium."
      },
      {
        eyebrow: "Scalp care",
        title: "Steam and scalp reset",
        body: "Mini tratamiento con exfoliación suave y masaje para clientes con buildup, sensibilidad o textura pesada.",
        benefit: "Más confort, mejor caída del cabello y sensación de grooming superior."
      }
    ]
  },
  testimonials: {
    heading: "Prueba social con tono de barbería premium: precisa, creíble y orientada a servicio real.",
    body:
      "Las reseñas hablan del resultado, del ambiente y de la facilidad para volver a reservar. Eso ayuda a vender confianza sin caer en frases vacías.",
    items: [
      {
        quote:
          "La diferencia está en el nivel de detalle. El fade queda limpio, la barba se ve mucho más trabajada y la experiencia se siente más premium que en una barbería estándar.",
        author: "Álvaro M.",
        role: "Dirección de marca",
        service: "Skin fade signature"
      },
      {
        quote:
          "Reservé por el corte y acabé repitiendo por el ritual completo. La combinación de shape, producto y atención hace que el resultado dure más.",
        author: "Sergio L.",
        role: "Consultor",
        service: "Precision haircut"
      },
      {
        quote:
          "La barba quedó definida sin verse rígida y el hot towel shave elevó muchísimo la percepción del servicio. Se nota el criterio detrás.",
        author: "Nicolás R.",
        role: "Cliente habitual",
        service: "Beard sculpt + hot towel shave"
      }
    ]
  },
  booking: {
    heading: "Booking CTA claro, premium y preparado para conectarse luego a backend real.",
    body:
      "El bloque final prioriza servicio, fecha, hora y barbero. La estructura está pensada para poder conectarse después a booking engine, CRM o calendar sync sin rehacer la UI.",
    chips: ["Service selection", "Date and time", "Barber preference", "Future-ready backend connection"],
    preview: {
      services: ["Precision haircut", "Skin fade signature", "Beard sculpt", "Hot towel shave", "Scalp reset"],
      dates: ["14 Mar", "15 Mar", "18 Mar", "20 Mar"],
      times: ["09:30", "11:00", "14:00", "18:00"],
      barbers: ["Primer disponible", "Marco Vale", "Iker Stone", "Rafi Cole"]
    }
  },
  contact: {
    heading: "Dirección, horarios, teléfono y contexto del local presentados con la misma sensación premium.",
    body:
      "En mobile el bloque sigue siendo muy directo; en desktop gana aire editorial y un map placeholder más fuerte para cerrar con confianza y acción.",
    address: "Calle de Barquillo 18, Justicia, Madrid",
    phone: "+34 91 555 19 40",
    email: "hello@northlinebarber.com",
    hours: [
      { day: "Tuesday", value: "10:00 - 20:00" },
      { day: "Wednesday", value: "10:00 - 20:00" },
      { day: "Thursday", value: "10:00 - 21:00" },
      { day: "Friday", value: "10:00 - 21:00" },
      { day: "Saturday", value: "10:00 - 18:00" }
    ],
    socialLinks: [
      { label: "Instagram", href: "https://instagram.com" },
      { label: "TikTok", href: "https://tiktok.com" },
      { label: "Pinterest", href: "https://pinterest.com" }
    ],
    mapLabel: "Justicia district / Madrid",
    notes: [
      {
        title: "Llegada",
        body: "A cinco minutos de Chueca y de zonas de retail premium con flujo alto de perfil urbano."
      },
      {
        title: "Parking",
        body: "Parking público cercano y zona cómoda para drop-off rápido en citas ajustadas."
      },
      {
        title: "Ambiente",
        body: "Barbería premium con estética masculina, música controlada y ritmo pensado para permanencia corta pero memorable."
      }
    ]
  },
  footer: {
    tagline: "Demo premium de barbería preparada para catálogo, presupuesto y adaptación rápida a marcas del sector.",
    links: [
      { label: "Concepto", href: "#experience" },
      { label: "Servicios", href: "#services" },
      { label: "Equipo", href: "#team" },
      { label: "Contacto", href: "#contact" }
    ]
  }
};

export function resolveBarberThemePresetKey(themeInput?: string | null): BarberThemePresetKey {
  if (!themeInput || !(themeInput in barberThemePresets)) {
    return barberDemoBase.activeTheme;
  }

  return themeInput as BarberThemePresetKey;
}

export function getBarberShopDemo(themeInput?: string | null): BarberDemoDefinition {
  return {
    ...barberDemoBase,
    activeTheme: resolveBarberThemePresetKey(themeInput)
  };
}

export const barberShopDemo = getBarberShopDemo();
