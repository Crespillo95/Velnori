import { UserRole, type Prisma } from "@prisma/client";

import { prisma } from "@/lib/prisma";
import {
  buildClientPortalAccessState,
  type ClientPortalAccessState
} from "@/lib/portal/invites";
import { buildProjectTrackingState } from "@/lib/projects/access";
import {
  hasPhaseProposalDefinitionColumn,
  normalizePhaseProposalDefinition
} from "@/lib/projects/proposal-definition";
import { hasProjectWebMetadataColumns, normalizeProjectWebAccessReference } from "@/lib/projects/web";
import { buildCanonicalDemoPath } from "@/lib/seo/demo-routes";
import type {
  AdminClientProject,
  PortalProjectPayment,
  PortalProjectPhase
} from "@/lib/portal/types";

export type AdminClientQuoteRequest = {
  id: string;
  userId: string | null;
  projectId: string | null;
  serviceId: string | null;
  serviceName: string | null;
  serviceSlug: string | null;
  serviceSelection: string | null;
  name: string;
  email: string;
  phone: string | null;
  company: string | null;
  budgetRange: string;
  timeline: string | null;
  projectType: string;
  objectives: string;
  references: string | null;
  source: string | null;
  originPath: string | null;
  originQuery: string | null;
  originUrl: string | null;
  status: "NEW" | "REVIEWING" | "SENT" | "ACCEPTED" | "REJECTED";
  createdAt: Date;
  updatedAt: Date;
};

export type AdminClientWorkspaceRecord =
  | {
      key: string;
      kind: "QUOTE_REQUEST";
      label: string;
      updatedAt: Date;
      createdAt: Date;
      quoteRequest: AdminClientQuoteRequest;
    }
  | {
      key: string;
      kind: "MANAGED_PROJECT";
      label: string;
      updatedAt: Date;
      createdAt: Date;
      project: AdminClientProject;
    };

export type AdminClientWorkspaceClient = {
  key: string;
  userId: string | null;
  name: string;
  email: string;
  phone: string | null;
  companyName: string | null;
  createdAt: Date | null;
  updatedAt: Date | null;
  portalAccess: ClientPortalAccessState;
  records: AdminClientWorkspaceRecord[];
};

type ProjectRecord = any;

type QuoteRequestRecord = Prisma.QuoteRequestGetPayload<{
  include: {
    service: {
      select: {
        id: true;
        name: true;
        slug: true;
      };
    };
  };
}>;

type ClientRecord = any;

function buildWorkspaceProjectPhaseSelect(includeProposalDefinition: boolean) {
  return {
    id: true,
    paymentPhaseKey: true,
    title: true,
    description: true,
    ...(includeProposalDefinition ? { proposalDefinition: true } : {}),
    deliverables: true,
    percentage: true,
    amountCents: true,
    orderIndex: true,
    status: true,
    isPublished: true,
    clientAcceptedAt: true,
    paymentStatus: true,
    paidAt: true,
    deliveredAt: true,
    approvedAt: true,
    createdAt: true,
    updatedAt: true,
    payments: {
      orderBy: {
        createdAt: "desc" as const
      }
    }
  } satisfies Prisma.ProjectPhaseSelect;
}

function buildProjectWorkspaceSelect(includeWebMetadata: boolean, includeProposalDefinition: boolean) {
  return {
    id: true,
    userId: true,
    demoPageId: true,
    slug: true,
    name: true,
    description: true,
    serviceType: true,
    totalPriceCents: true,
    currency: true,
    requireSequentialPhasePayments: true,
    status: true,
    workflowPhase: true,
    progress: true,
    currentPhase: true,
    nextStep: true,
    clientStatusTitle: true,
    clientStatusDescription: true,
    workspaceFolderName: true,
    workspacePath: true,
    createdAt: true,
    updatedAt: true,
    ...(includeWebMetadata
      ? {
          webCreatedAt: true,
          webEntryPath: true,
          webAccessPath: true
        }
      : {}),
    lastUpdateAt: true,
    startedAt: true,
    launchedAt: true,
    stagingUrl: true,
    launchUrl: true,
    demoPage: {
      include: {
        model: {
          include: {
            category: true
          }
        }
      }
    },
    phases: {
      select: buildWorkspaceProjectPhaseSelect(includeProposalDefinition),
      orderBy: {
        orderIndex: "asc"
      }
    },
    payments: {
      orderBy: {
        createdAt: "desc"
      }
    },
    updates: {
      orderBy: {
        createdAt: "desc"
      }
    }
  } satisfies Prisma.ProjectSelect;
}

