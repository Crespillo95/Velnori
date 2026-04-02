import {
  PaymentStatus,
  ProjectPhaseStatus,
  ProjectWorkflowPhase,
  type Project,
  type ProjectFile,
  type ProjectPhase,
  type ProjectUpdate
} from "@prisma/client";

export type ProjectPhaseLike = Pick<
  ProjectPhase,
  | "id"
  | "title"
  | "orderIndex"
  | "status"
  | "isPublished"
  | "clientAcceptedAt"
  | "paymentStatus"
  | "paidAt"
  | "deliveredAt"
  | "approvedAt"
>;

const activeProjectPhaseStatuses: ProjectPhaseStatus[] = [
  ProjectPhaseStatus.DRAFT,
  ProjectPhaseStatus.PENDING_CLIENT_REVIEW,
  ProjectPhaseStatus.AWAITING_PAYMENT,
  ProjectPhaseStatus.PAID,
  ProjectPhaseStatus.IN_PROGRESS,
  ProjectPhaseStatus.DELIVERED
];

const clientAcceptableStatuses: ProjectPhaseStatus[] = [
  ProjectPhaseStatus.PENDING_CLIENT_REVIEW
];

const clientPayableStatuses: ProjectPhaseStatus[] = [
  ProjectPhaseStatus.AWAITING_PAYMENT
];

const clientApprovableStatuses: ProjectPhaseStatus[] = [
  ProjectPhaseStatus.IN_PROGRESS,
  ProjectPhaseStatus.DELIVERED
];

export function getActiveProjectPhase<T extends ProjectPhaseLike>(phases: T[]) {
  if (phases.length === 0) {
    return null;
  }

  const sorted = [...phases].sort((left, right) => left.orderIndex - right.orderIndex);

  return (
    sorted.find((phase) => activeProjectPhaseStatuses.includes(phase.status)) ??
    sorted.at(-1) ??
    null
  );
}

export function canAccessProjectTracking(phase: ProjectPhaseLike | null | undefined) {
  if (!phase) {
    return false;
  }

  return (
    phase.isPublished &&
    phase.clientAcceptedAt !== null &&
    phase.paymentStatus === PaymentStatus.PAID
  );
}

export function canAccessProjectTrackingView(
  workflowPhase: ProjectWorkflowPhase | null | undefined,
  phase: ProjectPhaseLike | null | undefined
) {
  void workflowPhase;
  return canAccessProjectTracking(phase);
}

export function canClientAcceptPhase(phase: ProjectPhaseLike | null | undefined) {
  if (!phase) {
    return false;
  }

  return (
    phase.isPublished &&
    phase.clientAcceptedAt === null &&
    clientAcceptableStatuses.includes(phase.status)
  );
}

export function canClientPayPhase(phase: ProjectPhaseLike | null | undefined) {
  if (!phase) {
    return false;
  }

  return (
    phase.isPublished &&
    phase.clientAcceptedAt !== null &&
    phase.paymentStatus !== PaymentStatus.PAID &&
    clientPayableStatuses.includes(phase.status)
  );
}

export function canClientApproveDeliveredPhase(phase: ProjectPhaseLike | null | undefined) {
  if (!phase) {
    return false;
  }

  return (
    canAccessProjectTracking(phase) &&
    phase.deliveredAt !== null &&
    phase.approvedAt === null &&
    clientApprovableStatuses.includes(phase.status)
  );
}

export function isProjectUpdateVisibleToClient(
  update: Pick<ProjectUpdate, "visibleToClient" | "phaseId">,
  phase: ProjectPhaseLike | null | undefined
) {
  if (!update.visibleToClient) {
    return false;
  }

  if (!update.phaseId) {
    return true;
  }

  return Boolean(phase && update.phaseId === phase.id && canAccessProjectTracking(phase));
}

export function isProjectFileVisibleToClient(
  file: Pick<ProjectFile, "visibleToClient" | "phaseId">,
  phase: ProjectPhaseLike | null | undefined
) {
  if (!file.visibleToClient) {
    return false;
  }

  if (!file.phaseId) {
    return true;
  }

  return Boolean(phase && file.phaseId === phase.id && canAccessProjectTracking(phase));
}

export function buildProjectTrackingState<T extends ProjectPhaseLike>(
  project: Pick<Project, "id" | "name" | "workflowPhase"> & { phases: T[] }
) {
  const activePhase = getActiveProjectPhase(project.phases);
  const canAccessTracking = canAccessProjectTracking(activePhase);

  return {
    activePhase,
    canAccessTracking,
    canAccessTrackingView: canAccessProjectTrackingView(project.workflowPhase, activePhase)
  };
}
