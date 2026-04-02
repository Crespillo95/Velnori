import test from "node:test";
import assert from "node:assert/strict";

import { ProjectStatus, ProjectWorkflowPhase } from "@prisma/client";

import { buildAdminClientWorkspaceFromData } from "@/lib/admin/client-workspace";

function createProject(id: string, name: string, status: ProjectStatus) {
  return {
    id,
    userId: "client_1",
    demoPageId: null,
    slug: `${id}-slug`,
    name,
    description: null,
    serviceType: name,
    totalPriceCents: 0,
    currency: "EUR",
    requireSequentialPhasePayments: true,
    status,
    workflowPhase: ProjectWorkflowPhase.INTAKE,
    progress: status === ProjectStatus.PENDING_APPROVAL ? 0 : 5,
    currentPhase: status === ProjectStatus.PENDING_APPROVAL ? "Pendiente de aprobación" : "Alta de proyecto",
    nextStep: null,
    clientStatusTitle: null,
    clientStatusDescription: null,
    workspaceFolderName: null,
    workspacePath: null,
    webCreatedAt: null,
    webEntryPath: null,
    webAccessPath: null,
    lastUpdateAt: new Date("2026-03-27T10:00:00.000Z"),
    startedAt: null,
    launchedAt: null,
    stagingUrl: null,
    launchUrl: null,
    demoPage: null,
    phases: [],
    payments: [],
    updates: [],
    createdAt: new Date("2026-03-27T10:00:00.000Z"),
    updatedAt: new Date("2026-03-27T10:00:00.000Z")
  };
}

test("admin client workspace shows multiple projects under the same client", () => {
  const workspace = buildAdminClientWorkspaceFromData(
    [
      {
        id: "client_1",
        role: "CLIENT",
        name: "Ana",
        email: "ana@example.com",
        phone: null,
        companyName: "Studio Ana",
        createdAt: new Date("2026-03-27T10:00:00.000Z"),
        updatedAt: new Date("2026-03-27T10:00:00.000Z"),
        emailVerified: null,
        passwordHash: "hash",
        accessInvites: [],
        quoteRequests: [],
        projects: [
          createProject("project_1", "Web Business", ProjectStatus.PENDING_BRIEFING),
          createProject("project_2", "Nueva landing", ProjectStatus.PENDING_APPROVAL)
        ]
      } as any
    ],
    []
  );

  assert.equal(workspace.length, 1);
  assert.equal(
    workspace[0].records.filter((record) => record.kind === "MANAGED_PROJECT").length,
    2
  );
  assert.equal(
    workspace[0].records.some(
      (record) =>
        record.kind === "MANAGED_PROJECT" &&
        record.project.status === ProjectStatus.PENDING_APPROVAL
    ),
    true
  );
});
