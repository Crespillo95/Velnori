import { PaymentPhaseKey, PaymentStatus, ProjectPhaseStatus } from "@prisma/client";

export function buildDefaultProjectPhases(totalPriceCents: number) {
  const breakdown = [
    {
      paymentPhaseKey: PaymentPhaseKey.PHASE_1_INITIAL,
      title: "Fase 1",
      description:
        "Propuesta inicial de la Fase 1 para revisar, aceptar y activar con el pago del 40%.",
      deliverables: ["Titulo de propuesta", "Resumen corto", "Importe de la fase"],
      percentage: 40,
      orderIndex: 1
    },
    {
      paymentPhaseKey: PaymentPhaseKey.PHASE_2_ADVANCED,
      title: "Fase 2",
      description:
        "Propuesta de la Fase 2 para revisar, aceptar y activar con el pago del 20%.",
      deliverables: ["Titulo de propuesta", "Resumen corto", "Importe de la fase"],
      percentage: 20,
      orderIndex: 2
    },
    {
      paymentPhaseKey: PaymentPhaseKey.PHASE_3_FINAL,
      title: "Fase 3",
      description:
        "Propuesta de la Fase 3 para revisar, aceptar y activar con el pago del 40%.",
      deliverables: ["Titulo de propuesta", "Resumen corto", "Importe de la fase"],
      percentage: 40,
      orderIndex: 3
    }
  ];

  return breakdown.map((phase, index, collection) => {
    const rawAmount =
      index === collection.length - 1
        ? totalPriceCents -
          collection
            .slice(0, -1)
            .reduce((sum, item) => sum + Math.round((totalPriceCents * item.percentage) / 100), 0)
        : Math.round((totalPriceCents * phase.percentage) / 100);

    return {
      ...phase,
      amountCents: rawAmount,
      status: ProjectPhaseStatus.DRAFT,
      paymentStatus: PaymentStatus.PENDING,
      isPublished: false
    };
  });
}
