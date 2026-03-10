export type ProductSalesThemePresetKey =
  | "kineticPulse"
  | "cleanSupplement"
  | "cosmeticLuxe"
  | "wellnessCalm"
  | "signalTech"
  | "atelierCarry"
  | "gourmetEdit";

type ProductSalesThemePreset = {
  label: string;
  note: string;
  useCase: string;
  palette: {
    bg: string;
    bgStrong: string;
    panel: string;
    panelSoft: string;
    line: string;
    ink: string;
    muted: string;
    accent: string;
    accentStrong: string;
    accentSoft: string;
    highlight: string;
    glow: string;
    ctaInk: string;
  };
};

type ProductSalesVariant = {
  id: string;
  name: string;
  price: string;
  badge: string;
  description: string;
  tone: string;
  glow: string;
  profile: string;
  summary: string;
  details: ReadonlyArray<string>;
  ctaNote: string;
};

export type ProductSalesDemoDefinition = {
  kind: "product-sales";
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
  themePresets: Record<ProductSalesThemePresetKey, ProductSalesThemePreset>;
  activeTheme: ProductSalesThemePresetKey;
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
    spotlight: ReadonlyArray<{ label: string; value: string }>;
  };
  valueProps: {
    heading: string;
    body: string;
    items: ReadonlyArray<{
      eyebrow: string;
      title: string;
      body: string;
      metric: string;
    }>;
  };
  highlights: {
    heading: string;
    body: string;
    editorial: {
      eyebrow: string;
      title: string;
      body: string;
      bullets: ReadonlyArray<string>;
    };
    cards: ReadonlyArray<{
      eyebrow: string;
      title: string;
      body: string;
      stat: string;
    }>;
  };
  variants: {
    heading: string;
    body: string;
    items: ReadonlyArray<ProductSalesVariant>;
  };
  usage: {
    heading: string;
    body: string;
    steps: ReadonlyArray<{
      title: string;
      body: string;
      detail: string;
    }>;
  };
  proof: {
    heading: string;
    body: string;
    stats: ReadonlyArray<{ label: string; value: string }>;
    reviews: ReadonlyArray<{ quote: string; name: string; role: string }>;
    trustMarks: ReadonlyArray<string>;
  };
  brandStory: {
    eyebrow: string;
    title: string;
    body: string;
    pillars: ReadonlyArray<{ title: string; body: string }>;
    presets: ReadonlyArray<{
      key: ProductSalesThemePresetKey;
      label: string;
      category: string;
      accent: string;
      note: string;
    }>;
  };
  faqs: ReadonlyArray<{ question: string; answer: string }>;
  finalCta: {
    heading: string;
    body: string;
    chips: ReadonlyArray<string>;
    included: ReadonlyArray<string>;
    note: string;
  };
  footer: {
    tagline: string;
    links: ReadonlyArray<{ label: string; href: string }>;
  };
};