function mapProjectPhases(phases: ProjectRecord["phases"]): PortalProjectPhase[] {
  return phases.slice(0, 3).map((phase: any) => ({
    id: phase.id,
    paymentPhaseKey: phase.paymentPhaseKey,
    title: phase.title,
    description: phase.description,
    proposalDefinition: normalizePhaseProposalDefinition(phase.proposalDefinition),
    deliverables: phase.deliverables,
    percentage: phase.percentage,
    amountCents: phase.amountCents,
    orderIndex: phase.orderIndex,
    status: phase.status,
    isPublished: phase.isPublished,
    clientAcceptedAt: phase.clientAcceptedAt,
    paymentStatus: phase.paymentStatus,
    paidAt: phase.paidAt,
    deliveredAt: phase.deliveredAt,
    approvedAt: phase.approvedAt,
    createdAt: phase.createdAt,
    updatedAt: phase.updatedAt,
    latestPayment: phase.payments[0]
      ? {
          id: phase.payments[0].id,
          clientId: phase.payments[0].clientId,
          projectId: phase.payments[0].projectId,
          phaseId: phase.payments[0].phaseId,
          concept: phase.payments[0].concept,
          paymentPhaseKey: phase.payments[0].paymentPhaseKey,
          provider: phase.payments[0].provider,
          stripeCustomerId: phase.payments[0].stripeCustomerId,
          stripeSessionId: phase.payments[0].stripeSessionId,
          stripePaymentIntentId: phase.payments[0].stripePaymentIntentId,
          providerPaymentId: phase.payments[0].providerPaymentId,
          providerCheckoutId: phase.payments[0].providerCheckoutId,
          checkoutUrl: phase.payments[0].checkoutUrl,
          checkoutExpiresAt: phase.payments[0].checkoutExpiresAt,
          amountCents: phase.payments[0].amountCents,
          currency: phase.payments[0].currency,
          status: phase.payments[0].status,
          dueAt: phase.payments[0].dueAt,
          paidAt: phase.payments[0].paidAt,
          canceledAt: phase.payments[0].canceledAt,
          lastSentAt: phase.payments[0].lastSentAt,
          failureCode: phase.payments[0].failureCode,
          failureMessage: phase.payments[0].failureMessage,
          createdAt: phase.payments[0].createdAt,
          updatedAt: phase.payments[0].updatedAt
        }
      : null
  }));
}

function mapProjectPayments(payments: ProjectRecord["payments"]): PortalProjectPayment[] {
  return payments.map((payment: any) => ({
    id: payment.id,
    clientId: payment.clientId,
    projectId: payment.projectId,
    phaseId: payment.phaseId,
    concept: payment.concept,
    paymentPhaseKey: payment.paymentPhaseKey,
    provider: payment.provider,
    stripeCustomerId: payment.stripeCustomerId,
    stripeSessionId: payment.stripeSessionId,
    stripePaymentIntentId: payment.stripePaymentIntentId,
    providerPaymentId: payment.providerPaymentId,
    providerCheckoutId: payment.providerCheckoutId,
    checkoutUrl: payment.checkoutUrl,
    checkoutExpiresAt: payment.checkoutExpiresAt,
    amountCents: payment.amountCents,
    currency: payment.currency,
    status: payment.status,
    dueAt: payment.dueAt,
    paidAt: payment.paidAt,
    canceledAt: payment.canceledAt,
    lastSentAt: payment.lastSentAt,
    failureCode: payment.failureCode,
    failureMessage: payment.failureMessage,
    createdAt: payment.createdAt,
    updatedAt: payment.updatedAt
  }));
}

