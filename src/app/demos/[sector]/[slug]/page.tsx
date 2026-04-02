import { notFound, permanentRedirect } from "next/navigation";

import { getAvailableSlots } from "@/lib/calendar";
import { AtelierNorteBarberDemoPage } from "@/components/demo/atelier-norte-barber-demo/atelier-norte-barber-demo-page";
import { BoutiqueHotelDemoPage } from "@/components/demo/boutique-hotel-demo/boutique-hotel-demo-page";
import { BurgerDemoPage } from "@/components/demo/burger-demo/burger-demo-page";
import { CuratedLibraryDemoPage } from "@/components/demo/curated-library-demo/curated-library-demo-page";
import { DentalDemoPage } from "@/components/demo/dental-demo/dental-demo-page";
import { AgenticAiWaitlistDemoPage } from "@/components/demo/agentic-ai-waitlist-demo/agentic-ai-waitlist-demo-page";
import { AshenOrderDemoPage } from "@/components/demo/ashen-order-demo/ashen-order-demo-page";
import { DesignStoreDemoPage } from "@/components/demo/design-store-demo/design-store-demo-page";
import { FuturisticNightclubDemoPage } from "@/components/demo/futuristic-nightclub-demo/futuristic-nightclub-demo-page";
import { GymFitnessDemoPage } from "@/components/demo/gym-fitness-demo/gym-fitness-demo-page";
import { HospitalityNightlifeDemoPage } from "@/components/demo/hospitality-nightlife-demo/hospitality-nightlife-demo-page";
import { IndustrialManufacturingDemoPage } from "@/components/demo/industrial-manufacturing-demo/industrial-manufacturing-demo-page";
import { LawyerDemoPage } from "@/components/demo/lawyer-demo/lawyer-demo-page";
import { LocalServicesPremiumDemoPage } from "@/components/demo/local-services-premium-demo/local-services-premium-demo-page";
import { LuxuryEditorialEcommerceDemoPage } from "@/components/demo/luxury-editorial-ecommerce-demo/luxury-editorial-ecommerce-demo-page";
import { MinimalShopDemoPage } from "@/components/demo/minimal-shop-demo/minimal-shop-demo-page";
import { MonarchBarberDemoPage } from "@/components/demo/monarch-barber-demo/monarch-barber-demo-page";
import { ObsidianBarberDemoPage } from "@/components/demo/obsidian-barber-demo/obsidian-barber-demo-page";
import { PremiumArchitecturalEcommerceDemoPage } from "@/components/demo/premium-architectural-ecommerce-demo/premium-architectural-ecommerce-demo-page";
import { PremiumCaptureLandingDemoPage } from "@/components/demo/premium-capture-landing-demo/premium-capture-landing-demo-page";
import { PremiumCorporateDemoPage } from "@/components/demo/premium-corporate-demo/premium-corporate-demo-page";
import { PremiumEventLandingDemoPage } from "@/components/demo/premium-event-landing-demo/premium-event-landing-demo-page";
import { PremiumInteriorArchitectureDemoPage } from "@/components/demo/premium-interior-architecture-demo/premium-interior-architecture-demo-page";
import { PremiumPersonalBrandDemoPage } from "@/components/demo/premium-personal-brand-demo/premium-personal-brand-demo-page";
import { PremiumPortfolioDemoPage } from "@/components/demo/premium-portfolio-demo/premium-portfolio-demo-page";
import { PremiumRestaurantDemoPage } from "@/components/demo/premium-restaurant-demo/premium-restaurant-demo-page";
import { PremiumWebEvolutionDemoPage } from "@/components/demo/premium-web-evolution-demo/premium-web-evolution-demo-page";
import { ProductSalesDemoPage } from "@/components/demo/product-sales-demo/product-sales-demo-page";
import { RealEstateDemoPage } from "@/components/demo/real-estate-demo/real-estate-demo-page";
import { ReformShowcaseDemoPage } from "@/components/demo/reform-showcase-demo/reform-showcase-demo-page";
import { RetroBakeryDemoPage } from "@/components/demo/retro-bakery-demo/retro-bakery-demo-page";
import { SaaSAutomationDemoPage } from "@/components/demo/saas-automation-demo/saas-automation-demo-page";
import { ShopifyPremiumEcommerceDemoPage } from "@/components/demo/shopify-premium-ecommerce-demo/shopify-premium-ecommerce-demo-page";
import { SushiBuffetDemoPage } from "@/components/demo/sushi-buffet-demo/sushi-buffet-demo-page";
import { TravelPhotoDemoPage } from "@/components/demo/travel-photo-demo/travel-photo-demo-page";
import { ToteBagStoreDemoPage } from "@/components/demo/tote-bag-store-demo/tote-bag-store-demo-page";
import { VetClinicCrmDemoPage } from "@/components/demo/vet-clinic-crm-demo/vet-clinic-crm-demo-page";
import { DemoPageView } from "@/components/marketing/demo-page-view";
import { getDemoPageBySlug } from "@/lib/data/queries";
import { agenticAiWaitlistDemo } from "@/lib/demo/agentic-ai-waitlist-demo";
import { ashenOrderDemo } from "@/lib/demo/ashen-order-demo";
import { boutiqueHotelDemo } from "@/lib/demo/boutique-hotel-demo";
import { getCatalogSpecialDemoBySlug } from "@/lib/demo/catalog-special-demos";
import { dentalClinicDemo } from "@/lib/demo/dental-demo";
import { industrialManufacturingDemo } from "@/lib/demo/industrial-manufacturing-demo";
import {
  getPremiumLawyerDemo,
  getPremiumLawyerDemoMetadata,
  premiumLawyerDemo
} from "@/lib/demo/lawyer-demo";
import { getLocalServicesPremiumDemoBySlug } from "@/lib/demo/local-services-premium-demos";
import { luxuryEditorialEcommerceDemo } from "@/lib/demo/luxury-editorial-ecommerce-demo";
import { premiumCaptureLandingDemo } from "@/lib/demo/premium-capture-landing-demo";
import { premiumCorporateDemo } from "@/lib/demo/premium-corporate-demo";
import { premiumEcommerceVisualDemo } from "@/lib/demo/premium-ecommerce-visual-demo";
import { premiumEventLandingDemo } from "@/lib/demo/premium-event-landing-demo";
import { premiumInteriorArchitectureDemo } from "@/lib/demo/premium-interior-architecture-demo";
import { premiumPersonalBrandDemo } from "@/lib/demo/premium-personal-brand-demo";
import { premiumPortfolioDemo } from "@/lib/demo/premium-portfolio-demo";
import { getPremiumRestaurantDemo, premiumRestaurantDemo } from "@/lib/demo/premium-restaurant-demo";
import { getReformShowcaseDemoBySlug } from "@/lib/demo/reform-showcase-demos";
import { saasAutomationDemo } from "@/lib/demo/saas-automation-demo";
import { premiumWebEvolutionDemo } from "@/lib/demo/premium-web-evolution-demo";
import { getServiceTypeDemoBySlug } from "@/lib/demo/service-type-demos";
import { getGymFitnessDemoSeo } from "@/lib/demo/gym-fitness-demo-content";
import { vetClinicCrmDemo } from "@/lib/demo/vet-clinic-crm-demo";
import { buildNoIndexMetadata, buildPageMetadata, truncateDescription } from "@/lib/marketing/metadata";
import { getRequestLocale } from "@/lib/i18n/request";
import { localizeDemoContent, localizeDemoString } from "@/lib/i18n/demo-translations";
import {
  buildCanonicalDemoPath,
  getCanonicalDemoBackHref,
  getCanonicalDemoSectorLabel,
  getCanonicalDemoTitle,
  getDemoSeoRouteByPublicRoute,
  type DemoRouteFallback
} from "@/lib/seo/demo-routes";