export const productSalesThemePresets: Record<ProductSalesThemePresetKey, ProductSalesThemePreset> = {
  kineticPulse: {
    label: "Kinetic Pulse",
    note: "Oscuro, eléctrico y pensado para marcas con alto contraste comercial.",
    useCase: "Bebida premium / suplemento / lanzamiento DTC",
    palette: {
      bg: "#05070c",
      bgStrong: "#090c14",
      panel: "rgba(11, 16, 27, 0.84)",
      panelSoft: "rgba(15, 22, 36, 0.62)",
      line: "rgba(201, 227, 255, 0.14)",
      ink: "#f5f9ff",
      muted: "rgba(221, 235, 252, 0.72)",
      accent: "#3de2ff",
      accentStrong: "#7d5cff",
      accentSoft: "rgba(61, 226, 255, 0.16)",
      highlight: "#ff6b57",
      glow: "rgba(61, 226, 255, 0.34)",
      ctaInk: "#071018"
    }
  },
  cleanSupplement: {
    label: "Clean Supplement",
    note: "Más clínico y luminoso para producto wellness o suplemento premium.",
    useCase: "Suplementos / nutrición / wellness",
    palette: {
      bg: "#0a1116",
      bgStrong: "#0f171f",
      panel: "rgba(14, 24, 31, 0.84)",
      panelSoft: "rgba(18, 31, 40, 0.62)",
      line: "rgba(215, 236, 240, 0.14)",
      ink: "#f4fbfd",
      muted: "rgba(223, 239, 243, 0.72)",
      accent: "#8ee6d4",
      accentStrong: "#37bfa0",
      accentSoft: "rgba(142, 230, 212, 0.16)",
      highlight: "#b8f277",
      glow: "rgba(142, 230, 212, 0.3)",
      ctaInk: "#08110f"
    }
  },
  cosmeticLuxe: {
    label: "Cosmetic Luxe",
    note: "Más pulido, elegante y editorial para belleza premium.",
    useCase: "Cosmética / beauty / skin care",
    palette: {
      bg: "#0d0b11",
      bgStrong: "#15111a",
      panel: "rgba(20, 16, 24, 0.84)",
      panelSoft: "rgba(31, 25, 36, 0.62)",
      line: "rgba(238, 225, 236, 0.14)",
      ink: "#fff7fb",
      muted: "rgba(245, 229, 241, 0.72)",
      accent: "#ffb6d5",
      accentStrong: "#d882ff",
      accentSoft: "rgba(255, 182, 213, 0.16)",
      highlight: "#ffdca8",
      glow: "rgba(255, 182, 213, 0.28)",
      ctaInk: "#180a16"
    }
  },
  wellnessCalm: {
    label: "Wellness Calm",
    note: "Tonos suaves y premium para rutina, autocuidado y lifestyle.",
    useCase: "Wellness / lifestyle / self-care",
    palette: {
      bg: "#091012",
      bgStrong: "#0e1719",
      panel: "rgba(15, 24, 27, 0.84)",
      panelSoft: "rgba(23, 34, 38, 0.62)",
      line: "rgba(219, 235, 230, 0.14)",
      ink: "#f8fbfa",
      muted: "rgba(225, 239, 234, 0.72)",
      accent: "#9fe6b5",
      accentStrong: "#5ec4b8",
      accentSoft: "rgba(159, 230, 181, 0.16)",
      highlight: "#f7c989",
      glow: "rgba(159, 230, 181, 0.28)",
      ctaInk: "#08100c"
    }
  },
  signalTech: {
    label: "Signal Tech",
    note: "Más afilado y técnico para gadgets o hardware de consumo.",
    useCase: "Gadget / hardware / consumer tech",
    palette: {
      bg: "#04060a",
      bgStrong: "#0a0f18",
      panel: "rgba(10, 15, 26, 0.84)",
      panelSoft: "rgba(15, 22, 35, 0.62)",
      line: "rgba(211, 228, 255, 0.14)",
      ink: "#f5f8ff",
      muted: "rgba(219, 230, 249, 0.72)",
      accent: "#7dbbff",
      accentStrong: "#3f7bff",
      accentSoft: "rgba(125, 187, 255, 0.16)",
      highlight: "#95f3ff",
      glow: "rgba(125, 187, 255, 0.28)",
      ctaInk: "#07101d"
    }
  },
  atelierCarry: {
    label: "Atelier Carry",
    note: "Más moda y objeto de deseo para accesorio o lifestyle.",
    useCase: "Accesorio / fashion / lifestyle",
    palette: {
      bg: "#0d0b09",
      bgStrong: "#17130f",
      panel: "rgba(23, 18, 14, 0.84)",
      panelSoft: "rgba(35, 27, 20, 0.62)",
      line: "rgba(240, 228, 214, 0.14)",
      ink: "#fff9f2",
      muted: "rgba(243, 231, 217, 0.72)",
      accent: "#ffbe76",
      accentStrong: "#ff8b6b",
      accentSoft: "rgba(255, 190, 118, 0.16)",
      highlight: "#f4e3c2",
      glow: "rgba(255, 190, 118, 0.26)",
      ctaInk: "#170b07"
    }
  },
  gourmetEdit: {
    label: "Gourmet Edit",
    note: "Un tono más gastronómico para packaged food o specialty product.",
    useCase: "Food product / gourmet / packaged goods",
    palette: {
      bg: "#0c0908",
      bgStrong: "#150f0d",
      panel: "rgba(23, 16, 14, 0.84)",
      panelSoft: "rgba(36, 24, 20, 0.62)",
      line: "rgba(245, 227, 209, 0.14)",
      ink: "#fff7ef",
      muted: "rgba(243, 229, 215, 0.72)",
      accent: "#ff9658",
      accentStrong: "#ff5f54",
      accentSoft: "rgba(255, 150, 88, 0.16)",
      highlight: "#ffd36f",
      glow: "rgba(255, 150, 88, 0.26)",
      ctaInk: "#180907"
    }
  }
};

