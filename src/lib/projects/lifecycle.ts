import {
  PaymentPhaseKey,
  PaymentStatus,
  ProjectPhaseStatus,
  ProjectStatus,
  ProjectWorkflowPhase
} from "@prisma/client";

export type SimplePaymentStatus = "pending" | "paid";
export type SimpleProposalStatus = "not_sent" | "sent" | "accepted";
export type SimplePhaseStatus = "locked" | "ready" | "active" | "completed";
export type SimpleOverallStatus = "pending_approval" | "in_progress" | "completed";
export type SimpleProjectPhase = 1 | 2 | 3;

export type SimpleLifecyclePhaseRecord = {
  id: string;
  orderIndex: number;
  title: string;
  description?: string;
  amountCents: number;
  paymentPhaseKey: PaymentPhaseKey;
  isPublished: boolean;
  clientAcceptedAt: Date | null;
  paymentStatus: PaymentStatus;
  status: ProjectPhaseStatus;
};

export type SimpleLifecycleProjectRecord = {
  id: string;
  name: string;
  status: ProjectStatus;
  currency: string;
  totalPriceCents: number;
  currentPhase: string | null;
  phases: SimpleLifecyclePhaseRecord[];
};

type LifecycleConfig = {
  phase: SimpleProjectPhase;
  paymentPhaseKey: PaymentPhaseKey;
  name: string;
  percentage: number;
  workflowPhase: ProjectWorkflowPhase;
  projectStatus: ProjectStatus;
  progress: number;
  nextStep: string;
  clientStatusTitle: string;
  clientStatusDescription: string;
  emailSubject: string;
  emailBody: string;
};

export const SIMPLE_PROJECT_LIFECYCLE: Record<SimpleProjectPhase, LifecycleConfig> = {
  1: {
    phase: 1,
    paymentPhaseKey: PaymentPhaseKey.PHASE_1_INITIAL,
    name: "Fase 1",
    percentage: 40,
    workflowPhase: ProjectWorkflowPhase.BUILD_IN_PROGRESS,
    projectStatus: ProjectStatus.IN_DEVELOPMENT,
    progress: 35,
    nextStep: "Fase 1 activa tras propuesta aceptada y pago confirmado.",
    clientStatusTitle: "Fase 1 activa",
    clientStatusDescription:
      "La Fase 1 ya esta activa y el proyecto queda oficialmente en marcha.",
    emailSubject: "Fase 1 activada",
    emailBody: "La Fase 1 de tu proyecto ya esta activa."
  },
  2: {
    phase: 2,
    paymentPhaseKey: PaymentPhaseKey.PHASE_2_ADVANCED,
    name: "Fase 2",
    percentage: 20,
    workflowPhase: ProjectWorkflowPhase.FIRST_DEMO_READY,
    projectStatus: ProjectStatus.IN_DEVELOPMENT,
    progress: 68,
    nextStep: "Fase 2 activa tras propuesta aceptada y pago confirmado.",
    clientStatusTitle: "Fase 2 activa",
    clientStatusDescription:
      "La Fase 2 ya esta activa y seguimos con la siguiente parte del proyecto.",
    emailSubject: "Fase 2 activada",
    emailBody: "La Fase 2 de tu proyecto ya esta activa."
  },
  3: {
    phase: 3,
    paymentPhaseKey: PaymentPhaseKey.PHASE_3_FINAL,
    name: "Fase 3",
    percentage: 40,
    workflowPhase: ProjectWorkflowPhase.FINAL_DELIVERY,
    projectStatus: ProjectStatus.READY_TO_PUBLISH,
    progress: 92,
    nextStep: "Fase 3 activa y el flujo de entrega final puede continuar.",
    clientStatusTitle: "Fase 3 activa",
    clientStatusDescription:
      "La Fase 3 ya esta activa y el proyecto entra en entrega final.",
    emailSubject: "Fase 3 activada",
    emailBody: "La Fase 3 de tu proyecto ya esta activa."
  }
};

