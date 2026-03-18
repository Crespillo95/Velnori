import { notFound } from "next/navigation";

import { CatalogSolutionBrowser } from "@/components/marketing/catalog-solution-browser";
import { FinalCta } from "@/components/marketing/final-cta";
import { getCatalogCategories, getCatalogCategoryBySlug } from "@/lib/data/queries";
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

export const metadata = buildPageMetadata({
  title: "Catálogo de páginas web por sector",
  description:
    "Explora el catálogo de Velnori-Web por sector, revisa modelos y entra en demos aisladas para elegir la dirección visual más útil para tu negocio.",
  path: "/catalogo"
});

export default async function CatalogoPage({
  searchParams
}: {
  searchParams?: Promise<Record<string, string | string[] | undefined>>;
}) {
  const resolvedSearchParams = searchParams ? await searchParams : {};
  const categories = await getCatalogCategories();

  if (!categories) {
    notFound();
  }

  const visibleCategories = (categories as CatalogCategoryListItem[]).filter((category) =>
    hasMeaningfulPublicCount(category._count?.models ?? 0)
  );
  const detailedCategories = (
    await Promise.all(visibleCategories.map((category) => getCatalogCategoryBySlug(category.slug)))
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