type DemoParams = {
  sector: string;
  slug: string;
};

type SearchParams = Record<string, string | string[] | undefined>;

function getFirstSearchParam(value: string | string[] | undefined) {
  if (Array.isArray(value)) {
    return value[0];
  }

  return value;
}

function buildCatalogReturnHref(searchParams: SearchParams | undefined, fallbackBackHref: string) {
  const requestedFilter = getFirstSearchParam(searchParams?.filter);

  if (!requestedFilter) {
    return fallbackBackHref;
  }

  return `/catalogo?filter=${encodeURIComponent(requestedFilter)}#filters`;
}

async function buildDemoMetadata(
  legacySlug: string,
  title: string,
  businessName: string | null | undefined,
  description: string,
  fallback?: DemoRouteFallback
) {
  const locale = await getRequestLocale();
  return buildPageMetadata({
    title: getCanonicalDemoTitle(
      legacySlug,
      localizeDemoString(title, locale),
      typeof businessName === "string" ? localizeDemoString(businessName, locale) : businessName
    ),
    description: truncateDescription(localizeDemoString(description, locale)),
    path: buildCanonicalDemoPath(legacySlug, fallback)
  });
}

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

function decorateDemo<T extends { backHref?: string; backLabel?: string; sector?: string; pageMeta?: { sector?: string } }>(
  demo: T,
  legacySlug: string,
  fallback?: DemoRouteFallback,
  searchParams?: SearchParams
) {
  const sectorLabel = getCanonicalDemoSectorLabel(legacySlug, fallback);
  const defaultBackHref = getCanonicalDemoBackHref(legacySlug, fallback);
  const backHref = buildCatalogReturnHref(searchParams, defaultBackHref);
  const backLabel =
    backHref.startsWith("/catalogo?filter=")
      ? "Volver al catalogo"
      : defaultBackHref === "/catalogo"
        ? "Volver al catalogo"
        : `Volver a ${sectorLabel.toLowerCase()}`;

  return {
    ...demo,
    backHref,
    backLabel,
    ...(demo.pageMeta
      ? {
          pageMeta: {
            ...demo.pageMeta,
            sector: sectorLabel
          }
        }
      : {}),
    ...(typeof demo.sector === "string"
      ? {
          sector: sectorLabel
        }
      : {})
  } as T;
}

function withCatalogReturnContext<T extends { backHref?: string; backLabel?: string }>(demo: T, searchParams: SearchParams) {
  return {
    ...demo,
    backHref: buildCatalogReturnHref(searchParams, demo.backHref ?? "/catalogo"),
    backLabel: "Volver al catalogo"
  } as T;
}

function resolveLegacySlug({ sector, slug }: DemoParams) {
  return getDemoSeoRouteByPublicRoute(sector, slug)?.legacySlug ?? slug;
}

