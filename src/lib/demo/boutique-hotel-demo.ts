import type { Locale } from "@/lib/i18n/config";

type LocalizedValue<T> = Record<Locale, T>;

type HotelRoom = {
  id: string;
  name: string;
  summary: string;
  rate: string;
  details: Array<{ label: string; value: string }>;
  features: string[];
  image: string;
};

type HotelAmenity = {
  title: string;
  body: string;
};

type HotelGalleryItem = {
  title: string;
  caption: string;
  image: string;
};

type HotelPlace = {
  name: string;
  detail: string;
  distance: string;
};

type HotelReview = {
  quote: string;
  author: string;
  role: string;
};

type HotelFaq = {
  question: string;
  answer: string;
};

type HotelContent = {
  availability: {
    badge: string;
    body: string;
    ctaPrimary: string;
    ctaSecondary: string;
    summaryLabel: string;
    summaryValue: string;
  };
  booking: {
    assurances: string[];
    body: string;
    eyebrow: string;
    items: Array<{ label: string; value: string }>;
    note: string;
    title: string;
  };
  contact: {
    addressLabel: string;
    emailLabel: string;
    phoneLabel: string;
    stayLabel: string;
  };
  destination: {
    body: string;
    eyebrow: string;
    places: HotelPlace[];
    title: string;
  };
  faq: {
    body: string;
    eyebrow: string;
    items: HotelFaq[];
    title: string;
  };
  finalCta: {
    body: string;
    primary: string;
    secondary: string;
    title: string;
  };
  gallery: {
    body: string;
    eyebrow: string;
    items: HotelGalleryItem[];
    title: string;
  };
  hero: {
    badges: string[];
    description: string;
    eyebrow: string;
    title: string;
  };
  locationLabel: string;
  amenities: {
    body: string;
    eyebrow: string;
    items: HotelAmenity[];
    title: string;
  };
  reviews: {
    body: string;
    eyebrow: string;
    items: HotelReview[];
    title: string;
  };
  rooms: {
    body: string;
    eyebrow: string;
    items: HotelRoom[];
    title: string;
  };
  stats: Array<{ label: string; value: string }>;
};

export type BoutiqueHotelDemoDefinition = {
  kind: "boutique-hotel";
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
  location: string;
  contact: {
    address: string;
    email: string;
    phone: string;
  };
  content: LocalizedValue<HotelContent>;
};

