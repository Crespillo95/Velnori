import { ashenOrderDemo, type AshenOrderDemoDefinition } from "@/lib/demo/ashen-order-demo";
import {
  atelierNorteBarberDemo,
  type AtelierNorteBarberDemoDefinition
} from "@/lib/demo/atelier-norte-barber-demo";
import {
  boutiqueHotelDemo,
  type BoutiqueHotelDemoDefinition
} from "@/lib/demo/boutique-hotel-demo";
import { burgerRestaurantDemo, type BurgerDemoDefinition } from "@/lib/demo/burger-demo";
import { curatedLibraryDemo, type CuratedLibraryDemoDefinition } from "@/lib/demo/curated-library-demo";
import { dentalClinicDemo, type DentalClinicDemoDefinition } from "@/lib/demo/dental-demo";
import { designStoreDemo, type DesignStoreDemoDefinition } from "@/lib/demo/design-store-demo";
import {
  futuristicNightclubDemo,
  type FuturisticNightclubDemoDefinition
} from "@/lib/demo/futuristic-nightclub-demo";
import { forgeFitnessClubDemo, type GymFitnessDemoDefinition } from "@/lib/demo/gym-fitness-demo";
import {
  industrialManufacturingDemo,
  type IndustrialManufacturingDemoDefinition
} from "@/lib/demo/industrial-manufacturing-demo";
import {
  hospitalityNightlifeDemos,
  type HospitalityNightlifeDemoDefinition
} from "@/lib/demo/hospitality-nightlife-demos";
import { premiumLawyerDemo, type LawyerDemoDefinition } from "@/lib/demo/lawyer-demo";
import {
  luxuryEditorialEcommerceDemo,
  type LuxuryEditorialEcommerceDemoDefinition
} from "@/lib/demo/luxury-editorial-ecommerce-demo";
import { minimalShopDemo, type MinimalShopDemoDefinition } from "@/lib/demo/minimal-shop-demo";
import { monarchBarberDemo, type MonarchBarberDemoDefinition } from "@/lib/demo/monarch-barber-demo";
import { obsidianBarberDemo, type ObsidianBarberDemoDefinition } from "@/lib/demo/obsidian-barber-demo";
import {
  premiumArchitecturalEcommerceDemo,
  type PremiumArchitecturalEcommerceDemoDefinition
} from "@/lib/demo/premium-architectural-ecommerce-demo";
import { productSalesConfig, productSalesDemo, type ProductSalesDemoDefinition } from "@/lib/demo/product-sales-demo";
import { retroBakeryDemo, type RetroBakeryDemoDefinition } from "@/lib/demo/retro-bakery-demo";
import { realEstatePremiumDemo, type RealEstateDemoDefinition } from "@/lib/demo/real-estate-demo";
import {
  saasAutomationDemo,
  type SaaSAutomationDemoDefinition
} from "@/lib/demo/saas-automation-demo";
import {
  shopifyPremiumEcommerceDemo,
  type ShopifyPremiumEcommerceDemoDefinition
} from "@/lib/demo/shopify-premium-ecommerce-demo";
import { sushiBuffetDemo, type SushiBuffetDemoDefinition } from "@/lib/demo/sushi-buffet-demo";
import { toteBagStoreDemo, type ToteBagStoreDemoDefinition } from "@/lib/demo/tote-bag-store-demo";
import { travelPhotoDemo, type TravelPhotoDemoDefinition } from "@/lib/demo/travel-photo-demo";
import { vetClinicCrmDemo, type VetClinicCrmDemoDefinition } from "@/lib/demo/vet-clinic-crm-demo";
import {
  applyCatalogSectorTaxonomy,
  getCatalogSectorAliases,
  mergeCatalogSectorRecords,
  resolveCatalogSectorSlug
} from "@/lib/seo/catalog-taxonomy";

type SpecialCatalogCategoryDefinition = {
  id: string;
  name: string;
  slug: string;
  description: string;
  shortDescription: string;
  coverImage: string;
};

