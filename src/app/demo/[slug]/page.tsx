import { notFound, permanentRedirect } from "next/navigation";

import { getDemoPageBySlug } from "@/lib/data/queries";
import { getCatalogSpecialDemoBySlug } from "@/lib/demo/catalog-special-demos";
import { getLocalServicesPremiumDemoBySlug } from "@/lib/demo/local-services-premium-demos";
import { getReformShowcaseDemoBySlug } from "@/lib/demo/reform-showcase-demos";
import { getServiceTypeDemoBySlug } from "@/lib/demo/service-type-demos";
import { buildNoIndexMetadata } from "@/lib/marketing/metadata";
import { buildCanonicalDemoPath, type DemoRouteFallback } from "@/lib/seo/demo-routes";

type SearchParams = Record<string, string | string[] | undefined>;

function withSearchParams(path: string, searchParams: SearchParams) {
  const params = new URLSearchParams();

  for (const [key, value] of Object.entries(searchParams)) {
    if (Array.isArray(value)) {
      for (const item of value) {
        params.append(key, item);
      }

      continue;
    }

    if (typeof value === "string") {
      params.set(key, value);
    }
  }

  const query = params.toString();
  return query ? `${path}?${query}` : path;
}

function resolveCanonicalPath(slug: string, fallback?: DemoRouteFallback) {
  return buildCanonicalDemoPath(slug, fallback);
}

export async function generateMetadata({
  params
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;

  return buildNoIndexMetadata({
    title: "Redireccionando demo",
    description: "La demo solicitada se ha movido a su URL canónica SEO.",
    path: `/demo/${slug}`,
    canonicalPath: false
  });
}

export default async function LegacyDemoSlugPage({
  params,
  searchParams
}: {
  params: Promise<{ slug: string }>;
  searchParams: Promise<SearchParams>;
}) {
  const { slug } = await params;
  const resolvedSearchParams = await searchParams;

  const reformDemo = getReformShowcaseDemoBySlug(slug);

  if (reformDemo) {
    permanentRedirect(
      withSearchParams(
        resolveCanonicalPath(slug, {
          categorySlug: reformDemo.categorySlug,
          sector: reformDemo.pageMeta.sector
        }),
        resolvedSearchParams
      )
    );
  }

  const localServiceDemo = getLocalServicesPremiumDemoBySlug(slug);

  if (localServiceDemo) {
    permanentRedirect(
      withSearchParams(
        resolveCanonicalPath(slug, {
          categorySlug: localServiceDemo.categorySlug,
          sector: localServiceDemo.pageMeta.sector
        }),
        resolvedSearchParams
      )
    );
  }

  const serviceDemo = getServiceTypeDemoBySlug(slug);

  if (serviceDemo) {
    permanentRedirect(
      withSearchParams(
        resolveCanonicalPath(slug, {
          sector: serviceDemo.sector
        }),
        resolvedSearchParams
      )
    );
  }

  const specialDemo = getCatalogSpecialDemoBySlug(slug);

  if (specialDemo) {
    permanentRedirect(
      withSearchParams(
        resolveCanonicalPath(slug, {
          categorySlug: specialDemo.categorySlug,
          sector: specialDemo.pageMeta.sector
        }),
        resolvedSearchParams
      )
    );
  }

  const demo = await getDemoPageBySlug(slug);

  if (!demo || !("slug" in demo)) {
    notFound();
  }

  permanentRedirect(
    withSearchParams(
      resolveCanonicalPath(demo.slug, {
        categorySlug: demo.model?.category?.slug,
        sector: demo.sector
      }),
      resolvedSearchParams
    )
  );
}
