export type BurgerThemeVariantKey =
  | "smash"
  | "gourmet"
  | "street"
  | "neon"
  | "fastCasual";

type BurgerThemeVariant = {
  label: string;
  note: string;
  palette: {
    bg: string;
    panel: string;
    panelSoft: string;
    line: string;
    ink: string;
    muted: string;
    accent: string;
    accentStrong: string;
    accentSoft: string;
    ember: string;
    cream: string;
    brown: string;
  };
};

type HeroProduct = {
  title: string;
  subtitle: string;
  image: string;
  price?: string;
  badge?: string;
  position: string;
  delay: number;
  mobile?: boolean;
};

type ExperienceCard = {
  title: string;
  body: string;
  metric: string;
  accent: string;
};

type MenuItem = {
  name: string;
  description: string;
  price: string;
  tags?: string[];
};

type MenuCategory = {
  slug: string;
  title: string;
  kicker: string;
  summary: string;
  items: MenuItem[];
};

type SignatureBurger = {
  name: string;
  story: string;
  price: string;
  image: string;
  ingredients: string[];
  label: string;
};

type OfferCard = {
  title: string;
  summary: string;
  cta: string;
  badge: string;
};

type GalleryCard = {
  title: string;
  caption: string;
  image: string;
  span: string;
};

type Review = {
  quote: string;
  name: string;
  role: string;
  rating: string;
};

type ContactLink = {
  label: string;
  value: string;
  href: string;
};

export type BurgerDemoDefinition = {
  kind: "burger-restaurant";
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
  themeVariants: Record<BurgerThemeVariantKey, BurgerThemeVariant>;
  activeTheme: BurgerThemeVariantKey;
  navigation: Array<{ label: string; href: string }>;
  hero: {
    eyebrow: string;
    title: string;
    statement: string;
    description: string;
    badges: string[];
    stats: Array<{ label: string; value: string }>;
    floatingProducts: HeroProduct[];
  };
  experience: {
    heading: string;
    body: string;
    cards: ExperienceCard[];
    checklist: string[];
  };
  featuredMenu: {
    heading: string;
    body: string;
    categories: MenuCategory[];
  };
  signatures: {
    heading: string;
    body: string;
    items: SignatureBurger[];
  };
  offers: {
    heading: string;
    body: string;
    items: OfferCard[];
  };
  gallery: {
    heading: string;
    body: string;
    items: GalleryCard[];
  };
  reviews: {
    heading: string;
    body: string;
    items: Review[];
  };
  orderCta: {
    heading: string;
    body: string;
    chips: string[];
    preview: {
      label: string;
      eta: string;
      items: Array<{ name: string; qty: number; price: string }>;
      total: string;
    };
  };
  contact: {
    heading: string;
    body: string;
    address: string;
    phone: string;
    email: string;
    hours: Array<{ day: string; value: string }>;
    socialLinks: ContactLink[];
    deliveryBadges: string[];
    mapLabel: string;
  };
};