export type CatalogSpecialDemoDefinition =
  | AshenOrderDemoDefinition
  | AtelierNorteBarberDemoDefinition
  | BoutiqueHotelDemoDefinition
  | MonarchBarberDemoDefinition
  | ObsidianBarberDemoDefinition
  | BurgerDemoDefinition
  | CuratedLibraryDemoDefinition
  | DentalClinicDemoDefinition
  | DesignStoreDemoDefinition
  | FuturisticNightclubDemoDefinition
  | GymFitnessDemoDefinition
  | HospitalityNightlifeDemoDefinition
  | IndustrialManufacturingDemoDefinition
  | LawyerDemoDefinition
  | LuxuryEditorialEcommerceDemoDefinition
  | MinimalShopDemoDefinition
  | PremiumArchitecturalEcommerceDemoDefinition
  | ProductSalesDemoDefinition
  | RealEstateDemoDefinition
  | RetroBakeryDemoDefinition
  | SaaSAutomationDemoDefinition
  | ShopifyPremiumEcommerceDemoDefinition
  | SushiBuffetDemoDefinition
  | ToteBagStoreDemoDefinition
  | TravelPhotoDemoDefinition
  | VetClinicCrmDemoDefinition;

const specialCatalogDemos = [
  ashenOrderDemo,
  atelierNorteBarberDemo,
  boutiqueHotelDemo,
  monarchBarberDemo,
  obsidianBarberDemo,
  dentalClinicDemo,
  premiumLawyerDemo,
  sushiBuffetDemo,
  burgerRestaurantDemo,
  retroBakeryDemo,
  travelPhotoDemo,
  forgeFitnessClubDemo,
  ...hospitalityNightlifeDemos,
  industrialManufacturingDemo,
  realEstatePremiumDemo,
  luxuryEditorialEcommerceDemo,
  designStoreDemo,
  premiumArchitecturalEcommerceDemo,
  productSalesDemo,
  minimalShopDemo,
  saasAutomationDemo,
  shopifyPremiumEcommerceDemo,
  toteBagStoreDemo,
  vetClinicCrmDemo,
  curatedLibraryDemo,
  futuristicNightclubDemo
] as const satisfies readonly CatalogSpecialDemoDefinition[];

