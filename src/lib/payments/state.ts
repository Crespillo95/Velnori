import { PaymentStatus } from "@prisma/client";

export type PaymentUiState = {
  tone: "pending" | "success" | "danger" | "neutral" | "warning";
  label: string;
  detail: string;
  isActionable: boolean;
  isTerminal: boolean;
};

export function isPaymentOverdue(input: {
  status: PaymentStatus;
  dueAt?: Date | null;
  checkoutExpiresAt?: Date | null;
  now?: Date;
}) {
  if (input.status !== PaymentStatus.PENDING) {
    return false;
  }

  const reference = input.checkoutExpiresAt ?? input.dueAt;

  if (!reference) {
    return false;
  }

  return reference.getTime() <= (input.now ?? new Date()).getTime();
}

export function getPaymentUiState(input: {
  status: PaymentStatus;
  dueAt?: Date | null;
  checkoutExpiresAt?: Date | null;
  paidAt?: Date | null;
}) : PaymentUiState {
  if (input.status === PaymentStatus.PAID) {
    return {
      tone: "success",
      label: "Pagado",
      detail: input.paidAt ? "Cobro confirmado y conciliado." : "Cobro confirmado.",
      isActionable: false,
      isTerminal: true
    };
  }

  if (input.status === PaymentStatus.FAILED) {
    return {
      tone: "danger",
      label: "Fallido",
      detail: "Stripe no pudo completar el cobro.",
      isActionable: true,
      isTerminal: false
    };
  }

  if (input.status === PaymentStatus.CANCELED) {
    return {
      tone: "neutral",
      label: "Cancelado",
      detail: "El enlace dejó de ser válido o se canceló manualmente.",
      isActionable: false,
      isTerminal: true
    };
  }

  if (input.status === PaymentStatus.REFUNDED) {
    return {
      tone: "warning",
      label: "Reembolsado",
      detail: "El cobro se devolvió y requiere revisión.",
      isActionable: false,
      isTerminal: true
    };
  }

  if (
    input.status === PaymentStatus.EXPIRED ||
    isPaymentOverdue({
      status: input.status,
      dueAt: input.dueAt,
      checkoutExpiresAt: input.checkoutExpiresAt
    })
  ) {
    return {
      tone: "warning",
      label: "Vencido",
      detail: "El enlace necesita regenerarse antes de cobrar.",
      isActionable: true,
      isTerminal: false
    };
  }

  return {
    tone: "pending",
    label: "Pendiente",
    detail: "Esperando confirmación segura desde Stripe.",
    isActionable: true,
    isTerminal: false
  };
}
