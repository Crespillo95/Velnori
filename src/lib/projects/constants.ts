import {
  PaymentPhaseKey,
  PaymentStatus,
  ProjectActivityActorType,
  ProjectPhaseStatus
} from "@prisma/client";

export const projectPhaseStatusMeta: Record<
  ProjectPhaseStatus,
  {
    label: string;
    description: string;
    badgeClassName: string;
  }
> = {
  [ProjectPhaseStatus.DRAFT]: {
    label: "Borrador",
    description: "La fase aun no se ha compartido con el cliente.",
    badgeClassName: "border-slate-200 bg-slate-100 text-slate-700"
  },
  [ProjectPhaseStatus.PENDING_CLIENT_REVIEW]: {
    label: "Fase pendiente de revision",
    description: "Esperando que el cliente revise y acepte el alcance planteado.",
    badgeClassName: "border-amber-200 bg-amber-100 text-amber-700"
  },
  [ProjectPhaseStatus.ACCEPTED_BY_CLIENT]: {
    label: "Aceptada por el cliente",
    description: "El alcance ha sido validado y queda lista para pasar a cobro.",
    badgeClassName: "border-sky-200 bg-sky-100 text-sky-700"
  },
  [ProjectPhaseStatus.AWAITING_PAYMENT]: {
    label: "Pago pendiente",
    description: "La fase esta aceptada y queda pendiente de pago confirmado.",
    badgeClassName: "border-orange-200 bg-orange-100 text-orange-700"
  },
  [ProjectPhaseStatus.PAID]: {
    label: "Pagada",
    description: "El pago de la fase ya esta confirmado.",
    badgeClassName: "border-emerald-200 bg-emerald-100 text-emerald-700"
  },
  [ProjectPhaseStatus.IN_PROGRESS]: {
    label: "En curso",
    description: "Estamos ejecutando el trabajo operativo de esta fase.",
    badgeClassName: "border-cyan-200 bg-cyan-100 text-cyan-700"
  },
  [ProjectPhaseStatus.DELIVERED]: {
    label: "Entrega pendiente de validacion",
    description: "La fase se ha entregado y espera validacion del cliente.",
    badgeClassName: "border-fuchsia-200 bg-fuchsia-100 text-fuchsia-700"
  },
  [ProjectPhaseStatus.APPROVED]: {
    label: "Fase aprobada",
    description: "La entrega ya ha sido validada por el cliente.",
    badgeClassName: "border-green-200 bg-green-100 text-green-700"
  },
  [ProjectPhaseStatus.CLOSED]: {
    label: "Cerrada",
    description: "La fase queda cerrada y trazada en historico.",
    badgeClassName: "border-zinc-200 bg-zinc-100 text-zinc-700"
  }
};

export const paymentStatusMeta: Record<
  PaymentStatus,
  {
    label: string;
    badgeClassName: string;
  }
> = {
  [PaymentStatus.PENDING]: {
    label: "Pendiente",
    badgeClassName: "border-amber-200 bg-amber-100 text-amber-700"
  },
  [PaymentStatus.PAID]: {
    label: "Pagado",
    badgeClassName: "border-emerald-200 bg-emerald-100 text-emerald-700"
  },
  [PaymentStatus.FAILED]: {
    label: "Fallido",
    badgeClassName: "border-rose-200 bg-rose-100 text-rose-700"
  },
  [PaymentStatus.EXPIRED]: {
    label: "Vencido",
    badgeClassName: "border-orange-200 bg-orange-100 text-orange-700"
  },
  [PaymentStatus.CANCELED]: {
    label: "Cancelado",
    badgeClassName: "border-zinc-200 bg-zinc-100 text-zinc-700"
  },
  [PaymentStatus.REFUNDED]: {
    label: "Reembolsado",
    badgeClassName: "border-violet-200 bg-violet-100 text-violet-700"
  }
};

export const projectActivityActorLabels: Record<ProjectActivityActorType, string> = {
  [ProjectActivityActorType.ADMIN]: "Admin",
  [ProjectActivityActorType.CLIENT]: "Cliente",
  [ProjectActivityActorType.SYSTEM]: "Sistema"
};

export const paymentPhaseKeyMeta: Record<
  PaymentPhaseKey,
  {
    label: string;
    shortLabel: string;
  }
> = {
  [PaymentPhaseKey.PHASE_1_INITIAL]: {
    label: "Fase 1 · Inicio (40%)",
    shortLabel: "Fase 1"
  },
  [PaymentPhaseKey.PHASE_2_ADVANCED]: {
    label: "Fase 2 · Presentacion avanzada (20%)",
    shortLabel: "Fase 2"
  },
  [PaymentPhaseKey.PHASE_3_FINAL]: {
    label: "Fase 3 · Entrega final (40%)",
    shortLabel: "Fase 3"
  },
  [PaymentPhaseKey.CUSTOM]: {
    label: "Pago personalizado",
    shortLabel: "Custom"
  }
};

export function getProjectPhaseStatusMeta(status: ProjectPhaseStatus) {
  return projectPhaseStatusMeta[status];
}

export function getPaymentStatusMeta(status: PaymentStatus) {
  return paymentStatusMeta[status];
}

export function getPaymentPhaseKeyMeta(key: PaymentPhaseKey) {
  return paymentPhaseKeyMeta[key];
}
