import type { Locale } from "@/lib/i18n/config";

type CatalogSectorDefinition = {
  slug: string;
  localeSlugs: Record<Locale, string>;
  names: Record<Locale, string>;
  descriptions: Record<Locale, string>;
  shortDescriptions: Record<Locale, string>;
  aliases: string[];
  localizedAliases?: Partial<Record<Locale, string[]>>;
};

type CatalogSectorRecord<TModel = { slug: string }> = {
  id?: string;
  slug: string;
  name?: string;
  description?: string;
  shortDescription?: string | null;
  coverImage?: string;
  _count?: { models: number };
  models?: TModel[];
};

const catalogSectorDefinitions = [
  {
    slug: "restaurantes",
    localeSlugs: { es: "restaurantes", en: "restaurants" },
    names: { es: "Restaurantes", en: "Restaurants" },
    descriptions: {
      es: "Webs para restaurantes que venden ambiente, carta, reservas directas y experiencia de marca.",
      en: "Websites for restaurants that sell atmosphere, menus, direct bookings, and brand experience."
    },
    shortDescriptions: {
      es: "Reservas, carta y experiencia gastronómica.",
      en: "Bookings, menu, and dining experience."
    },
    aliases: ["restaurante"],
    localizedAliases: { en: ["restaurant"] }
  },
  {
    slug: "clinicas-dentales",
    localeSlugs: { es: "clinicas-dentales", en: "dental-clinics" },
    names: { es: "Clínicas dentales", en: "Dental clinics" },
    descriptions: {
      es: "Webs para clínicas dentales con confianza clínica, tratamientos claros y captación local mejor estructurada.",
      en: "Websites for dental clinics with clinical credibility, clear treatments, and better structured local acquisition."
    },
    shortDescriptions: {
      es: "Confianza clínica y captación local.",
      en: "Clinical trust and local acquisition."
    },
    aliases: ["dentista"],
    localizedAliases: { en: ["dentist"] }
  },
  {
    slug: "electricistas",
    localeSlugs: { es: "electricistas", en: "electricians" },
    names: { es: "Electricistas", en: "Electricians" },
    descriptions: {
      es: "Webs para electricistas y servicios técnicos con urgencias, cobertura local y contacto inmediato.",
      en: "Websites for electricians and technical services with urgent jobs, local coverage, and immediate contact."
    },
    shortDescriptions: {
      es: "Urgencias, cobertura y respuesta rápida.",
      en: "Urgencies, coverage, and fast response."
    },
    aliases: ["electricista"],
    localizedAliases: { en: ["electrician"] }
  },
  {
    slug: "despachos-de-abogados",
    localeSlugs: { es: "despachos-de-abogados", en: "law-firms" },
    names: { es: "Despachos de abogados", en: "Law firms" },
    descriptions: {
      es: "Webs para despachos de abogados con autoridad, especialidades visibles y consulta inicial cualificada.",
      en: "Websites for law firms with authority, visible practice areas, and qualified first consultations."
    },
    shortDescriptions: {
      es: "Autoridad legal y consulta cualificada.",
      en: "Legal authority and qualified consultations."
    },
    aliases: ["abogado"],
    localizedAliases: { en: ["lawyer"] }
  },
  {
    slug: "clinicas-esteticas",
    localeSlugs: { es: "clinicas-esteticas", en: "aesthetic-clinics" },
    names: { es: "Clínicas estéticas", en: "Aesthetic clinics" },
    descriptions: {
      es: "Webs para clínicas estéticas orientadas a tratamientos premium, imagen aspiracional y reservas cualificadas.",
      en: "Websites for aesthetic clinics focused on premium treatments, aspirational positioning, and qualified bookings."
    },
    shortDescriptions: {
      es: "Belleza clínica y reservas premium.",
      en: "Clinical beauty and premium bookings."
    },
    aliases: ["clinica-estetica"],
    localizedAliases: { en: ["aesthetic-clinic", "cosmetic-clinic"] }
  },
  {
    slug: "barberias",
    localeSlugs: { es: "barberias", en: "barbershops" },
    names: { es: "Barberías", en: "Barbershops" },
    descriptions: {
      es: "Webs para barberías premium con identidad visual, reserva de cita y servicios de grooming claros.",
      en: "Websites for premium barbershops with strong visual identity, appointment booking, and clear grooming services."
    },
    shortDescriptions: {
      es: "Imagen, grooming y reserva directa.",
      en: "Identity, grooming, and direct booking."
    },
    aliases: ["peluqueria"],
    localizedAliases: { en: ["barbershop", "barber"] }
  },
  {
    slug: "interiorismo-arquitectura",
    localeSlugs: { es: "interiorismo-arquitectura", en: "interior-design-architecture" },
    names: { es: "Interiorismo y arquitectura", en: "Interior design and architecture" },
    descriptions: {
      es: "Webs para estudios de interiorismo y arquitectura con portfolio editorial, proceso y captación cualificada.",
      en: "Websites for interior design and architecture studios with editorial portfolios, process visibility, and qualified acquisition."
    },
    shortDescriptions: {
      es: "Portfolio, proceso y posicionamiento visual.",
      en: "Portfolio, process, and visual positioning."
    },
    aliases: ["interiorismo"],
    localizedAliases: { en: ["interior-design", "architecture"] }
  },
  {
    slug: "inmobiliarias",
    localeSlugs: { es: "inmobiliarias", en: "real-estate" },
    names: { es: "Inmobiliarias", en: "Real estate agencies" },
    descriptions: {
      es: "Webs para inmobiliarias con activos mejor presentados, confianza comercial y contacto más útil.",
      en: "Websites for real estate agencies with better presented listings, stronger commercial trust, and more useful contact paths."
    },
    shortDescriptions: {
      es: "Propiedad, confianza y captación.",
      en: "Listings, trust, and lead generation."
    },
    aliases: ["inmobiliaria"],
    localizedAliases: { en: ["real-estate-agency", "real-estate"] }
  },
  {
    slug: "gimnasios-fitness",
    localeSlugs: { es: "gimnasios-fitness", en: "gyms-fitness" },
    names: { es: "Gimnasios y fitness", en: "Gyms and fitness" },
    descriptions: {
      es: "Webs para gimnasios, clubes fitness y estudios boutique con programas claros, comunidad y captación.",
      en: "Websites for gyms, fitness clubs, and boutique studios with clear programs, community focus, and member acquisition."
    },
    shortDescriptions: {
      es: "Programas, comunidad y altas.",
      en: "Programs, community, and sign-ups."
    },
    aliases: ["gimnasio"],
    localizedAliases: { en: ["gym", "fitness-studio"] }
  },
  {
    slug: "empresas-de-reformas",
    localeSlugs: { es: "empresas-de-reformas", en: "renovation-contractors" },
    names: { es: "Empresas de reformas", en: "Renovation contractors" },
    descriptions: {
      es: "Webs para empresas de reformas con confianza operativa, proceso y solicitud de presupuesto clara.",
      en: "Websites for renovation contractors with operational credibility, visible process, and clear quote requests."
    },
    shortDescriptions: {
      es: "Obra, proceso y confianza.",
      en: "Projects, process, and trust."
    },
    aliases: ["reformas"],
    localizedAliases: { en: ["renovations", "home-renovation"] }
  },
  {
    slug: "hoteles",
    localeSlugs: { es: "hoteles", en: "hotels" },
    names: { es: "Hoteles", en: "Hotels" },
    descriptions: {
      es: "Webs para hoteles y hospitality con habitaciones, reservas y narrativa de experiencia.",
      en: "Websites for hotels and hospitality brands with rooms, bookings, and experience-led storytelling."
    },
    shortDescriptions: {
      es: "Reservas y experiencia hotelera.",
      en: "Bookings and hospitality experience."
    },
    aliases: ["hotel"],
    localizedAliases: { en: ["hotel"] }
  },
  {
    slug: "eventos",
    localeSlugs: { es: "eventos", en: "events" },
    names: { es: "Eventos", en: "Events" },
    descriptions: {
      es: "Webs para eventos, summits y experiencias de marca con agenda clara, atmósfera y registro.",
      en: "Websites for events, summits, and brand experiences with clear agendas, atmosphere, and registration."
    },
    shortDescriptions: {
      es: "Agenda, registro y experiencia.",
      en: "Agenda, registration, and experience."
    },
    aliases: [],
    localizedAliases: {}
  },
  {
    slug: "tiendas-online",
    localeSlugs: { es: "tiendas-online", en: "ecommerce" },
    names: { es: "Tiendas online", en: "Ecommerce" },
    descriptions: {
      es: "Webs para tiendas online y marcas DTC que necesitan producto protagonista, storytelling y compra clara.",
      en: "Websites for ecommerce brands and DTC stores that need hero products, strong storytelling, and clear purchase journeys."
    },
    shortDescriptions: {
      es: "Producto, storytelling y conversión.",
      en: "Product, storytelling, and conversion."
    },
    aliases: ["ecommerce-venta", "producto-ecommerce"],
    localizedAliases: { en: ["online-store", "ecommerce-store"] }
  },
  {
    slug: "clinicas-veterinarias",
    localeSlugs: { es: "clinicas-veterinarias", en: "veterinary-clinics" },
    names: { es: "Clínicas veterinarias", en: "Veterinary clinics" },
    descriptions: {
      es: "Webs y demos operativas para clínicas veterinarias con agenda, pacientes y gestión diaria más clara.",
      en: "Websites and operational demos for veterinary clinics with clearer scheduling, patient management, and day-to-day workflows."
    },
    shortDescriptions: {
      es: "Agenda, pacientes y operativa clínica.",
      en: "Scheduling, patients, and clinic operations."
    },
    aliases: ["veterinaria"],
    localizedAliases: { en: ["veterinary-clinic", "veterinary"] }
  },
  {
    slug: "editorial-platforms",
    localeSlugs: { es: "plataformas-editoriales", en: "editorial-platforms" },
    names: { es: "Plataformas editoriales", en: "Editorial platforms" },
    descriptions: {
      es: "Webs y demos para bibliotecas curadas, clubes de lectura y productos culturales con una exploración guiada por criterio editorial.",
      en: "Websites and demos for curated libraries, reading clubs, and cultural products with editorial-led browsing."
    },
    shortDescriptions: {
      es: "Curación, catálogo y descubrimiento.",
      en: "Curation, catalog, and discovery."
    },
    aliases: [],
    localizedAliases: {}
  },
  {
    slug: "fabricacion-industrial",
    localeSlugs: { es: "fabricacion-industrial", en: "industrial-manufacturing" },
    names: { es: "Fabricación industrial", en: "Industrial manufacturing" },
    descriptions: {
      es: "Webs corporativas e industriales para plantas de fabricación, mecanizado y producción técnica con foco en capacidad, procesos y confianza B2B.",
      en: "Corporate and industrial websites for manufacturing plants, machining businesses, and technical production teams with a B2B focus on capability, process, and trust."
    },
    shortDescriptions: {
      es: "Planta, capacidad y credibilidad industrial.",
      en: "Plant, capability, and industrial credibility."
    },
    aliases: ["manufacturing", "industrial-manufacturing"],
    localizedAliases: {}
  },
  {
    slug: "software-automatizacion",
    localeSlugs: { es: "software-automatizacion", en: "automation-software" },
    names: { es: "Software y automatización", en: "Automation software" },
    descriptions: {
      es: "Demos y webs SaaS para software de automatización, operaciones asistidas e IA aplicada a negocio con foco en claridad de producto, confianza y conversión B2B.",
      en: "SaaS demos and websites for automation software, assisted operations, and business AI products focused on product clarity, trust, and B2B conversion."
    },
    shortDescriptions: {
      es: "Producto claro, flujos visibles y conversión B2B.",
      en: "Clear product story, visible workflows, and B2B conversion."
    },
    aliases: ["saas-automation", "automation-software", "software-automation"],
    localizedAliases: { en: ["business-automation", "automation-platform"] }
  }
] as const satisfies readonly CatalogSectorDefinition[];

