import { ctaLabels } from "@/lib/marketing/cta";

export type OfferLineId =
  | "premium-websites"
  | "websites-with-integrations"
  | "custom-digital-systems";

export type OfferLine = {
  id: OfferLineId;
  label: string;
  title: string;
  summary: string;
  whatItIs: string;
  whoItIsFor: string;
  outcome: string;
  examples: string[];
  selectionHint: string;
  note: string;
  primaryCta: {
    label: string;
    href: string;
  };
  secondaryCta: {
    label: string;
    href: string;
  };
};

export const offerLines: OfferLine[] = [
  {
    id: "premium-websites",
    label: "Línea 01",
    title: "Webs premium para negocios que necesitan vender mejor su presencia.",
    summary:
      "La vía adecuada cuando el objetivo principal es proyectar más nivel, explicar mejor lo que haces y captar con una web clara y bien resuelta.",
    whatItIs:
      "Web corporativa, landing, rediseño o sitio editorial con dirección visual premium, estructura comercial clara y una base técnica seria.",
    whoItIsFor:
      "Empresas, estudios, marcas personales y negocios de servicios que necesitan una presencia más creíble, más ordenada y mejor presentada.",
    outcome:
      "Una web que eleva la percepción, aclara la oferta y deja el siguiente paso preparado para consulta, briefing o propuesta.",
    examples: ["Web corporativa", "Landing de captación", "Rediseño premium", "Sitio editorial de marca"],
    selectionHint: "Elige esta vía si la parte visible del negocio todavía no transmite el nivel real de tu oferta.",
    note: "Es la mejor entrada cuando necesitas vender mejor la presencia del negocio antes de añadir más capas operativas.",
    primaryCta: {
      label: "Ver esta vía",
      href: "/catalogo"
    },
    secondaryCta: {
      label: ctaLabels.quote,
      href: "/quote"
    }
  },
  {
    id: "websites-with-integrations",
    label: "Línea 02",
    title: "Webs con integraciones y operativa para negocios que ya mueven más flujo.",
    summary:
      "La línea pensada para webs que no solo presentan: también conectan reservas, registros, catálogo, agenda o procesos que forman parte del día a día.",
    whatItIs:
      "Una web comercial conectada con automatizaciones útiles, formularios mejor resueltos, agenda, operaciones o módulos que ordenan parte del trabajo.",
    whoItIsFor:
      "Restaurantes, eventos, e-commerce y negocios que necesitan que la web ayude tanto a captar como a gestionar mejor ciertas tareas.",
    outcome:
      "Menos fricción entre captación y operativa, una experiencia pública más clara y un negocio que depende menos de trabajo manual repetido.",
    examples: ["Reservas y agenda", "Registro o eventos", "Catálogo o e-commerce", "Soporte y evolución operativa"],
    selectionHint: "Encaja cuando tu web ya no puede quedarse solo en imagen y necesita sostener una parte real de la operación.",
    note: "Aquí la prioridad no es añadir complejidad por añadir, sino conectar solo las piezas que de verdad ayudan a vender y operar mejor.",
    primaryCta: {
      label: "Ver esta vía",
      href: "/catalogo"
    },
    secondaryCta: {
      label: ctaLabels.book,
      href: "/book"
    }
  },
  {
    id: "custom-digital-systems",
    label: "Línea 03",
    title: "Sistemas digitales a medida cuando una web por sí sola ya no es suficiente.",
    summary:
      "La vía para proyectos con más complejidad, varios flujos, datos propios o necesidades internas que ya exigen una arquitectura específica.",
    whatItIs:
      "Áreas privadas, bases de datos, paneles, lógica operativa, automatización e integraciones planteadas como sistema, no como una suma confusa de extras.",
    whoItIsFor:
      "Negocios con varios servicios, equipos, estados, operaciones internas o recorridos de cliente que ya necesitan algo más que una web convencional.",
    outcome:
      "Una base digital más sólida para captar, coordinar y operar con orden, con una arquitectura preparada para crecer por fases.",
    examples: ["Paneles internos", "Áreas privadas", "Lógica operativa", "Datos e integraciones"],
    selectionHint: "Tiene sentido cuando el proyecto mezcla presencia pública, flujo comercial y operación interna dentro del mismo sistema.",
    note: "No se vende como paquete inflado. Primero se diagnostica qué piezas hacen falta y en qué orden conviene construirlas.",
    primaryCta: {
      label: ctaLabels.quote,
      href: "/quote"
    },
    secondaryCta: {
      label: ctaLabels.book,
      href: "/book"
    }
  }
];

const serviceLineMap: Record<string, OfferLineId> = {
  "web-corporativa-premium": "premium-websites",
  "landing-page-captacion": "premium-websites",
  "agentic-ai-waitlist": "premium-websites",
  "portfolio-visual": "premium-websites",
  "web-interiorismo-arquitectura": "premium-websites",
  "web-marca-personal": "premium-websites",
  "rediseno-web-premium": "premium-websites",
  "ecommerce-visual": "websites-with-integrations",
  "maison-ava-editorial-demo": "websites-with-integrations",
  "web-para-eventos": "websites-with-integrations",
  "web-para-restaurantes": "websites-with-integrations",
  "mantenimiento-evolucion-web": "websites-with-integrations"
};

export function getOfferLineById(id: OfferLineId) {
  return offerLines.find((line) => line.id === id) ?? offerLines[0];
}

export function getOfferLineForServiceSlug(slug: string): OfferLineId {
  return serviceLineMap[slug] ?? "premium-websites";
}

export function groupServicesByOfferLine<T extends { slug: string }>(services: T[]) {
  return offerLines.map((line) => ({
    line,
    services: services.filter((service) => getOfferLineForServiceSlug(service.slug) === line.id)
  }));
}

export function getOfferFeaturedServices<T extends { slug: string }>(services: T[]) {
  const featuredSlugs = [
    "web-corporativa-premium",
    "landing-page-captacion",
    "agentic-ai-waitlist",
    "ecommerce-visual",
    "web-para-restaurantes"
  ];

  return featuredSlugs
    .map((slug) => services.find((service) => service.slug === slug))
    .filter((service): service is T => Boolean(service));
}
