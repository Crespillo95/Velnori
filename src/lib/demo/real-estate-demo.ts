export type RealEstateDemoDefinition = {
  kind: "real-estate-premium";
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
    features: readonly string[];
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
    heroSecondaryImage: string;
    listingImages: readonly string[];
    areaImages: readonly string[];
    teamImages: readonly string[];
  };
};

export const realEstatePremiumDemo: RealEstateDemoDefinition = {
  kind: "real-estate-premium",
  slug: "nacar-estates-demo",
  identifier: "real-estate-demo-nacar-estates",
  demoTitle: "Demo premium para inmobiliaria",
  demoDescription:
    "Demo premium para inmobiliaria con descubrimiento de propiedades, confianza local, captación de leads y doble CTA hacia información o visita.",
  categoryId: "cat-inmobiliaria",
  categorySlug: "inmobiliarias",
  quoteHref: "/quote?demo=nacar-estates-demo",
  backHref: "/catalogo",
  model: {
    id: "model-nacar-estates",
    name: "Nacar Estates",
    slug: "nacar-estates",
    subtitle: "Demo premium para venta, alquiler y captación inmobiliaria.",
    description:
      "Pensada para agencias que necesitan mostrar cartera con criterio, reforzar confianza local y convertir interés en visitas, llamadas y solicitudes cualificadas.",
    visualStyle: "Editorial inmobiliaria premium",
    thumbnailImage:
      "https://images.unsplash.com/photo-1600585154526-990dced4db0d?auto=format&fit=crop&w=1200&q=80",
    coverImage:
      "https://images.unsplash.com/photo-1600585154526-990dced4db0d?auto=format&fit=crop&w=1600&q=80",
    features: [
      "Propiedades destacadas",
      "Confianza local",
      "Captación de leads",
      "Equipo asesor",
      "Solicitud de visita"
    ],
    ctaLabel: "Explorar demo"
  },
  pageMeta: {
    businessName: "Nacar Estates",
    sector: "Inmobiliarias premium en Madrid",
    styleVariant: "Editorial premium con foco en producto y confianza local",
    tagline:
      "Descubre viviendas y activos con una agencia que filtra mejor, acompaña la decisión y cuida cada presentación.",
    intro:
      "Nacar Estates plantea una inmobiliaria moderna para producto residencial y prime: propiedades mejor narradas, confianza visible y un recorrido claro hacia información o visita.",
    heroImage:
      "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&w=1600&q=80",
    primaryCta: "Solicitar información",
    secondaryCta: "Reservar visita"
  },
  navigation: [
    { label: "Propiedades", href: "#featured" },
    { label: "Servicios", href: "#services" },
    { label: "Zonas", href: "#areas" },
    { label: "Equipo", href: "#team" },
    { label: "Contacto", href: "#enquiry" }
  ],
  assets: {
    heroSecondaryImage:
      "https://images.unsplash.com/photo-1600047509807-ba8f99d2cdde?auto=format&fit=crop&w=1200&q=80",
    listingImages: [
      "https://images.unsplash.com/photo-1600607687644-c7171b42498f?auto=format&fit=crop&w=1200&q=80",
      "https://images.unsplash.com/photo-1600573472550-8090b5e0745e?auto=format&fit=crop&w=1200&q=80",
      "https://images.unsplash.com/photo-1600566753151-384129cf4e3e?auto=format&fit=crop&w=1200&q=80",
      "https://images.unsplash.com/photo-1600607687126-8a3414349a51?auto=format&fit=crop&w=1200&q=80",
      "https://images.unsplash.com/photo-1600047509782-20d39509f26d?auto=format&fit=crop&w=1200&q=80",
      "https://images.unsplash.com/photo-1600210492493-0946911123ea?auto=format&fit=crop&w=1200&q=80"
    ],
    areaImages: [
      "https://images.unsplash.com/photo-1460317442991-0ec209397118?auto=format&fit=crop&w=1200&q=80",
      "https://images.unsplash.com/photo-1511818966892-d7d671e672a2?auto=format&fit=crop&w=1200&q=80",
      "https://images.unsplash.com/photo-1494526585095-c41746248156?auto=format&fit=crop&w=1200&q=80"
    ],
    teamImages: [
      "https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=900&q=80",
      "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=900&q=80",
      "https://images.unsplash.com/photo-1488426862026-3ee34a7d66df?auto=format&fit=crop&w=900&q=80"
    ]
  }
};
