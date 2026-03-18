import { getDemoPageBySlug } from "@/lib/data/queries";
import { barberShopDemo } from "@/lib/demo/barber-demo";
import { getCatalogSpecialDemoBySlug } from "@/lib/demo/catalog-special-demos";
import { localServicesPremiumDemos } from "@/lib/demo/local-services-premium-demos";
import { reformShowcaseDemos } from "@/lib/demo/reform-showcase-demos";
import { premiumCaptureLandingDemo } from "@/lib/demo/premium-capture-landing-demo";
import { premiumCorporateDemo } from "@/lib/demo/premium-corporate-demo";
import { premiumEcommerceVisualDemo } from "@/lib/demo/premium-ecommerce-visual-demo";
import { premiumEventLandingDemo } from "@/lib/demo/premium-event-landing-demo";
import { premiumInteriorArchitectureDemo } from "@/lib/demo/premium-interior-architecture-demo";
import { premiumPersonalBrandDemo } from "@/lib/demo/premium-personal-brand-demo";
import { premiumPortfolioDemo } from "@/lib/demo/premium-portfolio-demo";
import { premiumRestaurantDemo } from "@/lib/demo/premium-restaurant-demo";
import { premiumWebEvolutionDemo } from "@/lib/demo/premium-web-evolution-demo";
import { productSalesDemo } from "@/lib/demo/product-sales-demo";
import { getServiceTypeDemoBySlug } from "@/lib/demo/service-type-demos";

export type QuoteReferenceContext = {
  identifier?: string;
  name?: string;
  sector?: string;
  slug?: string;
  description?: string;
  category?: string;
  visualStyle?: string;
  businessName?: string;
  keyFeatures?: string[];
  ctaLabel?: string;
  structureHighlights?: string[];
};

type DemoLike = {
  slug: string;
  identifier?: string;
  categorySlug?: string;
  businessName?: string;
  demoTitle?: string;
  title?: string;
  demoDescription?: string;
  intro?: string;
  sector?: string;
  styleVariant?: string;
  primaryCta?: string;
  pageMeta?: {
    businessName?: string;
    sector?: string;
    styleVariant?: string;
    intro?: string;
    primaryCta?: string;
  } | null;
  model?: {
    name?: string;
    description?: string;
    visualStyle?: string;
    features?: readonly string[];
    category?: { name?: string | null } | null;
  } | null;
  navigation?: ReadonlyArray<{ label: string; href?: string }> | null;
};

const standaloneDemoRegistry = [
  ...localServicesPremiumDemos,
  ...reformShowcaseDemos,
  premiumCaptureLandingDemo,
  premiumCorporateDemo,
  premiumEcommerceVisualDemo,
  premiumEventLandingDemo,
  premiumInteriorArchitectureDemo,
  premiumPersonalBrandDemo,
  premiumPortfolioDemo,
  premiumRestaurantDemo,
  premiumWebEvolutionDemo,
  productSalesDemo,
  barberShopDemo
] as const;

function normalizeText(value?: string | null) {
  if (!value) {
    return undefined;
  }

  const cleaned = value.replace(/\s+/g, " ").trim();
  return cleaned || undefined;
}

function humanizeSlug(slug?: string) {
  const value = normalizeText(slug);
  if (!value) {
    return undefined;
  }

  return value
    .split("-")
    .map((part) => part.charAt(0).toUpperCase() + part.slice(1))
    .join(" ");
}

function normalizeList(values?: readonly string[]) {
  return [...new Set((values ?? []).map((value) => normalizeText(value)).filter((value): value is string => Boolean(value)))];
}

function ensureSentence(text: string) {
  return /[.!?…]$/.test(text) ? text : `${text}.`;
}

function truncateText(text: string, maxLength: number) {
  if (text.length <= maxLength) {
    return text;
  }

  const shortened = text.slice(0, maxLength - 1).trimEnd();
  const safeEnd = shortened.lastIndexOf(" ");
  return `${(safeEnd > 80 ? shortened.slice(0, safeEnd) : shortened).trimEnd()}...`;
}

function joinNaturalLanguage(items: string[]) {
  if (items.length <= 1) {
    return items[0] ?? "";
  }

  if (items.length === 2) {
    return `${items[0]} y ${items[1]}`;
  }

  return `${items.slice(0, -1).join(", ")} y ${items.at(-1)}`;
}

