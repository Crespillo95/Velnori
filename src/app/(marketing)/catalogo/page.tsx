import { notFound } from "next/navigation";

import { CatalogSolutionBrowser } from "@/components/marketing/catalog-solution-browser";
import { FinalCta } from "@/components/marketing/final-cta";
import { getCatalogCategories, getCatalogCategoryBySlug } from "@/lib/data/queries";
import { getRequestLocale } from "@/lib/i18n/request";
import { buildPageMetadata } from "@/lib/marketing/metadata";
import { hasMeaningfulPublicCount } from "@/lib/marketing/public-state";

type CatalogBrowserCategoryData = {
  id: string;
  slug: string;
  name: string;
  description: string;
  shortDescription?: string | null;
  coverImage: string;
  _count?: { models: number };
  models: Array<{
    id: string;
    slug: string;
    name: string;
    subtitle: string;
    description: string;
    visualStyle: string;
    thumbnailImage: string;
    features: string[];
    demoPage?: { slug: string } | null;
  }>;
};

type CatalogCategoryListItem = {
  slug: string;
  _count?: { models: number };
};

export async function generateMetadata() {
  return buildPageMetadata({
    title: {
      es: "Ejemplos de diseño web por sector | Webs premium",
      en: "Web design examples by sector | Premium websites"
    },
    description: {
      es: "Explora webs premium, landing pages y soluciones sectoriales con demos navegables para elegir una dirección visual y comercial antes de pedir propuesta.",
      en: "Explore premium websites, landing pages, and sector-specific solutions with browsable demos before requesting a proposal."
    },
    path: "/catalogo"
  });
}

export default async function CatalogoPage({
  searchParams
}: {
  searchParams?: Promise<Record<string, string | string[] | undefined>>;
}) {
  const locale = await getRequestLocale();
  const resolvedSearchParams = searchParams ? await searchParams : {};
  const categories = await getCatalogCategories(locale);

  if (!categories) {
    notFound();
  }

  const visibleCategories = (categories as CatalogCategoryListItem[]).filter((category) =>
    hasMeaningfulPublicCount(category._count?.models ?? 0)
  );
  const detailedCategories = (
    await Promise.all(visibleCategories.map((category) => getCatalogCategoryBySlug(category.slug, locale)))
  )
    .filter(
      (category) =>
        Boolean(
          category &&
            "name" in category &&
            typeof category.name === "string" &&
            typeof category.description === "string" &&
            typeof category.coverImage === "string" &&
            Array.isArray(category.models) &&
            hasMeaningfulPublicCount(category.models.length)
        )
    )
    .map((category) => category as unknown as CatalogBrowserCategoryData);

  const filterParam = resolvedSearchParams.filter;
  const requestedFilter = Array.isArray(filterParam) ? filterParam[0] : filterParam;
  const availableFilterKeys = new Set(
    detailedCategories.map((category) => (category.slug === "tiendas-online" ? "commerce" : category.slug))
  );
  const activeFilter = requestedFilter && availableFilterKeys.has(requestedFilter) ? requestedFilter : null;
  const filteredCategories = activeFilter
    ? detailedCategories.filter((category) =>
        activeFilter === "commerce" ? category.slug === "tiendas-online" : category.slug === activeFilter
      )
    : detailedCategories;

  if (!filteredCategories.length) {
    notFound();
  }

  return (
    <>
      <CatalogSolutionBrowser activeCategoryKey={activeFilter ?? "all"} categories={detailedCategories} />
      <FinalCta />
    </>
  );
}
