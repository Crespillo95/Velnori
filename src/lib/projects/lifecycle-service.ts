import {
  PaymentStatus,
  ProjectActivityActorType,
  ProjectPhaseStatus,
  ProjectUpdateType,
  type Prisma
} from "@prisma/client";

import { prisma } from "@/lib/prisma";
import { sendProjectPhaseActivationEmail, sendProjectPhaseProposalEmail } from "@/lib/portal/email";
import { recordProjectActivity } from "@/lib/projects/activity";
import {
  buildSimpleLifecycle,
  canActivateSimpleLifecyclePhase,
  getSimpleLifecycleConfig,
  type SimpleProjectPhase
} from "@/lib/projects/lifecycle";

type DbClient = typeof prisma | Prisma.TransactionClient;

async function createProjectUpdateEntry(
  db: DbClient,
  input: {
    projectId: string;
    phaseId?: string | null;
    title: string;
    message: string;
    visibleToClient?: boolean;
    updateType?: ProjectUpdateType;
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
      metadata: (input.metadata ?? undefined) as Prisma.InputJsonValue | undefined
    }
  });
}

async function getManagedProjectForLifecycle(projectId: string, db: DbClient = prisma) {
  const project = await db.project.findUnique({
    where: { id: projectId },
    select: {
      id: true,
      name: true,
      userId: true,
      totalPriceCents: true,
      currency: true,
      status: true,
      currentPhase: true,
      startedAt: true,
      user: {
        select: {
          name: true,
          email: true
        }
      },
      phases: {
        select: {
          id: true,
          orderIndex: true,
          title: true,
          description: true,
          amountCents: true,
          paymentPhaseKey: true,
          isPublished: true,
          clientAcceptedAt: true,
          paymentStatus: true,
          status: true,
          paidAt: true
        },
        orderBy: {
          orderIndex: "asc"
        }
      }
    }
  });

  if (!project) {
    throw new Error("El proyecto indicado ya no existe.");
  }

  return project;
}

async function loadProjectPhase(projectId: string, phase: SimpleProjectPhase, db: DbClient = prisma) {
  const project = await getManagedProjectForLifecycle(projectId, db);
  const targetPhase = project.phases.find((item) => item.orderIndex === phase);

  if (!targetPhase) {
    throw new Error("La fase indicada no existe dentro del proyecto.");
  }

  return { project, targetPhase };
}

function buildProposalUpdateMessage(phase: SimpleProjectPhase) {
  return `La propuesta de la Fase ${phase} ya esta disponible en tu portal para revisarla, aceptarla y pagarla.`;
}

export async function sendPhaseProposal(
  projectId: string,
  phase: SimpleProjectPhase,
  actorUserId?: string | null
) {
  const emailPayload = await prisma.$transaction(async (tx) => {
    const { project, targetPhase } = await loadProjectPhase(projectId, phase, tx);
    const lifecycle = buildSimpleLifecycle(project);
    const lifecyclePhase = lifecycle.phases.find((item) => item.phase === phase);

    if (!lifecyclePhase) {
      throw new Error("La fase indicada no existe dentro del proyecto.");
    }

    if (lifecyclePhase.phaseStatus !== "ready") {
      throw new Error("Esta fase sigue bloqueada y no puede enviarse todavia.");
    }

    if (lifecyclePhase.proposalStatus === "accepted") {
      return {
        alreadySent: true,
        resent: false,
        clientEmail: project.user.email,
        clientName: project.user.name,
        phaseId: targetPhase.id,
        projectName: project.name
      };
    }

    const resent = lifecyclePhase.proposalStatus === "sent";
    await tx.projectPhase.update({
      where: { id: targetPhase.id },
      data: {
        isPublished: true,
        status: ProjectPhaseStatus.PENDING_CLIENT_REVIEW
      }
    });

    await createProjectUpdateEntry(tx, {
      projectId: project.id,
      phaseId: targetPhase.id,
      title: `${resent ? "Propuesta reenviada" : "Propuesta enviada"} · Fase ${phase}`,
      message: resent
        ? `La propuesta de la Fase ${phase} ha sido actualizada y reenviada para una nueva revision.`
        : buildProposalUpdateMessage(phase),
      visibleToClient: true,
      updateType: ProjectUpdateType.SYSTEM_EVENT,
      metadata: {
        phase,
        resent
      }
    });

    await recordProjectActivity({
      projectId: project.id,
      phaseId: targetPhase.id,
      actorType: ProjectActivityActorType.ADMIN,
      actorUserId,
      action: resent ? "project.phase.proposal_resent" : "project.phase.proposal_sent",
      description: resent
        ? `Propuesta reenviada para la fase ${phase}.`
        : `Propuesta enviada para la fase ${phase}.`,
      metadata: {
        phase,
        resent
      }
    });

    return {
      alreadySent: false,
      resent,
      clientEmail: project.user.email,
      clientName: project.user.name,
      phaseId: targetPhase.id,
      projectName: project.name
    };
  });

  if (!emailPayload.alreadySent) {
    try {
      await sendProjectPhaseProposalEmail({
        to: emailPayload.clientEmail,
        clientName: emailPayload.clientName,
        projectName: emailPayload.projectName,
        phase
      });
    } catch {
      // The proposal must stay sent even if email delivery fails.
    }
  }

  return emailPayload;
}

