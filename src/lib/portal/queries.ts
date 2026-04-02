import { Prisma, SubscriptionStatus, UserRole } from "@prisma/client";

import { requireUserSession } from "@/lib/auth/user-session";
import { prisma } from "@/lib/prisma";
import { buildCanonicalDemoPath } from "@/lib/seo/demo-routes";
import { buildProjectTrackingState, isProjectFileVisibleToClient, isProjectUpdateVisibleToClient } from "@/lib/projects/access";
import {
  hasPhaseProposalDefinitionColumn,
  normalizePhaseProposalDefinition
} from "@/lib/projects/proposal-definition";
import { hasProjectWebMetadataColumns, normalizeProjectWebAccessReference } from "@/lib/projects/web";
import type {
  AdminClientProject,
  AdminClientIntakeGroup,
  AdminPortalClient,
  PortalDashboardData,
  PortalProjectPayment,
  PortalInvoice,
  PortalProject,
  PortalProjectPhase,
  PortalShellData,
  PortalSubscription,
  PortalViewer
} from "@/lib/portal/types";

async function resolvePortalScope(targetUserId?: string) {
  const session = await requireUserSession();

  return {
    session,
    scopedUserId:
      session.user.role === UserRole.ADMIN && targetUserId ? targetUserId : session.user.id
  };
}

type PortalViewerRecord = Prisma.UserGetPayload<{
  include: {
    clientProfile: true;
  };
}>;

type PortalProjectRecord = any;

type PortalSubscriptionRecord = Prisma.ClientSubscriptionGetPayload<Record<string, never>>;
type PortalInvoiceRecord = Prisma.ClientInvoiceGetPayload<Record<string, never>>;

function buildProjectPhaseSelect(includeProposalDefinition: boolean) {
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
      orderBy: { createdAt: "desc" as const }
    }
  } satisfies Prisma.ProjectPhaseSelect;
}

function buildProjectBaseSelect(includeWebMetadata: boolean) {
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
    launchUrl: true,
    stagingUrl: true
  } satisfies Prisma.ProjectSelect;
}

function mapPayment(payment: any): PortalProjectPayment {
  return {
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
  };
}

function mapViewer(user: PortalViewerRecord | null): PortalViewer | null {
  if (!user) {
    return null;
  }

  return {
    id: user.id,
    name: user.name,
    email: user.email,
    role: user.role,
    companyName: user.companyName,
    phone: user.phone,
    taxId: user.taxId,
    createdAt: user.createdAt,
    clientProfile: user.clientProfile
      ? {
          billingAddress: user.clientProfile.billingAddress,
          companyLegalName: user.clientProfile.companyLegalName,
          vatNumber: user.clientProfile.vatNumber,
          stripeCustomerId: user.clientProfile.stripeCustomerId
        }
      : null
  };
}

function mapPhases(phases: PortalProjectRecord["phases"]): PortalProjectPhase[] {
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
    latestPayment: phase.payments[0] ? mapPayment(phase.payments[0]) : null
  }));
}

