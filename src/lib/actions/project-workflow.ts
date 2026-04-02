"use server";

import { rename } from "node:fs/promises";
import path from "node:path";

import {
  PaymentStatus,
  ProjectActivityActorType,
  ProjectPhaseStatus,
  ProjectStatus,
  ProjectUpdateType,
  ProjectWorkflowPhase,
  Prisma,
} from "@prisma/client";
import { revalidatePath } from "next/cache";
import { isRedirectError } from "next/dist/client/components/redirect-error";
import { redirect } from "next/navigation";
import { ZodError } from "zod";

import { requireAdminSession } from "@/lib/auth";
import { requireUserSession } from "@/lib/auth/user-session";
import { ensureClientUserByEmail } from "@/lib/clients";
import { isDatabaseReady } from "@/lib/database";
import {
  attachCheckoutToPayment,
  confirmProjectPaymentStatus,
  isReusablePendingPayment
} from "@/lib/payments/service";
import { buildPortalFieldErrors, type PortalActionState } from "@/lib/portal/action-state";
import {
  adminPhaseProposalDefinitionSchema,
  adminProjectCreateSchema,
  adminProjectPhaseSchema,
  adminProjectUpdateSchema,
  adminProjectWorkflowPhaseSchema,
  adminProjectWorkspaceActionSchema,
  clientPhaseAcceptanceSchema,
  clientPhaseRejectionSchema,
  clientPhaseApprovalSchema,
  projectPaymentCheckoutSchema
} from "@/lib/portal/schemas";
import { prisma } from "@/lib/prisma";
import { getActiveProjectPhase } from "@/lib/projects/access";
import { recordProjectActivity } from "@/lib/projects/activity";
import { buildDefaultProjectPhases } from "@/lib/projects/default-phases";
import {
  hasPhaseProposalDefinitionColumn,
  normalizePhaseProposalDefinition
} from "@/lib/projects/proposal-definition";
import {
  activateProjectPhase,
  acceptPhaseProposal,
  confirmPhasePayment as confirmProjectLifecyclePayment,
  rejectPhaseProposal,
  sendPhaseProposal
} from "@/lib/projects/lifecycle-service";
import { getDefaultPaymentConcept, phaseKeyFromOrder } from "@/lib/payments/helpers";
import type { SimpleProjectPhase } from "@/lib/projects/lifecycle";
import {
  buildProjectWorkflowSnapshot,
  buildProjectWorkflowUpdateContent,
  getProjectWorkflowPhaseMeta,
  isProjectWorkflowPhaseAtLeast
} from "@/lib/projects/workflow";
import { isProjectPendingApproval } from "@/lib/projects/project-status";
import { buildProjectPreviewPath } from "@/lib/projects/preview";
import {
  assertPathInsideProjectsRoot,
  buildWorkspaceSummary,
  createProjectWorkspaceStructure,
  ensureProjectsWorkspaceRoot,
  pathExists
} from "@/lib/projects/workspace";
import {
  buildProjectWebAccessPath,
  ensureProjectWebScaffold,
  hasProjectWebMetadataColumns
} from "@/lib/projects/web";
import { slugifyRouteSegment } from "@/lib/seo/demo-routes";

const completedPhaseStatuses: ProjectPhaseStatus[] = [
  ProjectPhaseStatus.APPROVED,
  ProjectPhaseStatus.CLOSED
];

const inFlightPhaseStatuses: ProjectPhaseStatus[] = [
  ProjectPhaseStatus.PAID,
  ProjectPhaseStatus.IN_PROGRESS,
  ProjectPhaseStatus.DELIVERED
];

const acceptanceRequiredStatuses: ProjectPhaseStatus[] = [
  ProjectPhaseStatus.ACCEPTED_BY_CLIENT,
  ProjectPhaseStatus.AWAITING_PAYMENT,
  ProjectPhaseStatus.PAID,
  ProjectPhaseStatus.IN_PROGRESS,
  ProjectPhaseStatus.DELIVERED,
  ProjectPhaseStatus.APPROVED,
  ProjectPhaseStatus.CLOSED
];

const paymentRequiredStatuses: ProjectPhaseStatus[] = [
  ProjectPhaseStatus.PAID,
  ProjectPhaseStatus.IN_PROGRESS,
  ProjectPhaseStatus.DELIVERED,
  ProjectPhaseStatus.APPROVED,
  ProjectPhaseStatus.CLOSED
];

const approvalRequiredStatuses: ProjectPhaseStatus[] = [
  ProjectPhaseStatus.APPROVED,
  ProjectPhaseStatus.CLOSED
];

const autoPromoteToPaidStatuses: ProjectPhaseStatus[] = [
  ProjectPhaseStatus.DRAFT,
  ProjectPhaseStatus.PENDING_CLIENT_REVIEW,
  ProjectPhaseStatus.ACCEPTED_BY_CLIENT,
  ProjectPhaseStatus.AWAITING_PAYMENT
];

const autoPromoteToAwaitingPaymentStatuses: ProjectPhaseStatus[] = [
  ProjectPhaseStatus.DRAFT,
  ProjectPhaseStatus.PENDING_CLIENT_REVIEW
];

function buildFailure(message: string, values?: Record<string, string>): PortalActionState {
  return {
    status: "error",
    message,
    values
  };
}

function parseSimpleProjectPhase(rawValue: FormDataEntryValue | null): SimpleProjectPhase {
  const phase = Number(rawValue ?? 0);

  if (phase !== 1 && phase !== 2 && phase !== 3) {
    throw new Error("La fase indicada no es valida.");
  }

  return phase;
}

function isMissingProjectWebMetadataColumnError(error: unknown) {
  return (
    error instanceof Error &&
    /projects\.webCreatedAt|projects\.webEntryPath|projects\.webAccessPath/i.test(error.message)
  );
}

async function executeProjectBuildUpdate({
  projectId,
  lifecycleData,
  stagingUrl,
  includeWebMetadata,
  webCreatedAt,
  webEntryPath,
  webAccessPath,
  lastUpdateAt
}: {
  projectId: string;
  lifecycleData?: ReturnType<typeof buildProjectLifecycleData>;
  stagingUrl: string | null;
  includeWebMetadata: boolean;
  webCreatedAt?: Date | null;
  webEntryPath?: string | null;
  webAccessPath?: string | null;
  lastUpdateAt?: Date;
}) {
  const assignments: string[] = [];
  const values: unknown[] = [];

  function pushAssignment(column: string, value: unknown, cast?: string) {
    values.push(value);
    assignments.push(`"${column}" = $${values.length}${cast ? `::"${cast}"` : ""}`);
  }

  if (lifecycleData) {
    pushAssignment("workflowPhase", lifecycleData.workflowPhase, "ProjectWorkflowPhase");
    pushAssignment("status", lifecycleData.status, "ProjectStatus");
    pushAssignment("progress", lifecycleData.progress);
    pushAssignment("currentPhase", lifecycleData.currentPhase);
    pushAssignment("nextStep", lifecycleData.nextStep);
    pushAssignment("clientStatusTitle", lifecycleData.clientStatusTitle);
    pushAssignment("clientStatusDescription", lifecycleData.clientStatusDescription);
    pushAssignment("lastUpdateAt", lifecycleData.lastUpdateAt);
    pushAssignment("startedAt", lifecycleData.startedAt);
    pushAssignment("launchedAt", lifecycleData.launchedAt);
  } else {
    pushAssignment("lastUpdateAt", lastUpdateAt ?? new Date());
  }

  pushAssignment("stagingUrl", stagingUrl);

  if (includeWebMetadata) {
    pushAssignment("webCreatedAt", webCreatedAt ?? new Date());
    pushAssignment("webEntryPath", webEntryPath ?? null);
    pushAssignment("webAccessPath", webAccessPath ?? null);
  }

  values.push(projectId);
  await prisma.$executeRawUnsafe(
    `UPDATE "projects" SET ${assignments.join(", ")} WHERE "id" = $${values.length}`,
    ...values
  );
}

function buildSafeValues(entries: Array<[string, string]>) {
  return Object.fromEntries(entries.filter(([, value]) => value.trim()));
}

function listFromMultiline(value: string) {
  return value
    .split("\n")
    .map((item) => item.trim())
    .filter(Boolean);
}

function toCents(amount: number) {
  return Math.round(amount * 100);
}

function revalidateProjectWorkflowPaths(projectSlug?: string | null) {
  revalidatePath("/portal");
  revalidatePath("/portal/project");
  revalidatePath("/portal/tracking");
  revalidatePath("/portal/files");
  revalidatePath("/portal/billing");
  revalidatePath("/admin/clients");

  if (projectSlug) {
    revalidatePath(buildProjectPreviewPath(projectSlug));
    revalidatePath(buildProjectWebAccessPath(projectSlug));
  }
}

async function buildUniqueProjectSlug(base: string) {
  let slug = base;
  let suffix = 2;

  while (await prisma.project.findUnique({ where: { slug }, select: { id: true } })) {
    slug = `${base}-${suffix}`;
    suffix += 1;
  }

  return slug;
}

async function buildUniqueWorkspaceFolderName(projectId: string, baseName: string) {
  const root = await ensureProjectsWorkspaceRoot();
  let folderName = baseName;
  let suffix = 2;

  while (true) {
    const candidatePath = path.join(root, folderName);
    const [projectCollision, fileCollision] = await Promise.all([
      prisma.project.findFirst({
        where: {
          id: {
            not: projectId
          },
          workspaceFolderName: folderName
        },
        select: {
          id: true
        }
      }),
      pathExists(candidatePath)
    ]);

    if (!projectCollision && !fileCollision) {
      return {
        folderName,
        workspacePath: candidatePath
      };
    }

    folderName = `${baseName}-${suffix}`;
    suffix += 1;
  }
}

type ProjectDbClient = typeof prisma | Prisma.TransactionClient;