const specialCatalogCategoryMap: Record<string, SpecialCatalogCategoryDefinition> = {
  restaurante: {
    id: "cat-restaurante",
    name: "Restaurantes y bares",
    slug: "restaurante",
    description: "Modelos para restaurantes, gastrobares, pubs, cocktail bars, rooftops, sports bars, cafeterias y wine bars con reservas, ambiente y venta de experiencia.",
    shortDescription: "Hospitality premium con atmosfera y conversion.",
    coverImage: "https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?auto=format&fit=crop&w=1200&q=80"
  },
  hoteles: {
    id: "cat-hotel",
    name: "Hoteles",
    slug: "hoteles",
    description: "Modelos para hoteles boutique y alojamientos premium con habitaciones, confianza y reserva directa.",
    shortDescription: "Alojamiento premium con reserva directa.",
    coverImage: "https://images.unsplash.com/photo-1566073771259-6a8506099945?auto=format&fit=crop&w=1200&q=80"
  },
  dentista: {
    id: "cat-dentista",
    name: "Dentista",
    slug: "dentista",
    description: "Webs que combinan confianza clinica, claridad de tratamientos y captacion local.",
    shortDescription: "Credibilidad, higiene visual y claridad.",
    coverImage: "https://images.unsplash.com/photo-1629909615184-74f495363b67?auto=format&fit=crop&w=1200&q=80"
  },
  gimnasio: {
    id: "cat-gimnasio",
    name: "Gimnasio",
    slug: "gimnasio",
    description: "Modelos pensados para coaching, membresias, recuperacion y transformacion.",
    shortDescription: "Performance, comunidad y conversion.",
    coverImage: "https://images.unsplash.com/photo-1549476464-37392f717541?auto=format&fit=crop&w=1200&q=80"
  },
  eventos: {
    id: "cat-eventos",
    name: "Eventos",
    slug: "eventos",
    description: "Demos para wedding weekends, lanzamientos y experiencias donde la atmosfera debe vender antes de la llamada.",
    shortDescription: "Cobertura, deseo y conversion.",
    coverImage: "https://images.unsplash.com/photo-1511578314322-379afb476865?auto=format&fit=crop&w=1200&q=80"
  },
  "ecommerce-venta": {
    id: "cat-ecommerce-venta",
    name: "E-commerce / venta",
    slug: "ecommerce-venta",
    description: "Demos para marcas de producto que necesitan una tienda mas editorial, mas inmersiva y con mejor direccion visual.",
    shortDescription: "E-commerce premium con mas ritmo visual, producto protagonista y compra clara.",
    coverImage: "/demos/serein-minimal-shop-cover.svg"
  },
  [productSalesConfig.categorySlug]: {
    id: productSalesConfig.categoryId,
    name: productSalesConfig.categoryName,
    slug: productSalesConfig.categorySlug,
    description: productSalesConfig.categoryDescription,
    shortDescription: productSalesConfig.categoryShortDescription,
    coverImage: productSalesConfig.coverImage
  },
  abogado: {
    id: "cat-abogado",
    name: "Abogado",
    slug: "abogado",
    description: "Despachos con tono premium, seriedad visual y estructura de especialidades.",
    shortDescription: "Autoridad y sobriedad.",
    coverImage: "https://images.unsplash.com/photo-1589829545856-d10d557cf95f?auto=format&fit=crop&w=1200&q=80"
  },
  veterinaria: {
    id: "cat-veterinaria",
    name: "Veterinaria",
    slug: "veterinaria",
    description: "Demos para clinicas veterinarias con agenda, pacientes, operativa diaria y una direccion de producto mas premium.",
    shortDescription: "CRM clinico, agenda y operaciones.",
    coverImage: "https://images.unsplash.com/photo-1516734212186-a967f81ad0d7?auto=format&fit=crop&w=1200&q=80"
  },
  "editorial-platforms": {
    id: "cat-editorial-platforms",
    name: "Plataformas editoriales",
    slug: "editorial-platforms",
    description: "Demos para bibliotecas curadas, clubes de lectura y productos culturales donde el criterio editorial guia la exploracion.",
    shortDescription: "Curacion, lectura y descubrimiento.",
    coverImage: "https://images.unsplash.com/photo-1507842217343-583bb7270b66?auto=format&fit=crop&w=1200&q=80"
  },
  "fabricacion-industrial": {
    id: "cat-fabricacion-industrial",
    name: "Fabricación industrial",
    slug: "fabricacion-industrial",
    description: "Demos corporativas para plantas y fabricantes que necesitan vender capacidad, infraestructura y confianza operativa.",
    shortDescription: "Capacidad industrial, proceso y solvencia.",
    coverImage: "/demos/industrial-manufacturing-plant-cover.svg"
  },
  "software-automatizacion": {
    id: "cat-saas-automation",
    name: "Software y automatización",
    slug: "software-automatizacion",
    description: "Demos SaaS para software de automatización, IA aplicada al negocio y equipos que necesitan claridad de producto con conversion B2B.",
    shortDescription: "Producto claro, flujos visibles y conversion.",
    coverImage: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&w=1600&q=80"
  }
};

function getCategoryMeta(categorySlug: string) {
  const sourceKey = getCatalogSectorAliases(categorySlug).find((slug) => slug in specialCatalogCategoryMap) ?? categorySlug;
  const source =
    specialCatalogCategoryMap[sourceKey] ?? {
      id: `cat-${categorySlug}`,
      name: categorySlug,
      slug: categorySlug,
      description: "Categoria especial del catalogo.",
      shortDescription: "Showcase especial.",
      coverImage: "/logo.png"
    };

  return applyCatalogSectorTaxonomy(source);
}