function toQuoteReferenceContext(demo: DemoLike): QuoteReferenceContext {
  return {
    identifier: normalizeText(demo.identifier),
    name:
      normalizeText(demo.model?.name) ??
      normalizeText(demo.title) ??
      normalizeText(demo.demoTitle) ??
      normalizeText(demo.businessName) ??
      normalizeText(demo.pageMeta?.businessName),
    sector:
      normalizeText(demo.sector) ??
      normalizeText(demo.pageMeta?.sector) ??
      normalizeText(demo.model?.category?.name) ??
      humanizeSlug(demo.categorySlug),
    slug: normalizeText(demo.slug),
    description:
      normalizeText(demo.model?.description) ??
      normalizeText(demo.demoDescription) ??
      normalizeText(demo.pageMeta?.intro) ??
      normalizeText(demo.intro),
    category:
      normalizeText(demo.model?.category?.name) ?? humanizeSlug(demo.categorySlug),
    visualStyle:
      normalizeText(demo.styleVariant) ??
      normalizeText(demo.pageMeta?.styleVariant) ??
      normalizeText(demo.model?.visualStyle),
    businessName:
      normalizeText(demo.businessName) ?? normalizeText(demo.pageMeta?.businessName),
    keyFeatures: normalizeList(demo.model?.features).slice(0, 4),
    ctaLabel:
      normalizeText(demo.primaryCta) ?? normalizeText(demo.pageMeta?.primaryCta),
    structureHighlights: normalizeList(
      demo.navigation?.map((item) => item.label)
    ).slice(0, 4)
  };
}

export async function resolveQuoteReferenceContextBySlug(slug?: string | null) {
  const normalizedSlug = normalizeText(slug);

  if (!normalizedSlug) {
    return null;
  }

  const standaloneDemo = standaloneDemoRegistry.find((item) => item.slug === normalizedSlug);
  if (standaloneDemo) {
    return toQuoteReferenceContext(standaloneDemo);
  }

  const serviceDemo = getServiceTypeDemoBySlug(normalizedSlug);
  if (serviceDemo) {
    return toQuoteReferenceContext(serviceDemo);
  }

  const specialDemo = getCatalogSpecialDemoBySlug(normalizedSlug);
  if (specialDemo) {
    return toQuoteReferenceContext(specialDemo);
  }

  const dynamicDemo = await getDemoPageBySlug(normalizedSlug);
  if (!dynamicDemo || !("slug" in dynamicDemo)) {
    return null;
  }

  return toQuoteReferenceContext(dynamicDemo);
}

export function buildQuoteReferencePrefill(context?: QuoteReferenceContext | null) {
  if (!context) {
    return undefined;
  }

  const referenceName = context.name ?? context.businessName;
  if (!referenceName && !context.description) {
    return undefined;
  }

  const sectorLabel = context.sector ?? context.category ?? "tu sector";
  const opening = referenceName
    ? `Hola, me interesa una web similar a esta referencia del catálogo: ${referenceName}. El sector sería ${sectorLabel}. Me gusta especialmente su estilo, estructura y enfoque visual. Quiero partir de esta base y adaptarla a mi negocio con cambios personalizados.`
    : `Hola, me interesa una web similar a una referencia del catálogo. El sector sería ${sectorLabel}. Quiero partir de esta base y adaptarla a mi negocio con cambios personalizados.`;
  const highlightParts = normalizeList([
    context.visualStyle ? `el estilo ${context.visualStyle}` : "",
    context.structureHighlights?.length
      ? `una estructura con ${joinNaturalLanguage(context.structureHighlights.slice(0, 3))}`
      : "",
    context.keyFeatures?.length
      ? `bloques o funcionalidades como ${joinNaturalLanguage(context.keyFeatures.slice(0, 3))}`
      : "",
    context.ctaLabel ? `un CTA principal claro hacia ${context.ctaLabel}` : ""
  ]);
  const highlightSentence = highlightParts.length
    ? `Me interesa especialmente ${joinNaturalLanguage(highlightParts)}.`
    : undefined;
  const descriptionSentence = context.description
    ? `Tomo como referencia esta dirección: ${ensureSentence(
        truncateText(context.description, 220)
      )}`
    : undefined;

  return [opening, highlightSentence, descriptionSentence].filter(Boolean).join("\n\n");
}