async function createProjectUpdateEntry(
  db: ProjectDbClient,
  input: {
    projectId: string;
    phaseId?: string | null;
    title: string;
    message: string;
    visibleToClient?: boolean;
    updateType?: ProjectUpdateType;
    workflowPhaseSnapshot?: ProjectWorkflowPhase | null;
    progressSnapshot?: number | null;
    metadata?: Record<string, unknown> | null;
  }
) {
  return db.projectUpdate.create({
    data: {
      projectId: input.projectId,
      phaseId: input.phaseId ?? null,
      title: input.title,
      message: input.message,
      visibleToClient: input.visibleToClient ?? true,
      updateType: input.updateType ?? ProjectUpdateType.SYSTEM_EVENT,
      workflowPhaseSnapshot: input.workflowPhaseSnapshot ?? null,
      progressSnapshot: input.progressSnapshot ?? null,
      metadata: (input.metadata ?? undefined) as Prisma.InputJsonValue | undefined
    }
  });
}

function buildProjectLifecycleData({
  workflowPhase,
  currentProgress,
  startedAt,
  launchedAt
}: {
  workflowPhase: ProjectWorkflowPhase;
  currentProgress: number;
  startedAt?: Date | null;
  launchedAt?: Date | null;
}) {
  const snapshot = buildProjectWorkflowSnapshot(workflowPhase);
  const now = new Date();

  return {
    workflowPhase,
    status: snapshot.status,
    progress: Math.max(currentProgress, snapshot.progress),
    currentPhase: snapshot.currentPhase,
    nextStep: snapshot.nextStep,
    clientStatusTitle: snapshot.clientStatusTitle,
    clientStatusDescription: snapshot.clientStatusDescription,
    lastUpdateAt: now,
    startedAt:
      workflowPhase === ProjectWorkflowPhase.BUILD_IN_PROGRESS
        ? startedAt ?? now
        : startedAt ?? null,
    launchedAt:
      workflowPhase === ProjectWorkflowPhase.LIVE_MAINTENANCE
        ? launchedAt ?? now
        : launchedAt ?? null
  };
}

async function ensureProjectWorkspace(projectId: string) {
  const project = await prisma.project.findUnique({
    where: { id: projectId },
    select: {
      id: true,
      slug: true,
      name: true,
      createdAt: true,
      workspaceFolderName: true,
      workspacePath: true,
      user: {
        select: {
          id: true,
          name: true,
          companyName: true
        }
      }
    }
  });

  if (!project) {
    throw new Error("El proyecto indicado ya no existe.");
  }

  const desiredWorkspaceFolderName = project.slug.trim();
  const workspaceRoot = await ensureProjectsWorkspaceRoot();

  if (project.workspacePath) {
    const safeWorkspacePath = assertPathInsideProjectsRoot(project.workspacePath);
    const desiredWorkspacePath = path.join(workspaceRoot, desiredWorkspaceFolderName);
    const alreadyExisted = await pathExists(safeWorkspacePath);
    let resolvedWorkspacePath = safeWorkspacePath;
    let resolvedWorkspaceFolderName = project.workspaceFolderName ?? path.basename(safeWorkspacePath);

    if (
      desiredWorkspaceFolderName &&
      resolvedWorkspaceFolderName !== desiredWorkspaceFolderName &&
      safeWorkspacePath !== desiredWorkspacePath &&
      alreadyExisted &&
      !(await pathExists(desiredWorkspacePath))
    ) {
      await rename(safeWorkspacePath, desiredWorkspacePath);
      resolvedWorkspacePath = desiredWorkspacePath;
      resolvedWorkspaceFolderName = desiredWorkspaceFolderName;

      await prisma.$executeRawUnsafe(
        'UPDATE "projects" SET "workspaceFolderName" = $1, "workspacePath" = $2, "lastUpdateAt" = $3 WHERE "id" = $4',
        resolvedWorkspaceFolderName,
        resolvedWorkspacePath,
        new Date(),
        project.id
      );
    }
    await createProjectWorkspaceStructure(resolvedWorkspacePath);

    return {
      project: {
        ...project,
        workspaceFolderName: resolvedWorkspaceFolderName,
        workspacePath: resolvedWorkspacePath
      },
      workspaceFolderName: resolvedWorkspaceFolderName,
      workspacePath: resolvedWorkspacePath,
      created: !alreadyExisted
    };
  }

  const baseName = desiredWorkspaceFolderName;
  const uniqueWorkspace = await buildUniqueWorkspaceFolderName(project.id, baseName);

  await createProjectWorkspaceStructure(uniqueWorkspace.workspacePath);
  await prisma.$executeRawUnsafe(
    'UPDATE "projects" SET "workspaceFolderName" = $1, "workspacePath" = $2, "lastUpdateAt" = $3 WHERE "id" = $4',
    uniqueWorkspace.folderName,
    uniqueWorkspace.workspacePath,
    new Date(),
    project.id
  );

  return {
    project: {
      ...project,
      workspaceFolderName: uniqueWorkspace.folderName,
      workspacePath: uniqueWorkspace.workspacePath
    },
    workspaceFolderName: uniqueWorkspace.folderName,
    workspacePath: uniqueWorkspace.workspacePath,
    created: true
  };
}

async function ensureProjectWeb(projectId: string) {
  const includeWebMetadata = await hasProjectWebMetadataColumns();
  const project = await prisma.project.findUnique({
    where: { id: projectId },
    select: {
      id: true,
      slug: true,
      name: true,
      userId: true,
      workspacePath: true,
      ...(includeWebMetadata
        ? {
            webCreatedAt: true,
            webEntryPath: true,
            webAccessPath: true
          }
        : {}),
      stagingUrl: true,
      launchUrl: true
    }
  });

  if (!project) {
    throw new Error("El proyecto indicado ya no existe.");
  }

  if (!project.userId) {
    throw new Error("El proyecto no tiene un cliente asociado.");
  }

  if (!project.slug.trim()) {
    throw new Error("El proyecto no tiene un identificador público válido.");
  }

  const workspace = await ensureProjectWorkspace(project.id);
  const web = await ensureProjectWebScaffold({
    workspacePath: workspace.workspacePath,
    projectSlug: project.slug,
    projectName: project.name
  });
  const publicPreviewPath = buildProjectPreviewPath(project.slug);

  const shouldWriteMetadata =
    !includeWebMetadata
      ? false
      : "webEntryPath" in project && "webAccessPath" in project && "webCreatedAt" in project
        ? project.webEntryPath !== web.entryPath ||
          project.webAccessPath !== publicPreviewPath ||
          project.stagingUrl !== publicPreviewPath ||
          project.webCreatedAt === null
        : false;

  if (shouldWriteMetadata && includeWebMetadata) {
    try {
      await executeProjectBuildUpdate({
        projectId: project.id,
        stagingUrl: project.launchUrl ? project.stagingUrl ?? publicPreviewPath : publicPreviewPath,
        includeWebMetadata: true,
        webCreatedAt: "webCreatedAt" in project ? project.webCreatedAt ?? new Date() : new Date(),
        webEntryPath: web.entryPath,
        webAccessPath: publicPreviewPath,
        lastUpdateAt: new Date()
      });
    } catch (error) {
      if (isMissingProjectWebMetadataColumnError(error)) {
        await executeProjectBuildUpdate({
          projectId: project.id,
          stagingUrl: project.launchUrl ? project.stagingUrl ?? publicPreviewPath : publicPreviewPath,
          includeWebMetadata: false,
          lastUpdateAt: new Date()
        });
      } else {
        throw error;
      }
    }
  }

  return {
    project,
    workspace,
    web,
    existed: !web.created,
    includeWebMetadata
  };
}

function getNextStepForPhaseStatus(status: ProjectPhaseStatus | null | undefined) {
  switch (status) {
    case ProjectPhaseStatus.DRAFT:
      return "Pendiente de publicacion y revision inicial.";
    case ProjectPhaseStatus.PENDING_CLIENT_REVIEW:
      return "Esperando que el cliente valide el alcance de la fase.";
    case ProjectPhaseStatus.ACCEPTED_BY_CLIENT:
    case ProjectPhaseStatus.AWAITING_PAYMENT:
      return "Pendiente de confirmar el pago para desbloquear el seguimiento operativo.";
    case ProjectPhaseStatus.PAID:
      return "Pago confirmado. La fase ya puede entrar en ejecucion.";
    case ProjectPhaseStatus.IN_PROGRESS:
      return "Trabajo operativo en curso.";
    case ProjectPhaseStatus.DELIVERED:
      return "Entrega publicada. Pendiente de validacion final del cliente.";
    case ProjectPhaseStatus.APPROVED:
      return "Entrega aprobada. Preparando cierre de fase.";
    case ProjectPhaseStatus.CLOSED:
      return "Fase cerrada. Preparando el siguiente hito.";
    default:
      return "Pendiente de definir.";
  }
}

async function syncProjectWorkflowSnapshot(projectId: string) {
  const project = await prisma.project.findUnique({
    where: { id: projectId },
    select: {
      id: true,
      workflowPhase: true,
      progress: true,
      startedAt: true,
      launchedAt: true,
      phases: {
        select: {
          id: true,
          title: true,
          orderIndex: true,
          percentage: true,
          status: true,
          isPublished: true,
          clientAcceptedAt: true,
          paymentStatus: true,
          paidAt: true,
          deliveredAt: true,
          approvedAt: true
        },
        orderBy: { orderIndex: "asc" }
      }
    }
  });

  if (!project) {
    return;
  }

  const phases = project.phases;

  const activePhase = getActiveProjectPhase(phases);
  const completedProgress = phases.reduce((sum, phase) => {
    if (completedPhaseStatuses.includes(phase.status)) {
      return sum + phase.percentage;
    }

    return sum;
  }, 0);

  const inFlightProgress =
    activePhase && inFlightPhaseStatuses.includes(activePhase.status)
      ? Math.round(activePhase.percentage * 0.5)
      : 0;
  const lifecycleData = buildProjectLifecycleData({
    workflowPhase: project.workflowPhase,
    currentProgress: Math.max(project.progress, completedProgress + inFlightProgress),
    startedAt: project.startedAt,
    launchedAt: project.launchedAt
  });

  const resolvedNextStep =
    activePhase && lifecycleData.workflowPhase === ProjectWorkflowPhase.BUILD_IN_PROGRESS
      ? getNextStepForPhaseStatus(activePhase.status)
      : lifecycleData.nextStep;

  await prisma.$executeRawUnsafe(
    'UPDATE "projects" SET "status" = $1::"ProjectStatus", "workflowPhase" = $2::"ProjectWorkflowPhase", "progress" = $3, "currentPhase" = $4, "nextStep" = $5, "clientStatusTitle" = $6, "clientStatusDescription" = $7, "lastUpdateAt" = $8, "startedAt" = $9, "launchedAt" = $10 WHERE "id" = $11',
    lifecycleData.status,
    lifecycleData.workflowPhase,
    Math.min(100, lifecycleData.progress),
    lifecycleData.currentPhase,
    resolvedNextStep,
    lifecycleData.clientStatusTitle,
    lifecycleData.clientStatusDescription,
    new Date(),
    lifecycleData.startedAt,
    lifecycleData.launchedAt,
    project.id
  );
}

