import { Prisma } from "@prisma/client";

import { prisma } from "@/lib/prisma";

export type PhaseProposalDefinition = {
  objective: string | null;
  functionalScope: string | null;
  technicalScope: string | null;
  roadmap: string | null;
  deliverables: string | null;
  exclusions: string | null;
  notes: string | null;
};

export const emptyPhaseProposalDefinition: PhaseProposalDefinition = {
  objective: null,
  functionalScope: null,
  technicalScope: null,
  roadmap: null,
  deliverables: null,
  exclusions: null,
  notes: null
};

let phaseProposalDefinitionColumnPromise: Promise<boolean> | null = null;

function normalizeText(value: unknown) {
  if (typeof value !== "string") {
    return null;
  }

  const trimmed = value.trim();
  return trimmed.length > 0 ? trimmed : null;
}

export function normalizePhaseProposalDefinition(
  raw: unknown
): PhaseProposalDefinition | null {
  if (!raw || typeof raw !== "object") {
    return null;
  }

  const record = raw as Record<string, unknown>;
  const normalized: PhaseProposalDefinition = {
    objective: normalizeText(record.objective),
    functionalScope: normalizeText(record.functionalScope),
    technicalScope: normalizeText(record.technicalScope),
    roadmap: normalizeText(record.roadmap),
    deliverables: normalizeText(record.deliverables),
    exclusions: normalizeText(record.exclusions),
    notes: normalizeText(record.notes)
  };

  return Object.values(normalized).some(Boolean) ? normalized : null;
}

export async function hasPhaseProposalDefinitionColumn() {
  if (!phaseProposalDefinitionColumnPromise) {
    phaseProposalDefinitionColumnPromise = prisma
      .$queryRaw<Array<{ column_name: string }>>(Prisma.sql`
        SELECT column_name
        FROM information_schema.columns
        WHERE table_schema = 'public'
          AND table_name = 'project_phases'
          AND column_name = 'proposalDefinition'
      `)
      .then((rows) => rows.some((row) => row.column_name === "proposalDefinition"), () => false);
  }

  return phaseProposalDefinitionColumnPromise;
}

export function hasDetailedPhaseProposal(
  phase:
    | {
        orderIndex: number;
        proposalDefinition?: PhaseProposalDefinition | null;
      }
    | null
    | undefined
) {
  return phase?.orderIndex === 1 && Boolean(phase.proposalDefinition);
}

export function getPhaseProposalSections(
  definition: PhaseProposalDefinition | null | undefined
) {
  if (!definition) {
    return [];
  }

  return [
    { key: "objective", title: "Objetivo del proyecto", content: definition.objective },
    { key: "functionalScope", title: "Alcance funcional", content: definition.functionalScope },
    { key: "technicalScope", title: "Alcance tecnico", content: definition.technicalScope },
    { key: "roadmap", title: "Estructura inicial / roadmap", content: definition.roadmap },
    { key: "deliverables", title: "Entregables de esta fase", content: definition.deliverables },
    { key: "exclusions", title: "Exclusiones / no incluido", content: definition.exclusions },
    { key: "notes", title: "Observaciones", content: definition.notes }
  ].filter((section) => section.content);
}
