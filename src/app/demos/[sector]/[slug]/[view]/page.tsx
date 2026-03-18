import { notFound, permanentRedirect } from "next/navigation";

import { LuxuryEditorialEcommerceDemoPage } from "@/components/demo/luxury-editorial-ecommerce-demo/luxury-editorial-ecommerce-demo-page";
import { ShopifyPremiumEcommerceDemoPage } from "@/components/demo/shopify-premium-ecommerce-demo/shopify-premium-ecommerce-demo-page";
import { luxuryEditorialEcommerceDemo } from "@/lib/demo/luxury-editorial-ecommerce-demo";
import { shopifyPremiumEcommerceDemo } from "@/lib/demo/shopify-premium-ecommerce-demo";
import { buildNoIndexMetadata, buildPageMetadata, truncateDescription } from "@/lib/marketing/metadata";
import { buildCanonicalDemoPath, getDemoSeoRouteByPublicRoute } from "@/lib/seo/demo-routes";

type DemoSubviewParams = {
  sector: string;
  slug: string;
  view: string;
};

const validViews = new Set(["collection", "product", "about"]);

const subviewDemos = {
  [luxuryEditorialEcommerceDemo.slug]: luxuryEditorialEcommerceDemo,
  [shopifyPremiumEcommerceDemo.slug]: shopifyPremiumEcommerceDemo
} as const;

function resolveLegacySlug({ sector, slug }: Pick<DemoSubviewParams, "sector" | "slug">) {
  return getDemoSeoRouteByPublicRoute(sector, slug)?.legacySlug ?? slug;
}

function getSubviewTitle(view: string) {
  if (view === "collection") {
    return "Collection";
  }

  if (view === "product") {
    return "Product";
  }

  return "About";
}

function getSubviewDescription(view: string) {
  if (view === "collection") {
    return "Coleccion curada, grid premium y merchandising pensado para una tienda online con recorrido de compra real.";
  }

  if (view === "product") {
    return "Vista de producto premium con galeria dominante, detalles materiales y CTA de compra clara.";
  }

  return "Seccion de marca con storytelling, valores y contexto comercial para elevar el valor percibido.";
}

export async function generateMetadata({
  params
}: {
  params: Promise<DemoSubviewParams>;
}) {
  const resolvedParams = await params;
  const legacySlug = resolveLegacySlug(resolvedParams);
  const subviewDemo = subviewDemos[legacySlug as keyof typeof subviewDemos];

  if (!subviewDemo || !validViews.has(resolvedParams.view)) {
    return buildNoIndexMetadata({
      title: "Demo no disponible",
      description: "La subruta solicitada no está disponible para esta demo.",
      path: `/demos/${resolvedParams.sector}/${resolvedParams.slug}/${resolvedParams.view}`,
      canonicalPath: false
    });
  }

  const canonicalBasePath = buildCanonicalDemoPath(legacySlug, {
    categorySlug: subviewDemo.categorySlug,
    sector: subviewDemo.pageMeta.sector
  });

  return buildPageMetadata({
    title: `${getSubviewTitle(resolvedParams.view)} | ${subviewDemo.pageMeta.businessName}`,
    description: truncateDescription(`${subviewDemo.pageMeta.intro} ${getSubviewDescription(resolvedParams.view)}`),
    path: `${canonicalBasePath}/${resolvedParams.view}`
  });
}

export default async function DemoSubviewPage({
  params
}: {
  params: Promise<DemoSubviewParams>;
}) {
  const resolvedParams = await params;
  const legacySlug = resolveLegacySlug(resolvedParams);
  const subviewDemo = subviewDemos[legacySlug as keyof typeof subviewDemos];

  if (!subviewDemo || !validViews.has(resolvedParams.view)) {
    notFound();
  }

  const canonicalBasePath = buildCanonicalDemoPath(legacySlug, {
    categorySlug: subviewDemo.categorySlug,
    sector: subviewDemo.pageMeta.sector
  });
  const requestedPath = `/demos/${resolvedParams.sector}/${resolvedParams.slug}/${resolvedParams.view}`;
  const canonicalPath = `${canonicalBasePath}/${resolvedParams.view}`;

  if (requestedPath !== canonicalPath) {
    permanentRedirect(canonicalPath);
  }

  if (legacySlug === shopifyPremiumEcommerceDemo.slug) {
    return (
      <ShopifyPremiumEcommerceDemoPage
        basePath={canonicalBasePath}
        demo={shopifyPremiumEcommerceDemo}
        view={resolvedParams.view as "collection" | "product" | "about"}
      />
    );
  }

  return (
    <LuxuryEditorialEcommerceDemoPage
      basePath={canonicalBasePath}
      demo={luxuryEditorialEcommerceDemo}
      view={resolvedParams.view as "collection" | "product" | "about"}
    />
  );
}