async function validatePhaseAllocation({
  projectId,
  phaseId,
  percentage,
  amountCents
}: {
  projectId: string;
  phaseId?: string | null;
  percentage: number;
  amountCents: number;
}) {
  const project = await prisma.project.findUnique({
    where: { id: projectId },
    select: {
      totalPriceCents: true,
      phases: {
        select: {
          id: true,
          percentage: true,
          amountCents: true
        }
      }
    }
  });

  if (!project) {
    return "El proyecto indicado ya no existe.";
  }

  const otherPhases = project.phases.filter((phase) => phase.id !== phaseId);
  const totalPercentage =
    otherPhases.reduce((sum, phase) => sum + phase.percentage, 0) + percentage;
  const totalAmount = otherPhases.reduce((sum, phase) => sum + phase.amountCents, 0) + amountCents;

  if (totalPercentage > 100) {
    return "La suma de porcentajes del proyecto no puede superar el 100%.";
  }

  if (totalAmount > project.totalPriceCents) {
    return "La suma de importes de las fases no puede superar el total del proyecto.";
  }

  return null;
}

type PhaseOwnershipRecord = Prisma.ProjectPhaseGetPayload<{
  select: {
    id: true;
    projectId: true;
    paymentPhaseKey: true;
    title: true;
    amountCents: true;
    orderIndex: true;
    isPublished: true;
    clientAcceptedAt: true;
    paymentStatus: true;
    deliveredAt: true;
    approvedAt: true;
    project: {
      select: {
        id: true;
        userId: true;
        name: true;
        currency: true;
        slug: true;
        requireSequentialPhasePayments: true;
        user: {
          select: {
            clientProfile: {
              select: {
                stripeCustomerId: true;
              };
            };
          };
        };
      };
    };
  };
}>;

async function getOwnedPhaseForClient(userId: string, phaseId: string): Promise<PhaseOwnershipRecord | null> {
  return prisma.projectPhase.findFirst({
    where: {
      id: phaseId,
      project: {
        userId
      }
    },
    select: {
      id: true,
      projectId: true,
      paymentPhaseKey: true,
      title: true,
      amountCents: true,
      orderIndex: true,
      isPublished: true,
      clientAcceptedAt: true,
      paymentStatus: true,
      deliveredAt: true,
      approvedAt: true,
      project: {
        select: {
          id: true,
          userId: true,
          name: true,
          currency: true,
          slug: true,
          requireSequentialPhasePayments: true,
          user: {
            select: {
              clientProfile: {
                select: {
                  stripeCustomerId: true
                }
              }
            }
          }
        }
      }
    }
  });
}

async function hasBlockingPreviousPhasePayment(phase: {
  id: string;
  orderIndex: number;
  projectId: string;
  project: {
    requireSequentialPhasePayments: boolean;
  };
}) {
  if (!phase.project.requireSequentialPhasePayments) {
    return false;
  }

  const previousUnpaidPhase = await prisma.projectPhase.findFirst({
    where: {
      projectId: phase.projectId,
      orderIndex: {
        lt: phase.orderIndex
      },
      paymentStatus: {
        not: PaymentStatus.PAID
      }
    },
    select: {
      id: true
    }
  });

  return Boolean(previousUnpaidPhase);
}

export async function confirmProjectPayment({
  paymentId,
  providerPaymentId,
  providerCheckoutId,
  stripePaymentIntentId,
  stripeSessionId
}: {
  paymentId: string;
  providerPaymentId?: string | null;
  providerCheckoutId?: string | null;
  stripePaymentIntentId?: string | null;
  stripeSessionId?: string | null;
}) {
  const payment = await prisma.projectPayment.findUnique({
    where: { id: paymentId },
    include: {
      phase: true,
      project: {
        select: {
          id: true,
          userId: true,
          name: true
        }
      }
    }
  });

  if (!payment) {
    throw new Error("El pago indicado no existe.");
  }

  if (payment.status === PaymentStatus.PAID) {
    return payment;
  }

  await confirmProjectPaymentStatus({
    paymentId: payment.id,
    providerPaymentId: providerPaymentId ?? payment.providerPaymentId,
    providerCheckoutId: providerCheckoutId ?? payment.providerCheckoutId,
    stripePaymentIntentId: stripePaymentIntentId ?? payment.stripePaymentIntentId,
    stripeSessionId: stripeSessionId ?? payment.stripeSessionId
  });

  await syncProjectWorkflowSnapshot(payment.projectId);
  revalidateProjectWorkflowPaths();

  return payment;
}