const catalogSectorBySlug = new Map<string, CatalogSectorDefinition>();

for (const definition of catalogSectorDefinitions) {
  catalogSectorBySlug.set(definition.slug, definition);

  for (const alias of definition.aliases) {
    catalogSectorBySlug.set(alias, definition);
  }

  for (const locale of ["es", "en"] as const) {
    catalogSectorBySlug.set(definition.localeSlugs[locale], definition);

    for (const alias of getLocalizedAliases(definition, locale)) {
      catalogSectorBySlug.set(alias, definition);
    }
  }
}

function normalizeKey(value?: string | null) {
  return value?.trim().toLowerCase() ?? "";
}

function getLocalizedAliases(definition: CatalogSectorDefinition, locale: Locale) {
  return (definition.localizedAliases?.[locale] ?? []) as readonly string[];
}

function mergeUniqueBySlug<T extends { slug: string }>(items: T[]) {
  const bySlug = new Map<string, T>();

  for (const item of items) {
    if (!bySlug.has(item.slug)) {
      bySlug.set(item.slug, item);
    }
  }

  return [...bySlug.values()];
}

export function getCatalogSectorDefinition(slug?: string | null) {
  const key = normalizeKey(slug);

  if (!key) {
    return null;
  }

  return catalogSectorBySlug.get(key) ?? null;
}

