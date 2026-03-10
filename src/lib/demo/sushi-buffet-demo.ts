export type SushiBuffetMenuCategoryId =
  | "nigiri"
  | "maki"
  | "uramaki"
  | "sashimi"
  | "gunkan"
  | "hot-dishes"
  | "starters"
  | "desserts"
  | "drinks";

export type SushiBuffetMenuCategory = {
  id: SushiBuffetMenuCategoryId;
  label: string;
  summary: string;
};

export type SushiBuffetMenuItem = {
  id: string;
  number: string;
  name: string;
  category: SushiBuffetMenuCategoryId;
  description: string;
  image: string;
  tags: string[];
  ingredients: string[];
  bestseller: boolean;
  spicyLevel: 0 | 1 | 2 | 3;
  available: boolean;
  portionNote?: string;
};

type SushiBuffetReview = {
  quote: string;
  name: string;
  role: string;
};

type SushiBuffetGalleryItem = {
  title: string;
  caption: string;
  image: string;
  span: string;
};

type SushiBuffetContactLink = {
  label: string;
  href: string;
};

const sushiBuffetImageSet = {
  hero:
    "https://images.unsplash.com/photo-1579871494447-9811cf80d66c?auto=format&fit=crop&w=1400&q=80",
  salmonNigiri:
    "https://images.unsplash.com/photo-1553621042-f6e147245754?auto=format&fit=crop&w=1200&q=80",
  tunaNigiri:
    "https://images.unsplash.com/photo-1611143669185-af224c5e3252?auto=format&fit=crop&w=1200&q=80",
  uramaki:
    "https://images.unsplash.com/photo-1617196034796-73dfa7b1fd56?auto=format&fit=crop&w=1200&q=80",
  sashimi:
    "https://images.unsplash.com/photo-1582450871972-ab5ca0f0dcb1?auto=format&fit=crop&w=1200&q=80",
  gunkan:
    "https://images.unsplash.com/photo-1562158070-622a3adf5f4c?auto=format&fit=crop&w=1200&q=80",
  tempura:
    "https://images.unsplash.com/photo-1516684732162-798a0062be99?auto=format&fit=crop&w=1200&q=80",
  starters:
    "https://images.unsplash.com/photo-1547592180-85f173990554?auto=format&fit=crop&w=1200&q=80",
  dessert:
    "https://images.unsplash.com/photo-1482049016688-2d3e1b311543?auto=format&fit=crop&w=1200&q=80",
  drinks:
    "https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?auto=format&fit=crop&w=1200&q=80",
  interior:
    "https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?auto=format&fit=crop&w=1400&q=80",
  dining:
    "https://images.unsplash.com/photo-1552566626-52f8b828add9?auto=format&fit=crop&w=1400&q=80",
  preparation:
    "https://images.unsplash.com/photo-1504674900247-0877df9cc836?auto=format&fit=crop&w=1400&q=80",
  platter:
    "https://images.unsplash.com/photo-1563245372-f21724e3856d?auto=format&fit=crop&w=1400&q=80"
} as const;

export const sushiBuffetMenuCategories: SushiBuffetMenuCategory[] = [
  { id: "nigiri", label: "Nigiri", summary: "Piezas limpias, fáciles de reconocer y perfectas para empezar." },
  { id: "maki", label: "Maki", summary: "Rollos compactos con lectura inmediata en carta y mesa." },
  { id: "uramaki", label: "Uramaki", summary: "Opciones visuales con más volumen y toppings suaves." },
  { id: "sashimi", label: "Sashimi", summary: "Cortes frescos para quien busca producto directo." },
  { id: "gunkan", label: "Gunkan", summary: "Bocados cremosos y muy reconocibles para completar la ronda." },
  { id: "hot-dishes", label: "Platos calientes", summary: "Apoyos calientes para equilibrar sushi y buffet." },
  { id: "starters", label: "Entrantes", summary: "Pequeños inicios para abrir el pedido con claridad." },
  { id: "desserts", label: "Postres", summary: "Finales ligeros y fáciles de compartir." },
  { id: "drinks", label: "Bebidas", summary: "Refrescos y tés pensados para acompañar el ritmo de mesa." }
];