export async function createManagedProjectAction(
  _prevState: PortalActionState,
  formData: FormData
): Promise<PortalActionState> {
  const session = await requireAdminSession();

  const values = buildSafeValues([
    ["clientUserId", String(formData.get("clientUserId") ?? "")],
    ["quoteRequestId", String(formData.get("quoteRequestId") ?? "")],
    ["contractRequestId", String(formData.get("contractRequestId") ?? "")],
    ["demoPageId", String(formData.get("demoPageId") ?? "")],
    ["name", String(formData.get("name") ?? "")],
    ["description", String(formData.get("description") ?? "")],
    ["serviceType", String(formData.get("serviceType") ?? "")],
    ["totalPrice", String(formData.get("totalPrice") ?? "")],
    ["currency", String(formData.get("currency") ?? "EUR")],
    ["phase1Objective", String(formData.get("phase1Objective") ?? "")],
    ["phase1FunctionalScope", String(formData.get("phase1FunctionalScope") ?? "")],
    ["phase1TechnicalScope", String(formData.get("phase1TechnicalScope") ?? "")],
    ["phase1Roadmap", String(formData.get("phase1Roadmap") ?? "")],
    ["phase1Deliverables", String(formData.get("phase1Deliverables") ?? "")],
    ["phase1Exclusions", String(formData.get("phase1Exclusions") ?? "")],
    ["phase1Notes", String(formData.get("phase1Notes") ?? "")]
  ]);

  if (!(await isDatabaseReady())) {
    return buildFailure("La base de datos no esta disponible en este momento.", values);
  }

  try {
    const parsed = adminProjectCreateSchema.parse({
      clientUserId: formData.get("clientUserId"),
      quoteRequestId: formData.get("quoteRequestId"),
      contractRequestId: formData.get("contractRequestId"),
      demoPageId: formData.get("demoPageId"),
      name: formData.get("name"),
      description: formData.get("description"),
      serviceType: formData.get("serviceType"),
      totalPrice: formData.get("totalPrice"),
      currency: formData.get("currency"),
      phase1Objective: formData.get("phase1Objective"),
      phase1FunctionalScope: formData.get("phase1FunctionalScope"),
      phase1TechnicalScope: formData.get("phase1TechnicalScope"),
      phase1Roadmap: formData.get("phase1Roadmap"),
      phase1Deliverables: formData.get("phase1Deliverables"),
      phase1Exclusions: formData.get("phase1Exclusions"),
      phase1Notes: formData.get("phase1Notes")
    });

    const quote = parsed.quoteRequestId
      ? await prisma.quoteRequest.findUnique({
          where: { id: parsed.quoteRequestId },
          select: {
            id: true,
            name: true,
            email: true,
            phone: true,
            company: true
          }
        })
      : null;
    const contractRequest = parsed.contractRequestId
      ? await prisma.contractRequest.findUnique({
          where: { id: parsed.contractRequestId },
          select: {
            id: true,
            userId: true,
            name: true,
            email: true,
            phone: true,
            companyName: true
          }
        })
      : null;

    let client =
      parsed.clientUserId
        ? await prisma.user.findFirst({
            where: {
              id: parsed.clientUserId,
              role: "CLIENT"
            },
            select: {
              id: true,
              name: true,
              email: true,
              phone: true,
              companyName: true
            }
          })
        : null;

    if (!client && contractRequest?.userId) {
      client = await prisma.user.findFirst({
        where: {
          id: contractRequest.userId,
          role: "CLIENT"
        },
        select: {
          id: true,
          name: true,
          email: true,
          phone: true,
          companyName: true
        }
      });
    }

    if (!client && quote) {
      client = await prisma.user.findFirst({
        where: {
          email: quote.email,
          role: "CLIENT"
        },
        select: {
          id: true,
          name: true,
          email: true,
          phone: true,
          companyName: true
        }
      });
    }

    if (!client && contractRequest) {
      client = await prisma.user.findFirst({
        where: {
          email: contractRequest.email,
          role: "CLIENT"
        },
        select: {
          id: true,
          name: true,
          email: true,
          phone: true,
          companyName: true
        }
      });
    }

    if (!client && quote) {
      client = await ensureClientUserByEmail(prisma, {
        name: quote.name,
        email: quote.email,
        phone: quote.phone,
        companyName: quote.company
      });
    }

    if (!client && contractRequest) {
      client = await ensureClientUserByEmail(prisma, {
        name: contractRequest.name,
        email: contractRequest.email,
        phone: contractRequest.phone,
        companyName: contractRequest.companyName
      });
    }

    if (!client) {
      return {
        status: "error",
        message: "Selecciona un cliente valido.",
        fieldErrors: {
          clientUserId: ["El cliente indicado no existe."]
        },
        values
      };
    }

    const slug = await buildUniqueProjectSlug(
      slugifyRouteSegment(`${client.companyName ?? client.name}-${parsed.name}`)
    );
    const totalPriceCents = toCents(parsed.totalPrice);
    const phase1ProposalDefinition = normalizePhaseProposalDefinition({
      objective: parsed.phase1Objective,
      functionalScope: parsed.phase1FunctionalScope,
      technicalScope: parsed.phase1TechnicalScope,
      roadmap: parsed.phase1Roadmap,
      deliverables: parsed.phase1Deliverables,
      exclusions: parsed.phase1Exclusions,
      notes: parsed.phase1Notes
    });
    const intakeLifecycle = buildProjectLifecycleData({
      workflowPhase: ProjectWorkflowPhase.INTAKE,
      currentProgress: 0
    });
    const project = await prisma.project.create({
      data: {
        userId: client.id,
        demoPageId: parsed.demoPageId,
        slug,
        name: parsed.name,
        description: parsed.description,
        serviceType: parsed.serviceType,
        totalPriceCents,
        currency: parsed.currency,
        status: intakeLifecycle.status,
        workflowPhase: intakeLifecycle.workflowPhase,
        progress: intakeLifecycle.progress,
        currentPhase: intakeLifecycle.currentPhase,
        nextStep: intakeLifecycle.nextStep,
        clientStatusTitle: intakeLifecycle.clientStatusTitle,
        clientStatusDescription: intakeLifecycle.clientStatusDescription,
        lastUpdateAt: new Date()
      }
    });

    await prisma.$transaction([
      prisma.projectPhase.createMany({
        data: buildDefaultProjectPhases(totalPriceCents).map((phase) => ({
          projectId: project.id,
          paymentPhaseKey: phase.paymentPhaseKey,
          title: phase.title,
          description: phase.description,
          proposalDefinition:
            phase.orderIndex === 1 && phase1ProposalDefinition
              ? (phase1ProposalDefinition as Prisma.InputJsonValue)
              : undefined,
          deliverables: phase.deliverables,
          percentage: phase.percentage,
          amountCents: phase.amountCents,
          orderIndex: phase.orderIndex,
          status: phase.status,
          paymentStatus: phase.paymentStatus,
          isPublished: phase.isPublished
        }))
      }),
      ...(parsed.quoteRequestId
        ? [
            prisma.quoteRequest.update({
              where: { id: parsed.quoteRequestId },
              data: {
                userId: client.id,
                projectId: project.id
              }
            })
          ]
        : []),
      ...(parsed.contractRequestId
        ? [
            prisma.contractRequest.update({
              where: { id: parsed.contractRequestId },
              data: {
                userId: client.id,
                projectId: project.id
              }
            })
          ]
        : [])
    ]);

    await createProjectUpdateEntry(prisma, {
      projectId: project.id,
      ...buildProjectWorkflowUpdateContent(ProjectWorkflowPhase.INTAKE)
    });

    if (parsed.demoPageId) {
      await createProjectUpdateEntry(prisma, {
        projectId: project.id,
        title: "Demo base asociada",
        message:
          "Hemos vinculado una demo o plantilla base al proyecto para usarla como referencia de trabajo.",
        visibleToClient: false,
        updateType: ProjectUpdateType.DEMO_ASSIGNED,
        workflowPhaseSnapshot: ProjectWorkflowPhase.INTAKE,
        progressSnapshot: intakeLifecycle.progress
      });
    }

    await recordProjectActivity({
      projectId: project.id,
      actorType: ProjectActivityActorType.ADMIN,
      actorUserId: session.user.id,
      action: "project.created",
      description: `Proyecto ${project.name} creado con plantilla inicial de hitos.`,
      metadata: {
        clientUserId: client.id,
        totalPriceCents,
        quoteRequestId: parsed.quoteRequestId ?? null,
        contractRequestId: parsed.contractRequestId ?? null
      }
    });

    try {
      const workspace = await ensureProjectWorkspace(project.id);

      if (workspace.created) {
        await createProjectUpdateEntry(prisma, {
          projectId: project.id,
          title: "Workspace operativo creado",
          message:
            "Hemos preparado la carpeta interna del proyecto para organizar brief, assets, entregables y notas de trabajo.",
          visibleToClient: false,
          updateType: ProjectUpdateType.WORKSPACE_CREATED,
          workflowPhaseSnapshot: ProjectWorkflowPhase.INTAKE,
          progressSnapshot: intakeLifecycle.progress,
          metadata: {
            workspaceFolderName: workspace.workspaceFolderName
          }
        });
      }
    } catch (workspaceError) {
      await recordProjectActivity({
        projectId: project.id,
        actorType: ProjectActivityActorType.SYSTEM,
        action: "workspace.create_failed",
        description: "El proyecto se creó, pero falló la creación automática de la carpeta de trabajo.",
        metadata: {
          error: workspaceError instanceof Error ? workspaceError.message : "unknown"
        }
      });

      revalidateProjectWorkflowPaths();

      return {
        status: "error",
        message:
          "El proyecto se creó en base de datos, pero falló la creación de la carpeta de trabajo. Puedes reintentarla desde el detalle del proyecto."
      };
    }

    await syncProjectWorkflowSnapshot(project.id);
    revalidateProjectWorkflowPaths();

    return {
      status: "success",
      message: "Proyecto creado, demo asociada y carpeta de trabajo preparada."
    };
  } catch (error) {
    if (error instanceof ZodError) {
      return {
        status: "error",
        message: "Revisa los datos del proyecto.",
        fieldErrors: buildPortalFieldErrors(error),
        values
      };
    }

    return buildFailure("No se pudo crear el proyecto.", values);
  }
}

export async function updateManagedProjectAction(
  _prevState: PortalActionState,
  formData: FormData
): Promise<PortalActionState> {
  const session = await requireAdminSession();

  if (!(await isDatabaseReady())) {
    return buildFailure("La base de datos no esta disponible en este momento.");
  }

  const values = buildSafeValues([
    ["projectId", String(formData.get("projectId") ?? "")],
    ["demoPageId", String(formData.get("demoPageId") ?? "")],
    ["description", String(formData.get("description") ?? "")],
    ["totalPrice", String(formData.get("totalPrice") ?? "")],
    ["currency", String(formData.get("currency") ?? "EUR")],
    [
      "requireSequentialPhasePayments",
      formData.get("requireSequentialPhasePayments") === "on" ? "true" : ""
    ],
    ["stagingUrl", String(formData.get("stagingUrl") ?? "")],
    ["launchUrl", String(formData.get("launchUrl") ?? "")],
    ["updateTitle", String(formData.get("updateTitle") ?? "")],
    ["updateMessage", String(formData.get("updateMessage") ?? "")]
  ]);

  try {
    const parsed = adminProjectUpdateSchema.parse({
      projectId: formData.get("projectId"),
      demoPageId: formData.get("demoPageId"),
      status: formData.get("status"),
      progress: formData.get("progress"),
      description: formData.get("description"),
      totalPrice: formData.get("totalPrice"),
      currency: formData.get("currency"),
      requireSequentialPhasePayments: formData.get("requireSequentialPhasePayments") === "on",
      currentPhase: formData.get("currentPhase"),
      nextStep: formData.get("nextStep"),
      stagingUrl: formData.get("stagingUrl"),
      launchUrl: formData.get("launchUrl"),
      updateTitle: formData.get("updateTitle"),
      updateMessage: formData.get("updateMessage"),
      visibleToClient: formData.get("visibleToClient") === "on"
    });
    const existingProject = await prisma.project.findUnique({
      where: { id: parsed.projectId },
      select: {
        id: true,
        demoPageId: true,
        workflowPhase: true,
        progress: true,
        currentPhase: true,
        nextStep: true,
        startedAt: true,
        launchedAt: true
      }
    });

    if (!existingProject) {
      return buildFailure("El proyecto indicado ya no existe.", values);
    }

    const totalPriceCents = toCents(parsed.totalPrice);
    const currentPhaseTotals = await prisma.projectPhase.aggregate({
      where: { projectId: parsed.projectId },
      _sum: {
        amountCents: true
      }
    });

    if ((currentPhaseTotals._sum.amountCents ?? 0) > totalPriceCents) {
      return buildFailure(
        "El total del proyecto no puede ser inferior a la suma de las fases actuales.",
        values
      );
    }

    await prisma.project.update({
      where: { id: parsed.projectId },
      data: {
        demoPageId: parsed.demoPageId,
        description: parsed.description,
        totalPriceCents,
        currency: parsed.currency,
        requireSequentialPhasePayments: parsed.requireSequentialPhasePayments,
        status: parsed.status ?? undefined,
        progress: parsed.progress ?? undefined,
        currentPhase: parsed.currentPhase ?? undefined,
        nextStep: parsed.nextStep ?? undefined,
        stagingUrl: parsed.stagingUrl,
        launchUrl: parsed.launchUrl,
        launchedAt:
          parsed.launchUrl && !existingProject.launchedAt ? new Date() : existingProject.launchedAt,
        lastUpdateAt: new Date(),
        updates:
          parsed.updateMessage || parsed.updateTitle
            ? {
                create: {
                  title: parsed.updateTitle ?? "Actualizacion del proyecto",
                  message: parsed.updateMessage ?? "Se ha actualizado el estado del proyecto.",
                  visibleToClient: parsed.visibleToClient,
                  updateType: ProjectUpdateType.MANUAL_NOTE,
                  workflowPhaseSnapshot: existingProject.workflowPhase,
                  progressSnapshot: parsed.progress ?? existingProject.progress
                }
              }
            : undefined
      }
    });

    if (parsed.demoPageId !== existingProject.demoPageId && parsed.demoPageId) {
      await createProjectUpdateEntry(prisma, {
        projectId: parsed.projectId,
        title: "Demo base actualizada",
        message: "Se ha actualizado la demo o plantilla base asociada al proyecto.",
        visibleToClient: false,
        updateType: ProjectUpdateType.DEMO_ASSIGNED,
        workflowPhaseSnapshot: existingProject.workflowPhase,
        progressSnapshot: parsed.progress ?? existingProject.progress
      });
    }

    await recordProjectActivity({
      projectId: parsed.projectId,
      actorType: ProjectActivityActorType.ADMIN,
      actorUserId: session.user.id,
      action: "project.updated",
      description: "Proyecto actualizado desde administracion.",
      metadata: {
        status: parsed.status ?? null,
        progress: parsed.progress ?? null,
        demoPageId: parsed.demoPageId ?? null
      }
    });

    revalidateProjectWorkflowPaths();

    return {
      status: "success",
      message: "Proyecto actualizado correctamente."
    };
  } catch (error) {
    if (error instanceof ZodError) {
      return {
        status: "error",
        message: "Revisa los campos del proyecto.",
        fieldErrors: buildPortalFieldErrors(error),
        values
      };
    }

    return buildFailure("No se pudo actualizar el proyecto.", values);
  }
}

