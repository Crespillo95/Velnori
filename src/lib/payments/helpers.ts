import { PaymentPhaseKey, PaymentStatus } from "@prisma/client";

export const paymentTerminalStatuses = new Set<PaymentStatus>([
  PaymentStatus.PAID,
  PaymentStatus.CANCELED,
  PaymentStatus.EXPIRED,
  PaymentStatus.REFUNDED
]);

export function formatPaymentConcept(input: {
  phaseTitle: string;
  projectName: string;
  concept?: string | null;
}) {
  return (
    input.concept?.trim() || `${input.projectName} · ${input.phaseTitle}`
  );
}

export function getDefaultPaymentConcept(phaseKey: PaymentPhaseKey, projectName: string) {
  switch (phaseKey) {
    case PaymentPhaseKey.PHASE_1_INITIAL:
      return `Reserva e inicio de ${projectName}`;
    case PaymentPhaseKey.PHASE_2_ADVANCED:
      return `Presentacion avanzada de ${projectName}`;
    case PaymentPhaseKey.PHASE_3_FINAL:
      return `Entrega final de ${projectName}`;
    case PaymentPhaseKey.CUSTOM:
    default:
      return `Pago del proyecto ${projectName}`;
  }
}

export function isPaymentPending(status: PaymentStatus) {
  return status === PaymentStatus.PENDING || status === PaymentStatus.FAILED;
}

export function resolvePaymentStatusFromStripe(input: {
  isExpired?: boolean;
  isCanceled?: boolean;
  isPaid?: boolean;
  isFailed?: boolean;
}) {
  if (input.isPaid) {
    return PaymentStatus.PAID;
  }

  if (input.isExpired) {
    return PaymentStatus.EXPIRED;
  }

  if (input.isCanceled) {
    return PaymentStatus.CANCELED;
  }

  if (input.isFailed) {
    return PaymentStatus.FAILED;
  }

  return PaymentStatus.PENDING;
}

export function phaseKeyFromOrder(orderIndex: number) {
  if (orderIndex === 1) {
    return PaymentPhaseKey.PHASE_1_INITIAL;
  }

  if (orderIndex === 2) {
    return PaymentPhaseKey.PHASE_2_ADVANCED;
  }

  if (orderIndex === 3) {
    return PaymentPhaseKey.PHASE_3_FINAL;
  }

  return PaymentPhaseKey.CUSTOM;
}
