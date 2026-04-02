import test from "node:test";
import assert from "node:assert/strict";

import {
  buildProposalQuoteInputFromContact,
  resolveProposalFlowSourceFromFormData,
  resolveProposalReferenceFromFormData
} from "@/lib/marketing/proposal-form-payload";

test("contact payload builds a valid shared proposal input with hidden placeholders", () => {
  const formData = new FormData();
  formData.set("company", "-");
  formData.set("budgetRange", "0");
  formData.set("timeline", "");
  formData.set("references", "Built for reading clubs and cultural platforms.");

  const result = buildProposalQuoteInputFromContact(
    {
      name: "Ana",
      email: "ana@example.com",
      phone: "+34 600 12 34 56",
      subject: "Necesito web para jugar",
      message: "Busco algo parecido a la referencia del catálogo para lanzar una nueva versión.",
      privacyConsent: true
    },
    formData
  );

  assert.equal(result.company, undefined);
  assert.equal(result.projectType, "Necesito web para jugar");
  assert.equal(result.budgetRange, "No indicado");
  assert.equal(result.references, "Built for reading clubs and cultural platforms.");
});

test("contact proposal mode resolves catalog flow from origin query", () => {
  const formData = new FormData();
  formData.set(
    "originQuery",
    "?modelName=Aster+Archive&modelDescription=Built+for+reading+clubs&flowSource=catalog_contract"
  );

  assert.equal(resolveProposalFlowSourceFromFormData(formData), "catalog_contract");
});

test("contact proposal mode falls back to origin query for quote reference", () => {
  const formData = new FormData();
  formData.set("originQuery", "?demo=premium-lawyer-demo&modelName=Premium+Lawyer");

  assert.deepEqual(resolveProposalReferenceFromFormData(formData), {
    type: "demo",
    slug: "premium-lawyer-demo",
    label: "Premium Lawyer",
    sectorSlug: undefined
  });
});