export async function confirmProjectLifecyclePaymentAction(
  _prevState: PortalActionState,
  formData: FormData
): Promise<PortalActionState> {
  const session = await requireAdminSession();
  const projectId = String(formData.get("projectId") ?? "");
  const phaseValue = String(formData.get("phase") ?? "");
  const values = buildSafeValues([
    ["projectId", projectId],
    ["phase", phaseValue]
  ]);

  if (!(await isDatabaseReady())) {
    return buildFailure("La base de datos no esta disponible en este momento.", values);
  }

  try {
    if (!projectId.trim()) {
      return buildFailure("Falta el proyecto.", values);
    }

    const phase = parseSimpleProjectPhase(formData.get("phase"));
    const result = await confirmProjectLifecyclePayment(projectId, phase, session.user.id);

    revalidateProjectWorkflowPaths();

    return {
      status: "success",
      message: result.alreadyPaid
        ? "El pago de esta fase ya estaba confirmado."
        : result.activated
          ? `Pago confirmado y Fase ${phase} activada automaticamente.`
          : `Pago confirmado para la Fase ${phase}. Falta la aceptacion del cliente para activarla.`
    };
  } catch (error) {
    return buildFailure(
      error instanceof Error ? error.message : "No se pudo confirmar el pago de la fase.",
      values
    );
  }
}

export async function sendProjectPhaseProposalAction(
  _prevState: PortalActionState,
  formData: FormData
): Promise<PortalActionState> {
  const session = await requireAdminSession();
  const projectId = String(formData.get("projectId") ?? "");
  const phaseValue = String(formData.get("phase") ?? "");
  const values = buildSafeValues([
    ["projectId", projectId],
    ["phase", phaseValue]
  ]);

  if (!(await isDatabaseReady())) {
    return buildFailure("La base de datos no esta disponible en este momento.", values);
  }

  try {
    if (!projectId.trim()) {
      return buildFailure("Falta el proyecto.", values);
    }

    const phase = parseSimpleProjectPhase(formData.get("phase"));
    const result = await sendPhaseProposal(projectId, phase, session.user.id);

    revalidateProjectWorkflowPaths();

    return {
      status: "success",
      message: result.alreadySent
        ? `La propuesta de la Fase ${phase} ya estaba enviada.`
        : result.resent
          ? `Propuesta de la Fase ${phase} reenviada al cliente.`
          : `Propuesta de la Fase ${phase} enviada al cliente.`
    };
  } catch (error) {
    return buildFailure(
      error instanceof Error ? error.message : "No se pudo enviar la propuesta de la fase.",
      values
    );
  }
}

export async function savePhaseProposalDefinitionAction(
  _prevState: PortalActionState,
  formData: FormData
): Promise<PortalActionState> {
  const session = await requireAdminSession();
  const values = buildSafeValues([
    ["projectId", String(formData.get("projectId") ?? "")],
    ["phase", String(formData.get("phase") ?? "1")],
    ["objective", String(formData.get("objective") ?? "")],
    ["functionalScope", String(formData.get("functionalScope") ?? "")],
    ["technicalScope", String(formData.get("technicalScope") ?? "")],
    ["roadmap", String(formData.get("roadmap") ?? "")],
    ["deliverables", String(formData.get("deliverables") ?? "")],
    ["exclusions", String(formData.get("exclusions") ?? "")],
    ["notes", String(formData.get("notes") ?? "")]
  ]);

  if (!(await isDatabaseReady())) {
    return buildFailure("La base de datos no esta disponible en este momento.", values);
  }

  try {
    if (!(await hasPhaseProposalDefinitionColumn())) {
      return buildFailure(
        "La base de datos todavia no tiene el campo de definicion ampliada de Fase 1. Aplica la migracion y vuelve a intentarlo.",
        values
      );
    }

    const parsed = adminPhaseProposalDefinitionSchema.parse({
      projectId: formData.get("projectId"),
      phase: formData.get("phase"),
      objective: formData.get("objective"),
      functionalScope: formData.get("functionalScope"),
      technicalScope: formData.get("technicalScope"),
      roadmap: formData.get("roadmap"),
      deliverables: formData.get("deliverables"),
      exclusions: formData.get("exclusions"),
      notes: formData.get("notes")
    });

    if (parsed.phase !== 1) {
      return buildFailure("El detalle expandido solo se gestiona en la Fase 1.", values);
    }

    const phase = await prisma.projectPhase.findFirst({
      where: {
        projectId: parsed.projectId,
        orderIndex: 1
      },
      select: {
        id: true,
        projectId: true,
        title: true
      }
    });

    if (!phase) {
      return buildFailure("La Fase 1 no existe en este proyecto.", values);
    }

    const proposalDefinition = normalizePhaseProposalDefinition({
      objective: parsed.objective,
      functionalScope: parsed.functionalScope,
      technicalScope: parsed.technicalScope,
      roadmap: parsed.roadmap,
      deliverables: parsed.deliverables,
      exclusions: parsed.exclusions,
      notes: parsed.notes
    });

    await prisma.projectPhase.update({
      where: { id: phase.id },
      data: {
        proposalDefinition:
          proposalDefinition === null
            ? Prisma.JsonNull
            : (proposalDefinition as Prisma.InputJsonValue)
      }
    });

    await recordProjectActivity({
      projectId: phase.projectId,
      phaseId: phase.id,
      actorType: ProjectActivityActorType.ADMIN,
      actorUserId: session.user.id,
      action: "project.phase.definition_saved",
      description: "Se ha guardado la definicion ampliada de la Fase 1."
    });

    revalidateProjectWorkflowPaths();

    return {
      status: "success",
      message: "Definicion de la Fase 1 guardada."
    };
  } catch (error) {
    if (error instanceof ZodError) {
      return {
        status: "error",
        message: "Revisa los campos de la definicion de la Fase 1.",
        fieldErrors: buildPortalFieldErrors(error),
        values
      };
    }

    return buildFailure("No se pudo guardar la definicion de la fase.", values);
  }
}

export async function activateProjectLifecyclePhaseAction(
  _prevState: PortalActionState,
  formData: FormData
): Promise<PortalActionState> {
  const session = await requireAdminSession();
  const projectId = String(formData.get("projectId") ?? "");
  const phaseValue = String(formData.get("phase") ?? "");
  const values = buildSafeValues([
    ["projectId", projectId],
    ["phase", phaseValue]
  ]);

  if (!(await isDatabaseReady())) {
    return buildFailure("La base de datos no esta disponible en este momento.", values);
  }

  try {
    if (!projectId.trim()) {
      return buildFailure("Falta el proyecto.", values);
    }

    const phase = parseSimpleProjectPhase(formData.get("phase"));
    const result = await activateProjectPhase(projectId, phase, session.user.id);

    revalidateProjectWorkflowPaths();

    return {
      status: "success",
      message: result.emailResult.delivered
        ? `Fase ${phase} activada y cliente notificado.`
        : `Fase ${phase} activada. Aviso: no se pudo enviar el email al cliente.`
    };
  } catch (error) {
    return buildFailure(
      error instanceof Error ? error.message : "No se pudo activar la fase.",
      values
    );
  }
}

export async function createProjectWorkspaceAction(
  _prevState: PortalActionState,
  formData: FormData
): Promise<PortalActionState> {
  const session = await requireAdminSession();

  const values = buildSafeValues([["projectId", String(formData.get("projectId") ?? "")]]);

  if (!(await isDatabaseReady())) {
    return buildFailure("La base de datos no esta disponible en este momento.", values);
  }

  try {
    const parsed = adminProjectWorkspaceActionSchema.parse({
      projectId: formData.get("projectId")
    });

    const workspace = await ensureProjectWorkspace(parsed.projectId);
    const workspaceSummary = buildWorkspaceSummary(workspace.workspacePath);

    if (workspace.created) {
      const project = await prisma.project.findUnique({
        where: { id: parsed.projectId },
        select: {
          workflowPhase: true,
          progress: true
        }
      });

      await createProjectUpdateEntry(prisma, {
        projectId: parsed.projectId,
        title: "Carpeta de trabajo creada",
        message:
          "Hemos preparado la carpeta operativa del proyecto para organizar brief, assets, entregables y notas.",
        visibleToClient: false,
        updateType: ProjectUpdateType.WORKSPACE_CREATED,
        workflowPhaseSnapshot: project?.workflowPhase ?? null,
        progressSnapshot: project?.progress ?? null,
        metadata: {
          workspaceFolderName: workspace.workspaceFolderName
        }
      });
    }

    await recordProjectActivity({
      projectId: parsed.projectId,
      actorType: ProjectActivityActorType.ADMIN,
      actorUserId: session.user.id,
      action: workspace.created ? "workspace.created" : "workspace.verified",
      description: workspace.created
        ? "Carpeta de trabajo creada desde administracion."
        : "Carpeta de trabajo verificada desde administracion.",
      metadata: {
        workspaceFolderName: workspace.workspaceFolderName,
        workspacePath: workspaceSummary?.absolutePath ?? workspace.workspacePath
      }
    });

    revalidateProjectWorkflowPaths();

    return {
      status: "success",
      message: workspace.created
        ? "Carpeta de trabajo creada correctamente."
        : "La carpeta de trabajo ya existia y se ha verificado."
    };
  } catch (error) {
    if (error instanceof ZodError) {
      return {
        status: "error",
        message: "No se pudo validar el proyecto seleccionado.",
        fieldErrors: buildPortalFieldErrors(error),
        values
      };
    }

    return buildFailure(
      error instanceof Error
        ? `No se pudo preparar la carpeta de trabajo: ${error.message}`
        : "No se pudo preparar la carpeta de trabajo.",
      values
    );
  }
}