export const sushiBuffetMenuData: SushiBuffetMenuItem[] = [
  {
    id: "sushi-item-01",
    number: "01",
    name: "Nigiri de salmón",
    category: "nigiri",
    description: "Salmón fresco sobre arroz templado con corte limpio y textura suave.",
    image: sushiBuffetImageSet.salmonNigiri,
    tags: ["salmón", "bestseller", "clásico"],
    ingredients: ["Salmón fresco", "Arroz de sushi", "Nori en base fina", "Sésamo blanco"],
    bestseller: true,
    spicyLevel: 0,
    available: true,
    portionNote: "2 piezas"
  },
  {
    id: "sushi-item-02",
    number: "02",
    name: "Nigiri de atún",
    category: "nigiri",
    description: "Atún rojo laminado con perfil limpio y bocado directo.",
    image: sushiBuffetImageSet.tunaNigiri,
    tags: ["atún", "premium"],
    ingredients: ["Atún rojo", "Arroz de sushi", "Toque de soja nikiri"],
    bestseller: false,
    spicyLevel: 0,
    available: true,
    portionNote: "2 piezas"
  },
  {
    id: "sushi-item-03",
    number: "03",
    name: "Nigiri flameado de lubina",
    category: "nigiri",
    description: "Lubina sellada con ligera salsa ponzu para un perfil más aromático.",
    image: sushiBuffetImageSet.salmonNigiri,
    tags: ["pescado blanco", "flameado"],
    ingredients: ["Lubina", "Arroz de sushi", "Ponzu", "Cebollino"],
    bestseller: false,
    spicyLevel: 0,
    available: true,
    portionNote: "2 piezas"
  },
  {
    id: "sushi-item-04",
    number: "04",
    name: "Hosomaki de aguacate",
    category: "maki",
    description: "Maki fino, vegetal y muy fácil de identificar para pedidos rápidos.",
    image: sushiBuffetImageSet.uramaki,
    tags: ["vegetariano", "ligero"],
    ingredients: ["Aguacate", "Arroz de sushi", "Nori"],
    bestseller: false,
    spicyLevel: 0,
    available: true,
    portionNote: "6 piezas"
  },
  {
    id: "sushi-item-05",
    number: "05",
    name: "Maki de salmón y pepino",
    category: "maki",
    description: "Rollo clásico con contraste fresco y lectura inmediata en sala.",
    image: sushiBuffetImageSet.salmonNigiri,
    tags: ["salmón", "fresco"],
    ingredients: ["Salmón", "Pepino", "Arroz de sushi", "Nori"],
    bestseller: false,
    spicyLevel: 0,
    available: true,
    portionNote: "6 piezas"
  },
  {
    id: "sushi-item-06",
    number: "06",
    name: "Crispy ebi roll",
    category: "uramaki",
    description: "Uramaki de langostino tempurizado con exterior de panko crujiente.",
    image: sushiBuffetImageSet.uramaki,
    tags: ["langostino", "crujiente", "bestseller"],
    ingredients: ["Langostino tempura", "Aguacate", "Queso crema", "Panko", "Salsa teriyaki"],
    bestseller: true,
    spicyLevel: 1,
    available: true,
    portionNote: "8 piezas"
  },
  {
    id: "sushi-item-07",
    number: "07",
    name: "Dragon roll de salmón",
    category: "uramaki",
    description: "Rollo voluminoso con topping de salmón y acabado brillante.",
    image: sushiBuffetImageSet.uramaki,
    tags: ["salmón", "topping", "casa"],
    ingredients: ["Salmón", "Langostino cocido", "Aguacate", "Mayonesa japonesa", "Sésamo"],
    bestseller: true,
    spicyLevel: 0,
    available: true,
    portionNote: "8 piezas"
  },
  {
    id: "sushi-item-08",
    number: "08",
    name: "Jade veggie roll",
    category: "uramaki",
    description: "Alternativa vegetal con exterior verde y sabor limpio.",
    image: sushiBuffetImageSet.uramaki,
    tags: ["vegetariano", "aguacate", "pepino"],
    ingredients: ["Aguacate", "Pepino", "Queso crema", "Cebollino", "Sésamo negro"],
    bestseller: false,
    spicyLevel: 0,
    available: true,
    portionNote: "8 piezas"
  },
  {
    id: "sushi-item-09",
    number: "09",
    name: "Sashimi de salmón",
    category: "sashimi",
    description: "Corte ancho y limpio servido frío para un pedido de producto puro.",
    image: sushiBuffetImageSet.sashimi,
    tags: ["salmón", "sin arroz"],
    ingredients: ["Salmón fresco", "Rábano daikon", "Shiso"],
    bestseller: true,
    spicyLevel: 0,
    available: true,
    portionNote: "5 cortes"
  },
  {
    id: "sushi-item-10",
    number: "10",
    name: "Sashimi mixto",
    category: "sashimi",
    description: "Selección corta de salmón, atún y pescado blanco para compartir.",
    image: sushiBuffetImageSet.sashimi,
    tags: ["mix", "compartir"],
    ingredients: ["Salmón", "Atún", "Lubina", "Daikon", "Wasabi"],
    bestseller: false,
    spicyLevel: 0,
    available: true,
    portionNote: "6 cortes"
  },
  {
    id: "sushi-item-11",
    number: "11",
    name: "Gunkan spicy tuna",
    category: "gunkan",
    description: "Tártaro de atún picante en formato muy reconocible y jugoso.",
    image: sushiBuffetImageSet.gunkan,
    tags: ["atún", "spicy", "bestseller"],
    ingredients: ["Atún picado", "Mayonesa japonesa", "Sriracha", "Nori", "Arroz de sushi"],
    bestseller: true,
    spicyLevel: 2,
    available: true,
    portionNote: "2 piezas"
  },
  {
    id: "sushi-item-12",
    number: "12",
    name: "Gunkan de salmón cremoso",
    category: "gunkan",
    description: "Salmón marinado con textura cremosa y remate suave.",
    image: sushiBuffetImageSet.gunkan,
    tags: ["salmón", "cremoso"],
    ingredients: ["Salmón picado", "Mayonesa japonesa", "Cebollino", "Nori"],
    bestseller: false,
    spicyLevel: 1,
    available: true,
    portionNote: "2 piezas"
  },
  {
    id: "sushi-item-13",
    number: "13",
    name: "Gyozas de pollo",
    category: "hot-dishes",
    description: "Empanadillas doradas, jugosas y fáciles de sumar al pedido numerado.",
    image: sushiBuffetImageSet.tempura,
    tags: ["caliente", "pollo", "popular"],
    ingredients: ["Pollo", "Col", "Cebolleta", "Salsa gyoza"],
    bestseller: true,
    spicyLevel: 0,
    available: true,
    portionNote: "4 unidades"
  },
  {
    id: "sushi-item-14",
    number: "14",
    name: "Langostino tempura",
    category: "hot-dishes",
    description: "Crujiente limpio y ligero, perfecto para alternar con sushi frío.",
    image: sushiBuffetImageSet.tempura,
    tags: ["caliente", "langostino", "crujiente", "bestseller"],
    ingredients: ["Langostino", "Tempura ligera", "Salsa tentsuyu"],
    bestseller: true,
    spicyLevel: 0,
    available: true,
    portionNote: "3 piezas"
  },
  {
    id: "sushi-item-15",
    number: "15",
    name: "Edamame con sal y yuzu",
    category: "starters",
    description: "Entrante rápido, limpio y fácil de pedir mientras llega la primera ronda.",
    image: sushiBuffetImageSet.starters,
    tags: ["vegano", "yuzu"],
    ingredients: ["Edamame", "Sal marina", "Ralladura de yuzu"],
    bestseller: false,
    spicyLevel: 0,
    available: true,
    portionNote: "Bol pequeño"
  },
  {
    id: "sushi-item-16",
    number: "16",
    name: "Ensalada wakame",
    category: "starters",
    description: "Ensalada fresca con sésamo tostado y acabado brillante.",
    image: sushiBuffetImageSet.starters,
    tags: ["vegetariano", "fresco"],
    ingredients: ["Wakame", "Pepino", "Sésamo", "Aliño suave"],
    bestseller: false,
    spicyLevel: 0,
    available: true,
    portionNote: "Bol pequeño"
  },
  {
    id: "sushi-item-17",
    number: "17",
    name: "Mochi surtido",
    category: "desserts",
    description: "Selección de mochi pensada para cerrar el buffet sin pesadez.",
    image: sushiBuffetImageSet.dessert,
    tags: ["postre", "compartir", "bestseller"],
    ingredients: ["Mochi de mango", "Mochi de coco", "Mochi de té verde"],
    bestseller: true,
    spicyLevel: 0,
    available: true,
    portionNote: "3 unidades"
  },
  {
    id: "sushi-item-18",
    number: "18",
    name: "Cheesecake de matcha",
    category: "desserts",
    description: "Postre cremoso con un acabado visual limpio y color suave.",
    image: sushiBuffetImageSet.dessert,
    tags: ["matcha", "cremoso"],
    ingredients: ["Queso crema", "Matcha", "Base crujiente", "Crema ligera"],
    bestseller: false,
    spicyLevel: 0,
    available: true,
    portionNote: "1 porción"
  },
  {
    id: "sushi-item-19",
    number: "19",
    name: "Té jazmín frío",
    category: "drinks",
    description: "Bebida limpia y floral para acompañar sushi y platos calientes.",
    image: sushiBuffetImageSet.drinks,
    tags: ["frío", "té"],
    ingredients: ["Infusión de jazmín", "Hielo", "Rodaja de limón"],
    bestseller: false,
    spicyLevel: 0,
    available: true,
    portionNote: "Vaso 330 ml"
  },
  {
    id: "sushi-item-20",
    number: "20",
    name: "Yuzu soda",
    category: "drinks",
    description: "Refresco cítrico suave con un perfil muy fácil de vender en carta.",
    image: sushiBuffetImageSet.drinks,
    tags: ["refresco", "cítrico"],
    ingredients: ["Soda", "Yuzu", "Hielo"],
    bestseller: false,
    spicyLevel: 0,
    available: true,
    portionNote: "Vaso 330 ml"
  }
];