function toCatalogModelRecord(demo: CatalogSpecialDemoDefinition) {
  const category = getCategoryMeta(demo.categorySlug);

  return {
    id: demo.model.id,
    categoryId: demo.categoryId,
    name: demo.model.name,
    slug: demo.model.slug,
    subtitle: demo.model.subtitle,
    description: demo.model.description,
    visualStyle: demo.model.visualStyle,
    thumbnailImage: demo.model.thumbnailImage,
    coverImage: demo.model.coverImage,
    features: [...demo.model.features],
    ctaLabel: demo.model.ctaLabel,
    demoPage: { slug: demo.slug },
    category: { name: category.name, slug: category.slug }
  };
}

function toDemoPageAdminRecord(demo: CatalogSpecialDemoDefinition) {
  const category = getCategoryMeta(demo.categorySlug);
  const adminMeta =
    demo.kind === "immersive-membership-event"
      ? {
          interactionProfile: "immersive",
          ctaMode: "membership",
          navigationMode: "catalog-custom",
          theme: "custom-ashen-order"
        }
      : demo.kind === "barber-dynamic-frame"
      ? {
          interactionProfile: "immersive",
          ctaMode: "booking",
          navigationMode: "catalog-custom",
          theme: "custom-barber-monarch"
        }
      : demo.kind === "barber-premium-editorial"
      ? {
          interactionProfile: "immersive",
          ctaMode: "booking",
          navigationMode: "catalog-custom",
          theme: "custom-barber-obsidian"
        }
      : demo.kind === "barber-booking-premium"
      ? {
          interactionProfile: "immersive",
          ctaMode: "booking",
          navigationMode: "catalog-custom",
          theme: "custom-barber-atelier-norte"
        }
      : demo.kind === "sushi-buffet"
      ? {
          interactionProfile: "guided",
          ctaMode: "reservation",
          navigationMode: "catalog-custom",
          theme: "custom-sushi-buffet"
        }
      : demo.kind === "burger-restaurant"
        ? {
            interactionProfile: "immersive",
            ctaMode: "order",
            navigationMode: "catalog-custom",
            theme: "custom-burger"
          }
        : demo.kind === "dental-clinic-premium"
          ? {
              interactionProfile: "immersive",
              ctaMode: "appointment",
              navigationMode: "catalog-custom",
              theme: "custom-dental"
            }
        : demo.kind === "premium-lawyer"
          ? {
              interactionProfile: "immersive",
              ctaMode: "consultation",
              navigationMode: "catalog-custom",
              theme: "custom-premium-lawyer"
            }
        : demo.kind === "luxury-editorial-ecommerce"
          ? {
              interactionProfile: "immersive",
              ctaMode: "shop",
              navigationMode: "catalog-custom",
              theme: "custom-luxury-editorial-ecommerce"
            }
        : demo.kind === "travel-photo-editorial"
          ? {
              interactionProfile: "immersive",
              ctaMode: "booking",
              navigationMode: "catalog-custom",
              theme: "custom-travel-photo"
            }
        : demo.kind === "minimal-shop-ecommerce"
          ? {
              interactionProfile: "immersive",
              ctaMode: "shop",
              navigationMode: "catalog-custom",
              theme: "custom-minimal-shop"
            }
        : demo.kind === "tote-bag-store"
          ? {
              interactionProfile: "immersive",
              ctaMode: "shop",
              navigationMode: "catalog-custom",
              theme: "custom-tote-bag-store"
            }
        : demo.kind === "shopify-premium-ecommerce"
          ? {
              interactionProfile: "immersive",
              ctaMode: "shop",
              navigationMode: "catalog-custom",
              theme: "custom-shopify-premium-ecommerce"
            }
        : demo.kind === "design-store-ecommerce"
          ? {
              interactionProfile: "immersive",
              ctaMode: "shop",
              navigationMode: "catalog-custom",
              theme: "custom-design-store-ecommerce"
            }
        : demo.kind === "architectural-ecommerce-premium"
          ? {
              interactionProfile: "immersive",
              ctaMode: "shop",
              navigationMode: "catalog-custom",
              theme: "custom-architectural-ecommerce"
            }
        : demo.kind === "gym-fitness"
          ? {
              interactionProfile: "immersive",
              ctaMode: "membership",
              navigationMode: "catalog-custom",
              theme: "custom-gym-fitness"
            }
        : demo.kind === "vet-clinic-crm"
          ? {
              interactionProfile: "immersive",
              ctaMode: "consultation",
              navigationMode: "catalog-custom",
              theme: "custom-vet-clinic-crm"
            }
        : demo.kind === "retro-bakery"
          ? {
              interactionProfile: "immersive",
              ctaMode: "order",
              navigationMode: "catalog-custom",
              theme: "custom-retro-bakery"
            }
        : demo.kind === "curated-library-editorial"
          ? {
              interactionProfile: "immersive",
              ctaMode: "consultation",
              navigationMode: "catalog-custom",
              theme: "custom-curated-library"
            }
        : demo.kind === "futuristic-nightclub"
          ? {
              interactionProfile: "immersive",
              ctaMode: "booking",
              navigationMode: "catalog-custom",
              theme: "custom-futuristic-nightclub"
            }
        : demo.kind === "hospitality-nightlife"
          ? {
              interactionProfile: "immersive",
              ctaMode: "booking",
              navigationMode: "catalog-custom",
              theme: "custom-hospitality-nightlife"
            }
        : demo.kind === "boutique-hotel"
          ? {
              interactionProfile: "immersive",
              ctaMode: "booking",
              navigationMode: "catalog-custom",
              theme: "custom-boutique-hotel"
            }
        : demo.kind === "industrial-manufacturing"
          ? {
              interactionProfile: "immersive",
              ctaMode: "consultation",
              navigationMode: "catalog-custom",
              theme: "custom-industrial-manufacturing"
            }
        : demo.kind === "real-estate-premium"
          ? {
              interactionProfile: "immersive",
              ctaMode: "viewing",
              navigationMode: "catalog-custom",
              theme: "custom-real-estate-premium"
            }
        : demo.kind === "saas-automation-platform"
          ? {
              interactionProfile: "immersive",
              ctaMode: "demo-or-trial",
              navigationMode: "catalog-custom",
              theme: "custom-saas-automation"
            }
        : {
            interactionProfile: "immersive",
            ctaMode: "shop",
            navigationMode: "catalog-custom",
            theme: "custom-product-sales"
          };

  return {
    id: demo.identifier,
    modelId: demo.model.id,
    title: demo.demoTitle,
    slug: demo.slug,
    businessName: demo.pageMeta.businessName,
    sector: demo.pageMeta.sector,
    styleVariant: demo.pageMeta.styleVariant,
    layoutArchetype: "custom",
    interactionProfile: adminMeta.interactionProfile,
    ctaMode: adminMeta.ctaMode,
    navigationMode: adminMeta.navigationMode,
    tagline: demo.pageMeta.tagline,
    intro: demo.pageMeta.intro,
    heroImage: demo.pageMeta.heroImage,
    theme: adminMeta.theme,
    sections: [],
    primaryCta: demo.pageMeta.primaryCta,
    secondaryCta: demo.pageMeta.secondaryCta,
    model: {
      id: demo.model.id,
      name: demo.model.name,
      category: {
        name: category.name,
        slug: category.slug
      }
    }
  };
}