export async function rejectPhaseProposal(
  projectId: string,
  phase: SimpleProjectPhase,
  feedback: string,
  actorUserId?: string | null
) {
  return prisma.$transaction(async (tx) => {
    const { project, targetPhase } = await loadProjectPhase(projectId, phase, tx);
    const lifecycle = buildSimpleLifecycle(project);
    const lifecyclePhase = lifecycle.phases.find((item) => item.phase === phase);

    if (!lifecyclePhase || lifecyclePhase.proposalStatus !== "sent") {
      throw new Error("La propuesta indicada no admite rechazo en este momento.");
    }

    const now = new Date();

    await createProjectUpdateEntry(tx, {
      projectId: project.id,
      phaseId: targetPhase.id,
      title: `Cambios solicitados · Fase ${phase}`,
      message: feedback,
      visibleToClient: true,
      updateType: ProjectUpdateType.SYSTEM_EVENT,
      metadata: {
        phase,
        feedbackType: "proposal_rejected",
        feedback,
        rejectedAt: now.toISOString()
      }
    });

    await recordProjectActivity({
      projectId: project.id,
      phaseId: targetPhase.id,
      actorType: ProjectActivityActorType.CLIENT,
      actorUserId,
      action: "project.phase.proposal_rejected",
      description: `El cliente ha rechazado la propuesta de la fase ${phase} y ha enviado feedback.`,
      metadata: {
        phase,
        feedback,
        rejectedAt: now.toISOString()
      }
    });

    return {
      phaseId: targetPhase.id,
      rejectedAt: now
    };
  });
}

export async function acceptPhaseProposal(
  projectId: string,
  phase: SimpleProjectPhase,
  actorUserId?: string | null
) {
  return prisma.$transaction(async (tx) => {
    const { project, targetPhase } = await loadProjectPhase(projectId, phase, tx);
    const lifecycle = buildSimpleLifecycle(project);
    const lifecyclePhase = lifecycle.phases.find((item) => item.phase === phase);

    if (!lifecyclePhase || lifecyclePhase.proposalStatus !== "sent") {
      throw new Error("La propuesta indicada ya no admite una nueva aceptacion.");
    }

    const now = new Date();

    await tx.projectPhase.update({
      where: { id: targetPhase.id },
      data: {
        clientAcceptedAt: now,
        status: ProjectPhaseStatus.AWAITING_PAYMENT
      }
    });

    await createProjectUpdateEntry(tx, {
      projectId: project.id,
      phaseId: targetPhase.id,
      title: `Propuesta aceptada · Fase ${phase}`,
      message: `La propuesta de la Fase ${phase} ha sido aceptada y el pago ya puede completarse.`,
      visibleToClient: true,
      updateType: ProjectUpdateType.SYSTEM_EVENT,
      metadata: {
        phase,
        acceptedAt: now.toISOString()
      }
    });

    await recordProjectActivity({
      projectId: project.id,
      phaseId: targetPhase.id,
      actorType: ProjectActivityActorType.CLIENT,
      actorUserId,
      action: "project.phase.proposal_accepted",
      description: `El cliente ha aceptado la propuesta de la fase ${phase}.`,
      metadata: {
        phase,
        acceptedAt: now.toISOString()
      }
    });

    return {
      phaseId: targetPhase.id,
      acceptedAt: now
    };
  });
}