export type SushiBuffetDemoDefinition = {
  kind: "sushi-buffet";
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
  hero: {
    eyebrow: string;
    title: string;
    statement: string;
    description: string;
    badges: string[];
    stats: Array<{ label: string; value: string }>;
    spotlightNumbers: string[];
  };
  orderingSteps: Array<{
    step: string;
    title: string;
    body: string;
  }>;
  menu: {
    heading: string;
    body: string;
    helper: string;
    categories: SushiBuffetMenuCategory[];
    items: SushiBuffetMenuItem[];
  };
  houseSelection: {
    heading: string;
    body: string;
    featuredIds: string[];
  };
  story: {
    heading: string;
    body: string;
    highlights: string[];
    image: string;
    metrics: Array<{ label: string; value: string }>;
  };
  gallery: {
    heading: string;
    body: string;
    items: SushiBuffetGalleryItem[];
  };
  reviews: {
    heading: string;
    body: string;
    items: SushiBuffetReview[];
  };
  booking: {
    heading: string;
    body: string;
    chips: string[];
    fields: Array<{ label: string; value: string }>;
  };
  contact: {
    heading: string;
    body: string;
    address: string;
    phone: string;
    email: string;
    hours: Array<{ day: string; value: string }>;
    socialLinks: SushiBuffetContactLink[];
    mapLabel: string;
  };
};

