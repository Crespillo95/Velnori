import { getDemoPageBySlug } from "@/lib/data/queries";
import type { Locale } from "@/lib/i18n/config";
import { localizeDemoContent } from "@/lib/i18n/demo-translations";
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
import { getPremiumRestaurantDemo, premiumRestaurantDemo } from "@/lib/demo/premium-restaurant-demo";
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

function joinNaturalLanguage(items: string[], locale: Locale = "es") {
  if (items.length <= 1) {
    return items[0] ?? "";
  }

  if (items.length === 2) {
    return locale === "en" ? `${items[0]} and ${items[1]}` : `${items[0]} y ${items[1]}`;
  }

  return locale === "en"
    ? `${items.slice(0, -1).join(", ")} and ${items.at(-1)}`
    : `${items.slice(0, -1).join(", ")} y ${items.at(-1)}`;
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

export async function resolveQuoteReferenceContextBySlug(
  slug?: string | null,
  locale: Locale = "es"
) {
  const normalizedSlug = normalizeText(slug);

  if (!normalizedSlug) {
    return null;
  }

  const standaloneDemo = standaloneDemoRegistry.find((item) => item.slug === normalizedSlug);
  if (standaloneDemo) {
    const localizedStandaloneDemo =
      standaloneDemo.slug === premiumRestaurantDemo.slug
        ? getPremiumRestaurantDemo(locale)
        : localizeDemoContent(standaloneDemo, locale);

    return toQuoteReferenceContext(localizedStandaloneDemo);
  }

  const serviceDemo = getServiceTypeDemoBySlug(normalizedSlug);
  if (serviceDemo) {
    return toQuoteReferenceContext(localizeDemoContent(serviceDemo, locale));
  }

  const specialDemo = getCatalogSpecialDemoBySlug(normalizedSlug);
  if (specialDemo) {
    return toQuoteReferenceContext(localizeDemoContent(specialDemo, locale));
  }

  const dynamicDemo = await getDemoPageBySlug(normalizedSlug);
  if (!dynamicDemo || !("slug" in dynamicDemo)) {
    return null;
  }

  return toQuoteReferenceContext(localizeDemoContent(dynamicDemo, locale));
}

export function buildQuoteReferencePrefill(
  context?: QuoteReferenceContext | null,
  locale: Locale = "es"
) {
  if (!context) {
    return undefined;
  }

  const referenceName = context.name ?? context.businessName;
  if (!referenceName && !context.description) {
    return undefined;
  }

  const fallbackSectorLabel = locale === "en" ? "my sector" : "tu sector";
  const resolvedSectorLabel = context.sector ?? context.category ?? fallbackSectorLabel;
  const opening =
    locale === "en"
      ? referenceName
        ? `Hello, I am interested in a website similar to this catalog reference: ${referenceName}. The sector would be ${resolvedSectorLabel}. I especially like its style, structure, and visual direction. I want to use this as the starting point and adapt it to my business with custom changes.`
        : `Hello, I am interested in a website similar to a catalog reference. The sector would be ${resolvedSectorLabel}. I want to use this as the starting point and adapt it to my business with custom changes.`
      : referenceName
        ? `Hola, me interesa una web similar a esta referencia del catálogo: ${referenceName}. El sector sería ${resolvedSectorLabel}. Me gusta especialmente su estilo, estructura y enfoque visual. Quiero partir de esta base y adaptarla a mi negocio con cambios personalizados.`
        : `Hola, me interesa una web similar a una referencia del catálogo. El sector sería ${resolvedSectorLabel}. Quiero partir de esta base y adaptarla a mi negocio con cambios personalizados.`;
  const highlightParts = normalizeList([
    context.visualStyle
      ? locale === "en"
        ? `the ${context.visualStyle} visual style`
        : `el estilo ${context.visualStyle}`
      : "",
    context.structureHighlights?.length
      ? locale === "en"
        ? `a structure built around ${joinNaturalLanguage(context.structureHighlights.slice(0, 3), locale)}`
        : `una estructura con ${joinNaturalLanguage(context.structureHighlights.slice(0, 3), locale)}`
      : "",
    context.keyFeatures?.length
      ? locale === "en"
        ? `blocks or features such as ${joinNaturalLanguage(context.keyFeatures.slice(0, 3), locale)}`
        : `bloques o funcionalidades como ${joinNaturalLanguage(context.keyFeatures.slice(0, 3), locale)}`
      : "",
    context.ctaLabel
      ? locale === "en"
        ? `a clear primary CTA towards ${context.ctaLabel}`
        : `un CTA principal claro hacia ${context.ctaLabel}`
      : ""
  ]);
  const highlightSentence = highlightParts.length
    ? locale === "en"
      ? `What I am most interested in is ${joinNaturalLanguage(highlightParts, locale)}.`
      : `Me interesa especialmente ${joinNaturalLanguage(highlightParts, locale)}.`
    : undefined;
  const descriptionSentence = context.description
    ? locale === "en"
      ? `I am using this direction as a reference: ${ensureSentence(
          truncateText(context.description, 220)
        )}`
      : `Tomo como referencia esta dirección: ${ensureSentence(
          truncateText(context.description, 220)
        )}`
    : undefined;

  return [opening, highlightSentence, descriptionSentence].filter(Boolean).join("\n\n");
}