export function getCatalogSpecialDemoBySlug(slug: string) {
  return specialCatalogDemos.find((demo) => demo.slug === slug) ?? null;
}

export function getAllCatalogSpecialDemos() {
  return [...specialCatalogDemos];
}

export function getSpecialCatalogCategoryBySlug(slug: string) {
  const aliases = new Set(getCatalogSectorAliases(slug));

  if (!specialCatalogDemos.some((demo) => aliases.has(resolveCatalogSectorSlug(demo.categorySlug) ?? demo.categorySlug))) {
    return null;
  }

  return getCategoryMeta(slug);
}

export function getSpecialCatalogModelsForCategory(categorySlug: string) {
  const aliases = new Set(getCatalogSectorAliases(categorySlug));

  return specialCatalogDemos
    .filter((demo) => aliases.has(resolveCatalogSectorSlug(demo.categorySlug) ?? demo.categorySlug))
    .map(toCatalogModelRecord);
}

export function getSpecialCatalogModelCount(categorySlug: string) {
  const aliases = new Set(getCatalogSectorAliases(categorySlug));
  return specialCatalogDemos.filter((demo) => aliases.has(resolveCatalogSectorSlug(demo.categorySlug) ?? demo.categorySlug)).length;
}

export function mergeSpecialCatalogModels<T extends { slug: string; models: Array<{ slug: string }> }>(category: T) {
  const specialModels = getSpecialCatalogModelsForCategory(category.slug).filter(
    (specialModel) => !category.models.some((model) => model.slug === specialModel.slug)
  );

  if (specialModels.length === 0) {
    return category;
  }

  return {
    ...category,
    models: [...specialModels, ...category.models]
  };
}

