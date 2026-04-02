import test from "node:test";
import assert from "node:assert/strict";

import {
  PaymentPhaseKey,
  PaymentStatus,
  ProjectPhaseStatus,
  ProjectStatus
} from "@prisma/client";

import {
  buildSimpleLifecycle,
  canActivateSimpleLifecyclePhase
} from "@/lib/projects/lifecycle";
import { buildProjectPhaseActivationEmailContent } from "@/lib/portal/email";
import { normalizePhaseProposalDefinition } from "@/lib/projects/proposal-definition";

function buildProject(phases: Array<{
  orderIndex: number;
  title?: string;
  isPublished?: boolean;
  clientAcceptedAt?: Date | null;
  paymentStatus: PaymentStatus;
  status: ProjectPhaseStatus;
  proposalDefinition?: ReturnType<typeof normalizePhaseProposalDefinition>;
}>) {
  return {
    id: "project_1",
    name: "Proyecto demo",
    status: ProjectStatus.PENDING_APPROVAL,
    currency: "EUR",
    totalPriceCents: 10_000,
    currentPhase: null,
    phases: phases.map((phase) => ({
      id: `phase_${phase.orderIndex}`,
      orderIndex: phase.orderIndex,
      title: phase.title ?? `Fase ${phase.orderIndex}`,
      description: `Resumen ${phase.orderIndex}`,
      proposalDefinition: phase.proposalDefinition ?? null,
      amountCents: phase.orderIndex === 2 ? 2_000 : 4_000,
      paymentPhaseKey:
        phase.orderIndex === 1
          ? PaymentPhaseKey.PHASE_1_INITIAL
          : phase.orderIndex === 2
            ? PaymentPhaseKey.PHASE_2_ADVANCED
            : PaymentPhaseKey.PHASE_3_FINAL,
      isPublished: phase.isPublished ?? false,
      clientAcceptedAt: phase.clientAcceptedAt ?? null,
      paymentStatus: phase.paymentStatus,
      status: phase.status
    }))
  };
}

test("admin sends phase 1 proposal and client can see it as sent", () => {
  const lifecycle = buildSimpleLifecycle(
    buildProject([
      {
        orderIndex: 1,
        isPublished: true,
        paymentStatus: PaymentStatus.PENDING,
        status: ProjectPhaseStatus.PENDING_CLIENT_REVIEW
      },
      { orderIndex: 2, paymentStatus: PaymentStatus.PENDING, status: ProjectPhaseStatus.DRAFT },
      { orderIndex: 3, paymentStatus: PaymentStatus.PENDING, status: ProjectPhaseStatus.DRAFT }
    ])
  );

  assert.equal(lifecycle.phases[0]?.proposalStatus, "sent");
  assert.equal(lifecycle.phases[0]?.phaseStatus, "ready");
});

test("client accepts phase 1 and acceptance is stored in lifecycle state", () => {
  const acceptedAt = new Date("2026-03-27T10:00:00.000Z");
  const lifecycle = buildSimpleLifecycle(
    buildProject([
      {
        orderIndex: 1,
        isPublished: true,
        clientAcceptedAt: acceptedAt,
        paymentStatus: PaymentStatus.PENDING,
        status: ProjectPhaseStatus.AWAITING_PAYMENT
      },
      { orderIndex: 2, paymentStatus: PaymentStatus.PENDING, status: ProjectPhaseStatus.DRAFT },
      { orderIndex: 3, paymentStatus: PaymentStatus.PENDING, status: ProjectPhaseStatus.DRAFT }
    ])
  );

  assert.equal(lifecycle.phases[0]?.proposalStatus, "accepted");
});

test("phase 1 payment confirmed activates phase 1", () => {
  const lifecycle = buildSimpleLifecycle(
    buildProject([
      {
        orderIndex: 1,
        isPublished: true,
        clientAcceptedAt: new Date("2026-03-27T10:00:00.000Z"),
        paymentStatus: PaymentStatus.PAID,
        status: ProjectPhaseStatus.IN_PROGRESS
      },
      { orderIndex: 2, paymentStatus: PaymentStatus.PENDING, status: ProjectPhaseStatus.DRAFT },
      { orderIndex: 3, paymentStatus: PaymentStatus.PENDING, status: ProjectPhaseStatus.DRAFT }
    ])
  );

  assert.equal(lifecycle.phases[0]?.phaseStatus, "active");
});

test("acceptance flow still works after adding detailed phase 1 content", () => {
  const lifecycle = buildSimpleLifecycle(
    buildProject([
      {
        orderIndex: 1,
        isPublished: true,
        clientAcceptedAt: new Date("2026-03-27T10:00:00.000Z"),
        paymentStatus: PaymentStatus.PAID,
        status: ProjectPhaseStatus.PAID,
        proposalDefinition: normalizePhaseProposalDefinition({
          objective: "Objetivo inicial",
          technicalScope: "Stack base",
          roadmap: "Roadmap inicial"
        })
      },
      { orderIndex: 2, paymentStatus: PaymentStatus.PENDING, status: ProjectPhaseStatus.DRAFT },
      { orderIndex: 3, paymentStatus: PaymentStatus.PENDING, status: ProjectPhaseStatus.DRAFT }
    ])
  );

  assert.equal(canActivateSimpleLifecyclePhase(lifecycle, 1), true);
});

