import test from "node:test";
import assert from "node:assert/strict";

import { ProjectStatus } from "@prisma/client";

import { createProposalWithClient } from "@/lib/quotes/create-proposal-with-client";

function createDbStub(projectCount = 0) {
  const writes = {
    projects: [] as Record<string, unknown>[],
    quotes: [] as Record<string, unknown>[]
  };

  const tx = {
    lead: {
      findFirst: async () => null,
      create: async ({ data }: { data: Record<string, unknown> }) => ({ id: "lead_1", ...data }),
      update: async ({ data }: { data: Record<string, unknown> }) => ({ id: "lead_1", ...data })
    },
    project: {
      count: async () => projectCount,
      findUnique: async () => null,
      create: async ({ data }: { data: Record<string, unknown> }) => {
        writes.projects.push(data);
        return { id: `project_${writes.projects.length}`, ...data };
      }
    },
    projectPhase: {
      createMany: async () => ({ count: 3 })
    },
    projectUpdate: {
      create: async ({ data }: { data: Record<string, unknown> }) => data
    },
    quoteRequest: {
      create: async ({ data }: { data: Record<string, unknown> }) => {
        writes.quotes.push(data);
        return { id: `quote_${writes.quotes.length}`, ...data };
      }
    },
    auditLog: {
      create: async ({ data }: { data: Record<string, unknown> }) => data
    },
    service: {
      findFirst: async () => null
    },
    demoPage: {
      findFirst: async () => null
    },
    user: {}
  };

  return {
    writes,
    db: {
      async $transaction<T>(callback: (innerTx: typeof tx) => Promise<T>) {
        return callback(tx);
      },
      lead: tx.lead,
      project: tx.project,
      projectPhase: tx.projectPhase,
      projectUpdate: tx.projectUpdate,
      quoteRequest: tx.quoteRequest,
      auditLog: tx.auditLog,
      service: tx.service,
      demoPage: tx.demoPage,
      user: tx.user
    } as any
  };
}

test("new email creates new client and first project", async () => {
  const { db, writes } = createDbStub(0);

  const result = await createProposalWithClient(
    db,
    {
      values: {
        name: "Ana",
        email: "ana@example.com",
        company: "Studio Ana",
        projectType: "Web Business",
        budgetRange: "899 €",
        objectives: "Necesito una web corporativa premium."
      },
      source: "main_contract",
      originPath: "/quote",
      originQuery: "?flowSource=main_contract",
      originUrl: "https://example.com/quote?flowSource=main_contract",
      privacyConsentAcceptedAt: new Date("2026-03-27T10:00:00.000Z")
    },
    {
      ensureClientUserByEmail: async () =>
        ({
          id: "client_new",
          email: "ana@example.com",
          name: "Ana",
          companyName: "Studio Ana",
          phone: null,
          passwordHash: null
        }) as any,
      findExistingClientUserByIdentity: async () => ({ user: null, matchType: null }),
      resolveQuoteServiceSelection: async () => null,
      logger: { info() {}, error() {} }
    }
  );

  assert.equal(result.clientUser.id, "client_new");
  assert.equal(result.isAdditionalProject, false);
  assert.equal(result.project.status, ProjectStatus.PENDING_BRIEFING);
  assert.equal(writes.projects[0]?.status, ProjectStatus.PENDING_BRIEFING);
  assert.equal(writes.quotes[0]?.projectId, "project_1");
});