export async function generateMetadata({
  params
}: {
  params: Promise<DemoParams>;
}) {
  const resolvedParams = await params;
  const legacySlug = resolveLegacySlug(resolvedParams);

  if (legacySlug === premiumPersonalBrandDemo.slug) {
    return buildDemoMetadata(
      legacySlug,
      premiumPersonalBrandDemo.demoTitle,
      premiumPersonalBrandDemo.pageMeta.businessName,
      `${premiumPersonalBrandDemo.pageMeta.intro} Demo premium para revisar una web de marca personal con autoridad, claridad y conversion elegante.`
    );
  }

  if (legacySlug === premiumEcommerceVisualDemo.slug) {
    return buildDemoMetadata(
      legacySlug,
      premiumEcommerceVisualDemo.demoTitle,
      premiumEcommerceVisualDemo.pageMeta.businessName,
      `${premiumEcommerceVisualDemo.pageMeta.intro} Demo premium para revisar un ecommerce visual con storytelling de producto y conversion refinada.`,
      {
        categorySlug: premiumEcommerceVisualDemo.categorySlug,
        sector: premiumEcommerceVisualDemo.pageMeta.sector
      }
    );
  }

  if (legacySlug === luxuryEditorialEcommerceDemo.slug) {
    return buildDemoMetadata(
      legacySlug,
      luxuryEditorialEcommerceDemo.demoTitle,
      luxuryEditorialEcommerceDemo.pageMeta.businessName,
      `${luxuryEditorialEcommerceDemo.pageMeta.intro} Demo premium para revisar un ecommerce luxury editorial con hero cinematica, coleccion curada y producto de alta gama.`,
      {
        categorySlug: luxuryEditorialEcommerceDemo.categorySlug,
        sector: luxuryEditorialEcommerceDemo.pageMeta.sector
      }
    );
  }

  if (legacySlug === premiumEventLandingDemo.slug) {
    return buildDemoMetadata(
      legacySlug,
      premiumEventLandingDemo.demoTitle,
      premiumEventLandingDemo.pageMeta.businessName,
      `${premiumEventLandingDemo.pageMeta.intro} Demo premium para revisar una web de eventos con atmosfera, agenda clara y registro visible.`,
      {
        categorySlug: premiumEventLandingDemo.categorySlug,
        sector: premiumEventLandingDemo.pageMeta.sector
      }
    );
  }

  if (legacySlug === ashenOrderDemo.slug) {
    return buildDemoMetadata(
      legacySlug,
      ashenOrderDemo.demoTitle,
      ashenOrderDemo.pageMeta.businessName,
      `${ashenOrderDemo.pageMeta.intro} Demo premium para revisar una landing inmersiva con hero heráldico, worldbuilding y CTA integrado.`,
      {
        categorySlug: ashenOrderDemo.categorySlug,
        sector: ashenOrderDemo.pageMeta.sector
      }
    );
  }

  if (legacySlug === premiumRestaurantDemo.slug) {
    const restaurantDemoEs = getPremiumRestaurantDemo("es");
    const restaurantDemoEn = getPremiumRestaurantDemo("en");

    return buildPageMetadata({
      title: {
        es: getCanonicalDemoTitle(
          legacySlug,
          restaurantDemoEs.demoTitle,
          restaurantDemoEs.pageMeta.businessName,
          "es"
        ),
        en: getCanonicalDemoTitle(
          legacySlug,
          restaurantDemoEn.demoTitle,
          restaurantDemoEn.pageMeta.businessName,
          "en"
        )
      },
      description: {
        es: truncateDescription(restaurantDemoEs.demoDescription),
        en: truncateDescription(restaurantDemoEn.demoDescription)
      },
      path: buildCanonicalDemoPath(legacySlug, {
        categorySlug: premiumRestaurantDemo.categorySlug,
        sector: premiumRestaurantDemo.pageMeta.sector
      })
    });
  }

  if (legacySlug === premiumWebEvolutionDemo.slug) {
    return buildDemoMetadata(
      legacySlug,
      premiumWebEvolutionDemo.demoTitle,
      premiumWebEvolutionDemo.pageMeta.businessName,
      `${premiumWebEvolutionDemo.pageMeta.intro} Demo premium para revisar una linea de mantenimiento y evolucion web con soporte continuo y mejoras iterativas.`
    );
  }

  if (legacySlug === premiumInteriorArchitectureDemo.slug) {
    return buildDemoMetadata(
      legacySlug,
      premiumInteriorArchitectureDemo.demoTitle,
      premiumInteriorArchitectureDemo.pageMeta.businessName,
      `${premiumInteriorArchitectureDemo.pageMeta.intro} Demo premium para revisar una web de interiorismo y arquitectura con ritmo editorial y portfolio cuidado.`
    );
  }

  if (legacySlug === premiumPortfolioDemo.slug) {
    return buildDemoMetadata(
      legacySlug,
      premiumPortfolioDemo.demoTitle,
      premiumPortfolioDemo.pageMeta.businessName,
      `${premiumPortfolioDemo.pageMeta.intro} Demo premium para revisar un portfolio visual con composicion editorial e imagen protagonista.`
    );
  }

  if (legacySlug === premiumCaptureLandingDemo.slug) {
    return buildDemoMetadata(
      legacySlug,
      premiumCaptureLandingDemo.demoTitle,
      premiumCaptureLandingDemo.pageMeta.businessName,
      `${premiumCaptureLandingDemo.pageMeta.intro} Demo premium para revisar una landing de captacion con mas ritmo, proof temprano y CTA visible.`
    );
  }

  if (legacySlug === agenticAiWaitlistDemo.slug) {
    return buildDemoMetadata(
      legacySlug,
      agenticAiWaitlistDemo.demoTitle,
      agenticAiWaitlistDemo.pageMeta.businessName,
      `${agenticAiWaitlistDemo.pageMeta.intro} Demo premium para revisar una landing futurista de Agentic AI con glitch, sistema de producto y conversion clara a waitlist.`
    );
  }

  if (legacySlug === premiumCorporateDemo.slug) {
    return buildDemoMetadata(
      legacySlug,
      premiumCorporateDemo.demoTitle,
      premiumCorporateDemo.pageMeta.businessName,
      `${premiumCorporateDemo.pageMeta.intro} Demo premium para explorar una direccion corporativa elegante antes de pedir propuesta.`
    );
  }

  if (legacySlug === boutiqueHotelDemo.slug) {
    return buildPageMetadata({
      title: {
        es: "Web para hotel boutique premium | Casa Marés Boutique Hotel",
        en: "Boutique hotel website | Casa Marés Boutique Hotel"
      },
      description: {
        es: "Demo hotelera premium con habitaciones curadas, amenities, destino y CTA de reserva directa para hoteles boutique y alojamientos con posicionamiento alto.",
        en: "Premium hospitality demo with curated rooms, amenities, destination storytelling, and direct-booking CTAs for boutique hotels and elevated stays."
      },
      path: buildCanonicalDemoPath(legacySlug, {
        categorySlug: boutiqueHotelDemo.categorySlug,
        sector: boutiqueHotelDemo.pageMeta.sector
      })
    });
  }

  if (legacySlug === industrialManufacturingDemo.slug) {
    return buildDemoMetadata(
      legacySlug,
      industrialManufacturingDemo.demoTitle,
      industrialManufacturingDemo.pageMeta.businessName,
      `${industrialManufacturingDemo.pageMeta.intro} Demo corporativa-industrial para revisar una planta de fabricación con capacidad, infraestructura, calidad y contacto B2B claros.`,
      {
        categorySlug: industrialManufacturingDemo.categorySlug,
        sector: industrialManufacturingDemo.pageMeta.sector
      }
    );
  }

  if (legacySlug === saasAutomationDemo.slug) {
    return buildPageMetadata({
      title: {
        es: "Software de automatización empresarial para equipos B2B",
        en: "Business automation software for B2B teams"
      },
      description: {
        es: "Demo SaaS bilingüe para software de automatización con claridad de producto, integraciones visibles, prueba social y doble CTA a demo o prueba.",
        en: "Bilingual SaaS demo for automation software with clear product positioning, visible integrations, social proof, and dual conversion to demo or trial."
      },
      path: buildCanonicalDemoPath(legacySlug, {
        categorySlug: saasAutomationDemo.categorySlug,
        sector: saasAutomationDemo.pageMeta.sector
      })
    });
  }

  if (legacySlug === vetClinicCrmDemo.slug) {
    return buildDemoMetadata(
      legacySlug,
      vetClinicCrmDemo.demoTitle,
      vetClinicCrmDemo.pageMeta.businessName,
      `${vetClinicCrmDemo.pageMeta.intro} Demo interna de dashboard CRM veterinario con sidebar, modulos operativos y composicion premium.`,
      {
        categorySlug: vetClinicCrmDemo.categorySlug,
        sector: vetClinicCrmDemo.pageMeta.sector
      }
    );
  }

  if (legacySlug === dentalClinicDemo.slug) {
    return buildPageMetadata({
      title: {
        es: dentalClinicDemo.copy.es.metadata.title,
        en: dentalClinicDemo.copy.en.metadata.title
      },
      description: {
        es: dentalClinicDemo.copy.es.metadata.description,
        en: dentalClinicDemo.copy.en.metadata.description
      },
      path: buildCanonicalDemoPath(legacySlug, {
        categorySlug: dentalClinicDemo.categorySlug,
        sector: dentalClinicDemo.pageMeta.sector
      })
    });
  }

  const serviceDemo = getServiceTypeDemoBySlug(legacySlug);
  const reformDemo = getReformShowcaseDemoBySlug(legacySlug);

  if (reformDemo) {
    return buildDemoMetadata(
      legacySlug,
      reformDemo.demoTitle,
      reformDemo.pageMeta.businessName,
      `${reformDemo.pageMeta.intro} Demo premium para revisar una referencia comercial de reformas con un enfoque visual y estratégico propio.`,
      {
        categorySlug: reformDemo.categorySlug,
        sector: reformDemo.pageMeta.sector
      }
    );
  }

  const localServiceDemo = getLocalServicesPremiumDemoBySlug(legacySlug);

  if (localServiceDemo) {
    return buildDemoMetadata(
      legacySlug,
      localServiceDemo.demoTitle,
      localServiceDemo.pageMeta.businessName,
      `${localServiceDemo.pageMeta.intro} Demo premium para revisar una referencia comercial realista del sector antes de pedir propuesta.`,
      {
        categorySlug: localServiceDemo.categorySlug,
        sector: localServiceDemo.pageMeta.sector
      }
    );
  }

  if (serviceDemo) {
    return buildDemoMetadata(
      legacySlug,
      serviceDemo.title,
      serviceDemo.businessName,
      `${serviceDemo.intro} Demo de servicio preparada para revisar una direccion visual y comercial antes de pedir propuesta.`,
      {
        sector: serviceDemo.sector
      }
    );
  }

  if (legacySlug === premiumLawyerDemo.slug) {
    const locale = await getRequestLocale();
    const localizedDemo = getPremiumLawyerDemo(locale);
    const metadata = getPremiumLawyerDemoMetadata(locale);

    return buildPageMetadata({
      title: getCanonicalDemoTitle(
        localizedDemo.slug,
        metadata.title,
        localizedDemo.pageMeta.businessName
      ),
      description: truncateDescription(`${metadata.intro} ${metadata.description}`),
      path: buildCanonicalDemoPath(localizedDemo.slug, {
        categorySlug: localizedDemo.categorySlug,
        sector: premiumLawyerDemo.pageMeta.sector
      })
    });
  }

  const customDemo = getCatalogSpecialDemoBySlug(legacySlug);

  if (customDemo) {
    if (customDemo.kind === "gym-fitness") {
      const locale = await getRequestLocale();
      const seo = getGymFitnessDemoSeo(locale);

      return buildPageMetadata({
        title: seo.title,
        description: seo.description,
        path: buildCanonicalDemoPath(legacySlug, {
          categorySlug: customDemo.categorySlug,
          sector: customDemo.pageMeta.sector
        })
      });
    }

    return buildDemoMetadata(
      legacySlug,
      customDemo.demoTitle,
      customDemo.pageMeta.businessName,
      `${customDemo.pageMeta.intro} Demo aislada para explorar una referencia visual y comercial antes de pedir propuesta.`,
      {
        categorySlug: customDemo.categorySlug,
        sector: customDemo.pageMeta.sector
      }
    );
  }

  const demo = await getDemoPageBySlug(legacySlug);

  if (!demo || !("slug" in demo)) {
    return buildNoIndexMetadata({
      title: "Demo no disponible",
      description: "La demo solicitada no está disponible o ya no forma parte del catálogo público actual.",
      path: `/demos/${resolvedParams.sector}/${resolvedParams.slug}`,
      canonicalPath: false
    });
  }

  return buildDemoMetadata(
    demo.slug,
    demo.title,
    demo.businessName,
    `${demo.intro} Demo de referencia para ${demo.model?.category?.name?.toLowerCase() ?? "negocios que buscan una web premium"} con un enfoque comercial claro.`,
    {
      categorySlug: demo.model?.category?.slug,
      sector: demo.sector
    }
  );
}