export function resolveCatalogSectorSlug(slug?: string | null) {
  const definition = getCatalogSectorDefinition(slug);

  if (definition) {
    return definition.slug;
  }

  const key = normalizeKey(slug);
  return key || null;
}

export function getCatalogSectorAliases(slug?: string | null) {
  const definition = getCatalogSectorDefinition(slug);

  if (!definition) {
    const key = normalizeKey(slug);
    return key ? [key] : [];
  }

  return [
    definition.slug,
    ...definition.aliases,
    definition.localeSlugs.es,
    definition.localeSlugs.en,
    ...getLocalizedAliases(definition, "es"),
    ...getLocalizedAliases(definition, "en")
  ];
}

export function getCatalogSectorHref(slug?: string | null) {
  const canonicalSlug = resolveCatalogSectorSlug(slug);
  return canonicalSlug ? `/catalogo/${canonicalSlug}` : "/catalogo";
}

export function getCatalogSectorLabel(slug?: string | null) {
  return getCatalogSectorLocalizedLabel(slug, "es");
}

export function getCatalogSectorLocalizedSlug(slug?: string | null, locale: Locale = "es") {
  const definition = getCatalogSectorDefinition(slug);

  if (definition) {
    return definition.localeSlugs[locale];
  }

  const key = normalizeKey(slug);
  return key || null;
}

