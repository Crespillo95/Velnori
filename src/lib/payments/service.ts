import {
  PaymentProvider,
  PaymentStatus,
  ProjectActivityActorType,
  ProjectPhaseStatus,
  type Prisma,
  type ProjectPayment
} from "@prisma/client";

import { prisma } from "@/lib/prisma";
import { getPaymentProviderAdapter, getStripeSdk } from "@/lib/payments/provider";
import { formatPaymentConcept } from "@/lib/payments/helpers";
import { activatePhaseIfReady } from "@/lib/projects/lifecycle-service";
import { recordProjectActivity } from "@/lib/projects/activity";

type PaymentPhaseRecord = Prisma.ProjectPhaseGetPayload<{
  include: {
    project: {
      select: {
        id: true;
        name: true;
        userId: true;
        currency: true;
        requireSequentialPhasePayments: true;
        user: {
          select: {
            id: true;
            name: true;
            email: true;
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

type CheckoutContext = {
  paymentId: string;
  clientId: string;
  projectId: string;
  phaseId: string;
  projectName: string;
  phaseTitle: string;
  concept: string;
  amountCents: number;
  currency: string;
  customerEmail: string;
  stripeCustomerId?: string | null;
  dueAt?: Date | null;
};

function buildStatusTransition(status: PaymentStatus) {
  const now = new Date();

  switch (status) {
    case PaymentStatus.PAID:
      return {
        paymentStatus: status,
        paymentData: {
          status,
          paidAt: now,
          canceledAt: null,
          failureCode: null,
          failureMessage: null
        },
        phaseData: {
          paymentStatus: status,
          paidAt: now
        }
      };
    case PaymentStatus.CANCELED:
    case PaymentStatus.EXPIRED:
      return {
        paymentStatus: status,
        paymentData: {
          status,
          canceledAt: now
        },
        phaseData: {
          paymentStatus: status
        }
      };
    case PaymentStatus.FAILED:
      return {
        paymentStatus: status,
        paymentData: {
          status
        },
        phaseData: {
          paymentStatus: status
        }
      };
    case PaymentStatus.REFUNDED:
      return {
        paymentStatus: status,
        paymentData: {
          status
        },
        phaseData: {
          paymentStatus: status
        }
      };
    case PaymentStatus.PENDING:
    default:
      return {
        paymentStatus: PaymentStatus.PENDING,
        paymentData: {
          status: PaymentStatus.PENDING
        },
        phaseData: {
          paymentStatus: PaymentStatus.PENDING
        }
      };
  }
}

function buildPaymentReadyPhaseStatus(currentStatus: ProjectPhaseStatus) {
  const paymentReadyStatuses: ProjectPhaseStatus[] = [
    ProjectPhaseStatus.PAID,
    ProjectPhaseStatus.IN_PROGRESS,
    ProjectPhaseStatus.DELIVERED,
    ProjectPhaseStatus.APPROVED,
    ProjectPhaseStatus.CLOSED
  ];

  if (paymentReadyStatuses.includes(currentStatus)) {
    return currentStatus;
  }

  return ProjectPhaseStatus.PAID;
}

export async function getManagedPaymentPhase(projectId: string, phaseId: string) {
  const phase = await prisma.projectPhase.findFirst({
    where: {
      id: phaseId,
      projectId
    },
    include: {
      project: {
        select: {
          id: true,
          name: true,
          userId: true,
          currency: true,
          requireSequentialPhasePayments: true,
          user: {
            select: {
              id: true,
              name: true,
              email: true,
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

  if (!phase) {
    throw new Error("La fase indicada no existe o no pertenece al proyecto.");
  }

  if (phase.project.requireSequentialPhasePayments) {
    const previousUnpaid = await prisma.projectPhase.findFirst({
      where: {
        projectId,
        orderIndex: {
          lt: phase.orderIndex
        },
        paymentStatus: {
          not: PaymentStatus.PAID
        }
      },
      select: {
        title: true
      }
    });

    if (previousUnpaid) {
      throw new Error(
        `No puedes generar el cobro de esta fase porque ${previousUnpaid.title} sigue sin validacion de pago.`
      );
    }
  }

  return phase;
}

export async function expirePaymentCheckoutIfPossible(input: {
  provider: PaymentProvider;
  providerCheckoutId?: string | null;
}) {
  const adapter = getPaymentProviderAdapter();

  if (
    input.provider !== PaymentProvider.STRIPE ||
    !input.providerCheckoutId ||
    !adapter.expireCheckout
  ) {
    return;
  }

  try {
    await adapter.expireCheckout(input.providerCheckoutId);
  } catch {
    // Stripe puede devolver error si la sesión ya estaba cerrada o expirada.
  }
}

export async function cancelPendingPaymentsForPhase(input: {
  phaseId: string;
  reason: string;
}) {
  const pendingPayments = await prisma.projectPayment.findMany({
    where: {
      phaseId: input.phaseId,
      status: PaymentStatus.PENDING
    },
    select: {
      id: true,
      provider: true,
      providerCheckoutId: true
    }
  });

  await Promise.all(
    pendingPayments.map((payment) =>
      expirePaymentCheckoutIfPossible({
        provider: payment.provider,
        providerCheckoutId: payment.providerCheckoutId
      })
    )
  );

  await prisma.projectPayment.updateMany({
    where: {
      id: {
        in: pendingPayments.map((payment) => payment.id)
      }
    },
    data: {
      status: PaymentStatus.CANCELED,
      canceledAt: new Date(),
      failureMessage: input.reason
    }
  });
}

export async function attachCheckoutToPayment(context: CheckoutContext) {
  const adapter = getPaymentProviderAdapter();
  const checkout = await adapter.createCheckout({
    paymentId: context.paymentId,
    clientId: context.clientId,
    projectId: context.projectId,
    phaseId: context.phaseId,
    projectName: context.projectName,
    phaseTitle: context.phaseTitle,
    concept: context.concept,
    amountCents: context.amountCents,
    currency: context.currency,
    customerEmail: context.customerEmail,
    stripeCustomerId: context.stripeCustomerId,
    dueAt: context.dueAt
  });

  const payment = await prisma.projectPayment.update({
    where: { id: context.paymentId },
    data: {
      provider: checkout.provider,
      stripeCustomerId: checkout.stripeCustomerId ?? context.stripeCustomerId ?? null,
      stripeSessionId: checkout.stripeSessionId ?? null,
      stripePaymentIntentId: checkout.stripePaymentIntentId ?? null,
      providerCheckoutId: checkout.providerCheckoutId ?? null,
      providerPaymentId: checkout.providerPaymentId ?? null,
      checkoutUrl: checkout.checkoutUrl,
      checkoutExpiresAt: checkout.expiresAt ?? null,
      lastSentAt: new Date(),
      failureCode: null,
      failureMessage: null,
      status: PaymentStatus.PENDING
    }
  });

  if (checkout.stripeCustomerId && !context.stripeCustomerId) {
    await prisma.clientProfile.upsert({
      where: {
        userId: context.clientId
      },
      create: {
        userId: context.clientId,
        stripeCustomerId: checkout.stripeCustomerId
      },
      update: {
        stripeCustomerId: checkout.stripeCustomerId
      }
    });
  }

  return payment;
}

export async function createAdminPayment(input: {
  projectId: string;
  phaseId: string;
  concept: string;
  amountCents: number;
  currency: string;
  dueAt?: Date | null;
  actorUserId: string;
}) {
  const phase = await getManagedPaymentPhase(input.projectId, input.phaseId);

  await cancelPendingPaymentsForPhase({
    phaseId: phase.id,
    reason: "Sustituido por un nuevo enlace de pago generado desde administracion."
  });

  const payment = await prisma.projectPayment.create({
    data: {
      clientId: phase.project.userId,
      projectId: phase.projectId,
      phaseId: phase.id,
      concept: formatPaymentConcept({
        phaseTitle: phase.title,
        projectName: phase.project.name,
        concept: input.concept
      }),
      paymentPhaseKey: phase.paymentPhaseKey,
      amountCents: input.amountCents,
      currency: input.currency,
      dueAt: input.dueAt,
      status: PaymentStatus.PENDING
    }
  });

  const updatedPayment = await attachCheckoutToPayment({
    paymentId: payment.id,
    clientId: phase.project.userId,
    projectId: phase.projectId,
    phaseId: phase.id,
    projectName: phase.project.name,
    phaseTitle: phase.title,
    concept: payment.concept,
    amountCents: input.amountCents,
    currency: input.currency,
    customerEmail: phase.project.user.email,
    stripeCustomerId: phase.project.user.clientProfile?.stripeCustomerId ?? null,
    dueAt: input.dueAt
  });

  await prisma.projectPhase.update({
    where: { id: phase.id },
    data: {
      paymentStatus: PaymentStatus.PENDING,
      status:
        phase.status === ProjectPhaseStatus.DRAFT
          ? ProjectPhaseStatus.AWAITING_PAYMENT
          : undefined
    }
  });

  await recordProjectActivity({
    projectId: phase.projectId,
    phaseId: phase.id,
    actorType: ProjectActivityActorType.ADMIN,
    actorUserId: input.actorUserId,
    action: "payment.created",
    description: `Se ha generado un nuevo pago para la fase ${phase.title}.`,
    metadata: {
      paymentId: payment.id,
      concept: payment.concept,
      amountCents: input.amountCents
    }
  });

  return {
    phase,
    payment: updatedPayment
  };
}

export async function resendPaymentCheckout(input: {
  paymentId: string;
  actorUserId: string;
}) {
  const payment = await prisma.projectPayment.findUnique({
    where: { id: input.paymentId },
    include: {
      phase: true,
      project: {
        select: {
          id: true,
          name: true,
          user: {
            select: {
              name: true,
              email: true,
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

  if (!payment) {
    throw new Error("El pago indicado ya no existe.");
  }

  if (payment.status === PaymentStatus.PAID || payment.status === PaymentStatus.REFUNDED) {
    throw new Error("Ese pago ya no admite un nuevo enlace.");
  }

  await expirePaymentCheckoutIfPossible({
    provider: payment.provider,
    providerCheckoutId: payment.providerCheckoutId
  });

  const refreshedPayment = await attachCheckoutToPayment({
    paymentId: payment.id,
    clientId: payment.clientId,
    projectId: payment.projectId,
    phaseId: payment.phaseId,
    projectName: payment.project.name,
    phaseTitle: payment.phase.title,
    concept: payment.concept,
    amountCents: payment.amountCents,
    currency: payment.currency,
    customerEmail: payment.project.user.email,
    stripeCustomerId: payment.project.user.clientProfile?.stripeCustomerId ?? null,
    dueAt: payment.dueAt
  });

  await recordProjectActivity({
    projectId: payment.projectId,
    phaseId: payment.phaseId,
    actorType: ProjectActivityActorType.ADMIN,
    actorUserId: input.actorUserId,
    action: "payment.link_resent",
    description: `Se ha regenerado el enlace de pago para la fase ${payment.phase.title}.`,
    metadata: {
      paymentId: payment.id
    }
  });

  return {
    payment,
    refreshedPayment
  };
}

export async function markProjectPaymentStatus(input: {
  paymentId: string;
  status: PaymentStatus;
  errorCode?: string | null;
  errorMessage?: string | null;
  providerCheckoutId?: string | null;
  providerPaymentId?: string | null;
  stripeSessionId?: string | null;
  stripePaymentIntentId?: string | null;
}) {
  const payment = await prisma.projectPayment.findUnique({
    where: { id: input.paymentId },
    include: {
      phase: true
    }
  });

  if (!payment) {
    throw new Error("El pago indicado no existe.");
  }

  if (payment.status === PaymentStatus.PAID && input.status !== PaymentStatus.REFUNDED) {
    return payment;
  }

  const transition = buildStatusTransition(input.status);

  const updatedPayment = await prisma.projectPayment.update({
    where: { id: payment.id },
    data: {
      ...transition.paymentData,
      failureCode: input.errorCode ?? (input.status === PaymentStatus.PAID ? null : payment.failureCode),
      failureMessage:
        input.errorMessage ?? (input.status === PaymentStatus.PAID ? null : payment.failureMessage),
      providerCheckoutId: input.providerCheckoutId ?? payment.providerCheckoutId,
      providerPaymentId: input.providerPaymentId ?? payment.providerPaymentId,
      stripeSessionId: input.stripeSessionId ?? payment.stripeSessionId,
      stripePaymentIntentId: input.stripePaymentIntentId ?? payment.stripePaymentIntentId
    }
  });

  await prisma.projectPhase.update({
    where: { id: payment.phaseId },
    data:
      input.status === PaymentStatus.PAID
        ? {
            ...transition.phaseData,
            status: buildPaymentReadyPhaseStatus(payment.phase.status)
          }
        : transition.phaseData
  });

  await recordProjectActivity({
    projectId: payment.projectId,
    phaseId: payment.phaseId,
    actorType: ProjectActivityActorType.SYSTEM,
    action: `payment.${input.status.toLowerCase()}`,
    description: `Stripe ha actualizado el pago de la fase ${payment.phase.title} a ${input.status.toLowerCase()}.`,
    metadata: {
      paymentId: payment.id,
      status: input.status
    }
  });

  if (input.status === PaymentStatus.PAID) {
    await activatePhaseIfReady(payment.projectId, payment.phase.orderIndex as 1 | 2 | 3);
  }

  return updatedPayment;
}

export async function confirmProjectPaymentStatus(input: {
  paymentId: string;
  providerPaymentId?: string | null;
  providerCheckoutId?: string | null;
  stripePaymentIntentId?: string | null;
  stripeSessionId?: string | null;
}) {
  return markProjectPaymentStatus({
    paymentId: input.paymentId,
    status: PaymentStatus.PAID,
    providerPaymentId: input.providerPaymentId,
    providerCheckoutId: input.providerCheckoutId,
    stripePaymentIntentId: input.stripePaymentIntentId,
    stripeSessionId: input.stripeSessionId
  });
}

export async function findPaymentByProviderReference(input: {
  paymentId?: string | null;
  stripeSessionId?: string | null;
  stripePaymentIntentId?: string | null;
}) {
  if (input.paymentId) {
    return prisma.projectPayment.findUnique({
      where: { id: input.paymentId },
      include: {
        phase: true
      }
    });
  }

  if (input.stripeSessionId) {
    return prisma.projectPayment.findFirst({
      where: {
        OR: [
          { stripeSessionId: input.stripeSessionId },
          { providerCheckoutId: input.stripeSessionId }
        ]
      },
      include: {
        phase: true
      }
    });
  }

  if (input.stripePaymentIntentId) {
    return prisma.projectPayment.findFirst({
      where: {
        OR: [
          { stripePaymentIntentId: input.stripePaymentIntentId },
          { providerPaymentId: input.stripePaymentIntentId }
        ]
      },
      include: {
        phase: true
      }
    });
  }

  return null;
}

export async function syncStripeCheckoutOnReturn(input: {
  clientId: string;
  paymentId: string;
  stripeSessionId: string;
}) {
  const payment = await prisma.projectPayment.findFirst({
    where: {
      id: input.paymentId,
      clientId: input.clientId
    }
  });

  if (!payment || payment.status === PaymentStatus.PAID) {
    return payment;
  }

  const stripe = getStripeSdk();

  if (!stripe) {
    return payment;
  }

  const session = await stripe.checkout.sessions.retrieve(input.stripeSessionId);

  if (session.metadata?.paymentId !== payment.id || session.payment_status !== "paid") {
    return payment;
  }

  const paymentIntentId =
    typeof session.payment_intent === "string"
      ? session.payment_intent
      : session.payment_intent?.id ?? null;

  await confirmProjectPaymentStatus({
    paymentId: payment.id,
    providerCheckoutId: session.id,
    providerPaymentId: paymentIntentId,
    stripeSessionId: session.id,
    stripePaymentIntentId: paymentIntentId
  });

  return prisma.projectPayment.findUnique({
    where: { id: payment.id }
  });
}

export function isReusablePendingPayment(payment: Pick<ProjectPayment, "status" | "checkoutExpiresAt">) {
  if (payment.status !== PaymentStatus.PENDING) {
    return false;
  }

  return !payment.checkoutExpiresAt || payment.checkoutExpiresAt > new Date();
}

export type { PaymentPhaseRecord };