export default async function DemoSeoPage({
  params,
  searchParams
}: {
  params: Promise<DemoParams>;
  searchParams: Promise<SearchParams>;
}) {
  const resolvedParams = await params;
  const resolvedSearchParams = await searchParams;
  const locale = await getRequestLocale();
  const legacySlug = resolveLegacySlug(resolvedParams);
  const requestedPath = `/demos/${resolvedParams.sector}/${resolvedParams.slug}`;
  const decorateLocalizedDemo = <T extends { backHref?: string; backLabel?: string; sector?: string; pageMeta?: { sector?: string } }>(
    demo: T,
    fallback?: DemoRouteFallback
  ) =>
    localizeDemoContent(
      decorateDemo(demo, legacySlug, fallback, resolvedSearchParams),
      locale
    );
  const localizeCatalogReturnDemo = <T extends { backHref?: string; backLabel?: string }>(demo: T) =>
    localizeDemoContent(withCatalogReturnContext(demo, resolvedSearchParams), locale);

  if (legacySlug === premiumPersonalBrandDemo.slug) {
    const demo = decorateLocalizedDemo(premiumPersonalBrandDemo, {
      sector: premiumPersonalBrandDemo.pageMeta.sector
    });
    const canonicalPath = buildCanonicalDemoPath(legacySlug, {
      sector: premiumPersonalBrandDemo.pageMeta.sector
    });

    if (requestedPath !== canonicalPath) {
      permanentRedirect(withSearchParams(canonicalPath, resolvedSearchParams));
    }

    return <PremiumPersonalBrandDemoPage demo={demo} />;
  }

  if (legacySlug === premiumEcommerceVisualDemo.slug) {
    const demo = decorateLocalizedDemo(premiumEcommerceVisualDemo, {
      categorySlug: premiumEcommerceVisualDemo.categorySlug,
      sector: premiumEcommerceVisualDemo.pageMeta.sector
    });
    const canonicalPath = buildCanonicalDemoPath(legacySlug, {
      categorySlug: premiumEcommerceVisualDemo.categorySlug,
      sector: premiumEcommerceVisualDemo.pageMeta.sector
    });

    if (requestedPath !== canonicalPath) {
      permanentRedirect(withSearchParams(canonicalPath, resolvedSearchParams));
    }

    return <MinimalShopDemoPage demo={demo} />;
  }

  if (legacySlug === luxuryEditorialEcommerceDemo.slug) {
    const demo = decorateLocalizedDemo(luxuryEditorialEcommerceDemo, {
      categorySlug: luxuryEditorialEcommerceDemo.categorySlug,
      sector: luxuryEditorialEcommerceDemo.pageMeta.sector
    });
    const canonicalPath = buildCanonicalDemoPath(legacySlug, {
      categorySlug: luxuryEditorialEcommerceDemo.categorySlug,
      sector: luxuryEditorialEcommerceDemo.pageMeta.sector
    });

    if (requestedPath !== canonicalPath) {
      permanentRedirect(withSearchParams(canonicalPath, resolvedSearchParams));
    }

    return <LuxuryEditorialEcommerceDemoPage basePath={canonicalPath} demo={demo} />;
  }

  if (legacySlug === premiumEventLandingDemo.slug) {
    const demo = decorateLocalizedDemo(premiumEventLandingDemo, {
      categorySlug: premiumEventLandingDemo.categorySlug,
      sector: premiumEventLandingDemo.pageMeta.sector
    });
    const canonicalPath = buildCanonicalDemoPath(legacySlug, {
      categorySlug: premiumEventLandingDemo.categorySlug,
      sector: premiumEventLandingDemo.pageMeta.sector
    });

    if (requestedPath !== canonicalPath) {
      permanentRedirect(withSearchParams(canonicalPath, resolvedSearchParams));
    }

    return <PremiumEventLandingDemoPage demo={demo} />;
  }

  if (legacySlug === ashenOrderDemo.slug) {
    const demo = decorateLocalizedDemo(ashenOrderDemo, {
      categorySlug: ashenOrderDemo.categorySlug,
      sector: ashenOrderDemo.pageMeta.sector
    });
    const canonicalPath = buildCanonicalDemoPath(legacySlug, {
      categorySlug: ashenOrderDemo.categorySlug,
      sector: ashenOrderDemo.pageMeta.sector
    });

    if (requestedPath !== canonicalPath) {
      permanentRedirect(withSearchParams(canonicalPath, resolvedSearchParams));
    }

    return <AshenOrderDemoPage demo={demo} />;
  }

  if (legacySlug === premiumRestaurantDemo.slug) {
    const demo = decorateDemo(
      getPremiumRestaurantDemo(locale),
      legacySlug,
      {
        categorySlug: premiumRestaurantDemo.categorySlug,
        sector: premiumRestaurantDemo.pageMeta.sector
      },
      resolvedSearchParams
    );
    const canonicalPath = buildCanonicalDemoPath(legacySlug, {
      categorySlug: premiumRestaurantDemo.categorySlug,
      sector: premiumRestaurantDemo.pageMeta.sector
    });

    if (requestedPath !== canonicalPath) {
      permanentRedirect(withSearchParams(canonicalPath, resolvedSearchParams));
    }

    return <PremiumRestaurantDemoPage demo={demo} />;
  }

  if (legacySlug === premiumWebEvolutionDemo.slug) {
    const demo = decorateLocalizedDemo(premiumWebEvolutionDemo, {
      sector: premiumWebEvolutionDemo.pageMeta.sector
    });
    const canonicalPath = buildCanonicalDemoPath(legacySlug, {
      sector: premiumWebEvolutionDemo.pageMeta.sector
    });

    if (requestedPath !== canonicalPath) {
      permanentRedirect(withSearchParams(canonicalPath, resolvedSearchParams));
    }

    return <PremiumWebEvolutionDemoPage demo={demo} />;
  }

  if (legacySlug === premiumInteriorArchitectureDemo.slug) {
    const demo = decorateLocalizedDemo(premiumInteriorArchitectureDemo, {
      sector: premiumInteriorArchitectureDemo.pageMeta.sector
    });
    const canonicalPath = buildCanonicalDemoPath(legacySlug, {
      sector: premiumInteriorArchitectureDemo.pageMeta.sector
    });

    if (requestedPath !== canonicalPath) {
      permanentRedirect(withSearchParams(canonicalPath, resolvedSearchParams));
    }

    return <PremiumInteriorArchitectureDemoPage demo={demo} />;
  }

  if (legacySlug === premiumPortfolioDemo.slug) {
    const demo = decorateLocalizedDemo(premiumPortfolioDemo, {
      sector: premiumPortfolioDemo.pageMeta.sector
    });
    const canonicalPath = buildCanonicalDemoPath(legacySlug, {
      sector: premiumPortfolioDemo.pageMeta.sector
    });

    if (requestedPath !== canonicalPath) {
      permanentRedirect(withSearchParams(canonicalPath, resolvedSearchParams));
    }

    return <PremiumPortfolioDemoPage demo={demo} />;
  }

  if (legacySlug === premiumCaptureLandingDemo.slug) {
    const demo = decorateLocalizedDemo(premiumCaptureLandingDemo, {
      sector: premiumCaptureLandingDemo.pageMeta.sector
    });
    const canonicalPath = buildCanonicalDemoPath(legacySlug, {
      sector: premiumCaptureLandingDemo.pageMeta.sector
    });

    if (requestedPath !== canonicalPath) {
      permanentRedirect(withSearchParams(canonicalPath, resolvedSearchParams));
    }

    return <PremiumCaptureLandingDemoPage demo={demo} />;
  }

  if (legacySlug === agenticAiWaitlistDemo.slug) {
    const demo = decorateLocalizedDemo(agenticAiWaitlistDemo, {
      sector: agenticAiWaitlistDemo.pageMeta.sector
    });
    const canonicalPath = buildCanonicalDemoPath(legacySlug, {
      sector: agenticAiWaitlistDemo.pageMeta.sector
    });

    if (requestedPath !== canonicalPath) {
      permanentRedirect(withSearchParams(canonicalPath, resolvedSearchParams));
    }

    return <AgenticAiWaitlistDemoPage demo={demo} />;
  }

  if (legacySlug === premiumCorporateDemo.slug) {
    const demo = decorateLocalizedDemo(premiumCorporateDemo, {
      sector: premiumCorporateDemo.pageMeta.sector
    });
    const canonicalPath = buildCanonicalDemoPath(legacySlug, {
      sector: premiumCorporateDemo.pageMeta.sector
    });

    if (requestedPath !== canonicalPath) {
      permanentRedirect(withSearchParams(canonicalPath, resolvedSearchParams));
    }

    return <PremiumCorporateDemoPage demo={demo} />;
  }

  if (legacySlug === industrialManufacturingDemo.slug) {
    const demo = decorateLocalizedDemo(industrialManufacturingDemo, {
      categorySlug: industrialManufacturingDemo.categorySlug,
      sector: industrialManufacturingDemo.pageMeta.sector
    });
    const canonicalPath = buildCanonicalDemoPath(legacySlug, {
      categorySlug: industrialManufacturingDemo.categorySlug,
      sector: industrialManufacturingDemo.pageMeta.sector
    });

    if (requestedPath !== canonicalPath) {
      permanentRedirect(withSearchParams(canonicalPath, resolvedSearchParams));
    }

    return <IndustrialManufacturingDemoPage demo={demo} />;
  }

  if (legacySlug === saasAutomationDemo.slug) {
    const canonicalPath = buildCanonicalDemoPath(legacySlug, {
      categorySlug: saasAutomationDemo.categorySlug,
      sector: saasAutomationDemo.pageMeta.sector
    });

    if (requestedPath !== canonicalPath) {
      permanentRedirect(withSearchParams(canonicalPath, resolvedSearchParams));
    }

    return <SaaSAutomationDemoPage demo={saasAutomationDemo} />;
  }

  if (legacySlug === vetClinicCrmDemo.slug) {
    const demo = decorateLocalizedDemo(vetClinicCrmDemo, {
      categorySlug: vetClinicCrmDemo.categorySlug,
      sector: vetClinicCrmDemo.pageMeta.sector
    });
    const canonicalPath = buildCanonicalDemoPath(legacySlug, {
      categorySlug: vetClinicCrmDemo.categorySlug,
      sector: vetClinicCrmDemo.pageMeta.sector
    });

    if (requestedPath !== canonicalPath) {
      permanentRedirect(withSearchParams(canonicalPath, resolvedSearchParams));
    }

    return <VetClinicCrmDemoPage demo={demo} />;
  }

  if (legacySlug === premiumLawyerDemo.slug) {
    const localizedLawyerDemo = decorateDemo(
      getPremiumLawyerDemo(locale),
      legacySlug,
      {
        categorySlug: premiumLawyerDemo.categorySlug,
        sector: premiumLawyerDemo.pageMeta.sector
      },
      resolvedSearchParams
    );
    const canonicalPath = buildCanonicalDemoPath(legacySlug, {
      categorySlug: premiumLawyerDemo.categorySlug,
      sector: premiumLawyerDemo.pageMeta.sector
    });

    if (requestedPath !== canonicalPath) {
      permanentRedirect(withSearchParams(canonicalPath, resolvedSearchParams));
    }

    return <LawyerDemoPage demo={localizedLawyerDemo} />;
  }

  const serviceDemo = getServiceTypeDemoBySlug(legacySlug);
  const reformDemo = getReformShowcaseDemoBySlug(legacySlug);

  if (reformDemo) {
    const fallback = {
      categorySlug: reformDemo.categorySlug,
      sector: reformDemo.pageMeta.sector
    };
    const canonicalPath = buildCanonicalDemoPath(legacySlug, fallback);

    if (requestedPath !== canonicalPath) {
      permanentRedirect(withSearchParams(canonicalPath, resolvedSearchParams));
    }

    return <ReformShowcaseDemoPage demo={localizeCatalogReturnDemo(reformDemo)} />;
  }

  const localServiceDemo = getLocalServicesPremiumDemoBySlug(legacySlug);

  if (localServiceDemo) {
    const fallback = {
      categorySlug: localServiceDemo.categorySlug,
      sector: localServiceDemo.pageMeta.sector
    };
    const canonicalPath = buildCanonicalDemoPath(legacySlug, fallback);

    if (requestedPath !== canonicalPath) {
      permanentRedirect(withSearchParams(canonicalPath, resolvedSearchParams));
    }

    return <LocalServicesPremiumDemoPage demo={localizeCatalogReturnDemo(localServiceDemo)} />;
  }

  if (serviceDemo) {
    const canonicalPath = buildCanonicalDemoPath(legacySlug, {
      sector: serviceDemo.sector
    });

    if (requestedPath !== canonicalPath) {
      permanentRedirect(withSearchParams(canonicalPath, resolvedSearchParams));
    }

    return (
      <DemoPageView
        demo={decorateLocalizedDemo(serviceDemo, {
          sector: serviceDemo.sector
        })}
      />
    );
  }

  const customDemo = getCatalogSpecialDemoBySlug(legacySlug);

  if (customDemo) {
    const fallback = {
      categorySlug: customDemo.categorySlug,
      sector: customDemo.pageMeta.sector
    };
    const canonicalPath = buildCanonicalDemoPath(legacySlug, fallback);

    if (requestedPath !== canonicalPath) {
      permanentRedirect(withSearchParams(canonicalPath, resolvedSearchParams));
    }

    if (customDemo.kind === "barber-dynamic-frame") {
      return <MonarchBarberDemoPage demo={decorateLocalizedDemo(customDemo as any, fallback)} />;
    }

    if (customDemo.kind === "barber-booking-premium") {
      const slots = await getAvailableSlots();
      return (
        <AtelierNorteBarberDemoPage
          demo={decorateLocalizedDemo(customDemo as any, fallback)}
          slots={slots}
        />
      );
    }

    if (customDemo.kind === "immersive-membership-event") {
      return <AshenOrderDemoPage demo={decorateLocalizedDemo(customDemo as any, fallback)} />;
    }

    if (customDemo.kind === "barber-premium-editorial") {
      return <ObsidianBarberDemoPage demo={decorateLocalizedDemo(customDemo as any, fallback)} />;
    }

    if (customDemo.kind === "burger-restaurant") {
      return <BurgerDemoPage demo={decorateLocalizedDemo(customDemo as any, fallback)} />;
    }

    if (customDemo.kind === "boutique-hotel") {
      return <BoutiqueHotelDemoPage demo={customDemo as any} locale={locale} />;
    }

    if (customDemo.kind === "dental-clinic-premium") {
      return <DentalDemoPage demo={decorateDemo(customDemo as any, legacySlug, fallback, resolvedSearchParams)} />;
    }

    if (customDemo.kind === "curated-library-editorial") {
      return <CuratedLibraryDemoPage demo={decorateLocalizedDemo(customDemo as any, fallback)} />;
    }

    if (customDemo.kind === "futuristic-nightclub") {
      return <FuturisticNightclubDemoPage demo={decorateLocalizedDemo(customDemo as any, fallback)} />;
    }

    if (customDemo.kind === "hospitality-nightlife") {
      return <HospitalityNightlifeDemoPage demo={decorateLocalizedDemo(customDemo as any, fallback)} />;
    }

    if (customDemo.kind === "gym-fitness") {
      return <GymFitnessDemoPage demo={decorateLocalizedDemo(customDemo as any, fallback)} locale={locale} />;
    }

    if (customDemo.kind === "industrial-manufacturing") {
      return <IndustrialManufacturingDemoPage demo={decorateLocalizedDemo(customDemo as any, fallback)} />;
    }

    if (customDemo.kind === "real-estate-premium") {
      return <RealEstateDemoPage demo={decorateLocalizedDemo(customDemo as any, fallback)} />;
    }

    if (customDemo.kind === "premium-lawyer") {
      return <LawyerDemoPage demo={decorateLocalizedDemo(customDemo as any, fallback)} />;
    }

    if (customDemo.kind === "minimal-shop-ecommerce") {
      return <MinimalShopDemoPage demo={decorateLocalizedDemo(customDemo as any, fallback)} />;
    }

    if (customDemo.kind === "tote-bag-store") {
      return <ToteBagStoreDemoPage demo={decorateLocalizedDemo(customDemo as any, fallback)} />;
    }

    if (customDemo.kind === "shopify-premium-ecommerce") {
      return <ShopifyPremiumEcommerceDemoPage basePath={canonicalPath} demo={decorateLocalizedDemo(customDemo as any, fallback)} />;
    }

    if (customDemo.kind === "design-store-ecommerce") {
      return <DesignStoreDemoPage demo={decorateLocalizedDemo(customDemo as any, fallback)} />;
    }

    if (customDemo.kind === "architectural-ecommerce-premium") {
      return <PremiumArchitecturalEcommerceDemoPage demo={decorateLocalizedDemo(customDemo as any, fallback)} />;
    }

    if (customDemo.kind === "luxury-editorial-ecommerce") {
      return (
        <LuxuryEditorialEcommerceDemoPage
          basePath={canonicalPath}
          demo={decorateLocalizedDemo(customDemo as any, fallback)}
        />
      );
    }

    if (customDemo.kind === "product-sales") {
      return <ProductSalesDemoPage demo={decorateLocalizedDemo(customDemo as any, fallback)} />;
    }

    if (customDemo.kind === "retro-bakery") {
      return <RetroBakeryDemoPage demo={decorateLocalizedDemo(customDemo as any, fallback)} />;
    }

    if (customDemo.kind === "sushi-buffet") {
      return <SushiBuffetDemoPage demo={decorateLocalizedDemo(customDemo as any, fallback)} />;
    }

    if (customDemo.kind === "travel-photo-editorial") {
      return <TravelPhotoDemoPage demo={decorateLocalizedDemo(customDemo as any, fallback)} />;
    }
  }

  const demo = await getDemoPageBySlug(legacySlug);

  if (!demo || !("slug" in demo)) {
    notFound();
  }

  const fallback = {
    categorySlug: demo.model?.category?.slug,
    sector: demo.sector
  };
  const canonicalPath = buildCanonicalDemoPath(demo.slug, fallback);

  if (requestedPath !== canonicalPath) {
    permanentRedirect(withSearchParams(canonicalPath, resolvedSearchParams));
  }

  return (
    <DemoPageView
      demo={decorateLocalizedDemo(demo, fallback)}
    />
  );
}
