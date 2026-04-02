import type { Locale } from "@/lib/i18n/config";
import { buildSimilarRequestHref } from "@/lib/marketing/similar-request";

type RestaurantPalette = {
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
  olive: string;
  saffron: string;
  cocoa: string;
  ctaInk: string;
};

type RestaurantNavItem = {
  label: string;
  href: string;
};

type HeroStat = {
  label: string;
  value: string;
};

type SignatureDish = {
  name: string;
  course: string;
  description: string;
  price: string;
  image: string;
  tags: string[];
};

type MenuCategory = {
  eyebrow: string;
  title: string;
  summary: string;
  items: Array<{
    name: string;
    detail: string;
    price: string;
  }>;
};

type GalleryItem = {
  title: string;
  caption: string;
  image: string;
};

type ExperienceCard = {
  title: string;
  body: string;
};

type ReviewItem = {
  quote: string;
  name: string;
  role: string;
};

type EventCard = {
  title: string;
  body: string;
  bullets: string[];
};

type FaqItem = {
  question: string;
  answer: string;
};

type VisitHour = {
  day: string;
  value: string;
};

type StructuredOpeningHour = {
  dayOfWeek: string;
  opens: string;
  closes: string;
};

type ReservationFormCopy = {
  eyebrow: string;
  title: string;
  body: string;
  expectation: string;
  submitLabel: string;
  busyLabel: string;
  lockedLabel: string;
  successTitle: string;
  successMessage: string;
  invalidFormMessage: string;
  note: string;
  hiddenSubject: string;
  messageLead: string;
  fields: {
    name: {
      label: string;
      placeholder: string;
      hint: string;
    };
    email: {
      label: string;
      placeholder: string;
      hint: string;
    };
    phone: {
      label: string;
      placeholder: string;
      hint: string;
    };
    reservationDate: {
      label: string;
      hint: string;
      error: string;
    };
    reservationWindow: {
      label: string;
      placeholder: string;
      hint: string;
      error: string;
      options: Array<{ value: string; label: string }>;
    };
    partySize: {
      label: string;
      placeholder: string;
      hint: string;
      error: string;
      options: Array<{ value: string; label: string }>;
    };
    occasion: {
      label: string;
      placeholder: string;
      hint: string;
    };
    notes: {
      label: string;
      placeholder: string;
      hint: string;
    };
  };
  validation: {
    name: string;
    email: string;
    privacyConsent: string;
  };
  consent: {
    labelPrefix: string;
    linkLabel: string;
    help: string;
  };
};

export type PremiumRestaurantDemoDefinition = {
  kind: "premium-restaurant-editorial";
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
    cuisine: string;
    priceRange: string;
    primaryCta: string;
    secondaryCta: string;
  };
  navigation: RestaurantNavItem[];
  palette: RestaurantPalette;
  marquee: string[];
  hero: {
    eyebrow: string;
    title: string;
    statement: string;
    description: string;
    badges: string[];
    stats: HeroStat[];
    image: string;
    secondaryImage: string;
    bookingCard: {
      label: string;
      title: string;
      body: string;
      notes: string[];
    };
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
  experiences: {
    heading: string;
    body: string;
    cards: ExperienceCard[];
  };
  signatures: {
    heading: string;
    body: string;
    items: SignatureDish[];
  };
  menu: {
    heading: string;
    body: string;
    categories: MenuCategory[];
  };
  gallery: {
    heading: string;
    body: string;
    items: GalleryItem[];
  };
  testimonials: {
    heading: string;
    body: string;
    items: ReviewItem[];
  };
  privateDining: {
    heading: string;
    body: string;
    cards: EventCard[];
  };
  faq: {
    heading: string;
    body: string;
    items: FaqItem[];
  };
  visit: {
    heading: string;
    body: string;
    address: string;
    phone: string;
    email: string;
    mapHref: string;
    mapLabel: string;
    badges: string[];
    hours: VisitHour[];
    directions: string[];
  };
  reservationForm: ReservationFormCopy;
  finalCta: {
    heading: string;
    body: string;
    chips: string[];
    primaryLabel: string;
    secondaryLabel: string;
  };
  footer: {
    tagline: string;
    links: Array<{ label: string; href: string }>;
  };
  contact: {
    social: Array<{ label: string; href: string }>;
    structuredAddress: {
      streetAddress: string;
      postalCode: string;
      addressLocality: string;
      addressCountry: string;
    };
    structuredHours: StructuredOpeningHour[];
  };
};

const heroImage =
  "https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?auto=format&fit=crop&w=1600&q=80";
const diningRoomImage =
  "https://images.unsplash.com/photo-1552566626-52f8b828add9?auto=format&fit=crop&w=1400&q=80";
const kitchenImage =
  "https://images.unsplash.com/photo-1414235077428-338989a2e8c0?auto=format&fit=crop&w=1400&q=80";
const tableImage =
  "https://images.unsplash.com/photo-1514933651103-005eec06c04b?auto=format&fit=crop&w=1400&q=80";

const sharedPalette: RestaurantPalette = {
  bg: "#110b09",
  bgSoft: "#1c120f",
  panel: "rgba(26, 16, 12, 0.82)",
  panelSoft: "rgba(43, 27, 21, 0.72)",
  line: "rgba(246, 229, 213, 0.14)",
  lineStrong: "rgba(246, 229, 213, 0.24)",
  ink: "#f7efe4",
  muted: "rgba(243, 231, 220, 0.72)",
  accent: "#c96f43",
  accentStrong: "#eab972",
  accentSoft: "rgba(234, 185, 114, 0.16)",
  olive: "#687055",
  saffron: "#cfa056",
  cocoa: "#2c1711",
  ctaInk: "#1b0f0b"
};

