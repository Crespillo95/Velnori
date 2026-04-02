import {
  ProjectStatus,
  ProjectUpdateType,
  ProjectWorkflowPhase,
  type Prisma,
  type PrismaClient
} from "@prisma/client";

import {
  ensureClientUserByEmail,
  findExistingClientUserByIdentity,
  resolveQuoteServiceSelection
} from "@/lib/clients";
import {
  type QuoteFlowSource,
  type QuoteReferenceContext
} from "@/lib/marketing/quote-entry-context";
import { buildDefaultProjectPhases } from "@/lib/projects/default-phases";
import { buildProjectWorkflowSnapshot } from "@/lib/projects/workflow";
import { slugifyRouteSegment } from "@/lib/seo/demo-routes";

type DbClient =
  | Pick<
      PrismaClient,
      "$transaction" | "lead" | "service" | "user" | "quoteRequest" | "auditLog" | "project" | "projectPhase" | "demoPage" | "projectUpdate"
    >
  | Pick<
      Prisma.TransactionClient,
      "lead" | "service" | "user" | "quoteRequest" | "auditLog" | "project" | "projectPhase" | "demoPage" | "projectUpdate"
    >;

type QuoteValues = {
  name: string;
  email: string;
  phone?: string;
  company?: string;
  projectType: string;
  budgetRange: string;
  timeline?: string;
  objectives: string;
  references?: string;
  serviceId?: string;
};

type CreateProposalInput = {
  values: QuoteValues;
  source: QuoteFlowSource;
  quoteReference?: QuoteReferenceContext;
  originPath?: string;
  originQuery?: string;
  originUrl?: string;
  privacyConsentAcceptedAt: Date;
};

type CreateProposalDeps = {
  ensureClientUserByEmail?: typeof ensureClientUserByEmail;
  findExistingClientUserByIdentity?: typeof findExistingClientUserByIdentity;
  resolveQuoteServiceSelection?: typeof resolveQuoteServiceSelection;
  logger?: Pick<Console, "error" | "info">;
};

async function ensureLeadRecord(
  db: Pick<DbClient, "lead">,
  input: {
    fullName: string;
    email: string;
    phone?: string;
    company?: string;
    source: string;
    privacyConsentAcceptedAt: Date;
  }
) {
  const existing = await db.lead.findFirst({
    where: {
      email: input.email,
      deletedAt: null
    }
  });

  if (existing) {
    return db.lead.update({
      where: { id: existing.id },
      data: {
        fullName: input.fullName,
        phone: input.phone,
        company: input.company,
        source: input.source,
        lastActivityAt: new Date(),
        privacyConsentAccepted: true,
        privacyConsentAcceptedAt: input.privacyConsentAcceptedAt
      }
    });
  }

  return db.lead.create({
    data: {
      fullName: input.fullName,
      email: input.email,
      phone: input.phone,
      company: input.company,
      source: input.source,
      lastActivityAt: new Date(),
      privacyConsentAccepted: true,
      privacyConsentAcceptedAt: input.privacyConsentAcceptedAt
    }
  });
}

function buildPendingApprovalProjectState() {
  const now = new Date();

  return {
    status: ProjectStatus.PENDING_APPROVAL,
    workflowPhase: ProjectWorkflowPhase.INTAKE,
    progress: 0,
    currentPhase: "Pendiente de aprobación",
    nextStep: "Esperando revisión administrativa antes de activar la fase 1.",
    clientStatusTitle: "Pendiente de aprobación",
    clientStatusDescription:
      "Hemos recibido este nuevo proyecto y lo revisaremos internamente antes de activarlo.",
    lastUpdateAt: now,
    startedAt: null,
    launchedAt: null
  };
}

function buildInitialProjectState() {
  const snapshot = buildProjectWorkflowSnapshot(ProjectWorkflowPhase.INTAKE);
  const now = new Date();

  return {
    status: snapshot.status,
    workflowPhase: ProjectWorkflowPhase.INTAKE,
    progress: snapshot.progress,
    currentPhase: snapshot.currentPhase,
    nextStep: snapshot.nextStep,
    clientStatusTitle: snapshot.clientStatusTitle,
    clientStatusDescription: snapshot.clientStatusDescription,
    lastUpdateAt: now,
    startedAt: null,
    launchedAt: null
  };
}

async function buildUniqueProjectSlug(db: Pick<DbClient, "project">, baseValue: string) {
  const baseSlug = slugifyRouteSegment(baseValue).slice(0, 64) || "proyecto";
  let candidate = baseSlug;
  let index = 2;

  while (await db.project.findUnique({ where: { slug: candidate }, select: { id: true } })) {
    candidate = `${baseSlug}-${index}`;
    index += 1;
  }

  return candidate;
}

async function resolveDemoPageId(
  db: Pick<DbClient, "demoPage">,
  quoteReference?: QuoteReferenceContext
) {
  if (!quoteReference || quoteReference.type !== "demo") {
    return null;
  }

  const demoPage = await db.demoPage.findFirst({
    where: {
      slug: quoteReference.slug
    },
    select: {
      id: true
    }
  });

  return demoPage?.id ?? null;
}

