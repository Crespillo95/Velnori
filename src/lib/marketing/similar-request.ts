import type { Locale } from "@/lib/i18n/config";
import type { QuoteReferenceContext } from "@/lib/demo/quote-reference-resolver";

function normalizeText(value?: string | null) {
  if (!value) {
    return undefined;
  }

  const cleaned = value.replace(/\s+/g, " ").trim();
  return cleaned || undefined;
}

function ensureSentence(text: string) {
  return /[.!?…]$/.test(text) ? text : `${text}.`;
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

export function shouldUseDocumentNavigationHref(href: string) {
  return /^\/contact(?:[/?#]|$)/.test(href);
}

export function buildSimilarRequestHref({
  demoSlug,
  modelName,
  modelDescription
}: {
  demoSlug?: string | null;
  modelName?: string | null;
  modelDescription?: string | null;
}) {
  const params = new URLSearchParams();
  const normalizedDemoSlug = normalizeText(demoSlug);
  const normalizedModelName = normalizeText(modelName);
  const normalizedModelDescription = normalizeText(modelDescription);

  if (normalizedDemoSlug) {
    params.set("demo", normalizedDemoSlug);
  } else {
    if (normalizedModelName) {
      params.set("modelName", normalizedModelName);
    }

    if (normalizedModelDescription) {
      params.set("modelDescription", normalizedModelDescription);
    }
  }

  const query = params.toString();
  return query ? `/contact?${query}` : "/contact";
}

export function getSimilarRequestHrefFromQuoteHref(
  quoteHref: string,
  fallback?: {
    modelName?: string | null;
    modelDescription?: string | null;
  }
) {
  try {
    const parsed = new URL(quoteHref, "https://velnori.local");
    const demoSlug = parsed.searchParams.get("demo");

    return buildSimilarRequestHref({
      demoSlug,
      modelName: fallback?.modelName,
      modelDescription: fallback?.modelDescription
    });
  } catch {
    return buildSimilarRequestHref(fallback ?? {});
  }
}

export function buildSimilarRequestPrefill(
  context?: Pick<
    QuoteReferenceContext,
    "name" | "businessName" | "sector" | "description" | "visualStyle" | "keyFeatures"
  > | null,
  locale: Locale = "es"
) {
  if (!context) {
    return undefined;
  }

  const referenceName = normalizeText(context.name) ?? normalizeText(context.businessName);
  const sector = normalizeText(context.sector);
  const description = normalizeText(context.description);
  const visualStyle = normalizeText(context.visualStyle);
  const keyFeatures = (context.keyFeatures ?? [])
    .map((item) => normalizeText(item))
    .filter((item): item is string => Boolean(item))
    .slice(0, 3);

  if (!referenceName && !description && !visualStyle && keyFeatures.length === 0) {
    return undefined;
  }

  const parts = [
    locale === "en"
      ? referenceName
        ? `I am looking for something in the direction of the ${referenceName} reference.`
        : "I am looking for something in the direction of a catalog reference."
      : referenceName
        ? `Busco algo del estilo del modelo ${referenceName}.`
        : "Busco algo del estilo de una referencia del catálogo."
  ];

  if (sector) {
    parts.push(locale === "en" ? `It is for the ${sector} sector.` : `Es para el sector ${sector}.`);
  }

  if (description) {
    parts.push(ensureSentence(description));
  } else if (visualStyle) {
    parts.push(
      locale === "en"
        ? `I am especially interested in a ${visualStyle} direction.`
        : `Me interesa especialmente un enfoque ${visualStyle}.`
    );
  } else if (keyFeatures.length > 0) {
    parts.push(
      locale === "en"
        ? `I would like to use elements such as ${joinNaturalLanguage(keyFeatures, locale)} as a reference.`
        : `Quiero tomar como referencia elementos como ${joinNaturalLanguage(keyFeatures, locale)}.`
    );
  }

  return parts.join(" ");
}

export function buildSimilarRequestPrefillFromValues({
  modelName,
  modelDescription
}: {
  modelName?: string | null;
  modelDescription?: string | null;
}, locale: Locale = "es") {
  return buildSimilarRequestPrefill({
    name: modelName ?? undefined,
    description: modelDescription ?? undefined
  }, locale);
}
