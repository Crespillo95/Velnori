type CatalogSectorDefinition = {
  slug: string;
  name: string;
  description: string;
  shortDescription: string;
  aliases: string[];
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
    name: "Restaurantes",
    description: "Webs para restaurantes que venden ambiente, carta, reservas directas y experiencia de marca.",
    shortDescription: "Reservas, carta y experiencia gastronómica.",
    aliases: ["restaurante"]
  },
  {
    slug: "clinicas-dentales",
    name: "Clínicas dentales",
    description: "Webs para clínicas dentales con confianza clínica, tratamientos claros y captación local mejor estructurada.",
    shortDescription: "Confianza clínica y captación local.",
    aliases: ["dentista"]
  },
  {
    slug: "electricistas",
    name: "Electricistas",
    description: "Webs para electricistas y servicios técnicos con urgencias, cobertura local y contacto inmediato.",
    shortDescription: "Urgencias, cobertura y respuesta rápida.",
    aliases: ["electricista"]
  },
  {
    slug: "despachos-de-abogados",
    name: "Despachos de abogados",
    description: "Webs para despachos de abogados con autoridad, especialidades visibles y consulta inicial cualificada.",
    shortDescription: "Autoridad legal y consulta cualificada.",
    aliases: ["abogado"]
  },
  {
    slug: "clinicas-esteticas",
    name: "Clínicas estéticas",
    description: "Webs para clínicas estéticas orientadas a tratamientos premium, imagen aspiracional y reservas cualificadas.",
    shortDescription: "Belleza clínica y reservas premium.",
    aliases: ["clinica-estetica"]
  },
  {
    slug: "barberias",
    name: "Barberías",
    description: "Webs para barberías premium con identidad visual, reserva de cita y servicios de grooming claros.",
    shortDescription: "Imagen, grooming y reserva directa.",
    aliases: ["peluqueria"]
  },
  {
    slug: "interiorismo-arquitectura",
    name: "Interiorismo y arquitectura",
    description: "Webs para estudios de interiorismo y arquitectura con portfolio editorial, proceso y captación cualificada.",
    shortDescription: "Portfolio, proceso y posicionamiento visual.",
    aliases: ["interiorismo"]
  },
  {
    slug: "inmobiliarias",
    name: "Inmobiliarias",
    description: "Webs para inmobiliarias con activos mejor presentados, confianza comercial y contacto más útil.",
    shortDescription: "Propiedad, confianza y captación.",
    aliases: ["inmobiliaria"]
  },
  {
    slug: "gimnasios-fitness",
    name: "Gimnasios y fitness",
    description: "Webs para gimnasios, clubes fitness y estudios boutique con programas claros, comunidad y captación.",
    shortDescription: "Programas, comunidad y altas.",
    aliases: ["gimnasio"]
  },
  {
    slug: "empresas-de-reformas",
    name: "Empresas de reformas",
    description: "Webs para empresas de reformas con confianza operativa, proceso y solicitud de presupuesto clara.",
    shortDescription: "Obra, proceso y confianza.",
    aliases: ["reformas"]
  },
  {
    slug: "hoteles",
    name: "Hoteles",
    description: "Webs para hoteles y hospitality con habitaciones, reservas y narrativa de experiencia.",
    shortDescription: "Reservas y experiencia hotelera.",
    aliases: ["hotel"]
  },
  {
    slug: "eventos",
    name: "Eventos",
    description: "Webs para eventos, summits y experiencias de marca con agenda clara, atmósfera y registro.",
    shortDescription: "Agenda, registro y experiencia.",
    aliases: []
  },
  {
    slug: "tiendas-online",
    name: "Tiendas online",
    description: "Webs para tiendas online y marcas DTC que necesitan producto protagonista, storytelling y compra clara.",
    shortDescription: "Producto, storytelling y conversión.",
    aliases: ["ecommerce-venta", "producto-ecommerce"]
  },
  {
    slug: "clinicas-veterinarias",
    name: "Clínicas veterinarias",
    description: "Webs y demos operativas para clínicas veterinarias con agenda, pacientes y gestión diaria más clara.",
    shortDescription: "Agenda, pacientes y operativa clínica.",
    aliases: ["veterinaria"]
  },
  {
    slug: "editorial-platforms",
    name: "Plataformas editoriales",
    description: "Webs y demos para bibliotecas curadas, clubes de lectura y productos culturales con una exploración guiada por criterio editorial.",
    shortDescription: "Curación, catálogo y descubrimiento.",
    aliases: []
  },
  {
    slug: "fabricacion-industrial",
    name: "Fabricación industrial",
    description: "Webs corporativas e industriales para plantas de fabricación, mecanizado y producción técnica con foco en capacidad, procesos y confianza B2B.",
    shortDescription: "Planta, capacidad y credibilidad industrial.",
    aliases: ["manufacturing", "industrial-manufacturing"]
  }
] as const satisfies readonly CatalogSectorDefinition[];

const catalogSectorBySlug = new Map<string, CatalogSectorDefinition>();

for (const definition of catalogSectorDefinitions) {
  catalogSectorBySlug.set(definition.slug, definition);

  for (const alias of definition.aliases) {
    catalogSectorBySlug.set(alias, definition);
  }
}

function normalizeKey(value?: string | null) {
  return value?.trim().toLowerCase() ?? "";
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

  return [definition.slug, ...definition.aliases];
}

export function getCatalogSectorHref(slug?: string | null) {
  const canonicalSlug = resolveCatalogSectorSlug(slug);
  return canonicalSlug ? `/catalogo/${canonicalSlug}` : "/catalogo";
}

export function getCatalogSectorLabel(slug?: string | null) {
  const definition = getCatalogSectorDefinition(slug);

  if (definition) {
    return definition.name;
  }

  const key = normalizeKey(slug);

  if (!key) {
    return "Catálogo";
  }

  return key
    .split("-")
    .map((segment) => segment.charAt(0).toUpperCase() + segment.slice(1))
    .join(" ");
}

export function applyCatalogSectorTaxonomy<T extends CatalogSectorRecord>(record: T): T {
  const definition = getCatalogSectorDefinition(record.slug);

  if (!definition) {
    return record;
  }

  return {
    ...record,
    slug: definition.slug,
    name: definition.name,
    description: definition.description,
    shortDescription: definition.shortDescription,
    coverImage: record.coverImage ?? "/logo.png"
  };
}

export function mergeCatalogSectorRecords<T extends CatalogSectorRecord>(records: T[]) {
  const grouped = new Map<string, T>();

  for (const record of records) {
    const normalized = applyCatalogSectorTaxonomy(record);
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