export async function saveProjectWorkflowPhaseAction(
  _prevState: PortalActionState,
  formData: FormData
): Promise<PortalActionState> {
  const session = await requireAdminSession();

  const values = buildSafeValues([
    ["projectId", String(formData.get("projectId") ?? "")],
    ["workflowPhase", String(formData.get("workflowPhase") ?? "")],
    ["updateTitle", String(formData.get("updateTitle") ?? "")],
    ["updateMessage", String(formData.get("updateMessage") ?? "")]
  ]);

  if (!(await isDatabaseReady())) {
    return buildFailure("La base de datos no esta disponible en este momento.", values);
  }

  try {
    const parsed = adminProjectWorkflowPhaseSchema.parse({
      projectId: formData.get("projectId"),
      workflowPhase: formData.get("workflowPhase"),
      updateTitle: formData.get("updateTitle"),
      updateMessage: formData.get("updateMessage"),
      visibleToClient: formData.get("visibleToClient") === "on"
    });

    const project = await prisma.project.findUnique({
      where: { id: parsed.projectId },
      select: {
        id: true,
        slug: true,
        status: true,
        workflowPhase: true,
        progress: true,
        startedAt: true,
        launchedAt: true,
        stagingUrl: true,
        launchUrl: true
      }
    });

    if (!project) {
      return buildFailure("El proyecto indicado ya no existe.", values);
    }

    if (isProjectPendingApproval(project.status)) {
      if (parsed.workflowPhase === project.workflowPhase) {
        return buildFailure(
          "Este proyecto sigue pendiente de aprobación. Selecciona la fase operativa que debe activarse al aprobarlo.",
          values
        );
      }
    }

    if (
      isProjectWorkflowPhaseAtLeast(parsed.workflowPhase, ProjectWorkflowPhase.BUILD_IN_PROGRESS)
    ) {
      await ensureProjectWorkspace(project.id);
    }

    const lifecycleData = buildProjectLifecycleData({
      workflowPhase: parsed.workflowPhase,
      currentProgress: project.progress,
      startedAt: project.startedAt,
      launchedAt: project.launchedAt
    });

    await prisma.project.update({
      where: { id: project.id },
      data: {
        ...lifecycleData,
        status:
          project.status === ProjectStatus.PENDING_APPROVAL &&
          parsed.workflowPhase === ProjectWorkflowPhase.INTAKE
            ? ProjectStatus.APPROVED
            : lifecycleData.status
      }
    });

    if (parsed.workflowPhase !== project.workflowPhase || parsed.updateTitle || parsed.updateMessage) {
      const defaultUpdate = buildProjectWorkflowUpdateContent(parsed.workflowPhase);
      await createProjectUpdateEntry(prisma, {
        projectId: project.id,
        title: parsed.updateTitle ?? defaultUpdate.title,
        message: parsed.updateMessage ?? defaultUpdate.message,
        visibleToClient: parsed.visibleToClient,
        updateType: ProjectUpdateType.PHASE_TRANSITION,
        workflowPhaseSnapshot: parsed.workflowPhase,
        progressSnapshot: lifecycleData.progress
      });
    }

    await recordProjectActivity({
      projectId: project.id,
      actorType: ProjectActivityActorType.ADMIN,
      actorUserId: session.user.id,
      action:
        parsed.workflowPhase === project.workflowPhase
          ? "project.phase.reconfirmed"
          : "project.phase.changed",
      description: `Fase operativa actualizada a ${getProjectWorkflowPhaseMeta(parsed.workflowPhase).adminLabel}.`,
      metadata: {
        previousPhase: project.workflowPhase,
        nextPhase: parsed.workflowPhase
      }
    });

    await syncProjectWorkflowSnapshot(project.id);
    revalidateProjectWorkflowPaths();

    return {
      status: "success",
      message: "Fase operativa actualizada correctamente."
    };
  } catch (error) {
    if (error instanceof ZodError) {
      return {
        status: "error",
        message: "Revisa la fase indicada antes de guardar.",
        fieldErrors: buildPortalFieldErrors(error),
        values
      };
    }

    return buildFailure("No se pudo actualizar la fase operativa.", values);
  }
}

export async function startProjectBuildAction(
  _prevState: PortalActionState,
  formData: FormData
): Promise<PortalActionState> {
  const session = await requireAdminSession();

  const values = buildSafeValues([["projectId", String(formData.get("projectId") ?? "")]]);

  if (!(await isDatabaseReady())) {
    return buildFailure("La base de datos no esta disponible en este momento.", values);
  }

  try {
    const parsed = adminProjectWorkspaceActionSchema.parse({
      projectId: formData.get("projectId")
    });
    const includeWebMetadata = await hasProjectWebMetadataColumns();
    const project = await prisma.project.findUnique({
      where: { id: parsed.projectId },
      select: {
        id: true,
        slug: true,
        userId: true,
        status: true,
        workflowPhase: true,
        progress: true,
        startedAt: true,
        launchedAt: true,
        ...(includeWebMetadata
          ? {
              webCreatedAt: true,
              webEntryPath: true,
              webAccessPath: true
            }
          : {}),
        stagingUrl: true,
        launchUrl: true,
        demoPage: {
          select: {
            slug: true,
            sector: true,
            model: {
              select: {
                category: {
                  select: {
                    slug: true
                  }
                }
              }
            }
          }
        }
      }
    });

    if (!project) {
      return buildFailure("El proyecto indicado ya no existe.", values);
    }

    if (isProjectPendingApproval(project.status)) {
      return buildFailure(
        "Este proyecto sigue pendiente de aprobación. Apruébalo antes de crear la web base.",
        values
      );
    }

    if (!project.userId) {
      return buildFailure("El proyecto no tiene un cliente asociado y no puede generar su web.", values);
    }

    if (!project.slug.trim()) {
      return buildFailure("El proyecto no tiene un slug válido para publicar la web en construcción.", values);
    }

    const { workspace, web, existed } = await ensureProjectWeb(project.id);
    const previewAccessPath = buildProjectPreviewPath(project.slug);
    const previewAccessUrl = buildProjectPreviewPath(project.slug);

    const alreadyStarted = isProjectWorkflowPhaseAtLeast(
      project.workflowPhase,
      ProjectWorkflowPhase.BUILD_IN_PROGRESS
    );

    if (!alreadyStarted) {
      const lifecycleData = buildProjectLifecycleData({
        workflowPhase: ProjectWorkflowPhase.BUILD_IN_PROGRESS,
        currentProgress: project.progress,
        startedAt: project.startedAt,
        launchedAt: project.launchedAt
      });

      try {
        await executeProjectBuildUpdate({
          projectId: project.id,
          lifecycleData,
          stagingUrl: project.launchUrl ? project.stagingUrl ?? previewAccessUrl : previewAccessUrl,
          includeWebMetadata,
          webCreatedAt:
            includeWebMetadata && "webCreatedAt" in project
              ? project.webCreatedAt ?? new Date()
              : undefined,
          webEntryPath:
            includeWebMetadata && "webEntryPath" in project
              ? project.webEntryPath ?? web.entryPath
              : includeWebMetadata
                ? web.entryPath
                : undefined,
          webAccessPath:
            includeWebMetadata && "webAccessPath" in project
              ? project.webAccessPath ?? previewAccessPath
              : includeWebMetadata
                ? previewAccessPath
                : undefined
        });
      } catch (error) {
        if (isMissingProjectWebMetadataColumnError(error)) {
          await executeProjectBuildUpdate({
            projectId: project.id,
            lifecycleData,
            stagingUrl: project.launchUrl ? project.stagingUrl ?? previewAccessUrl : previewAccessUrl,
            includeWebMetadata: false
          });
        } else {
          throw error;
        }
      }

      await createProjectUpdateEntry(prisma, {
        projectId: project.id,
        ...buildProjectWorkflowUpdateContent(ProjectWorkflowPhase.BUILD_IN_PROGRESS)
        });
    } else if (
      (includeWebMetadata &&
        "webEntryPath" in project &&
        "webAccessPath" in project &&
        "webCreatedAt" in project &&
        (project.webEntryPath !== web.entryPath ||
          project.webAccessPath !== previewAccessPath ||
          project.webCreatedAt === null)) ||
      (!project.launchUrl && project.stagingUrl !== previewAccessUrl)
    ) {
      try {
        await executeProjectBuildUpdate({
          projectId: project.id,
          stagingUrl: project.launchUrl ? project.stagingUrl ?? previewAccessUrl : previewAccessUrl,
          includeWebMetadata,
          webCreatedAt:
            includeWebMetadata && "webCreatedAt" in project
              ? project.webCreatedAt ?? new Date()
              : undefined,
          webEntryPath: includeWebMetadata ? web.entryPath : undefined,
          webAccessPath: includeWebMetadata ? previewAccessPath : undefined,
          lastUpdateAt: new Date()
        });
      } catch (error) {
        if (isMissingProjectWebMetadataColumnError(error)) {
          await executeProjectBuildUpdate({
            projectId: project.id,
            stagingUrl: project.launchUrl ? project.stagingUrl ?? previewAccessUrl : previewAccessUrl,
            includeWebMetadata: false,
            lastUpdateAt: new Date()
          });
        } else {
          throw error;
        }
      }
    }

    await recordProjectActivity({
      projectId: project.id,
      actorType: ProjectActivityActorType.ADMIN,
      actorUserId: session.user.id,
      action: existed ? "project.web.reused" : "project.web.created",
      description: existed
        ? "La acción Crear web detectó una web ya creada y mantuvo su asociación."
        : "Se ha creado la web base del proyecto desde administracion.",
      metadata: {
        workspaceFolderName: workspace.workspaceFolderName,
        workspaceCreated: workspace.created,
        previewAccessPath,
        previewUrl: previewAccessUrl,
        webEntryPath: web.entryPath
      }
    });

    await syncProjectWorkflowSnapshot(project.id);
    revalidateProjectWorkflowPaths(project.slug);

    return {
      status: "success",
      message: existed
        ? "La web de este proyecto ya existía. Se ha verificado la carpeta, se ha mantenido la asociación y el portal seguirá abriendo esa misma web."
        : alreadyStarted
          ? "La web base se ha generado y el enlace del portal ha quedado sincronizado."
          : "Desarrollo iniciado. La web base se ha creado, registrado y enlazado automaticamente en el portal del cliente."
    };
  } catch (error) {
    if (error instanceof ZodError) {
      return {
        status: "error",
        message: "No se pudo validar el proyecto seleccionado.",
        fieldErrors: buildPortalFieldErrors(error),
        values
      };
    }

    return buildFailure(
      error instanceof Error ? `No se pudo iniciar la web: ${error.message}` : "No se pudo iniciar la web.",
      values
    );
  }
}

