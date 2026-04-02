import { UserRole } from "@prisma/client";

import { prisma } from "@/lib/prisma";
import type { AdminPaymentRecord, AdminPaymentsWorkspace } from "@/lib/portal/types";

function mapPayment(payment: any): AdminPaymentRecord {
  return {
    id: payment.id,
    clientId: payment.clientId,
    projectId: payment.projectId,
    phaseId: payment.phaseId,
    concept: payment.concept,
    paymentPhaseKey: payment.paymentPhaseKey,
    provider: payment.provider,
    stripeCustomerId: payment.stripeCustomerId,
    stripeSessionId: payment.stripeSessionId,
    stripePaymentIntentId: payment.stripePaymentIntentId,
    providerPaymentId: payment.providerPaymentId,
    providerCheckoutId: payment.providerCheckoutId,
    checkoutUrl: payment.checkoutUrl,
    checkoutExpiresAt: payment.checkoutExpiresAt,
    amountCents: payment.amountCents,
    currency: payment.currency,
    status: payment.status,
    dueAt: payment.dueAt,
    paidAt: payment.paidAt,
    canceledAt: payment.canceledAt,
    lastSentAt: payment.lastSentAt,
    failureCode: payment.failureCode,
    failureMessage: payment.failureMessage,
    createdAt: payment.createdAt,
    updatedAt: payment.updatedAt,
    client: {
      id: payment.client.id,
      name: payment.client.name,
      email: payment.client.email,
      companyName: payment.client.companyName
    },
    project: {
      id: payment.project.id,
      name: payment.project.name,
      currency: payment.project.currency,
      requireSequentialPhasePayments: payment.project.requireSequentialPhasePayments
    },
    phase: {
      id: payment.phase.id,
      title: payment.phase.title,
      orderIndex: payment.phase.orderIndex,
      paymentPhaseKey: payment.phase.paymentPhaseKey,
      paymentStatus: payment.phase.paymentStatus
    }
  };
}

export async function getAdminPaymentsWorkspace(): Promise<AdminPaymentsWorkspace> {
  const [clients, projects, payments] = await Promise.all([
    prisma.user.findMany({
      where: {
        role: UserRole.CLIENT
      },
      select: {
        id: true,
        name: true,
        email: true,
        companyName: true
      },
      orderBy: [{ companyName: "asc" }, { name: "asc" }]
    }),
    prisma.project.findMany({
      select: {
        id: true,
        name: true,
        userId: true,
        currency: true,
        requireSequentialPhasePayments: true,
        phases: {
          select: {
            id: true,
            title: true,
            orderIndex: true,
            amountCents: true,
            paymentPhaseKey: true,
            paymentStatus: true
          },
          orderBy: { orderIndex: "asc" }
        }
      },
      orderBy: [{ updatedAt: "desc" }, { createdAt: "desc" }]
    }),
    prisma.projectPayment.findMany({
      include: {
        client: {
          select: {
            id: true,
            name: true,
            email: true,
            companyName: true
          }
        },
        project: {
          select: {
            id: true,
            name: true,
            currency: true,
            requireSequentialPhasePayments: true
          }
        },
        phase: {
          select: {
            id: true,
            title: true,
            orderIndex: true,
            paymentPhaseKey: true,
            paymentStatus: true
          }
        }
      },
      orderBy: [{ createdAt: "desc" }]
    })
  ]);

  return {
    clients,
    projects: projects.map((project) => ({
      id: project.id,
      name: project.name,
      clientId: project.userId,
      currency: project.currency,
      requireSequentialPhasePayments: project.requireSequentialPhasePayments,
      phases: project.phases
    })),
    payments: payments.map((payment) => mapPayment(payment))
  };
}

export async function getPortalPaymentDetail(paymentId: string, userId: string) {
  return prisma.projectPayment.findFirst({
    where: {
      id: paymentId,
      clientId: userId
    },
    include: {
      phase: true,
      project: {
        select: {
          id: true,
          name: true
        }
      }
    }
  });
}