export const burgerRestaurantDemo: BurgerDemoDefinition = {
  kind: "burger-restaurant",
  slug: "ember-stack-demo",
  identifier: "burger-demo-premium-2026",
  demoTitle: "Burger Demo",
  demoDescription:
    "Demo premium para burger brands con hero inmersivo, menú modular, promos, reservas y ordering preparado para catálogo.",
  categoryId: "cat-restaurante",
  categorySlug: "restaurante",
  quoteHref: "/quote?demo=ember-stack-demo",
  backHref: "/catalogo/restaurante",
  model: {
    id: "model-ember-stack",
    name: "Ember Stack",
    slug: "ember-stack",
    subtitle: "Modelo burger premium con energía orbital, carta visual y foco en conversión.",
    description:
      "Pensado para marcas burger urbanas que necesitan una web icónica, con ordering, drops, reservas y una presencia mucho más memorable.",
    visualStyle: "Premium burger orbit",
    thumbnailImage:
      "https://images.unsplash.com/photo-1568901346375-23c9450c58cd?auto=format&fit=crop&w=1200&q=80",
    coverImage:
      "https://images.unsplash.com/photo-1568901346375-23c9450c58cd?auto=format&fit=crop&w=1400&q=80",
    features: ["Smash burgers", "Ordering", "Combos", "Reservas"],
    ctaLabel: "Ver demo"
  },
  pageMeta: {
    businessName: "EMBER STACK",
    sector: "restaurante",
    styleVariant: "premium-burger-orbit",
    tagline: "Smash burgers, fuego real y una presencia digital diseñada para abrir apetito antes del primer scroll.",
    intro:
      "Una demo pensada para franquicias burger, conceptos gourmet y marcas urbanas que quieren vender producto, atmósfera y conversión directa desde una sola experiencia.",
    heroImage:
      "https://images.unsplash.com/photo-1568901346375-23c9450c58cd?auto=format&fit=crop&w=1400&q=80",
    primaryCta: "Ver menú",
    secondaryCta: "Pedir ahora"
  },
  themeVariants: {
    smash: {
      label: "Smash Core",
      note: "Contraste alto, más velocidad visual y tono street-food premium.",
      palette: {
        bg: "#09070a",
        panel: "rgba(27, 13, 10, 0.86)",
        panelSoft: "rgba(43, 20, 14, 0.62)",
        line: "rgba(255, 220, 195, 0.16)",
        ink: "#fff7ee",
        muted: "rgba(255, 239, 225, 0.74)",
        accent: "#ffb347",
        accentStrong: "#ff7a18",
        accentSoft: "rgba(255, 179, 71, 0.18)",
        ember: "#f04438",
        cream: "#f9e3bf",
        brown: "#5e2a16"
      }
    },
    gourmet: {
      label: "Gourmet Ember",
      note: "Más profundidad, crema cálida y matices elegantes para burger house premium.",
      palette: {
        bg: "#07070a",
        panel: "rgba(23, 13, 11, 0.9)",
        panelSoft: "rgba(41, 21, 15, 0.64)",
        line: "rgba(255, 229, 197, 0.15)",
        ink: "#fff8f0",
        muted: "rgba(255, 241, 226, 0.72)",
        accent: "#f4a51c",
        accentStrong: "#ff5f2e",
        accentSoft: "rgba(244, 165, 28, 0.18)",
        ember: "#c23616",
        cream: "#f8e8c8",
        brown: "#4b2416"
      }
    },
    street: {
      label: "Street Burn",
      note: "Más rojo tostado y gesto gráfico para una burger brand agresiva y joven.",
      palette: {
        bg: "#080608",
        panel: "rgba(25, 10, 12, 0.88)",
        panelSoft: "rgba(50, 16, 18, 0.64)",
        line: "rgba(255, 214, 207, 0.16)",
        ink: "#fff5f1",
        muted: "rgba(255, 231, 224, 0.72)",
        accent: "#ff8a3d",
        accentStrong: "#ff4d2d",
        accentSoft: "rgba(255, 138, 61, 0.18)",
        ember: "#df2d20",
        cream: "#f8ddc1",
        brown: "#541f16"
      }
    },
    neon: {
      label: "Neon Urban",
      note: "Capa más eléctrica para burger bars nocturnos y entornos social-first.",
      palette: {
        bg: "#06070b",
        panel: "rgba(12, 12, 18, 0.9)",
        panelSoft: "rgba(29, 18, 25, 0.64)",
        line: "rgba(255, 207, 150, 0.16)",
        ink: "#fff8f4",
        muted: "rgba(255, 235, 220, 0.72)",
        accent: "#ff9a1f",
        accentStrong: "#ff4f5f",
        accentSoft: "rgba(255, 154, 31, 0.18)",
        ember: "#ff3c38",
        cream: "#ffe4c3",
        brown: "#432014"
      }
    },
    fastCasual: {
      label: "Chain Signal",
      note: "Versión más clara y replicable para marcas fast-casual o despliegue multi-local.",
      palette: {
        bg: "#09080a",
        panel: "rgba(22, 15, 13, 0.88)",
        panelSoft: "rgba(36, 24, 17, 0.64)",
        line: "rgba(255, 221, 202, 0.14)",
        ink: "#fff8ef",
        muted: "rgba(255, 239, 228, 0.72)",
        accent: "#f0a91f",
        accentStrong: "#ff6b35",
        accentSoft: "rgba(240, 169, 31, 0.18)",
        ember: "#d9482b",
        cream: "#fae7cb",
        brown: "#59321b"
      }
    }
  },
  activeTheme: "gourmet",
  navigation: [
    { label: "Menú", href: "#menu" },
    { label: "Signatures", href: "#signatures" },
    { label: "Drops", href: "#drops" },
    { label: "Mood", href: "#gallery" },
    { label: "Contacto", href: "#contact" }
  ],
  hero: {
    eyebrow: "Burger culture / premium hospitality",
    title: "Smash burgers con gravedad propia.",
    statement: "House blend, brasas, salsas hechas en casa y una escena visual que convierte hambre en pedido.",
    description:
      "EMBER STACK mezcla precisión de producto, ritmo nocturno y una identidad digital de alto impacto. Pensado para delivery, dine-in, reservas, lanzamientos virales y franquicias que necesitan parecer grandes desde el primer vistazo.",
    badges: ["Smash burgers", "House sauces", "Limited edition burger", "Best seller", "Fresh grilled daily"],
    stats: [
      { label: "Rating", value: "4.9 / 5" },
      { label: "Entrega media", value: "24 min" },
      { label: "Kitchen open", value: "13:00 - 01:00" }
    ],
    floatingProducts: [
      {
        title: "Midnight Smash",
        subtitle: "Doble dry-aged, cheddar fundido",
        image:
          "https://images.unsplash.com/photo-1572802419224-296b0aeee0d9?auto=format&fit=crop&w=900&q=80",
        price: "16.9€",
        badge: "Best seller",
        position: "left-[2%] top-[8%] w-[10.5rem] sm:w-[12rem] lg:left-[-2%] lg:top-[6%] lg:w-[13.5rem]",
        delay: 0.08
      },
      {
        title: "Truffle Grid Fries",
        subtitle: "Parmesano, trufa, chili oil",
        image:
          "https://images.unsplash.com/photo-1518013431117-eb1465fa5752?auto=format&fit=crop&w=900&q=80",
        price: "7.8€",
        badge: "Add-on",
        position: "right-[3%] top-[10%] w-[10rem] sm:w-[11rem] lg:right-[-1%] lg:top-[4%] lg:w-[12.5rem]",
        delay: 0.14
      },
      {
        title: "Black Cherry Cola",
        subtitle: "Refresco de barril con hielo seco",
        image:
          "https://images.unsplash.com/photo-1544145945-f90425340c7e?auto=format&fit=crop&w=900&q=80",
        price: "4.5€",
        badge: "Late night",
        position: "left-[6%] bottom-[10%] w-[9.75rem] sm:w-[11rem] lg:left-[4%] lg:bottom-[8%] lg:w-[12rem]",
        delay: 0.2,
        mobile: false
      },
      {
        title: "Drop 03",
        subtitle: "Bacon jam + ember mayo",
        image:
          "https://images.unsplash.com/photo-1550547660-d9450f859349?auto=format&fit=crop&w=900&q=80",
        price: "18.5€",
        badge: "Limited",
        position: "right-[8%] bottom-[9%] w-[9.75rem] sm:w-[11rem] lg:right-[4%] lg:bottom-[6%] lg:w-[12rem]",
        delay: 0.26
      }
    ]
  },
  experience: {
    heading: "Producto, ritmo y una narrativa visual que sabe vender burger premium.",
    body:
      "La experiencia está construida para que el producto tenga protagonismo absoluto sin perder claridad comercial. Cada bloque se puede conectar después a CMS, inventario, promos, reservas o multi-localización.",
    cards: [
      {
        title: "Signature burgers",
        body: "Piezas hero con storytelling, ingredientes destacados y foco en el ticket medio alto.",
        metric: "04 burgers estrella",
        accent: "Core product"
      },
      {
        title: "Loaded fries",
        body: "Upsells visibles desde el primer recorrido para subir AOV sin fricción.",
        metric: "+28% attach rate",
        accent: "Side momentum"
      },
      {
        title: "Craft sauces",
        body: "Capas de sabor propias para diferenciar marca, combos y drops limitados.",
        metric: "06 house sauces",
        accent: "Brand recall"
      },
      {
        title: "Combo engine",
        body: "Bundles pensados para delivery, mesa y campañas de noche o fin de semana.",
        metric: "3 rutas de conversión",
        accent: "Order flow"
      }
    ],
    checklist: [
      "Blend de vaca madurada y smash al punto exacto",
      "Patata fresca, cortes distintos y salsas batidas cada día",
      "Experiencia útil para dine-in, delivery y reservas privadas"
    ]
  },
  featuredMenu: {
    heading: "Carta modular lista para CMS, POS o base de datos.",
    body:
      "La estructura usa categorías limpias y fichas de producto fáciles de reemplazar. Cada ítem ya está preparado con nombre, descripción, precio y etiquetado comercial.",
    categories: [
      {
        slug: "burgers",
        title: "Burgers",
        kicker: "Main stack",
        summary: "La línea principal combina smash agresivo, capas premium y opciones vegetarianas reales.",
        items: [
          {
            name: "Afterburner Double",
            description: "Doble smash, cheddar maduro, bacon black pepper y house ember mayo.",
            price: "16.9€",
            tags: ["Bestseller", "Spicy"]
          },
          {
            name: "Velvet Melt",
            description: "Single smash, cebolla caramelizada, comté ahumado y mantequilla miso.",
            price: "14.8€",
            tags: ["Signature"]
          },
          {
            name: "Green Halo",
            description: "Patty vegetal, pepinillo vivo, lettuce crunch y salsa de chili dulce.",
            price: "13.6€",
            tags: ["Vegetarian"]
          }
        ]
      },
      {
        slug: "sides",
        title: "Sides",
        kicker: "Add layers",
        summary: "Entradas rápidas para mesa compartida, delivery y momentos de espera con más valor.",
        items: [
          {
            name: "Crispy Chicken Bites",
            description: "Pollo crujiente, glaze picante y buttermilk ranch.",
            price: "8.2€",
            tags: ["New"]
          },
          {
            name: "Onion Stack",
            description: "Aros de cebolla con polvo de paprika ahumada.",
            price: "6.5€"
          },
          {
            name: "Pickle Shot",
            description: "Pepinillos house ferment con sal de chili y limón.",
            price: "4.9€"
          }
        ]
      },
      {
        slug: "fries",
        title: "Fries",
        kicker: "High margin favorites",
        summary: "Tres interpretaciones de patata para ampliar pedido, storytelling y deseo visual.",
        items: [
          {
            name: "Ember Fries",
            description: "Patata doble fritura con seasoning de humo y sal tostada.",
            price: "5.8€",
            tags: ["Classic"]
          },
          {
            name: "Truffle Grid Fries",
            description: "Parmesano, trufa negra y chili oil templado.",
            price: "7.8€",
            tags: ["Premium"]
          },
          {
            name: "Hot Honey Fries",
            description: "Queso crema, hot honey y bacon crumble.",
            price: "8.1€",
            tags: ["Bestseller"]
          }
        ]
      },
      {
        slug: "drinks",
        title: "Drinks",
        kicker: "Pairing",
        summary: "Refrescos, shakes y combinaciones diseñadas para foto, delivery y ticket completo.",
        items: [
          {
            name: "Black Cherry Cola",
            description: "Cola de barril con cereza negra y hielo limpio.",
            price: "4.5€"
          },
          {
            name: "Burnt Vanilla Shake",
            description: "Helado de vainilla tostada con crema fría salada.",
            price: "6.9€",
            tags: ["Signature"]
          },
          {
            name: "Yuzu Lemon Soda",
            description: "Cítrico brillante para equilibrar stacks más grasos.",
            price: "4.8€"
          }
        ]
      },
      {
        slug: "desserts",
        title: "Desserts",
        kicker: "Final hit",
        summary: "Cierres cortos y memorables para evitar una carta larga que reste intensidad.",
        items: [
          {
            name: "Burnt Cheesecake",
            description: "Tarta de queso tostada con caramelo salado.",
            price: "6.4€",
            tags: ["Best seller"]
          },
          {
            name: "Cookie Skillet",
            description: "Galleta tibia, helado de vainilla y toffee oscuro.",
            price: "7.2€"
          },
          {
            name: "Miso Sundae",
            description: "Helado soft, crumble salado y sirope de miso caramel.",
            price: "5.9€",
            tags: ["Limited"]
          }
        ]
      }
    ]
  },
  signatures: {
    heading: "Las burgers que construyen marca, repetición y contenido social.",
    body:
      "Cada signature funciona como hero de campaña. Imagen fuerte, relato corto, highlights de ingredientes y espacio claro para CTA o carga dinámica desde backend.",
    items: [
      {
        name: "Afterburner Double",
        story: "La burger insignia: doble smash, cheddar de corte grueso, bacon black pepper y una salsa que deja recuerdo.",
        price: "16.9€",
        image:
          "https://images.unsplash.com/photo-1550317138-10000687a72b?auto=format&fit=crop&w=1200&q=80",
        ingredients: ["Doble patty", "Cheddar aged", "Bacon black pepper", "Ember mayo"],
        label: "Best seller"
      },
      {
        name: "Velvet Melt",
        story: "Más elegante y cremosa, pensada para el cliente que busca una burger premium sin exceso visual.",
        price: "14.8€",
        image:
          "https://images.unsplash.com/photo-1571091718767-18b5b1457add?auto=format&fit=crop&w=1200&q=80",
        ingredients: ["Comté ahumado", "Cebolla caramelizada", "Butter bun", "Miso glaze"],
        label: "House pick"
      },
      {
        name: "Drop 03: Seoul Ember",
        story: "Edición limitada con gochujang, bacon jam y pepino encurtido para campañas de mes y social ads.",
        price: "18.5€",
        image:
          "https://images.unsplash.com/photo-1520072959219-c595dc870360?auto=format&fit=crop&w=1200&q=80",
        ingredients: ["Gochujang glaze", "Bacon jam", "Cucumber pickle", "Sesame crunch"],
        label: "Limited drop"
      },
      {
        name: "Green Halo Deluxe",
        story: "Opción veggie seria, con texturas crujientes y construcción premium en lugar de solución secundaria.",
        price: "13.6€",
        image:
          "https://images.unsplash.com/photo-1525059696034-4967a8e1dca2?auto=format&fit=crop&w=1200&q=80",
        ingredients: ["Patty vegetal", "Lettuce crunch", "Pepinillo vivo", "Chili sweet sauce"],
        label: "Vegetarian"
      }
    ]
  },
  offers: {
    heading: "Combos y drops listos para campañas, CRM o promos por horario.",
    body:
      "La sección está estructurada para cargar ofertas temporales, productos del mes o bundles de alto rendimiento sin tocar el layout.",
    items: [
      {
        title: "Night Shift Combo",
        summary: "Burger signature, fries y black cherry cola con precio optimizado para franja 21:30 - 01:00.",
        cta: "Activar promo",
        badge: "Late-night"
      },
      {
        title: "Combo para dos",
        summary: "Dos burgers, una loaded fries y dos bebidas. Pensado para delivery y ticket medio alto.",
        cta: "Ver bundle",
        badge: "Shareable"
      },
      {
        title: "Burger of the month",
        summary: "Slot premium para edición limitada con storytelling, cuenta atrás y visibilidad hero.",
        cta: "Lanzar drop",
        badge: "Monthly drop"
      }
    ]
  },
  gallery: {
    heading: "Atmósfera, producto y cocina con ritmo espacial, no galería plana.",
    body:
      "El bloque visual mezcla food shots, fuego, emplatado rápido e interior para que la marca se sienta más inmersiva que una simple colección de fotos.",
    items: [
      {
        title: "Hero stack",
        caption: "Producto principal con tratamiento premium y fondo oscuro.",
        image:
          "https://images.unsplash.com/photo-1568901346375-23c9450c58cd?auto=format&fit=crop&w=1200&q=80",
        span: "lg:col-span-5 lg:row-span-2"
      },
      {
        title: "Fries station",
        caption: "Patata, toppings y salsas listas para contenido social y upsells.",
        image:
          "https://images.unsplash.com/photo-1518013431117-eb1465fa5752?auto=format&fit=crop&w=1200&q=80",
        span: "lg:col-span-3"
      },
      {
        title: "Grill mood",
        caption: "Fuego, humo y energía de cocina abierta para reforzar autenticidad.",
        image:
          "https://images.unsplash.com/photo-1528605248644-14dd04022da1?auto=format&fit=crop&w=1200&q=80",
        span: "lg:col-span-4"
      },
      {
        title: "Dining scene",
        caption: "Interior con luz baja y foco en experiencia after-dark.",
        image:
          "https://images.unsplash.com/photo-1552566626-52f8b828add9?auto=format&fit=crop&w=1200&q=80",
        span: "lg:col-span-4"
      },
      {
        title: "Sauce lab",
        caption: "Detalle de house sauces para diferenciar producto y recordación.",
        image:
          "https://images.unsplash.com/photo-1544025162-d76694265947?auto=format&fit=crop&w=1200&q=80",
        span: "lg:col-span-4"
      }
    ]
  },
  reviews: {
    heading: "Prueba social con tono actual, útil para food brands y franquicias.",
    body:
      "No es una sección decorativa. Las reviews están maquetadas para credibilidad, recorte social y conexión posterior con testimonios reales o embeds.",
    items: [
      {
        quote: "La web transmite exactamente lo que pasa en la mesa: producto serio, energía nocturna y ganas de pedir otra ronda.",
        name: "Paula Gómez",
        role: "Food creator",
        rating: "4.9"
      },
      {
        quote: "Entramos por Instagram, vimos el drop del mes y acabamos reservando mesa para ocho. Claridad total y look impecable.",
        name: "Carlos Ruiz",
        role: "Cliente recurrente",
        rating: "5.0"
      },
      {
        quote: "Entrega impecable en branding y conversión. El recorrido hace que menú, promos y pedido convivan sin caos.",
        name: "Nerea Martín",
        role: "CMO hospitality",
        rating: "4.8"
      }
    ]
  },
  orderCta: {
    heading: "Una ruta de conversión clara para pedido, reserva y localización.",
    body:
      "El bloque final prioriza acción inmediata. Sirve tanto para conectar con un backend de ordering como para derivar a plataformas de delivery, motor de reservas o múltiples ubicaciones.",
    chips: ["Pedido online", "Reservar mesa", "Encontrar local", "Eventos privados"],
    preview: {
      label: "Preview / online order",
      eta: "Entrega estimada 24 min",
      items: [
        { name: "Afterburner Double", qty: 2, price: "33.8€" },
        { name: "Truffle Grid Fries", qty: 1, price: "7.8€" },
        { name: "Black Cherry Cola", qty: 2, price: "9.0€" }
      ],
      total: "50.6€"
    }
  },
  contact: {
    heading: "Contacto, ubicación y horarios listos para multi-local o delivery stack.",
    body:
      "Los datos están estructurados para convertirse después en contenido administrable, integraciones de mapas, badges de plataformas o routing por ciudad.",
    address: "Calle Fuencarral 128, Madrid",
    phone: "+34 910 45 21 88",
    email: "hola@emberstack-demo.com",
    hours: [
      { day: "Lun - Jue", value: "13:00 - 00:00" },
      { day: "Vie", value: "13:00 - 01:30" },
      { day: "Sáb", value: "12:30 - 01:30" },
      { day: "Dom", value: "12:30 - 23:30" }
    ],
    socialLinks: [
      { label: "Instagram", value: "@emberstack", href: "#" },
      { label: "TikTok", value: "@emberstack.burgers", href: "#" },
      { label: "WhatsApp", value: "Atención directa", href: "#" }
    ],
    deliveryBadges: ["Uber Eats", "Glovo", "Just Eat"],
    mapLabel: "Mapa / próxima integración"
  }
};