export async function saveProjectPhaseAction(
  _prevState: PortalActionState,
  formData: FormData
): Promise<PortalActionState> {
  const session = await requireAdminSession();

  const values = buildSafeValues([
    ["projectId", String(formData.get("projectId") ?? "")],
    ["phaseId", String(formData.get("phaseId") ?? "")],
    ["title", String(formData.get("title") ?? "")],
    ["description", String(formData.get("description") ?? "")],
    ["deliverables", String(formData.get("deliverables") ?? "")],
    ["percentage", String(formData.get("percentage") ?? "")],
    ["amount", String(formData.get("amount") ?? "")],
    ["orderIndex", String(formData.get("orderIndex") ?? "")],
    ["status", String(formData.get("status") ?? "")],
    ["paymentStatus", String(formData.get("paymentStatus") ?? "")],
    ["clientAccepted", formData.get("clientAccepted") === "on" ? "true" : ""],
    ["isPublished", formData.get("isPublished") === "on" ? "true" : ""]
  ]);

  if (!(await isDatabaseReady())) {
    return buildFailure("La base de datos no esta disponible en este momento.", values);
  }

  try {
    const parsed = adminProjectPhaseSchema.parse({
      projectId: formData.get("projectId"),
      phaseId: formData.get("phaseId"),
      title: formData.get("title"),
      description: formData.get("description"),
      deliverables: formData.get("deliverables"),
      percentage: formData.get("percentage"),
      amount: formData.get("amount"),
      orderIndex: formData.get("orderIndex"),
      status: formData.get("status"),
      paymentStatus: formData.get("paymentStatus"),
      clientAccepted: formData.get("clientAccepted") === "on",
      isPublished: formData.get("isPublished") === "on"
    });

    const amountCents = toCents(parsed.amount);
    const paymentPhaseKey = phaseKeyFromOrder(parsed.orderIndex);
    const allocationError = await validatePhaseAllocation({
      projectId: parsed.projectId,
      phaseId: parsed.phaseId,
      percentage: parsed.percentage,
      amountCents
    });

    if (allocationError) {
      return buildFailure(allocationError, values);
    }

    const project = await prisma.project.findUnique({
      where: { id: parsed.projectId },
      select: {
        id: true,
        status: true
      }
    });

    if (!project) {
      return buildFailure("El proyecto indicado ya no existe.", values);
    }

    if (isProjectPendingApproval(project.status)) {
      return buildFailure(
        "No puedes activar ni operar fases mientras el proyecto esté pendiente de aprobación.",
        values
      );
    }

    const existingPhase = parsed.phaseId
      ? await prisma.projectPhase.findUnique({
          where: { id: parsed.phaseId },
          select: {
            id: true,
            clientAcceptedAt: true,
            paymentStatus: true,
            paidAt: true,
            approvedAt: true
          }
        })
      : null;

    const now = new Date();
    const effectiveClientAcceptedAt =
      parsed.clientAccepted || parsed.paymentStatus === PaymentStatus.PAID
        ? existingPhase?.clientAcceptedAt ?? now
        : null;
    const effectivePaymentStatus = parsed.paymentStatus;

    if (acceptanceRequiredStatuses.includes(parsed.status) && !effectiveClientAcceptedAt) {
      return buildFailure(
        "La fase debe ser aceptada por el cliente antes de avanzar a este estado.",
        values
      );
    }

    if (paymentRequiredStatuses.includes(parsed.status) && effectivePaymentStatus !== PaymentStatus.PAID) {
      return buildFailure(
        "La fase necesita un pago confirmado antes de poder entrar en seguimiento operativo.",
        values
      );
    }

    if (approvalRequiredStatuses.includes(parsed.status) && !existingPhase?.approvedAt) {
      return buildFailure(
        "La fase solo puede aprobarse desde el portal del cliente o tras una aprobacion ya registrada.",
        values
      );
    }

    let effectiveStatus =
      parsed.isPublished && parsed.status === ProjectPhaseStatus.DRAFT
        ? ProjectPhaseStatus.PENDING_CLIENT_REVIEW
        : parsed.status;

    if (
      effectivePaymentStatus === PaymentStatus.PAID &&
      autoPromoteToPaidStatuses.includes(effectiveStatus)
    ) {
      effectiveStatus = ProjectPhaseStatus.PAID;
    } else if (
      effectiveClientAcceptedAt &&
      autoPromoteToAwaitingPaymentStatuses.includes(effectiveStatus)
    ) {
      effectiveStatus = ProjectPhaseStatus.AWAITING_PAYMENT;
    }

    const effectivePublished = parsed.isPublished || effectiveStatus !== ProjectPhaseStatus.DRAFT;

    const phase = parsed.phaseId
      ? await prisma.projectPhase.update({
          where: { id: parsed.phaseId },
          data: {
            paymentPhaseKey,
            title: parsed.title,
            description: parsed.description,
            deliverables: listFromMultiline(parsed.deliverables),
            percentage: parsed.percentage,
            amountCents,
            orderIndex: parsed.orderIndex,
            status: effectiveStatus,
            isPublished: effectivePublished,
            clientAcceptedAt: effectiveClientAcceptedAt,
            paymentStatus: effectivePaymentStatus,
            paidAt:
              effectivePaymentStatus === PaymentStatus.PAID
                ? existingPhase?.paidAt ?? now
                : null,
            deliveredAt:
              effectiveStatus === ProjectPhaseStatus.DELIVERED && !existingPhase?.approvedAt
                ? now
                : undefined
          }
        })
      : await prisma.projectPhase.create({
          data: {
            projectId: parsed.projectId,
            paymentPhaseKey,
            title: parsed.title,
            description: parsed.description,
            deliverables: listFromMultiline(parsed.deliverables),
            percentage: parsed.percentage,
            amountCents,
            orderIndex: parsed.orderIndex,
            status: effectiveStatus,
            isPublished: effectivePublished,
            clientAcceptedAt: effectiveClientAcceptedAt,
            paymentStatus: effectivePaymentStatus,
            paidAt: effectivePaymentStatus === PaymentStatus.PAID ? now : null
          }
        });

    if (effectivePaymentStatus === PaymentStatus.PAID) {
      const existingPayment = await prisma.projectPayment.findFirst({
        where: {
          phaseId: phase.id
        },
        orderBy: {
          createdAt: "desc"
        },
        select: {
          id: true,
          status: true
        }
      });
      const projectBilling = await prisma.project.findUnique({
        where: { id: parsed.projectId },
        select: {
          currency: true,
          userId: true,
          name: true
        }
      });

      if (existingPayment) {
        await prisma.projectPayment.update({
          where: { id: existingPayment.id },
          data: {
            status: PaymentStatus.PAID,
            paidAt: now,
            concept: parsed.title,
            paymentPhaseKey
          }
        });
      } else if (projectBilling) {
        await prisma.projectPayment.create({
          data: {
            clientId: projectBilling.userId,
            projectId: parsed.projectId,
            phaseId: phase.id,
            concept: getDefaultPaymentConcept(paymentPhaseKey, projectBilling.name),
            paymentPhaseKey,
            amountCents,
            currency: projectBilling.currency,
            status: PaymentStatus.PAID,
            paidAt: now
          }
        });
      }
    }

    await recordProjectActivity({
      projectId: parsed.projectId,
      phaseId: phase.id,
      actorType: ProjectActivityActorType.ADMIN,
      actorUserId: session.user.id,
      action: parsed.phaseId ? "phase.updated" : "phase.created",
      description: parsed.phaseId
        ? `Fase ${phase.title} actualizada desde administracion.`
        : `Fase ${phase.title} creada para el proyecto.`,
      metadata: {
        status: effectiveStatus,
        isPublished: effectivePublished
      }
    });

    if (effectivePublished && effectiveStatus === ProjectPhaseStatus.PENDING_CLIENT_REVIEW) {
      await prisma.project.update({
        where: { id: parsed.projectId },
        data: {
          updates: {
            create: {
              phaseId: phase.id,
              title: "Nueva fase disponible para revision",
              message:
                "Hemos publicado una nueva fase para que puedas revisar el alcance, validar los entregables previstos y continuar con el pago.",
              visibleToClient: true
            }
          }
        }
      });
    }

    await syncProjectWorkflowSnapshot(parsed.projectId);
    revalidateProjectWorkflowPaths();

    return {
      status: "success",
      message: parsed.phaseId ? "Fase actualizada correctamente." : "Fase creada correctamente."
    };
  } catch (error) {
    if (error instanceof ZodError) {
      return {
        status: "error",
        message: "Revisa los datos de la fase.",
        fieldErrors: buildPortalFieldErrors(error),
        values
      };
    }

    return buildFailure("No se pudo guardar la fase.", values);
  }
}