function mapManagedProject(project: ProjectRecord): AdminClientProject {
  const phases = mapProjectPhases(project.phases);
  const trackingState = buildProjectTrackingState({
    id: project.id,
    name: project.name,
    workflowPhase: project.workflowPhase,
    phases
  });

  return {
    id: project.id,
    slug: project.slug,
    name: project.name,
    description: project.description,
    serviceType: project.serviceType,
    totalPriceCents: project.totalPriceCents,
    currency: project.currency,
    requireSequentialPhasePayments: project.requireSequentialPhasePayments,
    demoPageId: project.demoPageId,
    assignedDemo: project.demoPage
      ? {
          id: project.demoPage.id,
          slug: project.demoPage.slug,
          businessName: project.demoPage.businessName,
          sector: project.demoPage.sector,
          href: buildCanonicalDemoPath(project.demoPage.slug, {
            categorySlug: project.demoPage.model.category.slug,
            sector: project.demoPage.sector
          })
        }
      : null,
    status: project.status,
    workflowPhase: project.workflowPhase,
    progress: project.progress,
    currentPhase: project.currentPhase,
    nextStep: project.nextStep,
    clientStatusTitle: project.clientStatusTitle,
    clientStatusDescription: project.clientStatusDescription,
    workspaceFolderName: project.workspaceFolderName,
    workspacePath: project.workspacePath,
    webCreatedAt: "webCreatedAt" in project ? project.webCreatedAt ?? null : null,
    webEntryPath: "webEntryPath" in project ? project.webEntryPath ?? null : null,
    webAccessPath: "webAccessPath" in project ? project.webAccessPath ?? null : null,
    lastUpdateAt: project.lastUpdateAt,
    startedAt: project.startedAt,
    launchedAt: project.launchedAt,
    stagingUrl: project.stagingUrl,
      launchUrl: project.launchUrl,
      phases,
      updates: project.updates.map((update: any) => ({
      id: update.id,
      phaseId: update.phaseId,
      title: update.title,
      message: update.message,
      updateType: update.updateType,
      workflowPhaseSnapshot: update.workflowPhaseSnapshot,
      progressSnapshot: update.progressSnapshot,
      visibleToClient: update.visibleToClient,
      metadata: (update.metadata as Record<string, unknown> | null) ?? null,
      createdAt: update.createdAt
    })),
    paymentTimeline: mapProjectPayments(project.payments),
    canAccessTracking: trackingState.canAccessTracking,
    canAccessTrackingView: trackingState.canAccessTrackingView,
    webPreviewUrl:
      normalizeProjectWebAccessReference(project.launchUrl) ??
      normalizeProjectWebAccessReference("webAccessPath" in project ? project.webAccessPath : null) ??
      normalizeProjectWebAccessReference(project.stagingUrl) ??
      (project.demoPage
        ? buildCanonicalDemoPath(project.demoPage.slug, {
            categorySlug: project.demoPage.model.category.slug,
            sector: project.demoPage.sector
          })
        : null),
    user: {
      id: project.userId,
      name: "",
      email: "",
      companyName: null
    }
  };
}

function mapQuoteRequest(quoteRequest: QuoteRequestRecord): AdminClientQuoteRequest {
  return {
    id: quoteRequest.id,
    userId: quoteRequest.userId,
    projectId: quoteRequest.projectId,
    serviceId: quoteRequest.serviceId,
    serviceName: quoteRequest.service?.name ?? null,
    serviceSlug: quoteRequest.service?.slug ?? null,
    serviceSelection: quoteRequest.serviceSelection,
    name: quoteRequest.name,
    email: quoteRequest.email,
    phone: quoteRequest.phone,
    company: quoteRequest.company,
    budgetRange: quoteRequest.budgetRange,
    timeline: quoteRequest.timeline,
    projectType: quoteRequest.projectType,
    objectives: quoteRequest.objectives,
    references: quoteRequest.references,
    source: quoteRequest.source,
    originPath: quoteRequest.originPath,
    originQuery: quoteRequest.originQuery,
    originUrl: quoteRequest.originUrl,
    status: quoteRequest.status,
    createdAt: quoteRequest.createdAt,
    updatedAt: quoteRequest.updatedAt
  };
}

function sortRecords(records: AdminClientWorkspaceRecord[]) {
  return [...records].sort(
    (left, right) => (right.updatedAt?.getTime() ?? 0) - (left.updatedAt?.getTime() ?? 0)
  );
}

function buildLinkedClientWorkspace(client: ClientRecord): AdminClientWorkspaceClient {
  const records = sortRecords([
    ...client.quoteRequests.map(
      (quoteRequest: any): AdminClientWorkspaceRecord => ({
        key: `quote:${quoteRequest.id}`,
        kind: "QUOTE_REQUEST",
        label: quoteRequest.projectType,
        createdAt: quoteRequest.createdAt,
        updatedAt: quoteRequest.updatedAt,
        quoteRequest: mapQuoteRequest(quoteRequest)
      })
    ),
    ...client.projects.map(
      (project: any): AdminClientWorkspaceRecord => ({
        key: `project:${project.id}`,
        kind: "MANAGED_PROJECT",
        label: project.name,
        createdAt: project.createdAt,
        updatedAt: project.updatedAt,
        project: {
          ...mapManagedProject(project),
          user: {
            id: client.id,
            name: client.name,
            email: client.email,
            companyName: client.companyName
          }
        }
      })
    )
  ]);

  return {
    key: `user:${client.id}`,
    userId: client.id,
    name: client.name,
    email: client.email,
    phone: client.phone,
    companyName: client.companyName,
    createdAt: client.createdAt,
    updatedAt: client.updatedAt,
    portalAccess: buildClientPortalAccessState({
      emailVerified: client.emailVerified,
      passwordHash: client.passwordHash,
      accessInvites: client.accessInvites
    }),
    records
  };
}