function mapProject(project: PortalProjectRecord | null): PortalProject | null {
  if (!project) {
    return null;
  }

  const phases = mapPhases(project.phases);
  const trackingState = buildProjectTrackingState({
    id: project.id,
    name: project.name,
    workflowPhase: project.workflowPhase,
    phases
  });
  const activePhase = trackingState.activePhase;

  return {
    id: project.id,
    slug: project.slug,
    name: project.name,
    description: project.description,
    serviceType: project.serviceType,
    totalPriceCents: project.totalPriceCents,
    currency: project.currency,
    requireSequentialPhasePayments: project.requireSequentialPhasePayments,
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
    webCreatedAt: "webCreatedAt" in project ? project.webCreatedAt ?? null : null,
    webEntryPath: "webEntryPath" in project ? project.webEntryPath ?? null : null,
    webAccessPath: "webAccessPath" in project ? project.webAccessPath ?? null : null,
    lastUpdateAt: project.lastUpdateAt,
    launchUrl: project.launchUrl,
    stagingUrl: project.stagingUrl,
    createdAt: project.createdAt,
    updatedAt: project.updatedAt,
    startedAt: project.startedAt,
    launchedAt: project.launchedAt,
    phases,
    activePhase,
    canAccessTracking: trackingState.canAccessTracking,
    canAccessTrackingView: trackingState.canAccessTrackingView,
    trackingUnlockedAt: activePhase?.paidAt ?? null,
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
    paymentTimeline: project.payments.map((payment: any) => mapPayment(payment)),
    activity: project.activityLogs.map((entry: any) => ({
      id: entry.id,
      phaseId: entry.phaseId,
      actorType: entry.actorType,
      action: entry.action,
      description: entry.description,
      createdAt: entry.createdAt
    })),
    updates: project.updates
      .filter((update: any) => isProjectUpdateVisibleToClient(update, activePhase))
      .map((update: any) => ({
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
    files: project.files
      .filter((file: any) => isProjectFileVisibleToClient(file, activePhase))
      .map((file: any) => ({
        id: file.id,
        phaseId: file.phaseId,
        name: file.name,
        url: file.url,
        type: file.type,
        visibleToClient: file.visibleToClient,
        createdAt: file.createdAt
      }))
  };
}

function mapSubscription(subscription: PortalSubscriptionRecord | null): PortalSubscription | null {
  if (!subscription) {
    return null;
  }

  return subscription;
}

function mapInvoices(invoices: PortalInvoiceRecord[]): PortalInvoice[] {
  return invoices;
}

export async function getPortalViewer(targetUserId?: string) {
  const { scopedUserId } = await resolvePortalScope(targetUserId);

  const user = await prisma.user.findUnique({
    where: { id: scopedUserId },
    include: {
      clientProfile: true
    }
  });

  return mapViewer(user);
}

export async function getPortalProject(targetUserId?: string) {
  const { scopedUserId } = await resolvePortalScope(targetUserId);
  const [includeWebMetadata, includeProposalDefinition] = await Promise.all([
    hasProjectWebMetadataColumns(),
    hasPhaseProposalDefinitionColumn()
  ]);

  const project = await prisma.project.findFirst({
    where: {
      userId: scopedUserId
    },
    select: {
      ...buildProjectBaseSelect(includeWebMetadata),
      demoPage: {
        select: {
          id: true,
          slug: true,
          businessName: true,
          sector: true,
          model: {
            select: {
              category: true
            }
          }
        }
      },
      phases: {
        select: buildProjectPhaseSelect(includeProposalDefinition),
        orderBy: { orderIndex: "asc" }
      },
      payments: {
        orderBy: { createdAt: "desc" }
      },
      activityLogs: {
        orderBy: { createdAt: "desc" },
        take: 12
      },
      updates: {
        orderBy: { createdAt: "desc" }
      },
      files: {
        orderBy: { createdAt: "desc" }
      }
    },
    orderBy: [{ updatedAt: "desc" }, { createdAt: "desc" }]
  });

  return mapProject(project);
}

export async function getPortalShellData(targetUserId?: string): Promise<PortalShellData> {
  const [viewer, activeProject] = await Promise.all([
    getPortalViewer(targetUserId),
    getPortalProject(targetUserId)
  ]);

  return {
    viewer,
    activeProject
  };
}

export async function getPortalBilling(targetUserId?: string) {
  const { scopedUserId } = await resolvePortalScope(targetUserId);

  const [subscriptions, invoices, project] = await Promise.all([
    prisma.clientSubscription.findMany({
      where: { userId: scopedUserId },
      orderBy: [{ updatedAt: "desc" }, { createdAt: "desc" }]
    }),
    prisma.clientInvoice.findMany({
      where: { userId: scopedUserId },
      orderBy: [{ issuedAt: "desc" }, { createdAt: "desc" }]
    }),
    getPortalProject(targetUserId)
  ]);

  const subscription =
    subscriptions.find((item) => item.status === SubscriptionStatus.ACTIVE) ??
    subscriptions.find((item) => item.status === SubscriptionStatus.TRIALING) ??
    subscriptions.find((item) => item.status === SubscriptionStatus.PAST_DUE) ??
    subscriptions[0] ??
    null;

  return {
    subscription: mapSubscription(subscription),
    invoices: mapInvoices(invoices),
    project
  };
}

export async function getPortalDashboardData(targetUserId?: string): Promise<PortalDashboardData> {
  const [viewer, activeProject, billing] = await Promise.all([
    getPortalViewer(targetUserId),
    getPortalProject(targetUserId),
    getPortalBilling(targetUserId)
  ]);

  return {
    viewer,
    activeProject,
    latestVisibleUpdate: activeProject?.updates[0] ?? null,
    subscription: billing.subscription,
    invoices: billing.invoices
  };
}

export async function getPortalFiles(targetUserId?: string) {
  const { scopedUserId } = await resolvePortalScope(targetUserId);
  const includeProposalDefinition = await hasPhaseProposalDefinitionColumn();

  const projects = await prisma.project.findMany({
    where: {
      userId: scopedUserId
    },
    select: {
      id: true,
      name: true,
      slug: true,
      workflowPhase: true,
      phases: {
        select: buildProjectPhaseSelect(includeProposalDefinition),
        orderBy: { orderIndex: "asc" }
      },
      files: {
        orderBy: { createdAt: "desc" }
      }
    },
    orderBy: [{ updatedAt: "desc" }, { createdAt: "desc" }]
  });

  return projects.flatMap((project) => {
    const trackingState = buildProjectTrackingState({
      id: project.id,
      name: project.name,
      workflowPhase: project.workflowPhase,
      phases: project.phases
    });

    return project.files
      .filter((file) => isProjectFileVisibleToClient(file, trackingState.activePhase))
      .map((file) => ({
        id: file.id,
        name: file.name,
        url: file.url,
        type: file.type,
        visibleToClient: file.visibleToClient,
        createdAt: file.createdAt,
        project: {
          id: project.id,
          name: project.name,
          slug: project.slug
        }
      }));
  });
}

export async function getAdminClientProjects(): Promise<AdminClientProject[]> {
  const [includeWebMetadata, includeProposalDefinition] = await Promise.all([
    hasProjectWebMetadataColumns(),
    hasPhaseProposalDefinitionColumn()
  ]);
  const projects = await prisma.project.findMany({
    select: {
      ...buildProjectBaseSelect(includeWebMetadata),
      demoPage: {
        select: {
          id: true,
          slug: true,
          businessName: true,
          sector: true,
          model: {
            select: {
              category: true
            }
          }
        }
      },
      phases: {
        select: buildProjectPhaseSelect(includeProposalDefinition),
        orderBy: { orderIndex: "asc" }
      },
      payments: {
        orderBy: { createdAt: "desc" }
      },
      updates: {
        orderBy: { createdAt: "desc" }
      },
      user: {
        select: {
          id: true,
          name: true,
          email: true,
          companyName: true
        }
      }
    },
    orderBy: [{ updatedAt: "desc" }, { createdAt: "desc" }]
  });

  return projects.map((project) => {
    const phases = mapPhases(project.phases);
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
      updates: project.updates
        .map((update) => ({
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
        }))
        .filter((update) => isProjectUpdateVisibleToClient(update, trackingState.activePhase)),
      paymentTimeline: project.payments.map((payment) => mapPayment(payment)),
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
      user: project.user
    };
  });
}

export async function getAdminPortalClients(): Promise<AdminPortalClient[]> {
  const clients = await prisma.user.findMany({
    where: {
      role: UserRole.CLIENT
    },
    select: {
      id: true,
      name: true,
      email: true,
      companyName: true
    },
    orderBy: [{ companyName: "asc" }, { name: "asc" }]
  });

  return clients;
}

export async function getAdminPaymentsOverview() {
  const [clients, projects, payments] = await Promise.all([
    prisma.user.findMany({
      where: {
        role: UserRole.CLIENT
      },
      select: {
        id: true,
        name: true,
        email: true,
        companyName: true
      },
      orderBy: [{ companyName: "asc" }, { name: "asc" }]
    }),
    prisma.project.findMany({
      select: {
        id: true,
        name: true,
        userId: true,
        currency: true,
        requireSequentialPhasePayments: true
      },
      orderBy: [{ updatedAt: "desc" }, { createdAt: "desc" }]
    }),
    prisma.projectPayment.findMany({
      orderBy: [{ createdAt: "desc" }],
      take: 200,
      select: {
        id: true,
        clientId: true,
        projectId: true,
        phaseId: true,
        concept: true,
        paymentPhaseKey: true,
        provider: true,
        stripeCustomerId: true,
        stripeSessionId: true,
        stripePaymentIntentId: true,
        providerPaymentId: true,
        providerCheckoutId: true,
        checkoutUrl: true,
        checkoutExpiresAt: true,
        amountCents: true,
        currency: true,
        status: true,
        dueAt: true,
        paidAt: true,
        canceledAt: true,
        lastSentAt: true,
        failureCode: true,
        failureMessage: true,
        createdAt: true,
        updatedAt: true
      }
    })
  ]);

  return {
    clients,
    projects: projects.map((project) => ({
      id: project.id,
      name: project.name,
      clientId: project.userId,
      currency: project.currency,
      requireSequentialPhasePayments: project.requireSequentialPhasePayments
    })),
    payments: payments.map((payment) => mapPayment(payment))
  };
}

export async function getAdminClientIntakeGroups(): Promise<AdminClientIntakeGroup[]> {
  const [quotes, contractRequests, users] = await Promise.all([
    prisma.quoteRequest.findMany({
      include: {
        service: {
          select: {
            name: true
          }
        }
      },
      orderBy: [{ createdAt: "desc" }]
    }),
    prisma.contractRequest.findMany({
      orderBy: [{ createdAt: "desc" }]
    }),
    prisma.user.findMany({
      where: {
        role: UserRole.CLIENT
      },
      select: {
        id: true,
        email: true,
        name: true,
        phone: true,
        companyName: true
      }
    })
  ]);

  const userByEmail = new Map(users.map((user) => [user.email.toLowerCase(), user]));
  const groups = new Map<string, AdminClientIntakeGroup>();

  for (const quote of quotes) {
    const email = quote.email.toLowerCase();
    const existing = groups.get(email);
    const linkedUser = userByEmail.get(email) ?? null;

    if (!existing) {
      groups.set(email, {
        key: email,
        email,
        contactName: linkedUser?.name ?? quote.name,
        phone: linkedUser?.phone ?? quote.phone,
        companyName: linkedUser?.companyName ?? quote.company,
        existingUserId: linkedUser?.id ?? null,
        projects: [
          {
            intakeId: quote.id,
            source: "quote_request",
            projectLabel: quote.projectType,
            serviceLabel: quote.service?.name ?? null,
            budgetRange: quote.budgetRange,
            timeline: quote.timeline,
            objectives: quote.objectives,
            references: quote.references,
            createdAt: quote.createdAt
          }
        ]
      });
      continue;
    }

    existing.projects.push({
      intakeId: quote.id,
      source: "quote_request",
      projectLabel: quote.projectType,
      serviceLabel: quote.service?.name ?? null,
      budgetRange: quote.budgetRange,
      timeline: quote.timeline,
      objectives: quote.objectives,
      references: quote.references,
      createdAt: quote.createdAt
    });
  }

  for (const contractRequest of contractRequests) {
    const email = contractRequest.email.toLowerCase();
    const existing = groups.get(email);
    const linkedUser = userByEmail.get(email) ?? null;
    const contractProject = {
      intakeId: contractRequest.id,
      source: "contract_request" as const,
      projectLabel: contractRequest.projectName,
      serviceLabel: contractRequest.serviceType,
      budgetRange: null,
      timeline: null,
      objectives: contractRequest.projectBrief,
      references: contractRequest.recurringPlan,
      createdAt: contractRequest.createdAt
    };

    if (!existing) {
      groups.set(email, {
        key: email,
        email,
        contactName: linkedUser?.name ?? contractRequest.name,
        phone: linkedUser?.phone ?? contractRequest.phone,
        companyName: linkedUser?.companyName ?? contractRequest.companyName,
        existingUserId: linkedUser?.id ?? contractRequest.userId ?? null,
        projects: [contractProject]
      });
      continue;
    }

    existing.existingUserId = existing.existingUserId ?? contractRequest.userId ?? null;
    existing.projects.push(contractProject);
  }

  for (const user of users) {
    const email = user.email.toLowerCase();

    if (groups.has(email)) {
      continue;
    }

    groups.set(email, {
      key: email,
      email,
      contactName: user.name,
      phone: user.phone,
      companyName: user.companyName,
      existingUserId: user.id,
      projects: []
    });
  }

  return [...groups.values()].sort((left, right) => left.email.localeCompare(right.email));
}