export function resolveCatalogSectorSlugFromLocale(slug?: string | null, locale: Locale = "es") {
  const key = normalizeKey(slug);

  if (!key) {
    return null;
  }

  const definition = catalogSectorDefinitions.find(
    (item) =>
      item.localeSlugs[locale] === key ||
      getLocalizedAliases(item, locale).includes(key) ||
      item.slug === key ||
      (item.aliases as readonly string[]).includes(key)
  );

  return definition?.slug ?? null;
}

export function getCatalogSectorLocalizedLabel(slug?: string | null, locale: Locale = "es") {
  const definition = getCatalogSectorDefinition(slug);

  if (definition) {
    return definition.names[locale];
  }

  const key = normalizeKey(slug);

  if (!key) {
    return locale === "en" ? "Catalog" : "Catálogo";
  }

  return key
    .split("-")
    .map((segment) => segment.charAt(0).toUpperCase() + segment.slice(1))
    .join(" ");
}

export function getCatalogSectorDescription(slug?: string | null, locale: Locale = "es") {
  const definition = getCatalogSectorDefinition(slug);

  if (definition) {
    return definition.descriptions[locale];
  }

  return "";
}

export function getCatalogSectorShortDescription(slug?: string | null, locale: Locale = "es") {
  const definition = getCatalogSectorDefinition(slug);

  if (definition) {
    return definition.shortDescriptions[locale];
  }

  return "";
}

export function applyCatalogSectorTaxonomy<T extends CatalogSectorRecord>(record: T, locale: Locale = "es"): T {
  const definition = getCatalogSectorDefinition(record.slug);

  if (!definition) {
    return record;
  }

  return {
    ...record,
    slug: definition.slug,
    name: definition.names[locale],
    description: definition.descriptions[locale],
    shortDescription: definition.shortDescriptions[locale],
    coverImage: record.coverImage ?? "/logo.png"
  };
}

export function mergeCatalogSectorRecords<T extends CatalogSectorRecord>(records: T[], locale: Locale = "es") {
  const grouped = new Map<string, T>();

  for (const record of records) {
    const normalized = applyCatalogSectorTaxonomy(record, locale);
    const existing = grouped.get(normalized.slug);

    if (!existing) {
      grouped.set(normalized.slug, {
        ...normalized,
        models: normalized.models ? mergeUniqueBySlug(normalized.models as Array<{ slug: string }>) as T["models"] : normalized.models,
        _count: normalized.models
          ? { models: mergeUniqueBySlug(normalized.models as Array<{ slug: string }>).length }
          : normalized._count
      });
      continue;
    }

    const mergedModels =
      existing.models || normalized.models
        ? mergeUniqueBySlug([
            ...((existing.models ?? []) as Array<{ slug: string }>),
            ...((normalized.models ?? []) as Array<{ slug: string }>)
          ])
        : undefined;

    grouped.set(normalized.slug, {
      ...existing,
      ...normalized,
      id: existing.id ?? normalized.id,
      coverImage: existing.coverImage ?? normalized.coverImage,
      models: mergedModels as T["models"],
      _count: mergedModels
        ? { models: mergedModels.length }
        : {
            models: (existing._count?.models ?? 0) + (normalized._count?.models ?? 0)
          }
    });
  }

  return [...grouped.values()];
}