export const productSalesTheme = productSalesThemePresets.kineticPulse;

export const productSalesConfig = {
  demoTitle: "Product Sales Demo",
  demoDescription:
    "Demo premium para marcas de producto con hero de alto impacto, storytelling modular, variantes, FAQ y CTA de compra preparado para crecer.",
  categoryId: "cat-producto-ecommerce",
  categorySlug: "producto-ecommerce",
  categoryName: "Producto / e-commerce",
  categoryDescription:
    "Demos para marcas que venden producto con foco en storytelling, variantes, compra clara y una presencia de marca más premium.",
  categoryShortDescription: "Producto premium con storytelling, variantes y compra clara.",
  coverImage: "/demos/product-sales-demo-cover.svg",
  quoteHref: "/quote?demo=vanta-pulse-demo",
  backHref: "/catalogo/producto-ecommerce",
  navigation: [
    { label: "Beneficios", href: "#benefits" },
    { label: "Highlights", href: "#highlights" },
    { label: "Variantes", href: "#variants" },
    { label: "FAQ", href: "#faq" },
    { label: "Compra", href: "#purchase" }
  ],
  adaptableTo: [
    "Bebida premium",
    "Suplemento",
    "Cosmética",
    "Wellness",
    "Gadget",
    "Accesorio lifestyle",
    "Producto gourmet"
  ],
  integrations: ["CMS-ready", "Product DB-ready", "Cart-ready", "Bundles-ready", "Subscriptions-ready"]
} as const;