export const boutiqueHotelDemo = {
  kind: "boutique-hotel",
  slug: "casa-mares-boutique-hotel",
  identifier: "boutique-hotel-casa-mares",
  demoTitle: "Web hotel boutique premium",
  demoDescription:
    "Demo premium para hotel boutique con habitaciones curadas, narrativa de destino, reservas directas y una experiencia móvil pensada para convertir.",
  categoryId: "cat-hotel",
  categorySlug: "hoteles",
  quoteHref: "/quote?demo=casa-mares-boutique-hotel",
  backHref: "/catalogo",
  model: {
    id: "model-casa-mares-boutique-hotel",
    name: "Casa Marés",
    slug: "casa-mares",
    subtitle: "Refugio boutique frente al Mediterráneo con suites serenas, spa discreto y escapadas de ritmo lento.",
    description:
      "Una demo hotelera orientada a descubrimiento de habitaciones, deseo de destino y reservas directas sin fricción.",
    visualStyle: "Retiro costero boutique",
    thumbnailImage:
      "https://images.unsplash.com/photo-1505693416388-ac5ce068fe85?auto=format&fit=crop&w=1200&q=80",
    coverImage:
      "https://images.unsplash.com/photo-1505693416388-ac5ce068fe85?auto=format&fit=crop&w=1600&q=80",
    features: ["Habitaciones con selector visual", "Servicios premium", "Prueba social y preguntas frecuentes", "CTA de disponibilidad"],
    ctaLabel: "Ver demo hotelera"
  },
  pageMeta: {
    businessName: "Casa Marés Boutique Hotel",
    sector: "Hoteles boutique",
    styleVariant: "Retiro costero boutique",
    tagline: "Hotel boutique frente al mar con suites curadas, bienestar sereno y una reserva directa más cuidada.",
    intro:
      "Demo premium para un hotel boutique que necesita vender descanso, confianza y deseo de destino sin depender solo de OTAs.",
    heroImage:
      "https://images.unsplash.com/photo-1505693416388-ac5ce068fe85?auto=format&fit=crop&w=1600&q=80",
    primaryCta: "Consultar disponibilidad",
    secondaryCta: "Reservar estancia"
  },
  location: "Costa Brava, España",
  contact: {
    address: "Camí del Far 18, Begur, Girona",
    email: "stay@casamares.com",
    phone: "+34 972 880 412"
  },
  content: {
    es: {
      hero: {
        eyebrow: "Estancia boutique junto al mar",
        title: "Una estancia que se reserva por la calma que promete.",
        description:
          "Casa Marés combina habitaciones luminosas, un pequeño circuito de bienestar y una ubicación frente al mar para convertir búsqueda, deseo y reserva directa en una sola experiencia premium.",
        badges: ["Desayuno mediterráneo incluido", "Salida tardía según disponibilidad", "Reserva directa con trato prioritario"]
      },
      stats: [
        { label: "Suites y habitaciones", value: "18" },
        { label: "A cinco minutos", value: "Cala privada" },
        { label: "Valoración media", value: "4,9/5" }
      ],
      availability: {
        badge: "Reserva directa",
        body: "Consulta fechas, elige habitación y pasa a una reserva más clara que en un portal genérico.",
        ctaPrimary: "Consultar disponibilidad",
        ctaSecondary: "Planificar estancia",
        summaryLabel: "Mejor tarifa directa",
        summaryValue: "Desayuno, parking suave y welcome drink incluidos"
      },
      rooms: {
        eyebrow: "Habitaciones",
        title: "Cada categoría vende una forma distinta de quedarse.",
        body: "La navegación por habitaciones prioriza claridad, atmósfera y razones para reservar directo.",
        items: [
          {
            id: "sea-suite",
            name: "Suite Mar",
            summary:
              "La suite más abierta del hotel: terraza privada, bañera exenta y una lectura muy clara de estancia de celebración o escape largo.",
            rate: "Desde 420 EUR / noche",
            details: [
              { label: "Capacidad", value: "2 adultos" },
              { label: "Superficie", value: "48 m²" },
              { label: "Vista", value: "Mar y pinar" }
            ],
            features: ["Terraza al amanecer", "Bañera exenta", "Minibar curado", "Check-in prioritario"],
            image:
              "https://images.unsplash.com/photo-1505693416388-ac5ce068fe85?auto=format&fit=crop&w=1200&q=80"
          },
          {
            id: "garden-room",
            name: "Habitación Jardín",
            summary:
              "Habitación luminosa para escapadas de fin de semana con salida a un patio vegetal y sensación de refugio silencioso.",
            rate: "Desde 285 EUR / noche",
            details: [
              { label: "Capacidad", value: "2 adultos" },
              { label: "Superficie", value: "31 m²" },
              { label: "Vista", value: "Patio ajardinado" }
            ],
            features: ["Ducha efecto lluvia", "Patio privado", "Cama king", "Café de especialidad"],
            image:
              "https://images.unsplash.com/photo-1522708323590-d24dbb6b0267?auto=format&fit=crop&w=1200&q=80"
          },
          {
            id: "cliff-family",
            name: "Loft Familiar Acantilado",
            summary:
              "La opción de mayor amplitud para una estancia tranquila con niños o para dos huéspedes que priorizan espacio, lectura y equipaje largo.",
            rate: "Desde 360 EUR / noche",
            details: [
              { label: "Capacidad", value: "2 adultos + 2 niños" },
              { label: "Superficie", value: "54 m²" },
              { label: "Vista", value: "Jardines y bahía" }
            ],
            features: ["Sala de estar", "Sofá cama premium", "Servicios familiares", "Ruta costera recomendada"],
            image:
              "https://images.unsplash.com/photo-1505692952047-1a78307da8f2?auto=format&fit=crop&w=1200&q=80"
          }
        ]
      },
      amenities: {
        eyebrow: "Servicios",
        title: "Bienestar útil, no decorativo.",
        body: "La propuesta suma valor real a la reserva: descanso, gastronomía ligera y servicios que elevan la percepción del hotel.",
        items: [
          {
            title: "Spa discreto y sauna húmeda",
            body: "Circuito íntimo con aforo reducido, luz cálida y tratamientos orientados a escapadas de dos o tres noches."
          },
          {
            title: "Desayuno a ritmo lento",
            body: "Producto local, opciones saludables y servicio en terraza o salón interior sin sensación de buffet estándar."
          },
          {
            title: "Concierge de costa",
            body: "Reservas en restaurantes, rutas de calas, salidas en barco y recomendaciones pensadas para huésped internacional."
          },
          {
            title: "Movilidad sin fricción",
            body: "Parking reservado bajo petición, cargador eléctrico y transfer privado desde Girona o Barcelona."
          }
        ]
      },
      gallery: {
        eyebrow: "Galería",
        title: "La propiedad y el destino se presentan como una sola promesa.",
        body: "La galería mezcla interiores, luz, detalle material y entorno para reforzar deseo antes del clic de reserva.",
        items: [
          {
            title: "Terraza principal",
            caption: "Un primer vistazo que vende luz de tarde, desayuno sin prisa y privacidad.",
            image:
              "https://images.unsplash.com/photo-1512917774080-9991f1c4c750?auto=format&fit=crop&w=1200&q=80"
          },
          {
            title: "Suite con bañera",
            caption: "La habitación se presenta como experiencia completa, no como inventario.",
            image:
              "https://images.unsplash.com/photo-1505693416388-ac5ce068fe85?auto=format&fit=crop&w=1200&q=80"
          },
          {
            title: "Piscina de piedra",
            caption: "Zona exterior pensada para lectura lenta, baño corto y aperitivo al atardecer.",
            image:
              "https://images.unsplash.com/photo-1506744038136-46273834b3fb?auto=format&fit=crop&w=1200&q=80"
          },
          {
            title: "Salón y biblioteca",
            caption: "Capas de hospitalidad tranquila para días de viento o temporada media.",
            image:
              "https://images.unsplash.com/photo-1505693416388-ac5ce068fe85?auto=format&fit=crop&w=1200&q=80"
          }
        ]
      },
      destination: {
        eyebrow: "Destino",
        title: "El hotel gana credibilidad cuando el lugar también se vende bien.",
        body: "La sección de destino convierte proximidad y contexto local en argumentos de reserva: mar, pueblos con criterio y agenda de escapada bien resuelta.",
        places: [
          {
            name: "Cala del Far",
            detail: "Acceso directo a una cala recogida para baño temprano y paddle suave.",
            distance: "5 min andando"
          },
          {
            name: "Centro histórico de Begur",
            detail: "Tiendas pequeñas, aperitivo de tarde y restaurantes con ticket medio alto.",
            distance: "9 min en coche"
          },
          {
            name: "Sendero costero",
            detail: "Ruta fácil entre pinos y acantilado para huéspedes que quieren moverse sin plan complejo.",
            distance: "Salida desde el hotel"
          }
        ]
      },
      reviews: {
        eyebrow: "Reseñas",
        title: "Prueba social con tono hotelero real.",
        body: "Comentarios breves, específicos y centrados en estancia, servicio y atmósfera para reforzar confianza antes de reservar.",
        items: [
          {
            quote: "Se entiende enseguida por qué merece reservar directo: el hotel se percibe íntimo, muy cuidado y nada impersonal.",
            author: "Claudia V.",
            role: "Escapada de aniversario"
          },
          {
            quote: "La parte de habitaciones está muy bien contada. Ves la diferencia entre categorías sin tener que descifrar tablas frías.",
            author: "Tomás R.",
            role: "Huésped de fin de semana"
          },
          {
            quote: "Destino, spa y desayuno aparecen en la medida justa. Da sensación de hotel serio y con criterio.",
            author: "Marta S.",
            role: "Travel advisor"
          }
        ]
      },
      booking: {
        eyebrow: "Check availability",
        title: "Una reserva directa necesita razones, no solo un botón.",
        body: "El bloque final deja claro qué gana el huésped al reservar aquí: mejor tarifa, flexibilidad razonable y un trato más cercano desde el primer correo.",
        items: [
          { label: "Check-in", value: "15:00 a 22:00" },
          { label: "Check-out", value: "Hasta las 12:00" },
          { label: "Política flexible", value: "Cancelación gratuita hasta 7 días antes" }
        ],
        assurances: ["Atención humana por correo en menos de 2 horas", "Opciones vegetarianas y sin gluten", "Traslado y experiencias reservables antes de llegar"],
        note: "Ideal para hoteles boutique que quieren reducir dependencia de intermediarios y elevar el valor de la reserva directa."
      },
      faq: {
        eyebrow: "Preguntas frecuentes",
        title: "Objeciones resueltas sin romper el tono premium.",
        body: "Preguntas frecuentes enfocadas a fechas, niños, políticas y servicios que suelen bloquear la decisión.",
        items: [
          {
            question: "¿Se puede viajar con niños?",
            answer:
              "Sí. El Loft Familiar Acantilado está preparado para una estancia familiar tranquila y el equipo puede sugerir planes suaves en la zona."
          },
          {
            question: "¿Incluís parking?",
            answer:
              "La reserva directa permite solicitar plaza prioritaria. También hay cargador eléctrico para huéspedes con coche propio."
          },
          {
            question: "¿El spa está incluido?",
            answer:
              "El acceso básico al circuito está incluido en suites. En otras categorías se puede añadir como extra durante la reserva."
          },
          {
            question: "¿Podéis organizar experiencias antes de llegar?",
            answer:
              "Sí. Desde masajes hasta salidas en barco o cenas especiales. La confirmación se coordina por correo tras revisar disponibilidad."
          }
        ]
      },
      contact: {
        stayLabel: "Estancia sugerida",
        addressLabel: "Dirección",
        phoneLabel: "Teléfono",
        emailLabel: "Correo"
      },
      finalCta: {
        title: "Un demo hotelero listo para escalar a más propiedades, ubicaciones y categorías.",
        body: "La estructura ya está preparada para crecer con más habitaciones, experiencias, temporadas o páginas de destino sin perder tono.",
        primary: "Reservar estancia",
        secondary: "Contactar al hotel"
      },
      locationLabel: "Costa Brava, España"
    },
    en: {
      hero: {
        eyebrow: "Boutique coastal stay",
        title: "A stay guests book for the calm it promises.",
        description:
          "Casa Marés blends light-filled rooms, a discreet wellness circuit, and a seafront setting so discovery, desire, and direct booking feel like one premium flow.",
        badges: ["Mediterranean breakfast included", "Late check-out when available", "Priority treatment on direct bookings"]
      },
      stats: [
        { label: "Rooms and suites", value: "18" },
        { label: "Just five minutes away", value: "Private cove" },
        { label: "Average rating", value: "4.9/5" }
      ],
      availability: {
        badge: "Direct booking",
        body: "Check dates, choose a room, and move into a cleaner booking flow than a generic marketplace experience.",
        ctaPrimary: "Check availability",
        ctaSecondary: "Plan your stay",
        summaryLabel: "Best direct rate",
        summaryValue: "Breakfast, soft parking, and a welcome drink included"
      },
      rooms: {
        eyebrow: "Rooms",
        title: "Each category sells a different way to stay.",
        body: "The room journey prioritizes clarity, atmosphere, and reasons to book direct.",
        items: [
          {
            id: "sea-suite",
            name: "Sea Suite",
            summary:
              "The hotel’s most open room: private terrace, freestanding bath, and a clear fit for celebration stays or longer coastal escapes.",
            rate: "From EUR 420 / night",
            details: [
              { label: "Guests", value: "2 adults" },
              { label: "Size", value: "48 sq m" },
              { label: "View", value: "Sea and pine grove" }
            ],
            features: ["Sunrise terrace", "Freestanding bath", "Curated minibar", "Priority check-in"],
            image:
              "https://images.unsplash.com/photo-1505693416388-ac5ce068fe85?auto=format&fit=crop&w=1200&q=80"
          },
          {
            id: "garden-room",
            name: "Garden Room",
            summary:
              "A bright room for shorter escapes, opening onto a planted patio with a quieter, more sheltered mood.",
            rate: "From EUR 285 / night",
            details: [
              { label: "Guests", value: "2 adults" },
              { label: "Size", value: "31 sq m" },
              { label: "View", value: "Garden courtyard" }
            ],
            features: ["Rain shower", "Private patio", "King bed", "Specialty coffee"],
            image:
              "https://images.unsplash.com/photo-1522708323590-d24dbb6b0267?auto=format&fit=crop&w=1200&q=80"
          },
          {
            id: "cliff-family",
            name: "Cliff Family Loft",
            summary:
              "The most spacious category for calm family stays or for guests who simply want more room, longer luggage, and a softer pace.",
            rate: "From EUR 360 / night",
            details: [
              { label: "Guests", value: "2 adults + 2 children" },
              { label: "Size", value: "54 sq m" },
              { label: "View", value: "Gardens and bay" }
            ],
            features: ["Living area", "Premium sofa bed", "Family amenities", "Curated coastal route"],
            image:
              "https://images.unsplash.com/photo-1505692952047-1a78307da8f2?auto=format&fit=crop&w=1200&q=80"
          }
        ]
      },
      amenities: {
        eyebrow: "Amenities",
        title: "Wellness that feels useful, not decorative.",
        body: "The offer adds real booking value: rest, light dining, and service details that lift perceived quality.",
        items: [
          {
            title: "Quiet spa and humid sauna",
            body: "A low-capacity circuit with warm light and treatments designed for two or three-night escapes."
          },
          {
            title: "Slow Mediterranean breakfast",
            body: "Local produce, healthier options, and service on the terrace or inside lounge without the usual buffet feel."
          },
          {
            title: "Coastal concierge",
            body: "Restaurant reservations, cove routes, boat outings, and recommendations for international leisure guests."
          },
          {
            title: "Low-friction arrival",
            body: "Reserved parking on request, EV charging, and private transfer from Girona or Barcelona."
          }
        ]
      },
      gallery: {
        eyebrow: "Gallery",
        title: "The property and the destination are sold as the same promise.",
        body: "The gallery blends interiors, light, material detail, and coastline context to build desire before the booking click.",
        items: [
          {
            title: "Main terrace",
            caption: "A first impression built around afternoon light, slow breakfast, and privacy.",
            image:
              "https://images.unsplash.com/photo-1512917774080-9991f1c4c750?auto=format&fit=crop&w=1200&q=80"
          },
          {
            title: "Suite with bath",
            caption: "The room is framed as a complete experience rather than inventory.",
            image:
              "https://images.unsplash.com/photo-1505693416388-ac5ce068fe85?auto=format&fit=crop&w=1200&q=80"
          },
          {
            title: "Stone pool",
            caption: "An outdoor scene designed for reading, short swims, and sunset aperitifs.",
            image:
              "https://images.unsplash.com/photo-1506744038136-46273834b3fb?auto=format&fit=crop&w=1200&q=80"
          },
          {
            title: "Lounge and library",
            caption: "Calmer hospitality layers for windy afternoons and quieter shoulder-season stays.",
            image:
              "https://images.unsplash.com/photo-1505693416388-ac5ce068fe85?auto=format&fit=crop&w=1200&q=80"
          }
        ]
      },
      destination: {
        eyebrow: "Destination",
        title: "The hotel feels more credible when the place is sold properly too.",
        body: "This section turns proximity and local context into booking arguments: coastline, characterful towns, and an easy escape plan.",
        places: [
          {
            name: "Cala del Far",
            detail: "Direct access to a sheltered cove for early swims and gentle paddle mornings.",
            distance: "5 min walk"
          },
          {
            name: "Begur old town",
            detail: "Independent shops, late afternoon aperitifs, and restaurants with a higher average ticket.",
            distance: "9 min drive"
          },
          {
            name: "Coastal path",
            detail: "An easy route through pines and cliff edges for guests who want movement without complex planning.",
            distance: "Starts at the hotel"
          }
        ]
      },
      reviews: {
        eyebrow: "Reviews",
        title: "Social proof with the right hotel tone.",
        body: "Short, specific comments focused on stay quality, service, and atmosphere to reinforce trust before booking.",
        items: [
          {
            quote: "It immediately feels like a place worth booking direct: intimate, carefully run, and never impersonal.",
            author: "Claudia V.",
            role: "Anniversary stay"
          },
          {
            quote: "The room section is particularly clear. You understand the category differences without decoding cold comparison tables.",
            author: "Tomás R.",
            role: "Weekend guest"
          },
          {
            quote: "Destination, spa, and breakfast are presented in the right proportion. It feels like a serious property with taste.",
            author: "Marta S.",
            role: "Travel advisor"
          }
        ]
      },
      booking: {
        eyebrow: "Check availability",
        title: "A direct booking needs reasons, not just a button.",
        body: "The closing block makes the value of booking here explicit: the best rate, sensible flexibility, and more personal service from the first reply.",
        items: [
          { label: "Check-in", value: "3:00 pm to 10:00 pm" },
          { label: "Check-out", value: "Until 12:00 pm" },
          { label: "Flexible policy", value: "Free cancellation up to 7 days before arrival" }
        ],
        assurances: ["Human email reply in under 2 hours", "Vegetarian and gluten-free options", "Transfers and experiences bookable before arrival"],
        note: "Ideal for boutique hotels that want to reduce OTA dependence and raise the value of the direct reservation."
      },
      faq: {
        eyebrow: "FAQ",
        title: "Objections handled without breaking the premium tone.",
        body: "Common questions focused on dates, children, policies, and services that usually block the booking decision.",
        items: [
          {
            question: "Can we stay with children?",
            answer:
              "Yes. The Cliff Family Loft is prepared for calmer family stays, and the team can suggest easy plans nearby."
          },
          {
            question: "Do you include parking?",
            answer:
              "Direct bookings can request priority parking. EV charging is also available for guests arriving by car."
          },
          {
            question: "Is the spa included?",
            answer:
              "Basic circuit access is included on suite bookings. Other categories can add it during the reservation flow."
          },
          {
            question: "Can you arrange experiences before arrival?",
            answer:
              "Yes. From massages to boat outings or special dinners, everything is coordinated by email after availability is confirmed."
          }
        ]
      },
      contact: {
        stayLabel: "Suggested stay",
        addressLabel: "Address",
        phoneLabel: "Phone",
        emailLabel: "Email"
      },
      finalCta: {
        title: "A hospitality demo ready to scale into more properties, destinations, and room sets.",
        body: "The structure is already prepared to grow with more room types, experiences, seasons, or destination pages without losing tone.",
        primary: "Book a stay",
        secondary: "Contact the hotel"
      },
      locationLabel: "Costa Brava, Spain"
    }
  }
} satisfies BoutiqueHotelDemoDefinition;