export const sushiBuffetDemo: SushiBuffetDemoDefinition = {
  kind: "sushi-buffet",
  slug: "sora-sushi-buffet-demo",
  identifier: "sushi-buffet-demo-sora-2026",
  demoTitle: "Sushi Buffet Demo",
  demoDescription:
    "Demo de sushi buffet con carta numerada, preview instantáneo de producto, reservas y una estructura muy clara para restauración moderna.",
  categoryId: "cat-restaurante",
  categorySlug: "restaurante",
  quoteHref: "/quote?demo=sora-sushi-buffet-demo",
  backHref: "/catalogo/restaurante",
  model: {
    id: "model-sora-sushi-buffet",
    name: "Sora Sushi Buffet",
    slug: "sora-sushi-buffet",
    subtitle: "Modelo buffet japonés con carta numerada, lectura inmediata y foco visual en cada pieza.",
    description:
      "Pensado para buffet sushi modernos que necesitan explicar rápido cómo se pide, enseñar cada plato con claridad y convertir reservas sin ruido visual.",
    visualStyle: "Sushi buffet clean premium",
    thumbnailImage: sushiBuffetImageSet.hero,
    coverImage: sushiBuffetImageSet.hero,
    features: ["Carta numerada", "Preview visual", "Reservas", "Buffet hot & cold"],
    ctaLabel: "Ver demo"
  },
  pageMeta: {
    businessName: "SORA SUSHI BUFFET",
    sector: "restaurante",
    styleVariant: "sushi-buffet-clean-2026",
    tagline: "Buffet japonés moderno con menú numerado, visuales claros y una experiencia fácil de entender desde el primer vistazo.",
    intro:
      "Una demo para conceptos de sushi buffet que quieren verse actuales, comerciales y muy claros. La carta manda, los números se entienden al instante y cada clic enseña el producto con precisión.",
    heroImage: sushiBuffetImageSet.hero,
    primaryCta: "Ver menú",
    secondaryCta: "Reservar mesa"
  },
  navigation: [
    { label: "Cómo funciona", href: "#como-funciona" },
    { label: "Carta", href: "#carta" },
    { label: "Selección", href: "#seleccion" },
    { label: "Reservas", href: "#reservas" },
    { label: "Contacto", href: "#contacto" }
  ],
  hero: {
    eyebrow: "Buffet japonés moderno",
    title: "Sushi claro, visual y fácil de pedir.",
    statement:
      "La numeración dirige el pedido. El producto se ve al instante. La experiencia se siente limpia, ágil y premium.",
    description:
      "Sora plantea un buffet de sushi con atmósfera refinada pero accesible: platos fríos y calientes, piezas reconocibles, lectura inmediata y una carta preparada para sala, móvil y futuras integraciones con CMS.",
    badges: ["All-you-can-eat", "Fresh daily", "Numbered ordering", "Hot & cold dishes"],
    stats: [
      { label: "Piezas numeradas", value: "20" },
      { label: "Tiempo medio de lectura", value: "menos de 1 min" },
      { label: "Categorías visibles", value: "9" }
    ],
    spotlightNumbers: ["01", "06", "11", "14"]
  },
  orderingSteps: [
    {
      step: "01",
      title: "Elige por número",
      body: "Cada plato tiene número, nombre y una descripción corta para que el pedido sea inmediato."
    },
    {
      step: "02",
      title: "Marca o dilo al camarero",
      body: "La mesa puede pedir por ronda con una lógica simple: números claros y categorías fáciles de recorrer."
    },
    {
      step: "03",
      title: "Recibe cada pieza recién preparada",
      body: "La vista del producto ayuda a reducir dudas y hace el buffet más fluido, tanto en sala como en móvil."
    }
  ],
  menu: {
    heading: "Carta numerada interactiva",
    body:
      "La pieza central del concepto. La lista se recorre rápido, el número destaca de inmediato y la vista previa refuerza qué llega a mesa.",
    helper: "Haz clic en el número o en el nombre para ver el plato seleccionado.",
    categories: sushiBuffetMenuCategories,
    items: sushiBuffetMenuData
  },
  houseSelection: {
    heading: "Favoritos de la casa",
    body:
      "Selección corta para reforzar el sistema por números y mostrar qué suele pedir primero un cliente nuevo.",
    featuredIds: ["sushi-item-01", "sushi-item-06", "sushi-item-11", "sushi-item-14"]
  },
  story: {
    heading: "Variedad amplia, lectura tranquila y servicio más ordenado.",
    body:
      "La propuesta mezcla producto frío, opciones calientes y un ritmo visual limpio para que el buffet se entienda rápido. No busca lujo inaccesible: busca claridad, apetito y una experiencia que haga fácil repetir ronda.",
    highlights: [
      "Preparación diaria y mise en place visible para transmitir frescura real.",
      "Carta pensada para reducir dudas en sala y facilitar el trabajo del equipo.",
      "Equilibrio entre piezas conocidas, rolls visuales y platos calientes de apoyo."
    ],
    image: sushiBuffetImageSet.platter,
    metrics: [
      { label: "Rondas cómodas", value: "2 a 3" },
      { label: "Piezas bestseller", value: "6" },
      { label: "Platos calientes", value: "4+" }
    ]
  },
  gallery: {
    heading: "Atmósfera y producto",
    body: "Galería simple para mostrar sushi, preparación y un espacio actual sin ruido decorativo.",
    items: [
      {
        title: "Barra de sushi",
        caption: "Zona de preparación abierta y lectura limpia de producto.",
        image: sushiBuffetImageSet.preparation,
        span: "lg:col-span-5"
      },
      {
        title: "Sala principal",
        caption: "Interior contemporáneo con tonos cálidos y circulación cómoda.",
        image: sushiBuffetImageSet.interior,
        span: "lg:col-span-7"
      },
      {
        title: "Platter de mesa",
        caption: "Presentación pensada para compartir y visualizar fácilmente la ronda.",
        image: sushiBuffetImageSet.platter,
        span: "lg:col-span-7"
      },
      {
        title: "Servicio diario",
        caption: "Imagen de sala para reforzar variedad, orden y ritmo.",
        image: sushiBuffetImageSet.dining,
        span: "lg:col-span-5"
      }
    ]
  },
  reviews: {
    heading: "Lo que valoran los clientes",
    body: "Prueba social presentada de forma calmada, legible y sin saturar la interfaz.",
    items: [
      {
        quote: "La carta con números ayuda muchísimo. En dos minutos ya sabíamos qué pedir y todo llegó tal como lo imaginábamos.",
        name: "Claudia R.",
        role: "Cena en pareja"
      },
      {
        quote: "Muy fácil de entender para grupos. Los rolls se ven claros y los platos calientes están bien integrados en el buffet.",
        name: "Sergio M.",
        role: "Cena con amigos"
      },
      {
        quote: "Se siente moderno y limpio. La experiencia es rápida pero no se ve barata: producto muy apetecible y buen ritmo de mesa.",
        name: "Paula T.",
        role: "Reserva familiar"
      }
    ]
  },
  booking: {
    heading: "Reserva lista para conectar",
    body:
      "Bloque preparado como CTA comercial y como preview de futura integración con backend, calendario o motor de reservas.",
    chips: ["Cena entre semana", "Buffet mediodía", "Mesa para grupos", "Reserva rápida"],
    fields: [
      { label: "Fecha", value: "Viernes, 18 abril" },
      { label: "Hora", value: "21:00" },
      { label: "Comensales", value: "4 personas" }
    ]
  },
  contact: {
    heading: "Contacto, ubicación y horario",
    body: "Información esencial visible al final para cerrar la experiencia con una salida clara a reserva o llamada.",
    address: "Calle de la Marina 28, Valencia",
    phone: "+34 960 420 118",
    email: "hola@sorasushibuffet-demo.com",
    hours: [
      { day: "Lunes a jueves", value: "13:30 - 16:30 · 20:00 - 23:30" },
      { day: "Viernes", value: "13:30 - 16:30 · 20:00 - 00:00" },
      { day: "Sábado", value: "13:00 - 16:45 · 20:00 - 00:00" },
      { day: "Domingo", value: "13:00 - 16:45 · 20:00 - 23:30" }
    ],
    socialLinks: [
      { label: "Instagram", href: "#" },
      { label: "TikTok", href: "#" },
      { label: "Maps", href: "#" }
    ],
    mapLabel: "Mapa / ubicación / futura integración"
  }
};
