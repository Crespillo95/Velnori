import { barberShopDemo, type BarberDemoDefinition } from "@/lib/demo/barber-demo";
import { burgerRestaurantDemo, type BurgerDemoDefinition } from "@/lib/demo/burger-demo";
import { dentalClinicDemo, type DentalClinicDemoDefinition } from "@/lib/demo/dental-demo";
import { forgeFitnessClubDemo, type GymFitnessDemoDefinition } from "@/lib/demo/gym-fitness-demo";
import { premiumLawyerDemo, type LawyerDemoDefinition } from "@/lib/demo/lawyer-demo";
import { productSalesConfig, productSalesDemo, type ProductSalesDemoDefinition } from "@/lib/demo/product-sales-demo";
import { sushiBuffetDemo, type SushiBuffetDemoDefinition } from "@/lib/demo/sushi-buffet-demo";
import { travelPhotoDemo, type TravelPhotoDemoDefinition } from "@/lib/demo/travel-photo-demo";

type SpecialCatalogCategoryDefinition = {
  id: string;
  name: string;
  slug: string;
  description: string;
  shortDescription: string;
  coverImage: string;
};

export type CatalogSpecialDemoDefinition =
  | BarberDemoDefinition
  | BurgerDemoDefinition
  | DentalClinicDemoDefinition
  | GymFitnessDemoDefinition
  | LawyerDemoDefinition
  | SushiBuffetDemoDefinition
  | ProductSalesDemoDefinition
  | TravelPhotoDemoDefinition;

const specialCatalogDemos = [
  dentalClinicDemo,
  premiumLawyerDemo,
  barberShopDemo,
  productSalesDemo,
  sushiBuffetDemo,
  burgerRestaurantDemo,
  travelPhotoDemo,
  forgeFitnessClubDemo
] as const satisfies readonly CatalogSpecialDemoDefinition[];

const specialCatalogCategoryMap: Record<string, SpecialCatalogCategoryDefinition> = {
  restaurante: {
    id: "cat-restaurante",
    name: "Restaurante",
    slug: "restaurante",
    description: "Modelos pensados para reservas, carta visual, ambiente y venta de experiencia.",
    shortDescription: "Hospitality con atmosfera y conversion.",
    coverImage: "https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?auto=format&fit=crop&w=1200&q=80"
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
  }
};

function getCategoryMeta(categorySlug: string) {
  return (
    specialCatalogCategoryMap[categorySlug] ?? {
      id: `cat-${categorySlug}`,
      name: categorySlug,
      slug: categorySlug,
      description: "Categoria especial del catalogo.",
      shortDescription: "Showcase especial.",
      coverImage: "/logo.png"
    }
  );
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
    demo.kind === "barber-shop"
      ? {
          interactionProfile: "immersive",
          ctaMode: "booking",
          navigationMode: "catalog-custom",
          theme: "custom-barber"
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
        : demo.kind === "travel-photo-editorial"
          ? {
              interactionProfile: "immersive",
              ctaMode: "booking",
              navigationMode: "catalog-custom",
              theme: "custom-travel-photo"
            }
        : demo.kind === "gym-fitness"
          ? {
              interactionProfile: "immersive",
              ctaMode: "membership",
              navigationMode: "catalog-custom",
              theme: "custom-gym-fitness"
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

export function getSpecialCatalogCategoryBySlug(slug: string) {
  if (!specialCatalogDemos.some((demo) => demo.categorySlug === slug)) {
    return null;
  }

  return getCategoryMeta(slug);
}

export function getSpecialCatalogModelsForCategory(categorySlug: string) {
  return specialCatalogDemos
    .filter((demo) => demo.categorySlug === categorySlug)
    .map(toCatalogModelRecord);
}

export function getSpecialCatalogModelCount(categorySlug: string) {
  return specialCatalogDemos.filter((demo) => demo.categorySlug === categorySlug).length;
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
  const merged = categories.map((category) => {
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

  for (const categorySlug of Object.keys(specialCatalogCategoryMap)) {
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