test("existing email reuses client and creates second project as pending approval", async () => {
  const { db, writes } = createDbStub(1);

  const result = await createProposalWithClient(
    db,
    {
      values: {
        name: "Ana",
        email: "ana@example.com",
        company: "Studio Ana",
        projectType: "Nueva landing",
        budgetRange: "499 €",
        objectives: "Necesito una segunda landing."
      },
      source: "main_contract",
      originPath: "/quote",
      originQuery: "?flowSource=main_contract",
      originUrl: "https://example.com/quote?flowSource=main_contract",
      privacyConsentAcceptedAt: new Date("2026-03-27T10:00:00.000Z")
    },
    {
      ensureClientUserByEmail: async () =>
        ({
          id: "client_existing",
          email: "ana@example.com",
          name: "Ana",
          companyName: "Studio Ana",
          phone: null,
          passwordHash: "hash"
        }) as any,
      findExistingClientUserByIdentity: async () =>
        ({
          user: {
            id: "client_existing",
            role: "CLIENT",
            name: "Ana",
            email: "ana@example.com",
            phone: null,
            companyName: "Studio Ana",
            passwordHash: "hash",
            emailVerified: null
          },
          matchType: "email"
        }) as any,
      resolveQuoteServiceSelection: async () => null,
      logger: { info() {}, error() {} }
    }
  );

  assert.equal(result.clientUser.id, "client_existing");
  assert.equal(result.isAdditionalProject, true);
  assert.equal(result.project.status, ProjectStatus.PENDING_APPROVAL);
  assert.equal(writes.projects[0]?.status, ProjectStatus.PENDING_APPROVAL);
});

test("existing email from catalog flow reuses client and creates new project", async () => {
  const { db, writes } = createDbStub(2);

  const result = await createProposalWithClient(
    db,
    {
      values: {
        name: "Luis",
        email: "luis@example.com",
        company: "Luis Studio",
        projectType: "Web a medida",
        budgetRange: "Presupuesto personalizado",
        objectives: "Quiero adaptar una demo."
      },
      source: "catalog_contract",
      quoteReference: {
        type: "demo",
        slug: "premium-lawyer-demo"
      },
      originPath: "/quote",
      originQuery: "?flowSource=catalog_contract&demo=premium-lawyer-demo",
      originUrl: "https://example.com/quote?flowSource=catalog_contract&demo=premium-lawyer-demo",
      privacyConsentAcceptedAt: new Date("2026-03-27T10:00:00.000Z")
    },
    {
      ensureClientUserByEmail: async () =>
        ({
          id: "client_catalog",
          email: "luis@example.com",
          name: "Luis",
          companyName: "Luis Studio",
          phone: null,
          passwordHash: "hash"
        }) as any,
      findExistingClientUserByIdentity: async () =>
        ({
          user: {
            id: "client_catalog",
            role: "CLIENT",
            name: "Luis",
            email: "luis@example.com",
            phone: null,
            companyName: "Luis Studio",
            passwordHash: "hash",
            emailVerified: null
          },
          matchType: "email"
        }) as any,
      resolveQuoteServiceSelection: async () => null,
      logger: { info() {}, error() {} }
    }
  );

  assert.equal(result.clientUser.id, "client_catalog");
  assert.equal(result.project.status, ProjectStatus.PENDING_APPROVAL);
  assert.equal(writes.quotes[0]?.source, "catalog_contract");
});

test("existing client third project also starts as pending approval", async () => {
  const { db } = createDbStub(2);

  const result = await createProposalWithClient(
    db,
    {
      values: {
        name: "Ana",
        email: "ana@example.com",
        company: "Studio Ana",
        projectType: "Tercer proyecto",
        budgetRange: "1490 €",
        objectives: "Tercer proyecto para el mismo cliente."
      },
      source: "main_contract",
      originPath: "/quote",
      originQuery: "?flowSource=main_contract",
      originUrl: "https://example.com/quote?flowSource=main_contract",
      privacyConsentAcceptedAt: new Date("2026-03-27T10:00:00.000Z")
    },
    {
      ensureClientUserByEmail: async () =>
        ({
          id: "client_existing",
          email: "ana@example.com",
          name: "Ana",
          companyName: "Studio Ana",
          phone: null,
          passwordHash: "hash"
        }) as any,
      findExistingClientUserByIdentity: async () =>
        ({
          user: {
            id: "client_existing",
            role: "CLIENT",
            name: "Ana",
            email: "ana@example.com",
            phone: null,
            companyName: "Studio Ana",
            passwordHash: "hash",
            emailVerified: null
          },
          matchType: "email"
        }) as any,
      resolveQuoteServiceSelection: async () => null,
      logger: { info() {}, error() {} }
    }
  );

  assert.equal(result.project.status, ProjectStatus.PENDING_APPROVAL);
});
