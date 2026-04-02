import test from "node:test";
import assert from "node:assert/strict";

import {
  buildCatalogQuoteHref,
  parseQuoteFlowSourceFromOriginQuery,
  parseQuoteReferenceFromOriginQuery,
  resolveQuoteFlowSource,
  resolveQuoteReferenceFromSearchParams
} from "@/lib/marketing/quote-entry-context";

test("resolveQuoteFlowSource detects main contract flow", () => {
  assert.equal(
    resolveQuoteFlowSource({
      flowSource: "main_contract",
      plan: "web-business"
    }),
    "main_contract"
  );
});

test("resolveQuoteFlowSource detects catalog flow from demo params", () => {
  assert.equal(
    resolveQuoteFlowSource({
      demo: "premium-lawyer-demo"
    }),
    "catalog_contract"
  );
});

test("resolveQuoteReferenceFromSearchParams returns demo reference", () => {
  assert.deepEqual(
    resolveQuoteReferenceFromSearchParams({
      demo: "premium-lawyer-demo",
      modelName: "Premium Lawyer"
    }),
    {
      type: "demo",
      slug: "premium-lawyer-demo",
      label: "Premium Lawyer",
      sectorSlug: undefined
    }
  );
});

test("parseQuoteReferenceFromOriginQuery ignores missing or invalid optional context", () => {
  assert.equal(parseQuoteReferenceFromOriginQuery(""), null);
  assert.equal(parseQuoteReferenceFromOriginQuery("?foo=bar"), null);
});

test("parseQuoteFlowSourceFromOriginQuery detects catalog flow from stored query", () => {
  assert.equal(
    parseQuoteFlowSourceFromOriginQuery(
      "?modelName=Aster+Archive&modelDescription=Built+for+reading+clubs"
    ),
    "catalog_contract"
  );
});

test("buildCatalogQuoteHref keeps catalog context in query params", () => {
  const href = buildCatalogQuoteHref({
    modelSlug: "web-abogados-premium",
    modelName: "Web Abogados Premium",
    modelDescription: "Referencia de catálogo",
    sectorSlug: "despachos-de-abogados"
  });

  assert.match(href, /flowSource=catalog_contract/);
  assert.match(href, /modelSlug=web-abogados-premium/);
  assert.match(href, /sector=despachos-de-abogados/);
});
