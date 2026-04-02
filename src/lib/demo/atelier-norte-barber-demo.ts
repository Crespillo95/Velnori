export type AtelierNorteBarberDemoDefinition = {
  kind: "barber-booking-premium";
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
  assets: {
    heroImage: string;
    interiorImage: string;
    galleryImages: ReadonlyArray<string>;
    teamImages: ReadonlyArray<string>;
  };
  contact: {
    address: string;
    phone: string;
    phoneHref: string;
    email: string;
    whatsappHref: string;
    mapLabel: string;
  };
};

const heroImage =
  "https://images.unsplash.com/photo-1517832606299-7ae9b720a186?auto=format&fit=crop&w=1600&q=80";

export const atelierNorteBarberDemo: AtelierNorteBarberDemoDefinition = {
  kind: "barber-booking-premium",
  slug: "atelier-norte-barber-demo",
  identifier: "barber-booking-premium-atelier-norte-2026",
  demoTitle: "Atelier Norte Barber Demo",
  demoDescription:
    "Demo bilingüe para una barbería premium con foco en reservas, claridad de servicios, confianza local y conversión directa desde móvil.",
  categoryId: "cat-barberias",
  categorySlug: "barberias",
  quoteHref: "/quote?demo=atelier-norte-barber-demo",
  backHref: "/catalogo",
  model: {
    id: "model-atelier-norte-barber",
    name: "Atelier Norte",
    slug: "atelier-norte",
    subtitle: "Barbería premium con reserva directa, tono editorial y estructura local pensada para convertir.",
    description:
      "Concepto bilingüe para barberías y estudios de grooming que necesitan vender estilo, agenda y confianza sin caer en una plantilla genérica.",
    visualStyle: "Editorial cálido / reserva local",
    thumbnailImage: heroImage,
    coverImage: heroImage,
    features: ["Reserva visible", "Servicios y precios", "Equipo y confianza", "FAQ local"],
    ctaLabel: "Abrir demo"
  },
  pageMeta: {
    businessName: "ATELIER NORTE",
    sector: "barberias",
    styleVariant: "barber-booking-premium-madrid",
    tagline:
      "Barbería premium con reservas directas, servicios claros y una presencia digital pensada para convertir tráfico local en citas.",
    intro:
      "Atelier Norte plantea una barbería premium en Madrid con CTA de reserva visible, propuesta de servicios clara, prueba social y contacto sin fricción.",
    heroImage,
    primaryCta: "Reservar cita",
    secondaryCta: "Ver servicios"
  },
  navigation: [
    { label: "Servicios", href: "#services" },
    { label: "Barberos", href: "#team" },
    { label: "Galería", href: "#gallery" },
    { label: "Reseñas", href: "#reviews" },
    { label: "FAQ", href: "#faq" },
    { label: "Reserva", href: "#booking" }
  ],
  assets: {
    heroImage,
    interiorImage:
      "https://images.unsplash.com/photo-1524758631624-e2822e304c36?auto=format&fit=crop&w=1400&q=80",
    galleryImages: [
      "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=1400&q=80",
      "https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?auto=format&fit=crop&w=1400&q=80",
      "https://images.unsplash.com/photo-1492562080023-ab3db95bfbce?auto=format&fit=crop&w=1400&q=80"
    ],
    teamImages: [
      "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=1200&q=80",
      "https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?auto=format&fit=crop&w=1200&q=80",
      "https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?auto=format&fit=crop&w=1200&q=80"
    ]
  },
  contact: {
    address: "Calle Santa Engracia 118, Chamberí, Madrid",
    phone: "+34 910 58 42 16",
    phoneHref: "tel:+34910584216",
    email: "hola@ateliernorte.demo",
    whatsappHref: "https://wa.me/34910584216",
    mapLabel: "A 4 minutos de Iglesia y 7 minutos de Quevedo"
  }
};