export async function acceptProjectPhaseAction(
  _prevState: PortalActionState,
  formData: FormData
): Promise<PortalActionState> {
  const session = await requireUserSession();

  if (!(await isDatabaseReady())) {
    return buildFailure("La base de datos no esta disponible en este momento.");
  }

  try {
    const parsed = clientPhaseAcceptanceSchema.parse({
      phaseId: formData.get("phaseId"),
      scopeAccepted: formData.get("scopeAccepted") === "on"
    });

    const phase = await getOwnedPhaseForClient(session.user.id, parsed.phaseId);

    if (!phase) {
      return buildFailure("La fase indicada no pertenece a tu cuenta.");
    }

    if (!phase.isPublished || phase.clientAcceptedAt) {
      return buildFailure("Esta fase ya no requiere una aceptacion nueva.");
    }

    await acceptPhaseProposal(phase.projectId, phase.orderIndex as SimpleProjectPhase, session.user.id);
    await syncProjectWorkflowSnapshot(phase.projectId);
    revalidateProjectWorkflowPaths();

    return {
      status: "success",
      message: "Propuesta aceptada. Ya puedes continuar con el pago."
    };
  } catch (error) {
    if (error instanceof ZodError) {
      return {
        status: "error",
        message: "Necesitamos la confirmacion explicita del alcance.",
        fieldErrors: buildPortalFieldErrors(error)
      };
    }

    return buildFailure("No se pudo registrar la aceptacion de la fase.");
  }
}

export async function rejectProjectPhaseAction(
  _prevState: PortalActionState,
  formData: FormData
): Promise<PortalActionState> {
  const session = await requireUserSession();

  if (!(await isDatabaseReady())) {
    return buildFailure("La base de datos no esta disponible en este momento.");
  }

  try {
    const parsed = clientPhaseRejectionSchema.parse({
      phaseId: formData.get("phaseId"),
      feedback: formData.get("feedback")
    });

    const phase = await getOwnedPhaseForClient(session.user.id, parsed.phaseId);

    if (!phase) {
      return buildFailure("La fase indicada no pertenece a tu cuenta.");
    }

    await rejectPhaseProposal(
      phase.projectId,
      phase.orderIndex as SimpleProjectPhase,
      parsed.feedback,
      session.user.id
    );

    await syncProjectWorkflowSnapshot(phase.projectId);
    revalidateProjectWorkflowPaths();

    return {
      status: "success",
      message: "Feedback enviado. Administracion podra ajustar y reenviar la propuesta."
    };
  } catch (error) {
    if (error instanceof ZodError) {
      return {
        status: "error",
        message: "Indica los cambios que necesitas en la propuesta.",
        fieldErrors: buildPortalFieldErrors(error)
      };
    }

    return buildFailure("No se pudo registrar el rechazo de la propuesta.");
  }
}

async function ensureClientPhaseCheckout(input: {
  userId: string;
  userEmail: string;
  phase: PhaseOwnershipRecord;
}) {
  const reusablePayment = await prisma.projectPayment.findFirst({
    where: {
      phaseId: input.phase.id,
      clientId: input.userId,
      status: PaymentStatus.PENDING
    },
    orderBy: {
      createdAt: "desc"
    }
  });

  if (reusablePayment?.checkoutUrl && isReusablePendingPayment(reusablePayment)) {
    return reusablePayment;
  }

  const dueAt = new Date(Date.now() + 1000 * 60 * 60 * 24 * 7);
  const concept = getDefaultPaymentConcept(
    input.phase.paymentPhaseKey,
    input.phase.project.name
  );

  const payment = await prisma.projectPayment.create({
    data: {
      clientId: input.userId,
      projectId: input.phase.projectId,
      phaseId: input.phase.id,
      concept,
      paymentPhaseKey: input.phase.paymentPhaseKey,
      amountCents: input.phase.amountCents,
      currency: input.phase.project.currency,
      status: PaymentStatus.PENDING,
      dueAt
    }
  });

  try {
    const checkoutPayment = await attachCheckoutToPayment({
      paymentId: payment.id,
      clientId: input.userId,
      projectId: input.phase.projectId,
      phaseId: input.phase.id,
      projectName: input.phase.project.name,
      phaseTitle: input.phase.title,
      concept,
      amountCents: input.phase.amountCents,
      currency: input.phase.project.currency,
      customerEmail: input.userEmail,
      stripeCustomerId: input.phase.project.user.clientProfile?.stripeCustomerId ?? null,
      dueAt
    });

    await prisma.projectPhase.update({
      where: { id: input.phase.id },
      data: {
        status: ProjectPhaseStatus.AWAITING_PAYMENT,
        paymentStatus: PaymentStatus.PENDING
      }
    });

    await recordProjectActivity({
      projectId: input.phase.projectId,
      phaseId: input.phase.id,
      actorType: ProjectActivityActorType.CLIENT,
      actorUserId: input.userId,
      action: "payment.checkout_created",
      description: `Se ha preparado el pago de la fase ${input.phase.title}.`,
      metadata: {
        paymentId: payment.id,
        provider: checkoutPayment.provider
      }
    });

    return checkoutPayment;
  } catch {
    await prisma.projectPayment.update({
      where: { id: payment.id },
      data: {
        status: PaymentStatus.FAILED,
        failureMessage: "No se pudo crear la sesion de checkout."
      }
    });

    throw new Error("No se pudo preparar el pago de esta fase.");
  }
}

export async function startProjectPhaseCheckoutAction(formData: FormData) {
  const session = await requireUserSession();

  if (!(await isDatabaseReady())) {
    redirect("/portal/project?payment=db-unavailable");
  }

  const parsed = projectPaymentCheckoutSchema.parse({
    phaseId: formData.get("phaseId")
  });

  const phase = await getOwnedPhaseForClient(session.user.id, parsed.phaseId);

  if (!phase || !phase.clientAcceptedAt || phase.paymentStatus === PaymentStatus.PAID || !phase.isPublished) {
    redirect("/portal/project?payment=invalid-phase");
  }

  if (await hasBlockingPreviousPhasePayment(phase)) {
    redirect("/portal/project?payment=blocked-by-previous-phase");
  }

  try {
    const checkoutPayment = await ensureClientPhaseCheckout({
      userId: session.user.id,
      userEmail: session.user.email ?? "",
      phase
    });

    await syncProjectWorkflowSnapshot(phase.projectId);
    revalidateProjectWorkflowPaths();
    redirect(checkoutPayment.checkoutUrl ?? "/portal/billing");
  } catch (error) {
    if (isRedirectError(error)) {
      throw error;
    }

    redirect("/portal/project?payment=failed");
  }
}

export async function approveProjectPhaseAction(
  _prevState: PortalActionState,
  formData: FormData
): Promise<PortalActionState> {
  const session = await requireUserSession();

  if (!(await isDatabaseReady())) {
    return buildFailure("La base de datos no esta disponible en este momento.");
  }

  try {
    const parsed = clientPhaseApprovalSchema.parse({
      phaseId: formData.get("phaseId")
    });

    const phase = await getOwnedPhaseForClient(session.user.id, parsed.phaseId);

    if (!phase || phase.paymentStatus !== PaymentStatus.PAID || !phase.deliveredAt || phase.approvedAt) {
      return buildFailure("Esta fase no esta lista para aprobarse.");
    }

    const now = new Date();
    await prisma.projectPhase.update({
      where: { id: phase.id },
      data: {
        approvedAt: now,
        status: ProjectPhaseStatus.APPROVED
      }
    });

    await prisma.project.update({
      where: { id: phase.projectId },
      data: {
        updates: {
          create: {
            phaseId: phase.id,
            title: "Entrega aprobada",
            message:
              "La fase ha quedado validada por el cliente y pasa al historico del proyecto.",
            visibleToClient: true
          }
        }
      }
    });

    await recordProjectActivity({
      projectId: phase.projectId,
      phaseId: phase.id,
      actorType: ProjectActivityActorType.CLIENT,
      actorUserId: session.user.id,
      action: "phase.approved",
      description: `El cliente ha aprobado la entrega de la fase ${phase.title}.`
    });

    await syncProjectWorkflowSnapshot(phase.projectId);
    revalidateProjectWorkflowPaths();

    return {
      status: "success",
      message: "Entrega aprobada correctamente."
    };
  } catch (error) {
    if (error instanceof ZodError) {
      return {
        status: "error",
        message: "No hemos podido validar la entrega.",
        fieldErrors: buildPortalFieldErrors(error)
      };
    }

    return buildFailure("No se pudo aprobar la entrega.");
  }
}

export async function confirmMockProjectPaymentAction(formData: FormData) {
  const session = await requireUserSession();

  if (!(await isDatabaseReady())) {
    redirect("/portal/project?payment=db-unavailable");
  }

  const paymentId = String(formData.get("paymentId") ?? "");
  const payment = await prisma.projectPayment.findFirst({
    where: {
      id: paymentId,
      project: {
        userId: session.user.id
      }
    },
    select: {
      id: true
    }
  });

  if (!payment) {
    redirect("/portal/project?payment=not-found");
  }

  await confirmProjectPayment({
    paymentId
  });

  redirect("/portal/project?payment=success");
}

export async function cancelMockProjectPaymentAction(formData: FormData) {
  const session = await requireUserSession();

  const paymentId = String(formData.get("paymentId") ?? "");
  const payment = await prisma.projectPayment.findFirst({
    where: {
      id: paymentId,
      project: {
        userId: session.user.id
      }
    },
    include: {
      phase: true
    }
  });

  if (!payment) {
    redirect("/portal/project?payment=not-found");
  }

  await prisma.projectPayment.update({
    where: { id: payment.id },
    data: {
      status: PaymentStatus.CANCELED,
      canceledAt: new Date()
    }
  });

  await recordProjectActivity({
    projectId: payment.projectId,
    phaseId: payment.phaseId,
    actorType: ProjectActivityActorType.CLIENT,
    actorUserId: session.user.id,
    action: "payment.canceled",
    description: `El cliente ha cancelado el pago de la fase ${payment.phase.title}.`
  });

  revalidateProjectWorkflowPaths();
  redirect("/portal/project?payment=cancelled");
}