test("phase 2 can move from sent to accepted and paid before activation", () => {
  const lifecycle = buildSimpleLifecycle(
    buildProject([
      {
        orderIndex: 1,
        isPublished: true,
        clientAcceptedAt: new Date("2026-03-27T10:00:00.000Z"),
        paymentStatus: PaymentStatus.PAID,
        status: ProjectPhaseStatus.IN_PROGRESS
      },
      {
        orderIndex: 2,
        isPublished: true,
        clientAcceptedAt: new Date("2026-03-28T10:00:00.000Z"),
        paymentStatus: PaymentStatus.PAID,
        status: ProjectPhaseStatus.PAID
      },
      { orderIndex: 3, paymentStatus: PaymentStatus.PENDING, status: ProjectPhaseStatus.DRAFT }
    ])
  );

  assert.equal(lifecycle.phases[1]?.proposalStatus, "accepted");
  assert.equal(lifecycle.phases[1]?.paymentStatus, "paid");
  assert.equal(canActivateSimpleLifecyclePhase(lifecycle, 2), true);
});

test("phase 3 can move from sent to accepted and paid before activation", () => {
  const lifecycle = buildSimpleLifecycle(
    buildProject([
      {
        orderIndex: 1,
        isPublished: true,
        clientAcceptedAt: new Date("2026-03-27T10:00:00.000Z"),
        paymentStatus: PaymentStatus.PAID,
        status: ProjectPhaseStatus.CLOSED
      },
      {
        orderIndex: 2,
        isPublished: true,
        clientAcceptedAt: new Date("2026-03-28T10:00:00.000Z"),
        paymentStatus: PaymentStatus.PAID,
        status: ProjectPhaseStatus.IN_PROGRESS
      },
      {
        orderIndex: 3,
        isPublished: true,
        clientAcceptedAt: new Date("2026-03-29T10:00:00.000Z"),
        paymentStatus: PaymentStatus.PAID,
        status: ProjectPhaseStatus.PAID
      }
    ])
  );

  assert.equal(lifecycle.phases[2]?.proposalStatus, "accepted");
  assert.equal(lifecycle.phases[2]?.paymentStatus, "paid");
  assert.equal(canActivateSimpleLifecyclePhase(lifecycle, 3), true);
});

test("phase cannot activate without both acceptance and payment", () => {
  const missingAcceptance = buildSimpleLifecycle(
    buildProject([
      {
        orderIndex: 1,
        isPublished: true,
        paymentStatus: PaymentStatus.PAID,
        status: ProjectPhaseStatus.PAID
      },
      { orderIndex: 2, paymentStatus: PaymentStatus.PENDING, status: ProjectPhaseStatus.DRAFT },
      { orderIndex: 3, paymentStatus: PaymentStatus.PENDING, status: ProjectPhaseStatus.DRAFT }
    ])
  );
  const missingPayment = buildSimpleLifecycle(
    buildProject([
      {
        orderIndex: 1,
        isPublished: true,
        clientAcceptedAt: new Date("2026-03-27T10:00:00.000Z"),
        paymentStatus: PaymentStatus.PENDING,
        status: ProjectPhaseStatus.AWAITING_PAYMENT
      },
      { orderIndex: 2, paymentStatus: PaymentStatus.PENDING, status: ProjectPhaseStatus.DRAFT },
      { orderIndex: 3, paymentStatus: PaymentStatus.PENDING, status: ProjectPhaseStatus.DRAFT }
    ])
  );

  assert.equal(canActivateSimpleLifecyclePhase(missingAcceptance, 1), false);
  assert.equal(canActivateSimpleLifecyclePhase(missingPayment, 1), false);
});

test("project exposes only 3 phases total", () => {
  const lifecycle = buildSimpleLifecycle(
    buildProject([
      { orderIndex: 1, paymentStatus: PaymentStatus.PENDING, status: ProjectPhaseStatus.DRAFT },
      { orderIndex: 2, paymentStatus: PaymentStatus.PENDING, status: ProjectPhaseStatus.DRAFT },
      { orderIndex: 3, paymentStatus: PaymentStatus.PENDING, status: ProjectPhaseStatus.DRAFT }
    ])
  );

  assert.equal(lifecycle.phases.length, 3);
});

test("activation email templates match the simplified 3 phase copy", () => {
  assert.deepEqual(buildProjectPhaseActivationEmailContent(1), {
    subject: "Fase 1 activada",
    body: "La Fase 1 de tu proyecto ya esta activa."
  });
  assert.deepEqual(buildProjectPhaseActivationEmailContent(2), {
    subject: "Fase 2 activada",
    body: "La Fase 2 de tu proyecto ya esta activa."
  });
  assert.deepEqual(buildProjectPhaseActivationEmailContent(3), {
    subject: "Fase 3 activada",
    body: "La Fase 3 de tu proyecto ya esta activa."
  });
});