function buildEmailOnlyWorkspace(quotes: QuoteRequestRecord[]): AdminClientWorkspaceClient {
  const primaryQuote = [...quotes].sort(
    (left, right) => right.updatedAt.getTime() - left.updatedAt.getTime()
  )[0];
  const records = sortRecords(
    quotes.map(
      (quoteRequest): AdminClientWorkspaceRecord => ({
        key: `quote:${quoteRequest.id}`,
        kind: "QUOTE_REQUEST",
        label: quoteRequest.projectType,
        createdAt: quoteRequest.createdAt,
        updatedAt: quoteRequest.updatedAt,
        quoteRequest: mapQuoteRequest(quoteRequest)
      })
    )
  );

  return {
    key: `email:${primaryQuote.email.toLowerCase()}`,
    userId: null,
    name: primaryQuote.name,
    email: primaryQuote.email,
    phone: primaryQuote.phone,
    companyName: primaryQuote.company,
    createdAt: quotes.reduce(
      (earliest, current) =>
        current.createdAt.getTime() < earliest.getTime() ? current.createdAt : earliest,
      primaryQuote.createdAt
    ),
    updatedAt: primaryQuote.updatedAt,
    portalAccess: buildClientPortalAccessState({}),
    records
  };
}

export function buildAdminClientWorkspaceFromData(
  clients: ClientRecord[],
  unlinkedQuotes: QuoteRequestRecord[]
) {
  const quoteGroups = new Map<string, QuoteRequestRecord[]>();

  for (const quote of unlinkedQuotes) {
    const groupKey = quote.email.trim().toLowerCase();
    const current = quoteGroups.get(groupKey) ?? [];
    current.push(quote);
    quoteGroups.set(groupKey, current);
  }

  return [
    ...clients.map((client) => buildLinkedClientWorkspace(client as any)),
    ...[...quoteGroups.values()].map(buildEmailOnlyWorkspace)
  ].sort((left, right) => {
    const leftDate = left.updatedAt?.getTime() ?? 0;
    const rightDate = right.updatedAt?.getTime() ?? 0;
    return rightDate - leftDate;
  });
}

export async function getAdminClientWorkspace(): Promise<AdminClientWorkspaceClient[]> {
  const [includeWebMetadata, includeProposalDefinition] = await Promise.all([
    hasProjectWebMetadataColumns(),
    hasPhaseProposalDefinitionColumn()
  ]);
  const [clients, unlinkedQuotes] = await Promise.all([
    prisma.user.findMany({
      where: {
        role: UserRole.CLIENT
      },
      include: {
        projects: {
          select: buildProjectWorkspaceSelect(includeWebMetadata, includeProposalDefinition),
          orderBy: [{ updatedAt: "desc" }, { createdAt: "desc" }]
        },
        quoteRequests: {
          include: {
            service: {
              select: {
                id: true,
                name: true,
                slug: true
              }
            }
          },
          orderBy: [{ updatedAt: "desc" }, { createdAt: "desc" }]
        },
        accessInvites: {
          select: {
            id: true,
            email: true,
            createdAt: true,
            expiresAt: true,
            sentAt: true,
            acceptedAt: true
          },
          orderBy: [{ createdAt: "desc" }]
        }
      },
      orderBy: [{ updatedAt: "desc" }, { createdAt: "desc" }]
    }),
    prisma.quoteRequest.findMany({
      where: {
        userId: null
      },
      include: {
        service: {
          select: {
            id: true,
            name: true,
            slug: true
          }
        }
      },
      orderBy: [{ updatedAt: "desc" }, { createdAt: "desc" }]
    })
  ]);

  return buildAdminClientWorkspaceFromData(clients as ClientRecord[], unlinkedQuotes as QuoteRequestRecord[]);
}
