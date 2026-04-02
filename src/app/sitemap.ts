import type { MetadataRoute } from "next";

import { locales } from "@/lib/i18n/config";
import { getLocalizedPublicPath } from "@/lib/i18n/routes";
import { getCatalogCategories, getDemoPageEntries } from "@/lib/data/queries";
import { getServiceTypeDemoEntries } from "@/lib/demo/service-type-demos";
import { absoluteUrl, mainPublicStaticRoutes } from "@/lib/marketing/metadata";
import { getCatalogSectorHref } from "@/lib/seo/catalog-taxonomy";
import { buildCanonicalDemoPath } from "@/lib/seo/demo-routes";

function resolveLastModified(value: unknown) {
  return value instanceof Date ? value : new Date();
}

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const serviceTypeDemoEntries = getServiceTypeDemoEntries();
  const [categories, demoPages] = await Promise.all([getCatalogCategories(), getDemoPageEntries()]);

  const staticEntries: MetadataRoute.Sitemap = mainPublicStaticRoutes.flatMap((route) =>
    locales.map((locale) => ({
      url: absoluteUrl(getLocalizedPublicPath(route.path, locale)),
      lastModified: new Date(),
      changeFrequency: route.changeFrequency,
      priority: route.priority
    }))
  );

  const categoryEntries: MetadataRoute.Sitemap = categories.flatMap((category) =>
    locales.map((locale) => ({
      url: absoluteUrl(getLocalizedPublicPath(getCatalogSectorHref(category.slug), locale)),
      lastModified: resolveLastModified("updatedAt" in category ? category.updatedAt : undefined),
      changeFrequency: "weekly",
      priority: 0.78
    }))
  );

  const mergedDemoPages = [...serviceTypeDemoEntries];

  for (const page of demoPages) {
    if (!mergedDemoPages.some((entry) => entry.slug === page.slug)) {
      mergedDemoPages.push(page);
    }
  }

  const demoEntries: MetadataRoute.Sitemap = mergedDemoPages.flatMap((page) => {
    const pageCategorySlug =
      "model" in page
        ? ((page as { model?: { category?: { slug?: string } } }).model?.category?.slug ?? undefined)
        : undefined;
    const pageSector =
      "sector" in page ? ((page as { sector?: string }).sector ?? undefined) : undefined;
    const internalPath = buildCanonicalDemoPath(page.slug, {
      categorySlug: pageCategorySlug,
      sector: pageSector
    });

    return locales.map((locale) => ({
      url: absoluteUrl(getLocalizedPublicPath(internalPath, locale)),
      lastModified: resolveLastModified(page.updatedAt),
      changeFrequency: "monthly",
      priority: 0.74
    }));
  });

  return [...staticEntries, ...categoryEntries, ...demoEntries];
}