export const productSalesData = {
  hero: {
    eyebrow: "Producto / e-commerce demo",
    title: "VANTA PULSE",
    statement: "Formula premium, impacto inmediato y una lectura comercial pensada para convertir scroll en compra.",
    description:
      "La muestra usa una marca de performance/wellness como concepto por defecto, pero la arquitectura permite cambiar producto, paleta, claims, variantes y compra sin reconstruir la pagina.",
    badges: ["Best seller", "Nuevo drop", "Entrega 48 h", "Edicion limitada"],
    stats: [
      { label: "Valoracion", value: "4.9/5" },
      { label: "Repeat rate", value: "36%" },
      { label: "Envio medio", value: "48 h" }
    ],
    spotlight: [
      { label: "Packshot premium", value: "Hero-ready" },
      { label: "Variantes activas", value: "3 drops" },
      { label: "Checkout path", value: "1 click next" }
    ]
  },
  valueProps: {
    heading: "Beneficios claros para vender mejor desde la primera pantalla.",
    body:
      "Los bloques estan pensados para que cualquier marca de producto pueda explicar valor, diferenciar variantes y empujar compra sin depender de una ficha fria.",
    items: [
      {
        eyebrow: "Impacto",
        title: "El producto domina la escena sin perder claridad comercial.",
        body: "Packshot, claims y CTA conviven con jerarquia fuerte para vender marca y accion a la vez.",
        metric: "01"
      },
      {
        eyebrow: "Narrativa",
        title: "Beneficios faciles de sustituir por ingredientes, materiales o specs.",
        body: "La estructura admite formula, materiales, tecnologia o calidad de fabricacion sin cambiar el layout.",
        metric: "02"
      },
      {
        eyebrow: "Variantes",
        title: "Sabores, tonos, bundles, tamaños o versiones dentro del mismo sistema.",
        body: "Cada tarjeta de variante ya deja sitio a nombre, perfil, precio, badge y futura logica de stock.",
        metric: "03"
      },
      {
        eyebrow: "Conversion",
        title: "La compra aparece antes, durante y despues del storytelling.",
        body: "Header, selector de variantes, CTA final y barra movil mantienen la accion siempre accesible.",
        metric: "04"
      }
    ]
  },
  highlights: {
    heading: "Storytelling de producto con tono premium, no solo una lista de caracteristicas.",
    body:
      "Este bloque puede hablar de ingredientes, materiales, rendimiento, packaging, sourcing o ingenieria y seguir sintiendose como una marca seria de 2026.",
    editorial: {
      eyebrow: "Narrativa reusable",
      title: "Una arquitectura capaz de vender sensacion, detalle tecnico y deseo en el mismo recorrido.",
      body:
        "La demo separa beneficios, diferenciales, variantes, uso, prueba social y compra final para que el contenido cambie sin romper la experiencia.",
      bullets: [
        "Sustituye claims por ingredientes, materiales o especificaciones.",
        "Cambia el concepto visual sin tocar el esqueleto de conversion.",
        "Conecta mas adelante bundles, suscripcion, stock o checkout real."
      ]
    },
    cards: [
      {
        eyebrow: "Firma premium",
        title: "Packaging y acabados que sostienen precio percibido.",
        body: "La presentacion no parece una tienda generica: se siente como un producto con criterio de marca.",
        stat: "+28% AOV"
      },
      {
        eyebrow: "Specs con criterio",
        title: "Claims legibles para comparacion rapida y compra segura.",
        body: "Perfecto para materiales, composicion, ingredientes clave o modulos de compatibilidad.",
        stat: "3 niveles"
      },
      {
        eyebrow: "Escala real",
        title: "Bloques listos para CMS, base de datos y motor e-commerce.",
        body: "Todo el contenido vive en objetos reutilizables y puede conectarse despues a producto real.",
        stat: "CMS-ready"
      }
    ]
  },
  variants: {
    heading: "Variantes preparadas para descubrir, comparar y comprar.",
    body:
      "La muestra usa tres perfiles de producto para demostrar la estructura, pero el mismo sistema admite sabores, tonos, bundles, tamaños o versiones tecnicas.",
    items: [
      {
        id: "core-01",
        name: "Core 01",
        price: "39 EUR",
        badge: "Best seller",
        description: "Perfil limpio y versatil para la primera compra.",
        tone: "#40e6ff",
        glow: "rgba(64, 230, 255, 0.26)",
        profile: "Uso diario",
        summary: "La variante mas facil de comunicar para captar trafico frio y convertir starter packs.",
        details: ["Lectura simple del beneficio", "Ideal para bundle de entrada", "Drop recomendado para paid social"],
        ctaNote: "Favorito para primera compra"
      },
      {
        id: "lift-02",
        name: "Lift 02",
        price: "44 EUR",
        badge: "New release",
        description: "Mas intensidad visual y narrativa para trafico de lanzamiento.",
        tone: "#ff8d57",
        glow: "rgba(255, 141, 87, 0.24)",
        profile: "Ritmo alto",
        summary: "Pensado para campañas, drops temporales o una propuesta con tono mas agresivo.",
        details: ["Perfecto para limited editions", "Storytelling fuerte para PR y creators", "Precio superior justificado por narrativa"],
        ctaNote: "Ideal para campañas de lanzamiento"
      },
      {
        id: "reset-03",
        name: "Reset 03",
        price: "42 EUR",
        badge: "Customer favorite",
        description: "Una lectura mas calmada para ampliar publico y recurrencia.",
        tone: "#c4ff65",
        glow: "rgba(196, 255, 101, 0.22)",
        profile: "Rutina estable",
        summary: "Buen encaje para lineas wellness, cuidado personal o una familia de producto mas amplia.",
        details: ["Funciona para upsell y repeticion", "Abre espacio a suscripcion", "Compatible con bundles y packs mensuales"],
        ctaNote: "Buena opcion para suscripcion"
      }
    ]
  },
  usage: {
    heading: "Como funciona, como se usa y como se convierte sin friccion.",
    body:
      "Este bloque sirve para explicar modo de uso, experiencia de compra o logica de consumo segun el tipo de producto. La estructura es deliberadamente amplia para que no quede atada a un unico nicho.",
    steps: [
      {
        title: "Elige tu perfil",
        body: "Selecciona variante, tamaño o bundle segun uso, preferencia o nivel de entrada.",
        detail: "Perfecto para sabores, colores, capacidades, formulaciones o packs."
      },
      {
        title: "Activa tu pack",
        body: "Resume rapido lo que recibe el cliente y deja espacio a extras, upsells o suscripcion.",
        detail: "Puede conectar despues con cart, stock, bundles o promociones."
      },
      {
        title: "Compra o explora mas",
        body: "El recorrido deja una salida clara para comprar ahora o seguir revisando beneficios y FAQ.",
        detail: "Pensado para trafico nuevo, comparativo y remarketing."
      }
    ]
  },
  proof: {
    heading: "Prueba social con presencia, credibilidad y lectura rapida.",
    body:
      "Reviews, ratings, volumen de pedidos y sellos de confianza se presentan como un sistema premium, no como texto apilado al final de la pagina.",
    stats: [
      { label: "Pedidos del ultimo drop", value: "12.4k" },
      { label: "Satisfaccion declarada", value: "96%" },
      { label: "Clientes recurrentes", value: "3.2x" }
    ],
    reviews: [
      {
        quote: "La web hace que el producto parezca una marca de verdad antes incluso de llegar al checkout.",
        name: "Nora Vidal",
        role: "DTC growth lead"
      },
      {
        quote: "Se siente premium, rapido y muy facil de adaptar a distintas lineas sin rehacer todo.",
        name: "Adrian Costa",
        role: "Brand strategist"
      },
      {
        quote: "El mix entre hero, variantes y CTA final esta muy bien resuelto para producto de ticket medio.",
        name: "Claudia Serra",
        role: "E-commerce manager"
      }
    ],
    trustMarks: ["Pago seguro", "Shipping tracking", "Bundles", "Suscripcion", "Devolucion 30 dias"]
  },
  brandStory: {
    eyebrow: "Brand story",
    title: "Una demo pensada para marcas que quieren vender producto como marca, no como catalogo plano.",
    body:
      "El concepto visual tiene energia alta, pero la arquitectura esta hecha para cambiar con facilidad: puedes pasar de bebida a gadget, de beauty a packaged food, con un sistema de color y contenido que ya nace desacoplado.",
    pillars: [
      {
        title: "Direccion de arte fuerte",
        body: "Contraste, glow, tipografia compacta y profundidad para que desktop se sienta inmersivo sin romper mobile."
      },
      {
        title: "Datos faciles de sustituir",
        body: "Beneficios, variantes, FAQ, reviews y CTA viven fuera del componente para poder conectarse a CMS o producto real."
      },
      {
        title: "Conversion preparada",
        body: "Hay espacio para precio, bundles, stock, suscripcion, comparativa y toda la parte e-commerce sin ensuciar la narrativa."
      }
    ],
    presets: [
      {
        key: "kineticPulse",
        label: "Kinetic Pulse",
        category: "Bebida / suplemento",
        accent: productSalesThemePresets.kineticPulse.palette.accent,
        note: productSalesThemePresets.kineticPulse.note
      },
      {
        key: "cleanSupplement",
        label: "Clean Supplement",
        category: "Suplemento premium",
        accent: productSalesThemePresets.cleanSupplement.palette.accent,
        note: productSalesThemePresets.cleanSupplement.note
      },
      {
        key: "cosmeticLuxe",
        label: "Cosmetic Luxe",
        category: "Cosmetica",
        accent: productSalesThemePresets.cosmeticLuxe.palette.accent,
        note: productSalesThemePresets.cosmeticLuxe.note
      },
      {
        key: "wellnessCalm",
        label: "Wellness Calm",
        category: "Wellness",
        accent: productSalesThemePresets.wellnessCalm.palette.accent,
        note: productSalesThemePresets.wellnessCalm.note
      },
      {
        key: "signalTech",
        label: "Signal Tech",
        category: "Gadget",
        accent: productSalesThemePresets.signalTech.palette.accent,
        note: productSalesThemePresets.signalTech.note
      },
      {
        key: "atelierCarry",
        label: "Atelier Carry",
        category: "Accesorio",
        accent: productSalesThemePresets.atelierCarry.palette.accent,
        note: productSalesThemePresets.atelierCarry.note
      },
      {
        key: "gourmetEdit",
        label: "Gourmet Edit",
        category: "Producto gourmet",
        accent: productSalesThemePresets.gourmetEdit.palette.accent,
        note: productSalesThemePresets.gourmetEdit.note
      }
    ]
  },
  faqs: [
    {
      question: "Se puede conectar despues a un CMS o a un backend de producto real?",
      answer:
        "Si. La demo esta separada en objetos de configuracion y contenido para poder alimentar variantes, reviews, FAQ o CTA desde CMS, base de datos o un backend e-commerce mas adelante."
    },
    {
      question: "Esta estructura sirve solo para suplementos o bebidas?",
      answer:
        "No. El contenido por defecto usa una marca de producto con energia alta, pero la pagina esta planteada para adaptarse a cosmetica, gadgets, accesorios, wellness, packaged food y otras categorias de producto."
    },
    {
      question: "Se pueden anadir bundles, stock, suscripcion o checkout real?",
      answer:
        "Si. La interfaz ya deja sitio a precio, selector de variante, resumen de compra, bundles y CTA. Solo faltaria conectar la logica real del negocio."
    },
    {
      question: "Como se gestionan ingredientes, materiales o compatibilidades?",
      answer:
        "Los bloques de highlights y FAQ estan preparados para mostrar composicion, materiales, instrucciones, compatibilidad, claims legales o comparativas tecnicas."
    },
    {
      question: "El mobile mantiene el mismo impacto que desktop?",
      answer:
        "Si. La composicion se simplifica en small screens para mantener lectura, CTA visibles y packshot claro sin desbordes ni texto comprimido."
    }
  ],
  finalCta: {
    heading: "Compra el starter drop o usa esta demo como base para tu marca.",
    body:
      "La pagina ya tiene lugar para producto protagonista, comparacion, prueba social, FAQ y cierre comercial. Solo queda conectar los datos reales y afinar la direccion de arte de la marca.",
    chips: ["Compra directa", "Bundles", "Suscripcion", "CMS content", "Checkout ready"],
    included: [
      "Selector de variante preparado",
      "Panel final de compra y resumen",
      "FAQ modular para objeciones",
      "Bloques compatibles con producto, stock y cart"
    ],
    note: "Ideal para una marca DTC que quiere una landing de producto premium sin caer en plantilla generica."
  },
  footer: {
    tagline: "Demo premium de producto para el catalogo principal, reusable y preparada para crecer.",
    links: [
      { label: "Catalogo", href: "/catalogo" },
      { label: "Presupuesto", href: "/quote" },
      { label: "Reservar llamada", href: "/book" }
    ]
  }
} as const;