export function mergeSpecialCatalogCategoryCounts<
  T extends {
    slug: string;
    _count?: { models: number };
    models?: Array<{ slug: string }>;
    id?: string;
    name?: string;
    description?: string;
    shortDescription?: string | null;
    coverImage?: string;
  }
>(categories: T[]) {
  const normalizedCategories = mergeCatalogSectorRecords(
    categories.map((category) => ({
      ...category,
      models: category.models?.map((model) => ({ ...model }))
    })) as Array<{
      slug: string;
      _count?: { models: number };
      models?: Array<{ slug: string }>;
      id?: string;
      name?: string;
      description?: string;
      shortDescription?: string | null;
      coverImage?: string;
    }>
  ) as T[];

  const merged = normalizedCategories.map((category) => {
    const specialModels = getSpecialCatalogModelsForCategory(category.slug);
    const delta = specialModels.filter(
      (specialModel) => !category.models?.some((model) => model.slug === specialModel.slug)
    ).length;

    if (!delta) {
      return category;
    }

    return {
      ...category,
      _count: {
        models: (category._count?.models ?? 0) + delta
      }
    };
  });

  const specialCategorySlugs = Array.from(
    new Set(Object.keys(specialCatalogCategoryMap).map((categorySlug) => resolveCatalogSectorSlug(categorySlug) ?? categorySlug))
  );

  for (const categorySlug of specialCategorySlugs) {
    if (merged.some((category) => category.slug === categorySlug)) {
      continue;
    }

    const specialCategory = getCategoryMeta(categorySlug);
    const specialModels = getSpecialCatalogModelsForCategory(categorySlug);

    if (!specialModels.length) {
      continue;
    }

    merged.unshift({
      ...specialCategory,
      _count: {
        models: specialModels.length
      },
      models: specialModels.map((model) => ({ slug: model.slug }))
    } as T);
  }

  return merged;
}

export function mergeSpecialAdminCatalogData<
  T extends {
    catalogCategories?: Array<{ slug: string; _count?: { models: number }; models?: Array<{ slug: string }> }>;
    catalogModels: Array<{ slug: string }>;
    demoPages: Array<{ slug: string }>;
  }
>(data: T) {
  const catalogCategories = data.catalogCategories ? mergeSpecialCatalogCategoryCounts(data.catalogCategories) : undefined;
  const catalogModels = [...data.catalogModels];
  const demoPages = [...data.demoPages];

  for (const demo of specialCatalogDemos) {
    if (!catalogModels.some((model) => model.slug === demo.model.slug)) {
      catalogModels.unshift(toCatalogModelRecord(demo));
    }

    if (!demoPages.some((page) => page.slug === demo.slug)) {
      demoPages.unshift(toDemoPageAdminRecord(demo));
    }
  }

  return {
    ...data,
    ...(catalogCategories ? { catalogCategories } : {}),
    catalogModels,
    demoPages
  };
}