export function getSimpleLifecycleConfig(phase: SimpleProjectPhase) {
  return SIMPLE_PROJECT_LIFECYCLE[phase];
}

function getSimplePaymentStatus(status: PaymentStatus): SimplePaymentStatus {
  return status === PaymentStatus.PAID ? "paid" : "pending";
}

function getSimpleProposalStatus(phase: SimpleLifecyclePhaseRecord): SimpleProposalStatus {
  if (phase.clientAcceptedAt) {
    return "accepted";
  }

  return phase.isPublished ? "sent" : "not_sent";
}

function isCompletedPhaseStatus(status: ProjectPhaseStatus) {
  return status === ProjectPhaseStatus.CLOSED || status === ProjectPhaseStatus.APPROVED;
}

function isActivePhaseStatus(status: ProjectPhaseStatus) {
  return status === ProjectPhaseStatus.IN_PROGRESS;
}

export function buildSimpleLifecycle(project: SimpleLifecycleProjectRecord) {
  const orderedPhases = [...project.phases].sort((left, right) => left.orderIndex - right.orderIndex);
  const storedActivePhaseIndex =
    orderedPhases.find((phase) => isActivePhaseStatus(phase.status))?.orderIndex ?? null;

  const phases = orderedPhases.map((phase, index) => {
    const phaseNumber = (index + 1) as SimpleProjectPhase;
    const config = getSimpleLifecycleConfig(phaseNumber);
    const paymentStatus = getSimplePaymentStatus(phase.paymentStatus);
    const proposalStatus = getSimpleProposalStatus(phase);
    let phaseStatus: SimplePhaseStatus = "locked";

    if (isCompletedPhaseStatus(phase.status)) {
      phaseStatus = "completed";
    } else if (isActivePhaseStatus(phase.status)) {
      phaseStatus = "active";
    } else {
      const previousPhase = orderedPhases[index - 1];
      const previousSatisfied =
        !previousPhase ||
        isCompletedPhaseStatus(previousPhase.status) ||
        isActivePhaseStatus(previousPhase.status);

      if (previousSatisfied) {
        phaseStatus = "ready";
      }
    }

    return {
      phase: phaseNumber,
      phaseId: phase.id,
      name: config.name,
      title: phase.title,
      summary: phase.description,
      percentage: config.percentage,
      amountCents: phase.amountCents,
      proposalStatus,
      paymentStatus,
      phaseStatus,
      canSendProposal: phaseStatus === "ready" && proposalStatus !== "accepted",
      canConfirmPayment:
        phaseStatus === "ready" && proposalStatus === "accepted" && paymentStatus === "pending",
      canActivate:
        phaseStatus === "ready" && proposalStatus === "accepted" && paymentStatus === "paid"
    };
  });

  const activePhase = phases.find((phase) => phase.phaseStatus === "active") ?? null;
  const currentPhase =
    activePhase?.phase ??
    phases.find((phase) => phase.phaseStatus === "ready")?.phase ??
    null;
  const overallStatus: SimpleOverallStatus =
    phases.every((phase) => phase.phaseStatus === "completed")
      ? "completed"
      : activePhase
        ? "in_progress"
        : "pending_approval";

  return {
    currentPhase,
    currentPhaseLabel:
      activePhase?.name ??
      project.currentPhase ??
      phases.find((phase) => phase.phaseStatus === "ready")?.name ??
      "Pendiente",
    overallStatus,
    phases
  };
}

export function canActivateSimpleLifecyclePhase(
  lifecycle: ReturnType<typeof buildSimpleLifecycle>,
  phase: SimpleProjectPhase
) {
  return lifecycle.phases.some(
    (lifecyclePhase) =>
      lifecyclePhase.phase === phase &&
      lifecyclePhase.paymentStatus === "paid" &&
      lifecyclePhase.proposalStatus === "accepted" &&
      lifecyclePhase.phaseStatus === "ready"
  );
}