export const productSalesDemo: ProductSalesDemoDefinition = {
  kind: "product-sales",
  slug: "vanta-pulse-demo",
  identifier: "product-sales-demo-premium-2026",
  demoTitle: productSalesConfig.demoTitle,
  demoDescription: productSalesConfig.demoDescription,
  categoryId: productSalesConfig.categoryId,
  categorySlug: productSalesConfig.categorySlug,
  quoteHref: productSalesConfig.quoteHref,
  backHref: productSalesConfig.backHref,
  model: {
    id: "model-vanta-pulse",
    name: "Vanta Pulse",
    slug: "vanta-pulse",
    subtitle: "Modelo DTC premium para marcas de producto con narrativa fuerte y compra clara.",
    description:
      "Pensado para negocios que venden un producto protagonista y necesitan mezclar branding, deseo y conversion sin caer en una tienda generica.",
    visualStyle: "Dark kinetic commerce",
    thumbnailImage: productSalesConfig.coverImage,
    coverImage: productSalesConfig.coverImage,
    features: ["Hero de producto", "Variantes", "Prueba social", "Compra preparada"],
    ctaLabel: "Ver demo"
  },
  pageMeta: {
    businessName: "VANTA PULSE",
    sector: "producto / e-commerce",
    styleVariant: "dark-kinetic-commerce",
    tagline: "Landing premium para marcas que venden producto con impacto visual, narrativa fuerte y conversion clara.",
    intro:
      "Una demo creada para el catalogo principal, reusable en multiples categorias de producto y preparada para evolucionar hacia CMS o e-commerce real.",
    heroImage: productSalesConfig.coverImage,
    primaryCta: "Comprar ahora",
    secondaryCta: "Explorar producto"
  },
  themePresets: productSalesThemePresets,
  activeTheme: "kineticPulse",
  navigation: [...productSalesConfig.navigation],
  demoMeta: {
    title: productSalesConfig.demoTitle,
    description: productSalesConfig.demoDescription,
    adaptableTo: [...productSalesConfig.adaptableTo],
    integrations: [...productSalesConfig.integrations]
  },
  hero: productSalesData.hero,
  valueProps: productSalesData.valueProps,
  highlights: productSalesData.highlights,
  variants: productSalesData.variants,
  usage: productSalesData.usage,
  proof: productSalesData.proof,
  brandStory: productSalesData.brandStory,
  faqs: [...productSalesData.faqs],
  finalCta: productSalesData.finalCta,
  footer: productSalesData.footer
};