export async function activatePhaseIfReady(
  projectId: string,
  phase: SimpleProjectPhase,
  actorUserId?: string | null
) {
  const emailPayload = await prisma.$transaction(async (tx) => {
    const { project, targetPhase } = await loadProjectPhase(projectId, phase, tx);
    const lifecycle = buildSimpleLifecycle(project);

    if (!canActivateSimpleLifecyclePhase(lifecycle, phase)) {
      return null;
    }

    const now = new Date();
    const targetConfig = getSimpleLifecycleConfig(phase);

    await Promise.all(
      project.phases.map((projectPhase) => {
        if (projectPhase.orderIndex < phase) {
          return tx.projectPhase.update({
            where: { id: projectPhase.id },
            data: {
              status: ProjectPhaseStatus.CLOSED,
              isPublished: true,
              paymentStatus: PaymentStatus.PAID,
              paidAt: projectPhase.paidAt ?? now
            }
          });
        }

        if (projectPhase.orderIndex === phase) {
          return tx.projectPhase.update({
            where: { id: projectPhase.id },
            data: {
              status: ProjectPhaseStatus.IN_PROGRESS,
              isPublished: true,
              paymentStatus: PaymentStatus.PAID,
              paidAt: projectPhase.paidAt ?? now
            }
          });
        }

        return tx.projectPhase.update({
          where: { id: projectPhase.id },
          data: {
            status: ProjectPhaseStatus.DRAFT,
            isPublished: false,
            clientAcceptedAt: null,
            paidAt: null,
            paymentStatus: PaymentStatus.PENDING,
            deliveredAt: null,
            approvedAt: null
          }
        });
      })
    );

    await tx.project.update({
      where: { id: project.id },
      data: {
        status: targetConfig.projectStatus,
        workflowPhase: targetConfig.workflowPhase,
        progress: targetConfig.progress,
        currentPhase: targetConfig.name,
        nextStep: targetConfig.nextStep,
        clientStatusTitle: targetConfig.clientStatusTitle,
        clientStatusDescription: targetConfig.clientStatusDescription,
        lastUpdateAt: now,
        startedAt: project.startedAt ?? now
      }
    });

    await createProjectUpdateEntry(tx, {
      projectId: project.id,
      phaseId: targetPhase.id,
      title: targetConfig.clientStatusTitle,
      message: targetConfig.clientStatusDescription,
      visibleToClient: true,
      updateType: ProjectUpdateType.PHASE_TRANSITION,
      metadata: {
        phase
      }
    });

    await recordProjectActivity({
      projectId: project.id,
      phaseId: targetPhase.id,
      actorType: ProjectActivityActorType.ADMIN,
      actorUserId,
      action: "project.phase.activated",
      description: `Fase activada automaticamente: ${targetConfig.name}.`,
      metadata: {
        phase
      }
    });

    return {
      clientEmail: project.user.email,
      clientName: project.user.name,
      phaseId: targetPhase.id,
      projectName: project.name
    };
  });

  if (!emailPayload) {
    return {
      activated: false as const,
      emailResult: null
    };
  }

  const emailResult = await sendPhaseActivationEmail(projectId, phase, emailPayload);

  return {
    activated: true as const,
    emailResult
  };
}