export async function createProposalWithClient(
  db: Pick<
    PrismaClient,
    "$transaction" | "lead" | "service" | "user" | "quoteRequest" | "auditLog" | "project" | "projectPhase" | "demoPage" | "projectUpdate"
  >,
  input: CreateProposalInput,
  deps: CreateProposalDeps = {}
) {
  const logger = deps.logger ?? console;
  const ensureClient = deps.ensureClientUserByEmail ?? ensureClientUserByEmail;
  const findExistingClient = deps.findExistingClientUserByIdentity ?? findExistingClientUserByIdentity;
  const resolveService = deps.resolveQuoteServiceSelection ?? resolveQuoteServiceSelection;
  const quoteReference = input.quoteReference ?? null;

  logger.info("[createProposalWithClient] starting", {
    flowSource: input.source,
    payload: {
      email: input.values.email,
      phone: input.values.phone ?? null,
      company: input.values.company ?? null,
      projectType: input.values.projectType,
      budgetRange: input.values.budgetRange,
      serviceId: input.values.serviceId ?? null
    },
    quoteReference
  });

  const service = await resolveService(db, input.values.serviceId);
  const existingClientMatch = await findExistingClient(db, {
    name: input.values.name,
    email: input.values.email,
    phone: input.values.phone,
    companyName: input.values.company
  });

  const result = await db.$transaction(async (tx) => {
    const existingProjectCount =
      existingClientMatch.user
        ? await tx.project.count({
            where: {
              userId: existingClientMatch.user.id
            }
          })
        : 0;

    const lead = await ensureLeadRecord(tx, {
      fullName: input.values.name,
      email: input.values.email,
      phone: input.values.phone,
      company: input.values.company,
      source: input.source,
      privacyConsentAcceptedAt: input.privacyConsentAcceptedAt
    });

    const clientUser = await ensureClient(tx, {
      name: input.values.name,
      email: input.values.email,
      phone: input.values.phone,
      companyName: input.values.company
    });

    if (!clientUser) {
      throw new Error("No se pudo resolver un cliente válido con la identidad recibida.");
    }

    const isExistingClient = Boolean(existingClientMatch.user);
    const isAdditionalProject = isExistingClient && existingProjectCount > 0;
    const demoPageId = await resolveDemoPageId(tx, quoteReference);
    const projectState = isAdditionalProject
      ? buildPendingApprovalProjectState()
      : buildInitialProjectState();
    const projectSlug = await buildUniqueProjectSlug(
      tx,
      `${clientUser.companyName ?? input.values.company ?? clientUser.name}-${input.values.projectType}`
    );

    const project = await tx.project.create({
      data: {
        userId: clientUser.id,
        demoPageId,
        slug: projectSlug,
        name: input.values.projectType,
        description: input.values.objectives,
        serviceType: service?.name ?? input.values.projectType,
        status: projectState.status,
        workflowPhase: projectState.workflowPhase,
        progress: projectState.progress,
        currentPhase: projectState.currentPhase,
        nextStep: projectState.nextStep,
        clientStatusTitle: projectState.clientStatusTitle,
        clientStatusDescription: projectState.clientStatusDescription,
        lastUpdateAt: projectState.lastUpdateAt,
        startedAt: projectState.startedAt,
        launchedAt: projectState.launchedAt
      }
    });

    await tx.projectPhase.createMany({
      data: buildDefaultProjectPhases(0).map((phase) => ({
        projectId: project.id,
        paymentPhaseKey: phase.paymentPhaseKey,
        title: phase.title,
        description: phase.description,
        deliverables: phase.deliverables,
        percentage: phase.percentage,
        amountCents: phase.amountCents,
        orderIndex: phase.orderIndex,
        status: phase.status,
        paymentStatus: phase.paymentStatus,
        isPublished: false
      }))
    });

    await tx.projectUpdate.create({
      data: {
        projectId: project.id,
        title: isAdditionalProject ? "Proyecto pendiente de aprobación" : "Proyecto registrado",
        message: isAdditionalProject
          ? "Se ha registrado un nuevo proyecto para un cliente existente y queda pendiente de aprobación administrativa."
          : "Se ha registrado el primer proyecto del cliente y queda listo para el flujo inicial.",
        visibleToClient: !isAdditionalProject,
        updateType: ProjectUpdateType.SYSTEM_EVENT,
        workflowPhaseSnapshot: project.workflowPhase,
        progressSnapshot: project.progress
      }
    });

    const quote = await tx.quoteRequest.create({
      data: {
        leadId: lead.id,
        userId: clientUser.id,
        projectId: project.id,
        serviceId: service?.id,
        serviceSelection: input.values.serviceId,
        name: input.values.name,
        email: input.values.email,
        phone: input.values.phone,
        company: input.values.company,
        budgetRange: input.values.budgetRange,
        timeline: input.values.timeline,
        projectType: input.values.projectType,
        objectives: input.values.objectives,
        references: input.values.references,
        source: input.source,
        originPath: input.originPath,
        originQuery: input.originQuery,
        originUrl: input.originUrl,
        privacyConsentAccepted: true,
        privacyConsentAcceptedAt: input.privacyConsentAcceptedAt
      }
    });

    await tx.auditLog.create({
      data: {
        action: "quote.created",
        entityType: "quoteRequest",
        entityId: quote.id,
        description: `Nueva solicitud de presupuesto de ${input.values.name}.`,
        metadata: {
          clientUserId: clientUser.id,
          projectId: project.id,
          flowSource: input.source,
          quoteReference,
          serviceSelection: input.values.serviceId ?? null,
          existingClientMatchType: existingClientMatch.matchType,
          isAdditionalProject
        }
      }
    });

    return {
      clientUser,
      lead,
      project,
      quote,
      isAdditionalProject
    };
  });

  logger.info("[createProposalWithClient] completed", {
    flowSource: input.source,
    quoteId: result.quote.id,
    projectId: result.project.id,
    projectStatus: result.project.status,
    clientUserId: result.clientUser.id,
    leadId: result.lead.id,
    isAdditionalProject: result.isAdditionalProject,
    quoteReference
  });

  return result;
}
