export type QuoteFlowSource = "main_contract" | "catalog_contract";

export type QuoteReferenceContext =
  | {
      type: "demo";
      slug: string;
      label?: string;
      sectorSlug?: string;
    }
  | {
      type: "catalog_model";
      slug: string;
      label?: string;
      sectorSlug?: string;
    }
  | null;

function firstParam(value?: string | string[]) {
  return Array.isArray(value) ? value[0] : value;
}

function normalizeText(value?: string | null) {
  if (!value) {
    return undefined;
  }

  const normalized = value.replace(/\s+/g, " ").trim();
  return normalized || undefined;
}

export function buildCatalogQuoteHref(input: {
  demoSlug?: string | null;
  modelDescription?: string | null;
  modelName?: string | null;
  modelSlug?: string | null;
  sectorSlug?: string | null;
}) {
  const params = new URLSearchParams({
    flowSource: "catalog_contract"
  });

  const demoSlug = normalizeText(input.demoSlug);
  const modelDescription = normalizeText(input.modelDescription);
  const modelName = normalizeText(input.modelName);
  const modelSlug = normalizeText(input.modelSlug);
  const sectorSlug = normalizeText(input.sectorSlug);

  if (demoSlug) {
    params.set("demo", demoSlug);
  }

  if (modelDescription) {
    params.set("modelDescription", modelDescription);
  }

  if (modelName) {
    params.set("modelName", modelName);
  }

  if (modelSlug) {
    params.set("modelSlug", modelSlug);
  }

  if (sectorSlug) {
    params.set("sector", sectorSlug);
  }

  return `/quote?${params.toString()}`;
}

export function resolveQuoteFlowSource(searchParams?: Record<string, string | string[] | undefined>): QuoteFlowSource {
  const explicitSource = firstParam(searchParams?.flowSource);

  if (explicitSource === "main_contract" || explicitSource === "catalog_contract") {
    return explicitSource;
  }

  const demo = normalizeText(firstParam(searchParams?.demo));
  const modelSlug = normalizeText(firstParam(searchParams?.modelSlug));
  const modelDescription = normalizeText(firstParam(searchParams?.modelDescription));

  if (demo || modelSlug || modelDescription) {
    return "catalog_contract";
  }

  return "main_contract";
}

export function resolveQuoteReferenceFromSearchParams(
  searchParams?: Record<string, string | string[] | undefined>
): QuoteReferenceContext {
  const demoSlug = normalizeText(firstParam(searchParams?.demo));
  const modelSlug = normalizeText(firstParam(searchParams?.modelSlug));
  const label = normalizeText(firstParam(searchParams?.modelName));
  const sectorSlug = normalizeText(firstParam(searchParams?.sector));

  if (demoSlug) {
    return {
      type: "demo",
      slug: demoSlug,
      label,
      sectorSlug
    };
  }

  if (modelSlug) {
    return {
      type: "catalog_model",
      slug: modelSlug,
      label,
      sectorSlug
    };
  }

  return null;
}

export function parseQuoteReferenceFromOriginQuery(originQuery?: string | null): QuoteReferenceContext {
  const normalizedQuery = normalizeText(originQuery);

  if (!normalizedQuery) {
    return null;
  }

  const params = new URLSearchParams(
    normalizedQuery.startsWith("?") ? normalizedQuery.slice(1) : normalizedQuery
  );

  return resolveQuoteReferenceFromSearchParams({
    demo: params.get("demo") ?? undefined,
    modelName: params.get("modelName") ?? undefined,
    modelSlug: params.get("modelSlug") ?? undefined,
    sector: params.get("sector") ?? undefined
  });
}

export function parseQuoteFlowSourceFromOriginQuery(originQuery?: string | null): QuoteFlowSource {
  const normalizedQuery = normalizeText(originQuery);

  if (!normalizedQuery) {
    return "main_contract";
  }

  const params = new URLSearchParams(
    normalizedQuery.startsWith("?") ? normalizedQuery.slice(1) : normalizedQuery
  );

  return resolveQuoteFlowSource({
    demo: params.get("demo") ?? undefined,
    flowSource: params.get("flowSource") ?? undefined,
    modelDescription: params.get("modelDescription") ?? undefined,
    modelSlug: params.get("modelSlug") ?? undefined
  });
}