export async function confirmPhasePayment(
  projectId: string,
  phase: SimpleProjectPhase,
  actorUserId?: string | null
) {
  const paymentResult = await prisma.$transaction(async (tx) => {
    const { project, targetPhase } = await loadProjectPhase(projectId, phase, tx);

    if (targetPhase.paymentStatus === PaymentStatus.PAID) {
      return {
        phaseId: targetPhase.id,
        alreadyPaid: true
      };
    }

    const paidAt = new Date();

    await tx.projectPayment.create({
      data: {
        clientId: project.userId,
        projectId: project.id,
        phaseId: targetPhase.id,
        concept: `Pago confirmado admin · ${targetPhase.title}`,
        paymentPhaseKey: targetPhase.paymentPhaseKey,
        amountCents: Math.round(
          (project.totalPriceCents * getSimpleLifecycleConfig(phase).percentage) / 100
        ),
        currency: project.currency,
        status: PaymentStatus.PAID,
        paidAt,
        metadata: {
          source: "admin_manual_confirmation"
        }
      }
    });

    await tx.projectPhase.update({
      where: { id: targetPhase.id },
      data: {
        paymentStatus: PaymentStatus.PAID,
        paidAt,
        status:
          targetPhase.clientAcceptedAt !== null
            ? ProjectPhaseStatus.PAID
            : targetPhase.status
      }
    });

    await createProjectUpdateEntry(tx, {
      projectId: project.id,
      phaseId: targetPhase.id,
      title: `Pago confirmado · Fase ${phase}`,
      message: `Se ha confirmado el pago del ${getSimpleLifecycleConfig(phase).percentage}% correspondiente a la Fase ${phase}.`,
      visibleToClient: false,
      updateType: ProjectUpdateType.SYSTEM_EVENT,
      metadata: {
        phase
      }
    });

    await recordProjectActivity({
      projectId: project.id,
      phaseId: targetPhase.id,
      actorType: ProjectActivityActorType.ADMIN,
      actorUserId,
      action: "project.payment.confirmed",
      description: `Pago confirmado para la fase ${phase}.`,
      metadata: {
        phase,
        percentage: getSimpleLifecycleConfig(phase).percentage
      }
    });

    return {
      phaseId: targetPhase.id,
      alreadyPaid: false
    };
  });

  const activationResult = await activatePhaseIfReady(projectId, phase, actorUserId);

  return {
    ...paymentResult,
    activated: activationResult.activated
  };
}

export async function activateProjectPhase(
  projectId: string,
  phase: SimpleProjectPhase,
  actorUserId?: string | null
) {
  const result = await activatePhaseIfReady(projectId, phase, actorUserId);

  if (!result.activated) {
    throw new Error("La fase no puede activarse sin propuesta aceptada y pago confirmado.");
  }

  return result;
}

export async function confirmProjectPayment(
  projectId: string,
  phase: SimpleProjectPhase,
  actorUserId?: string | null
) {
  return confirmPhasePayment(projectId, phase, actorUserId);
}

export async function sendPhaseActivationEmail(
  projectId: string,
  phase: SimpleProjectPhase,
  input?: {
    clientEmail: string;
    clientName: string;
    phaseId: string;
    projectName: string;
  }
) {
  const project =
    input ??
    (await (async () => {
      const loaded = await getManagedProjectForLifecycle(projectId);
      const phaseRecord = loaded.phases.find((item) => item.orderIndex === phase);

      if (!phaseRecord) {
        throw new Error("La fase indicada no existe dentro del proyecto.");
      }

      return {
        clientEmail: loaded.user.email,
        clientName: loaded.user.name,
        phaseId: phaseRecord.id,
        projectName: loaded.name
      };
    })());

  try {
    await sendProjectPhaseActivationEmail({
      to: project.clientEmail,
      clientName: project.clientName,
      projectName: project.projectName,
      phase
    });

    await recordProjectActivity({
      projectId,
      phaseId: project.phaseId,
      actorType: ProjectActivityActorType.SYSTEM,
      action: "project.phase.email_sent",
      description: `Email de activacion enviado para la fase ${getSimpleLifecycleConfig(phase).name}.`,
      metadata: {
        phase
      }
    });

    return {
      delivered: true as const
    };
  } catch (error) {
    const message = error instanceof Error ? error.message : "No se pudo enviar el email.";

    await recordProjectActivity({
      projectId,
      phaseId: project.phaseId,
      actorType: ProjectActivityActorType.SYSTEM,
      action: "project.phase.email_failed",
      description: `Fallo al enviar el email de activacion para la fase ${getSimpleLifecycleConfig(phase).name}.`,
      metadata: {
        phase,
        error: message
      }
    });

    return {
      delivered: false as const,
      error: message
    };
  }
}
