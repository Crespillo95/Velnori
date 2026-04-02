import test from "node:test";
import assert from "node:assert/strict";

import {
  getPhaseProposalSections,
  hasDetailedPhaseProposal,
  normalizePhaseProposalDefinition
} from "@/lib/projects/proposal-definition";

test("admin can save detailed phase 1 proposal content as a structured object", () => {
  const result = normalizePhaseProposalDefinition({
    objective: "Definir una base clara para la web",
    functionalScope: "Home, servicios, contacto",
    technicalScope: "Next.js, formulario y panel admin",
    roadmap: "Kickoff, estructura inicial y primera base",
    deliverables: "Definicion validada",
    exclusions: "SEO avanzado fuera de fase",
    notes: "Pendiente de materiales finales"
  });

  assert.equal(result?.objective, "Definir una base clara para la web");
  assert.equal(result?.technicalScope, "Next.js, formulario y panel admin");
});

test("client can view detailed phase 1 proposal content in read-only sections", () => {
  const sections = getPhaseProposalSections(
    normalizePhaseProposalDefinition({
      objective: "Objetivo",
      functionalScope: "Funcional",
      technicalScope: "Tecnico",
      roadmap: "Roadmap",
      deliverables: "Entregables",
      exclusions: "Exclusiones",
      notes: "Notas"
    })
  );

  assert.equal(sections.length, 7);
  assert.equal(sections[0]?.title, "Objetivo del proyecto");
  assert.equal(sections[1]?.title, "Alcance funcional");
});

test("collapsed expanded behavior is enabled only for detailed phase 1 proposals", () => {
  assert.equal(
    hasDetailedPhaseProposal({
      orderIndex: 1,
      proposalDefinition: normalizePhaseProposalDefinition({ objective: "Objetivo" })
    }),
    true
  );
  assert.equal(
    hasDetailedPhaseProposal({
      orderIndex: 1,
      proposalDefinition: null
    }),
    false
  );
});

test("phase 2 and phase 3 remain simple even if the helper receives detail data", () => {
  assert.equal(
    hasDetailedPhaseProposal({
      orderIndex: 2,
      proposalDefinition: normalizePhaseProposalDefinition({ objective: "No usar" })
    }),
    false
  );
  assert.equal(
    hasDetailedPhaseProposal({
      orderIndex: 3,
      proposalDefinition: normalizePhaseProposalDefinition({ objective: "No usar" })
    }),
    false
  );
});