type RestaurantCopy = Omit<
  PremiumRestaurantDemoDefinition,
  | "backHref"
  | "categoryId"
  | "categorySlug"
  | "identifier"
  | "kind"
  | "palette"
  | "quoteHref"
  | "slug"
>;

const localizedContent: Record<Locale, RestaurantCopy> = {
  es: {
    demoTitle: "Demo premium para restaurante en Madrid",
    demoDescription:
      "Demo premium bilingüe para un restaurante de ticket medio-alto con reservas, carta, credibilidad local y una propuesta diseñada para convertir mejor en móvil y escritorio.",
    model: {
      id: "model-aurelia-casa-de-brasa",
      name: "Aurelia Casa de Brasa",
      slug: "aurelia-casa-de-brasa",
      subtitle:
        "Web premium para restaurantes que necesitan vender atmósfera, cocina y reserva directa con más claridad.",
      description:
        "Pensada para restaurantes contemporáneos, dining rooms de producto y negocios de hospitalidad local que viven de la reserva, la recomendación y la experiencia.",
      visualStyle: "Editorial brasa contemporánea",
      thumbnailImage: heroImage,
      coverImage: heroImage,
      features: [
        "Reserva visible en todo el recorrido",
        "Carta editorial por secciones",
        "Prueba social localizada",
        "FAQ y contacto con baja fricción"
      ],
      ctaLabel: "Ver demo"
    },
    pageMeta: {
      businessName: "Aurelia Casa de Brasa",
      sector: "Restaurantes",
      styleVariant: "Editorial brasa contemporánea",
      tagline:
        "Una web de restaurante que vende cocina, ambiente y reserva directa sin parecer una plantilla genérica de hostelería.",
      intro:
        "Aurelia Casa de Brasa presenta un restaurante contemporáneo de Madrid con cocina al fuego, carta corta, credibilidad local y una capa de reserva cuidada para convertir mejor.",
      heroImage,
      cuisine: "Cocina mediterránea contemporánea",
      priceRange: "€€€",
      primaryCta: "Reservar mesa",
      secondaryCta: "Ver carta"
    },
    navigation: [
      { label: "Carta", href: "#menu" },
      { label: "Ambiente", href: "#gallery" },
      { label: "Eventos", href: "#private-dining" },
      { label: "Visítanos", href: "#visit" },
      { label: "Reservas", href: "#booking" }
    ],
    marquee: [
      "Brasa contemporánea",
      "Reserva directa",
      "Madrid Chamberí",
      "Sala privada",
      "Carta de temporada",
      "Maridajes y cócteles"
    ],
    hero: {
      eyebrow: "Madrid · Chamberí · Cocina al fuego",
      title:
        "La web tiene que abrir el apetito y cerrar la reserva antes de que el usuario se pierda.",
      statement:
        "Aurelia combina brasa mediterránea, producto de temporada y una sala cálida pensada para cenas largas, encuentros especiales y reservas de grupo bien gestionadas.",
      description:
        "La propuesta une hero atmosférico, carta clara, credibilidad local, horarios visibles y una reserva de baja fricción para captar tanto la búsqueda directa como la decisión móvil de última hora.",
      badges: ["Reserva recomendada", "Producto de temporada", "Sala privada", "Cócteles de autor"],
      stats: [
        { label: "Cubiertos por servicio", value: "42" },
        { label: "Valoración media", value: "4,8/5" },
        { label: "Respuesta a reservas", value: "< 20 min" }
      ],
      image: heroImage,
      secondaryImage: kitchenImage,
      bookingCard: {
        label: "Reserva prioritaria",
        title: "Cena, barra o sala privada con un solo formulario claro.",
        body:
          "El primer bloque ya enseña disponibilidad orientativa, tipo de experiencia y siguiente paso para que reservar se sienta natural y no escondido.",
        notes: ["Cenas de martes a domingo", "Barra chef para 6 plazas", "Eventos privados hasta 18 personas"]
      }
    },
    story: {
      eyebrow: "Sobre Aurelia",
      title:
        "El visitante entiende el nivel del restaurante en segundos: cocina, atmósfera, barrio y motivo para reservar.",
      body:
        "La historia del restaurante no se presenta como una ficha corporativa. Se ordena para vender la experiencia completa: cocina abierta, producto, ritmo de sala y un tono visual que hace creíble el precio medio y la ocasión.",
      image: diningRoomImage,
      points: [
        "La narrativa conecta el origen del producto con la experiencia de mesa sin sonar grandilocuente.",
        "Los argumentos de confianza aparecen cerca de la reserva: horarios reales, ubicación, valoraciones y eventos privados.",
        "La lectura funciona igual de bien para quien llega por móvil buscando mesa hoy y para quien compara restaurantes para una ocasión especial."
      ],
      quote: {
        body:
          "Queríamos que la web sonara a sala, a brasas y a servicio atento; no a un PDF subido deprisa.",
        name: "Clara Muñoz",
        role: "Directora de sala"
      }
    },
    experiences: {
      heading: "Una experiencia clara para reservar, explorar la carta y confirmar que el restaurante merece el desplazamiento.",
      body:
        "Cada bloque está diseñado para resolver una decisión real: si el sitio encaja, qué se come, cuándo abre, cómo reservar y por qué genera confianza.",
      cards: [
        {
          title: "Reserva visible en todo momento",
          body:
            "CTA principal arriba, a mitad de página y en el cierre. Menos dudas, menos abandono y más conversiones desde móvil."
        },
        {
          title: "Carta útil, no saturada",
          body:
            "La selección destaca platos, precios y categorías sin obligar a descargar un PDF para entender la propuesta."
        },
        {
          title: "Confianza local inmediata",
          body:
            "Horarios, reseñas, barrio, mapas y contacto se muestran con suficiente claridad para cerrar la visita."
        }
      ]
    },
    signatures: {
      heading: "Platos destacados que funcionan como piezas de marca y también como argumento de venta.",
      body:
        "Las fotografías y el copy trabajan para abrir apetito, elevar el ticket medio y justificar la reserva de una experiencia más cuidada.",
      items: [
        {
          name: "Lubina de lonja a la brasa",
          course: "Principal",
          description:
            "Lubina entera terminada al fuego con beurre blanc cítrico, hinojo y hojas amargas para una mesa que busca producto y limpieza.",
          price: "31 €",
          image:
            "https://images.unsplash.com/photo-1544025162-d76694265947?auto=format&fit=crop&w=1200&q=80",
          tags: ["Pescado", "Brasa", "Más pedido"]
        },
        {
          name: "Arroz cremoso de setas y comté",
          course: "Centro",
          description:
            "Arroz meloso terminado en sala con setas de temporada, caldo tostado y queso curado para compartir en la mesa central.",
          price: "24 €",
          image:
            "https://images.unsplash.com/photo-1515003197210-e0cd71810b5f?auto=format&fit=crop&w=1200&q=80",
          tags: ["Temporada", "Para compartir", "Vegetal"]
        },
        {
          name: "Tarta tibia de chocolate ahumado",
          course: "Postre",
          description:
            "Bizcocho fundente, sal marina y helado de aceite de oliva como cierre reconocible, fotogénico y fácil de recomendar.",
          price: "11 €",
          image:
            "https://images.unsplash.com/photo-1563805042-7684c019e1cb?auto=format&fit=crop&w=1200&q=80",
          tags: ["Postre", "Firma", "Final de mesa"]
        }
      ]
    },
    menu: {
      heading: "Carta ordenada para descubrir rápido qué tipo de experiencia se reserva.",
      body:
        "La demo evita una carta caótica: secciones respiradas, naming apetecible, precios visibles y lectura móvil limpia para que explorar la propuesta no frene la reserva.",
      categories: [
        {
          eyebrow: "Para empezar",
          title: "Bocados de barra y aperturas",
          summary: "Platos cortos para compartir, abrir la cena y justificar el tono de la casa.",
          items: [
            {
              name: "Ostra Gillardeau con granizado de manzana",
              detail: "Seis piezas, acidez fresca y final salino.",
              price: "22 €"
            },
            {
              name: "Brioche de mantequilla con steak tartar",
              detail: "Ternera aliñada al momento y mostaza de Dijon suave.",
              price: "17 €"
            },
            {
              name: "Puerro joven a la brasa con avellanas",
              detail: "Emulsión ahumada y toque cítrico.",
              price: "14 €"
            }
          ]
        },
        {
          eyebrow: "Platos principales",
          title: "Brasa, arroces y fondos profundos",
          summary: "Una carta corta con foco en producto, fuego y platos que invitan a repetir visita.",
          items: [
            {
              name: "Presa ibérica glaseada con mosto",
              detail: "Punto rosado, zanahoria asada y jugo reducido.",
              price: "28 €"
            },
            {
              name: "Lubina de lonja a la brasa",
              detail: "Beurre blanc cítrico, hinojo y hojas amargas.",
              price: "31 €"
            },
            {
              name: "Arroz cremoso de setas y comté",
              detail: "Meloso de temporada terminado con queso curado.",
              price: "24 €"
            }
          ]
        },
        {
          eyebrow: "Vinos y cierre",
          title: "Postres, vinos por copa y sobremesa",
          summary: "El final de la comida también comunica nivel, tiempo de permanencia y margen.",
          items: [
            {
              name: "Tarta tibia de chocolate ahumado",
              detail: "Helado de aceite de oliva y sal marina.",
              price: "11 €"
            },
            {
              name: "Tarta fina de manzana al ron",
              detail: "Crème fraîche y caramelo ligero.",
              price: "10 €"
            },
            {
              name: "Selección de vinos por copa",
              detail: "Blancos atlánticos, tintos frescos y espumosos.",
              price: "Desde 6 €"
            }
          ]
        }
      ]
    },
    gallery: {
      heading: "Ambiente, cocina y detalles que hacen creíble la experiencia antes de llegar.",
      body:
        "La galería sostiene la promesa visual del restaurante: sala viva, luz cálida, producto reconocible y una dirección de arte pensada para convertir sin perder elegancia.",
      items: [
        {
          title: "Sala principal",
          caption:
            "Madera oscura, texturas cálidas y una iluminación que invita a quedarse más tiempo.",
          image: tableImage
        },
        {
          title: "Cocina abierta",
          caption:
            "El fuego y el pase forman parte de la propuesta, no se esconden detrás del copy.",
          image: kitchenImage
        },
        {
          title: "Ritual de servicio",
          caption:
            "Detalle de copas, barra y sobremesa para vender ocasión y no solo producto.",
          image: diningRoomImage
        }
      ]
    },
    testimonials: {
      heading: "Prueba social pensada para decisiones locales y reservas de ocasión.",
      body:
        "Las reseñas refuerzan producto, servicio y motivo de visita. Se colocan cerca de la reserva y antes de la información de contacto.",
      items: [
        {
          quote:
            "Reservamos para una cena especial y la web ya nos dio la sensación exacta de lo que íbamos a encontrar: sala cuidada, carta breve y servicio impecable.",
          name: "María G.",
          role: "Reserva desde Google Maps"
        },
        {
          quote:
            "La sala privada nos convenció desde la web. Todo estaba claro: aforo, tono del espacio y cómo pedir la propuesta para grupo.",
          name: "Javier R.",
          role: "Evento corporativo"
        },
        {
          quote:
            "No tuve que llamar para entender horarios, ubicación o estilo de cocina. Reservé desde el móvil en menos de un minuto.",
          name: "Lucía P.",
          role: "Cena entre semana"
        }
      ]
    },
    privateDining: {
      heading: "Eventos privados y ocasiones de grupo con una vía de contacto más clara.",
      body:
        "La web no solo vende mesas individuales. También filtra consultas de celebraciones, cenas de empresa y formatos semi-privados sin mezclarlo con la reserva principal.",
      cards: [
        {
          title: "Sala privada para 10-18 personas",
          body:
            "Mesa larga, menú cerrado y maridaje opcional para celebraciones, cenas de empresa o reuniones con más intimidad.",
          bullets: ["Respuesta manual prioritaria", "Menú adaptado al grupo", "Bloque de tarde o noche"]
        },
        {
          title: "Chef counter y reservas especiales",
          body:
            "Una capa aspiracional para tickets más altos: experiencia corta, plazas limitadas y narrativa suficiente para justificarla.",
          bullets: ["Hasta 6 comensales", "Maridaje opcional", "Ideal para regalo o ocasión"]
        }
      ]
    },
    faq: {
      heading: "FAQ para reducir dudas antes de reservar o contactar.",
      body:
        "Las respuestas resuelven disponibilidad, grupos, alergias y política de reservas sin obligar a salir de la página.",
      items: [
        {
          question: "¿Aceptáis reservas de grupo o sala privada?",
          answer:
            "Sí. Para grupos pequeños puedes reservar desde el formulario principal. Si necesitas sala privada, menú cerrado o un formato especial, usa la opción de eventos y respondemos con propuesta manual."
        },
        {
          question: "¿La carta cambia según temporada?",
          answer:
            "Sí. La selección se actualiza con producto de mercado. La web muestra platos y secciones representativas para que el visitante entienda estilo, rango y tipo de experiencia."
        },
        {
          question: "¿Podéis adaptar platos por alergias o intolerancias?",
          answer:
            "Sí, siempre que se avise en la reserva o en la nota de contacto. Así el equipo puede confirmar la mejor opción antes del servicio."
        },
        {
          question: "¿Cómo se confirma la reserva?",
          answer:
            "La solicitud entra por el formulario y el restaurante responde por email o teléfono con confirmación manual. Así se evita mostrar disponibilidad falsa."
        }
      ]
    },
    visit: {
      heading: "Ubicación, horarios y contacto listos para cerrar la conversión local.",
      body:
        "La información práctica se muestra sin ruido: dirección exacta, mapa, horarios, contacto y notas útiles para llegar con confianza desde móvil.",
      address: "Calle de Santa Feliciana 12, Chamberí, 28010 Madrid",
      phone: "+34 91 480 82 16",
      email: "reservas@aureliabrasa.es",
      mapHref: "https://maps.google.com/?q=Calle+de+Santa+Feliciana+12+Madrid",
      mapLabel: "Abrir en Google Maps",
      badges: ["Metro Iglesia · 4 min", "Parking concertado cercano", "Acceso adaptado"],
      hours: [
        { day: "Martes", value: "20:00 - 23:30" },
        { day: "Miércoles y jueves", value: "13:30 - 15:30 · 20:00 - 23:30" },
        { day: "Viernes y sábado", value: "13:30 - 16:00 · 20:00 - 00:00" },
        { day: "Domingo", value: "13:30 - 16:30 · 20:00 - 22:30" },
        { day: "Lunes", value: "Cerrado" }
      ],
      directions: [
        "Ideal para cena de pareja, mesa de cuatro o reunión de grupo pequeño.",
        "Recomendamos reservar con antelación jueves, viernes y sábado.",
        "La barra chef y la sala privada se confirman siempre de forma manual."
      ]
    },
    reservationForm: {
      eyebrow: "Reserva o consulta rápida",
      title: "Solicita mesa, barra o evento privado sin salir de la página.",
      body:
        "La reserva principal prioriza fecha, franja, número de personas y contexto. El formulario es corto a propósito para reducir fricción y aumentar conversiones locales.",
      expectation:
        "Respuesta por email o teléfono con confirmación manual. Si la franja no encaja, el restaurante propone la alternativa más cercana.",
      submitLabel: "Solicitar reserva",
      busyLabel: "Enviando reserva...",
      lockedLabel: "Reserva registrada",
      successTitle: "Solicitud recibida",
      successMessage:
        "Reserva enviada. El restaurante te confirmará la mesa o te propondrá la alternativa más cercana por email o teléfono.",
      invalidFormMessage: "Revisa los campos marcados antes de volver a enviar.",
      note: "No mostramos disponibilidad falsa. Cada solicitud se revisa con el servicio real.",
      hiddenSubject: "Solicitud de reserva · Aurelia Casa de Brasa",
      messageLead: "Solicitud de reserva desde la demo premium del restaurante.",
      fields: {
        name: {
          label: "Nombre",
          placeholder: "Tu nombre",
          hint: "Usa el nombre de la persona responsable de la reserva."
        },
        email: {
          label: "Email",
          placeholder: "tu@email.com",
          hint: "Aquí llegará la confirmación o la alternativa de horario."
        },
        phone: {
          label: "Teléfono",
          placeholder: "+34 600 000 000",
          hint: "Opcional, pero recomendado para cambios rápidos de última hora."
        },
        reservationDate: {
          label: "Fecha deseada",
          hint: "Selecciona la fecha aproximada para que el equipo revise encaje real.",
          error: "Selecciona una fecha para la reserva."
        },
        reservationWindow: {
          label: "Franja o experiencia",
          placeholder: "Selecciona una opción",
          hint: "Sirve para distinguir mesa, barra, comida o sala privada.",
          error: "Selecciona una franja o tipo de experiencia.",
          options: [
            { value: "almuerzo", label: "Comida" },
            { value: "cena", label: "Cena" },
            { value: "barra-chef", label: "Barra chef" },
            { value: "sala-privada", label: "Sala privada / grupo" }
          ]
        },
        partySize: {
          label: "Número de personas",
          placeholder: "Selecciona una opción",
          hint: "Esto ayuda a filtrar reservas de mesa frente a grupos y eventos.",
          error: "Indica cuántas personas sois.",
          options: [
            { value: "2", label: "2 personas" },
            { value: "3-4", label: "3-4 personas" },
            { value: "5-6", label: "5-6 personas" },
            { value: "7-10", label: "7-10 personas" },
            { value: "11-18", label: "11-18 personas" }
          ]
        },
        occasion: {
          label: "Ocasión",
          placeholder: "Cena especial, reunión de equipo, cumpleaños...",
          hint: "Opcional. Útil si la experiencia o el montaje depende del motivo de la visita."
        },
        notes: {
          label: "Notas o preferencias",
          placeholder: "Alergias, carrito, vino, horario aproximado o cualquier detalle útil.",
          hint: "Opcional. Añade solo lo necesario para preparar mejor la respuesta."
        }
      },
      validation: {
        name: "Indica el nombre de la reserva.",
        email: "Indica un email válido para confirmar la reserva.",
        privacyConsent: "Debes aceptar la Política de Privacidad para continuar."
      },
      consent: {
        labelPrefix: "He leído y acepto la",
        linkLabel: "Política de Privacidad",
        help:
          "Usaremos estos datos para gestionar la reserva o la consulta del restaurante y responderte con la confirmación correcta."
      }
    },
    finalCta: {
      heading: "Una demo preparada para restaurantes que necesitan reservas, carta y credibilidad local en la misma pieza.",
      body:
        "Este enfoque encaja especialmente bien para restaurantes contemporáneos, bistrós premium, gastrobares cuidados y negocios de hospitalidad local que quieren vender experiencia y no solo información.",
      chips: ["Reserva directa", "Carta clara", "SEO local", "Eventos privados"],
      primaryLabel: "Quiero una web así",
      secondaryLabel: "Hablar sobre el proyecto"
    },
    footer: {
      tagline:
        "Aurelia Casa de Brasa demuestra cómo una web puede ordenar reservas, presentar la carta con más criterio y reforzar la decisión local sin perder identidad.",
      links: [
        { label: "Carta", href: "#menu" },
        { label: "Eventos", href: "#private-dining" },
        { label: "Visita", href: "#visit" },
        { label: "Contacto", href: buildSimilarRequestHref({ demoSlug: "web-para-restaurantes" }) }
      ]
    },
    contact: {
      social: [
        { label: "Instagram", href: "https://instagram.com/aureliabrasa" },
        { label: "Google Maps", href: "https://maps.google.com/?q=Calle+de+Santa+Feliciana+12+Madrid" }
      ],
      structuredAddress: {
        streetAddress: "Calle de Santa Feliciana 12",
        postalCode: "28010",
        addressLocality: "Madrid",
        addressCountry: "ES"
      },
      structuredHours: [
        { dayOfWeek: "Tuesday", opens: "20:00", closes: "23:30" },
        { dayOfWeek: "Wednesday", opens: "13:30", closes: "15:30" },
        { dayOfWeek: "Wednesday", opens: "20:00", closes: "23:30" },
        { dayOfWeek: "Thursday", opens: "13:30", closes: "15:30" },
        { dayOfWeek: "Thursday", opens: "20:00", closes: "23:30" },
        { dayOfWeek: "Friday", opens: "13:30", closes: "16:00" },
        { dayOfWeek: "Friday", opens: "20:00", closes: "00:00" },
        { dayOfWeek: "Saturday", opens: "13:30", closes: "16:00" },
        { dayOfWeek: "Saturday", opens: "20:00", closes: "00:00" },
        { dayOfWeek: "Sunday", opens: "13:30", closes: "16:30" },
        { dayOfWeek: "Sunday", opens: "20:00", closes: "22:30" }
      ]
    }
  },
  en: {
    demoTitle: "Premium restaurant website demo in Madrid",
    demoDescription:
      "Bilingual premium restaurant demo for a higher-ticket local venue with bookings, menu discovery, local trust, and a layout designed to convert on mobile and desktop.",
    model: {
      id: "model-aurelia-casa-de-brasa",
      name: "Aurelia Fire Dining",
      slug: "aurelia-fire-dining",
      subtitle:
        "Premium restaurant website for venues that need to sell atmosphere, cuisine, and direct bookings with much more clarity.",
      description:
        "Designed for contemporary restaurants, product-led dining rooms, and local hospitality brands that live on bookings, recommendations, and memorable in-person experiences.",
      visualStyle: "Contemporary fire-led editorial",
      thumbnailImage: heroImage,
      coverImage: heroImage,
      features: [
        "Booking CTA visible across the full journey",
        "Editorial menu by section",
        "Localized social proof",
        "FAQ and contact with low friction"
      ],
      ctaLabel: "Open demo"
    },
    pageMeta: {
      businessName: "Aurelia Fire Dining",
      sector: "Restaurants",
      styleVariant: "Contemporary fire-led editorial",
      tagline:
        "A restaurant website that sells cuisine, atmosphere, and direct bookings without feeling like a generic hospitality template.",
      intro:
        "Aurelia Fire Dining presents a contemporary Madrid restaurant with fire-led cooking, a concise menu, local credibility, and a more conversion-ready booking layer.",
      heroImage,
      cuisine: "Contemporary Mediterranean cuisine",
      priceRange: "€€€",
      primaryCta: "Book a table",
      secondaryCta: "View menu"
    },
    navigation: [
      { label: "Menu", href: "#menu" },
      { label: "Ambience", href: "#gallery" },
      { label: "Private dining", href: "#private-dining" },
      { label: "Visit", href: "#visit" },
      { label: "Bookings", href: "#booking" }
    ],
    marquee: [
      "Fire-led cooking",
      "Direct bookings",
      "Madrid Chamberí",
      "Private dining room",
      "Seasonal menu",
      "Wine and cocktail pairings"
    ],
    hero: {
      eyebrow: "Madrid · Chamberí · Fire-led cuisine",
      title:
        "The website has to build appetite and close the booking before the visitor drifts away.",
      statement:
        "Aurelia combines Mediterranean fire cooking, seasonal produce, and a warm dining room designed for long dinners, special occasions, and well-managed group bookings.",
      description:
        "The page brings together an atmospheric hero, a readable menu, local trust, visible opening hours, and a low-friction booking path for both direct searches and last-minute mobile decisions.",
      badges: ["Bookings recommended", "Seasonal produce", "Private dining", "Signature cocktails"],
      stats: [
        { label: "Covers per service", value: "42" },
        { label: "Average rating", value: "4.8/5" },
        { label: "Booking reply time", value: "< 20 min" }
      ],
      image: heroImage,
      secondaryImage: kitchenImage,
      bookingCard: {
        label: "Priority bookings",
        title: "Dinner, counter, or private dining through one clear booking flow.",
        body:
          "The opening block already shows indicative availability, experience type, and the next step so booking feels immediate instead of hidden.",
        notes: ["Dinner service Tuesday to Sunday", "Chef counter for 6 guests", "Private events up to 18 guests"]
      }
    },
    story: {
      eyebrow: "About Aurelia",
      title:
        "The visitor understands the level of the restaurant in seconds: cuisine, atmosphere, neighbourhood, and the reason to book.",
      body:
        "The story is not presented like a corporate profile. It is structured to sell the full experience: open kitchen, product quality, dining-room rhythm, and a visual tone that supports a stronger average ticket and special-occasion intent.",
      image: diningRoomImage,
      points: [
        "The narrative links produce sourcing to the table experience without sounding inflated.",
        "Trust builders sit close to the booking action: real opening hours, location, reviews, and private dining.",
        "The page works just as well for a mobile visitor looking for a table tonight as it does for someone comparing restaurants for a special occasion."
      ],
      quote: {
        body:
          "We wanted the website to sound like the dining room, the embers, and attentive service, not like a rushed PDF upload.",
        name: "Clara Muñoz",
        role: "Dining room director"
      }
    },
    experiences: {
      heading: "A clear journey to book, explore the menu, and confirm the restaurant is worth the trip.",
      body:
        "Each block is designed around a real decision: whether the place fits, what kind of food it serves, when it opens, how to book, and why it feels trustworthy.",
      cards: [
        {
          title: "Booking stays visible throughout",
          body:
            "Primary CTA above the fold, mid-page, and at the close. Less hesitation, less abandonment, and stronger mobile conversion."
        },
        {
          title: "A menu that helps instead of overwhelming",
          body:
            "The selection highlights dishes, pricing, and categories without forcing the visitor to download a PDF just to understand the offer."
        },
        {
          title: "Immediate local trust",
          body:
            "Opening hours, reviews, the neighbourhood, maps, and contact details are presented clearly enough to support the visit decision."
        }
      ]
    },
    signatures: {
      heading: "Signature dishes that work both as brand pieces and booking arguments.",
      body:
        "Photography and copy work together to build appetite, support a higher ticket, and justify booking a more considered dining experience.",
      items: [
        {
          name: "Line-caught sea bass over embers",
          course: "Main",
          description:
            "Whole sea bass finished over the grill with citrus beurre blanc, fennel, and bitter leaves for guests looking for produce and precision.",
          price: "€31",
          image:
            "https://images.unsplash.com/photo-1544025162-d76694265947?auto=format&fit=crop&w=1200&q=80",
          tags: ["Fish", "Fire-led", "Best seller"]
        },
        {
          name: "Creamy wild mushroom rice",
          course: "To share",
          description:
            "A seasonal rice finished tableside with toasted stock and aged comté for a more generous central dish.",
          price: "€24",
          image:
            "https://images.unsplash.com/photo-1515003197210-e0cd71810b5f?auto=format&fit=crop&w=1200&q=80",
          tags: ["Seasonal", "Sharing", "Vegetable-led"]
        },
        {
          name: "Warm smoked chocolate tart",
          course: "Dessert",
          description:
            "Soft-centred chocolate cake with olive oil ice cream and sea salt as a memorable, highly shareable finish.",
          price: "€11",
          image:
            "https://images.unsplash.com/photo-1563805042-7684c019e1cb?auto=format&fit=crop&w=1200&q=80",
          tags: ["Dessert", "Signature", "Table finish"]
        }
      ]
    },
    menu: {
      heading: "A menu layout that helps guests quickly understand the kind of experience they are booking.",
      body:
        "The demo avoids a cluttered menu: clean sections, appetising naming, visible pricing, and mobile-friendly scanning so discovery supports the booking instead of slowing it down.",
      categories: [
        {
          eyebrow: "To begin",
          title: "Bar bites and opening plates",
          summary: "Short dishes for sharing, setting the pace, and defining the tone of the house.",
          items: [
            {
              name: "Gillardeau oyster with apple granita",
              detail: "Six oysters with fresh acidity and a saline finish.",
              price: "€22"
            },
            {
              name: "Butter brioche with steak tartare",
              detail: "Beef seasoned to order with soft Dijon mustard.",
              price: "€17"
            },
            {
              name: "Young grilled leek with hazelnuts",
              detail: "Smoked emulsion and a light citrus finish.",
              price: "€14"
            }
          ]
        },
        {
          eyebrow: "Main dishes",
          title: "Fire, rice, and deeper flavours",
          summary: "A concise menu built around produce, embers, and dishes that encourage repeat visits.",
          items: [
            {
              name: "Iberian pork glazed with reduced must",
              detail: "Rosy centre, roasted carrot, and concentrated juices.",
              price: "€28"
            },
            {
              name: "Line-caught sea bass over embers",
              detail: "Citrus beurre blanc, fennel, and bitter leaves.",
              price: "€31"
            },
            {
              name: "Creamy wild mushroom rice",
              detail: "Seasonal rice finished with aged cheese.",
              price: "€24"
            }
          ]
        },
        {
          eyebrow: "Wine and finish",
          title: "Desserts, wines by the glass, and lingering after-dinner moments",
          summary: "The close of the meal also communicates level, length of stay, and margin.",
          items: [
            {
              name: "Warm smoked chocolate tart",
              detail: "Olive oil ice cream and sea salt.",
              price: "€11"
            },
            {
              name: "Thin apple tart with rum",
              detail: "Crème fraîche and a light caramel glaze.",
              price: "€10"
            },
            {
              name: "Curated wines by the glass",
              detail: "Atlantic whites, fresher reds, and sparkling options.",
              price: "From €6"
            }
          ]
        }
      ]
    },
    gallery: {
      heading: "Dining room, kitchen, and details that make the experience believable before arrival.",
      body:
        "The gallery supports the restaurant promise with an active room, warm light, recognisable produce, and art direction designed to convert without losing elegance.",
      items: [
        {
          title: "Main dining room",
          caption:
            "Dark timber, warm textures, and lighting that invites guests to stay longer.",
          image: tableImage
        },
        {
          title: "Open kitchen",
          caption:
            "The fire and the pass are part of the offer. They are not hidden behind generic restaurant copy.",
          image: kitchenImage
        },
        {
          title: "Service ritual",
          caption:
            "Glassware, bar moments, and after-dinner cues that help sell the occasion rather than just the product.",
          image: diningRoomImage
        }
      ]
    },
    testimonials: {
      heading: "Social proof positioned for local decisions and occasion-driven bookings.",
      body:
        "Reviews reinforce produce, service, and visit intent. They sit close to the booking CTA and before the practical contact block.",
      items: [
        {
          quote:
            "We booked for a special dinner and the website already gave us the exact sense of what we would find: a polished room, a focused menu, and excellent service.",
          name: "María G.",
          role: "Booking from Google Maps"
        },
        {
          quote:
            "The private dining room sold itself from the website. Capacity, tone, and the event enquiry path were all clear before we ever wrote in.",
          name: "Javier R.",
          role: "Corporate event"
        },
        {
          quote:
            "I did not need to call just to understand the hours, location, or cooking style. I booked from my phone in under a minute.",
          name: "Lucía P.",
          role: "Midweek dinner"
        }
      ]
    },
    privateDining: {
      heading: "Private dining and group occasions with a clearer conversion route.",
      body:
        "The website is not only built for individual tables. It also filters celebration enquiries, company dinners, and semi-private formats without mixing them into the main booking flow.",
      cards: [
        {
          title: "Private room for 10-18 guests",
          body:
            "A long table, set menu, and optional pairing for celebrations, company dinners, or more intimate hosted evenings.",
          bullets: ["Priority manual reply", "Group-adapted menu", "Lunch or dinner block"]
        },
        {
          title: "Chef counter and special bookings",
          body:
            "An aspirational layer for higher-ticket moments: a limited-seats experience with enough narrative to justify it.",
          bullets: ["Up to 6 guests", "Optional pairing", "Ideal for gifts or occasions"]
        }
      ]
    },
    faq: {
      heading: "FAQ designed to remove hesitation before booking or getting in touch.",
      body:
        "The answers cover availability, groups, allergies, and booking policy without pushing the user off the page.",
      items: [
        {
          question: "Do you take group bookings or private-room enquiries?",
          answer:
            "Yes. Smaller groups can use the main booking form. If you need a private room, a set menu, or a more tailored format, use the event option and we will reply manually with a proposal."
        },
        {
          question: "Does the menu change with the season?",
          answer:
            "Yes. The selection moves with market produce. The website shows representative dishes and sections so visitors understand the style, range, and type of experience."
        },
        {
          question: "Can you adapt dishes for allergies or intolerances?",
          answer:
            "Yes, as long as it is noted in the booking or contact message. That allows the team to confirm the best option before service."
        },
        {
          question: "How is the booking confirmed?",
          answer:
            "The request comes through the form and the restaurant confirms it manually by email or phone. That avoids displaying false availability."
        }
      ]
    },
    visit: {
      heading: "Location, opening hours, and contact details ready to close the local conversion.",
      body:
        "The practical information is displayed without noise: exact address, map, real opening hours, contact points, and notes that help guests arrive with confidence from mobile.",
      address: "12 Calle de Santa Feliciana, Chamberí, 28010 Madrid",
      phone: "+34 91 480 82 16",
      email: "bookings@aureliafiredining.com",
      mapHref: "https://maps.google.com/?q=Calle+de+Santa+Feliciana+12+Madrid",
      mapLabel: "Open in Google Maps",
      badges: ["Iglesia metro · 4 min", "Partner parking nearby", "Step-free access"],
      hours: [
        { day: "Tuesday", value: "20:00 - 23:30" },
        { day: "Wednesday and Thursday", value: "13:30 - 15:30 · 20:00 - 23:30" },
        { day: "Friday and Saturday", value: "13:30 - 16:00 · 20:00 - 00:00" },
        { day: "Sunday", value: "13:30 - 16:30 · 20:00 - 22:30" },
        { day: "Monday", value: "Closed" }
      ],
      directions: [
        "Best suited for date nights, four-top dinners, and smaller hosted gatherings.",
        "Advance bookings are recommended on Thursdays, Fridays, and Saturdays.",
        "The chef counter and private room are always confirmed manually."
      ]
    },
    reservationForm: {
      eyebrow: "Booking or quick enquiry",
      title: "Request a table, counter seat, or private event without leaving the page.",
      body:
        "The main booking path prioritises date, service window, party size, and context. The form is intentionally short to reduce friction and improve local conversion.",
      expectation:
        "The team replies by email or phone with a manual confirmation. If the requested slot does not fit, the closest alternative is suggested.",
      submitLabel: "Request booking",
      busyLabel: "Sending booking...",
      lockedLabel: "Booking recorded",
      successTitle: "Request received",
      successMessage:
        "Booking request sent. The restaurant will confirm the table or suggest the closest alternative by email or phone.",
      invalidFormMessage: "Review the marked fields before sending again.",
      note: "We do not show false availability. Every request is reviewed against the real service.",
      hiddenSubject: "Booking request · Aurelia Fire Dining",
      messageLead: "Booking enquiry from the premium restaurant demo.",
      fields: {
        name: {
          label: "Name",
          placeholder: "Your name",
          hint: "Use the name of the guest responsible for the booking."
        },
        email: {
          label: "Email",
          placeholder: "you@email.com",
          hint: "The confirmation or nearest alternative will be sent here."
        },
        phone: {
          label: "Phone",
          placeholder: "+34 600 000 000",
          hint: "Optional, but recommended for last-minute changes."
        },
        reservationDate: {
          label: "Preferred date",
          hint: "Choose the approximate date so the team can check real service fit.",
          error: "Choose a date for the booking."
        },
        reservationWindow: {
          label: "Service window or experience",
          placeholder: "Select an option",
          hint: "This helps separate regular tables from counter or private dining requests.",
          error: "Select a service window or experience type.",
          options: [
            { value: "lunch", label: "Lunch" },
            { value: "dinner", label: "Dinner" },
            { value: "chef-counter", label: "Chef counter" },
            { value: "private-dining", label: "Private dining / group" }
          ]
        },
        partySize: {
          label: "Party size",
          placeholder: "Select an option",
          hint: "This helps qualify regular bookings versus group or event requests.",
          error: "Tell us how many guests you expect.",
          options: [
            { value: "2", label: "2 guests" },
            { value: "3-4", label: "3-4 guests" },
            { value: "5-6", label: "5-6 guests" },
            { value: "7-10", label: "7-10 guests" },
            { value: "11-18", label: "11-18 guests" }
          ]
        },
        occasion: {
          label: "Occasion",
          placeholder: "Special dinner, team meal, birthday...",
          hint: "Optional. Useful when the experience or setup depends on the purpose of the visit."
        },
        notes: {
          label: "Notes or preferences",
          placeholder: "Allergies, pram, wine pairing, approximate time, or any useful detail.",
          hint: "Optional. Add only what helps the team prepare the right reply."
        }
      },
      validation: {
        name: "Enter the booking name.",
        email: "Enter a valid email address for the booking confirmation.",
        privacyConsent: "You must accept the Privacy Policy to continue."
      },
      consent: {
        labelPrefix: "I have read and accept the",
        linkLabel: "Privacy Policy",
        help:
          "We will use this data to manage the restaurant booking or enquiry and reply with the correct confirmation."
      }
    },
    finalCta: {
      heading: "A demo designed for restaurants that need bookings, menu discovery, and local credibility in one coherent piece.",
      body:
        "This direction works especially well for contemporary restaurants, premium bistros, refined gastro bars, and local hospitality brands that need to sell the experience instead of just listing information.",
      chips: ["Direct bookings", "Clear menu", "Local SEO", "Private events"],
      primaryLabel: "I want a website like this",
      secondaryLabel: "Discuss the project"
    },
    footer: {
      tagline:
        "Aurelia Fire Dining shows how a website can organise bookings, present the menu with more intent, and strengthen the local decision without losing identity.",
      links: [
        { label: "Menu", href: "#menu" },
        { label: "Private dining", href: "#private-dining" },
        { label: "Visit", href: "#visit" },
        { label: "Contact", href: buildSimilarRequestHref({ demoSlug: "web-para-restaurantes" }) }
      ]
    },
    contact: {
      social: [
        { label: "Instagram", href: "https://instagram.com/aureliafiredining" },
        { label: "Google Maps", href: "https://maps.google.com/?q=Calle+de+Santa+Feliciana+12+Madrid" }
      ],
      structuredAddress: {
        streetAddress: "Calle de Santa Feliciana 12",
        postalCode: "28010",
        addressLocality: "Madrid",
        addressCountry: "ES"
      },
      structuredHours: [
        { dayOfWeek: "Tuesday", opens: "20:00", closes: "23:30" },
        { dayOfWeek: "Wednesday", opens: "13:30", closes: "15:30" },
        { dayOfWeek: "Wednesday", opens: "20:00", closes: "23:30" },
        { dayOfWeek: "Thursday", opens: "13:30", closes: "15:30" },
        { dayOfWeek: "Thursday", opens: "20:00", closes: "23:30" },
        { dayOfWeek: "Friday", opens: "13:30", closes: "16:00" },
        { dayOfWeek: "Friday", opens: "20:00", closes: "00:00" },
        { dayOfWeek: "Saturday", opens: "13:30", closes: "16:00" },
        { dayOfWeek: "Saturday", opens: "20:00", closes: "00:00" },
        { dayOfWeek: "Sunday", opens: "13:30", closes: "16:30" },
        { dayOfWeek: "Sunday", opens: "20:00", closes: "22:30" }
      ]
    }
  }
};

export function getPremiumRestaurantDemo(locale: Locale = "es"): PremiumRestaurantDemoDefinition {
  const content = localizedContent[locale];

  return {
    kind: "premium-restaurant-editorial",
    slug: "web-para-restaurantes",
    identifier: "premium-restaurant-demo-aurelia-2026",
    categoryId: "cat-restaurante",
    categorySlug: "restaurante",
    quoteHref: "/quote?demo=web-para-restaurantes",
    backHref: "/catalogo",
    palette: sharedPalette,
    ...content
  };
}

export const premiumRestaurantDemo = getPremiumRestaurantDemo("es");
