import { Prisma, SubscriptionStatus, UserRole } from "@prisma/client";

import { prisma } from "@/lib/prisma";
import { requireUserSession } from "@/lib/auth/user-session";
import { buildCanonicalDemoPath } from "@/lib/seo/demo-routes";
import type {
  AdminClientProject,
  PortalDashboardData,
  PortalInvoice,
  PortalProject,
  PortalProjectFile,
  PortalSubscription,
  PortalViewer
} from "@/lib/portal/types";

async function resolvePortalScope(targetUserId?: string) {
  const session = await requireUserSession();

  return {
    session,
    scopedUserId:
      session.user.role === UserRole.ADMIN && targetUserId ? targetUserId : session.user.id
  };
}

type PortalViewerRecord = Prisma.UserGetPayload<{
  include: {
    clientProfile: true;
  };
}>;

type PortalProjectRecord = Prisma.ProjectGetPayload<{
  include: {
    demoPage: {
      include: {
        model: {
          include: {
            category: true;
          };
        };
      };
    };
    updates: true;
    files: true;
  };
}>;

type PortalSubscriptionRecord = Prisma.ClientSubscriptionGetPayload<Record<string, never>>;
type PortalInvoiceRecord = Prisma.ClientInvoiceGetPayload<Record<string, never>>;

function mapViewer(user: PortalViewerRecord | null): PortalViewer | null {
  if (!user) {
    return null;
  }

  return {
    id: user.id,
    name: user.name,
    email: user.email,
    role: user.role,
    companyName: user.companyName,
    phone: user.phone,
    taxId: user.taxId,
    createdAt: user.createdAt,
    clientProfile: user.clientProfile
      ? {
          billingAddress: user.clientProfile.billingAddress,
          companyLegalName: user.clientProfile.companyLegalName,
          vatNumber: user.clientProfile.vatNumber,
          stripeCustomerId: user.clientProfile.stripeCustomerId
        }
      : null
  };
}

function mapProject(project: PortalProjectRecord | null): PortalProject | null {
  if (!project) {
    return null;
  }

  return {
    id: project.id,
    slug: project.slug,
    name: project.name,
    serviceType: project.serviceType,
    assignedDemo: project.demoPage
      ? {
          id: project.demoPage.id,
          slug: project.demoPage.slug,
          businessName: project.demoPage.businessName,
          sector: project.demoPage.sector,
          href: buildCanonicalDemoPath(project.demoPage.slug, {
            categorySlug: project.demoPage.model.category.slug,
            sector: project.demoPage.sector
          })
        }
      : null,
    status: project.status,
    progress: project.progress,
    currentPhase: project.currentPhase,
    nextStep: project.nextStep,
    lastUpdateAt: project.lastUpdateAt,
    launchUrl: project.launchUrl,
    stagingUrl: project.stagingUrl,
    createdAt: project.createdAt,
    updatedAt: project.updatedAt,
    updates: project.updates,
    files: project.files
  };
}

function mapSubscription(subscription: PortalSubscriptionRecord | null): PortalSubscription | null {
  if (!subscription) {
    return null;
  }

  return subscription;
}

function mapInvoices(invoices: PortalInvoiceRecord[]): PortalInvoice[] {
  return invoices;
}

export async function getPortalViewer(targetUserId?: string) {
  const { scopedUserId } = await resolvePortalScope(targetUserId);

  const user = await prisma.user.findUnique({
    where: { id: scopedUserId },
    include: {
      clientProfile: true
    }
  });

  return mapViewer(user);
}

export async function getPortalProject(targetUserId?: string) {
  const { scopedUserId } = await resolvePortalScope(targetUserId);

  const project = await prisma.project.findFirst({
    where: {
      userId: scopedUserId
    },
    include: {
      demoPage: {
        include: {
          model: {
            include: {
              category: true
            }
          }
        }
      },
      updates: {
        where: { visibleToClient: true },
        orderBy: { createdAt: "desc" }
      },
      files: {
        where: { visibleToClient: true },
        orderBy: { createdAt: "desc" }
      }
    },
    orderBy: [{ updatedAt: "desc" }, { createdAt: "desc" }]
  });

  return mapProject(project);
}

export async function getPortalBilling(targetUserId?: string) {
  const { scopedUserId } = await resolvePortalScope(targetUserId);

  const [subscriptions, invoices] = await Promise.all([
    prisma.clientSubscription.findMany({
      where: { userId: scopedUserId },
      orderBy: [{ updatedAt: "desc" }, { createdAt: "desc" }]
    }),
    prisma.clientInvoice.findMany({
      where: { userId: scopedUserId },
      orderBy: [{ issuedAt: "desc" }, { createdAt: "desc" }]
    })
  ]);

  const subscription =
    subscriptions.find((item) => item.status === SubscriptionStatus.ACTIVE) ??
    subscriptions.find((item) => item.status === SubscriptionStatus.TRIALING) ??
    subscriptions.find((item) => item.status === SubscriptionStatus.PAST_DUE) ??
    subscriptions[0] ??
    null;

  return {
    subscription: mapSubscription(subscription),
    invoices: mapInvoices(invoices)
  };
}

export async function getPortalDashboardData(targetUserId?: string): Promise<PortalDashboardData> {
  const [viewer, activeProject, billing] = await Promise.all([
    getPortalViewer(targetUserId),
    getPortalProject(targetUserId),
    getPortalBilling(targetUserId)
  ]);

  return {
    viewer,
    activeProject,
    latestVisibleUpdate: activeProject?.updates[0] ?? null,
    subscription: billing.subscription,
    invoices: billing.invoices
  };
}

export async function getPortalFiles(targetUserId?: string) {
  const { scopedUserId } = await resolvePortalScope(targetUserId);

  return prisma.projectFile.findMany({
    where: {
      visibleToClient: true,
      project: {
        userId: scopedUserId
      }
    },
    select: {
      id: true,
      name: true,
      url: true,
      type: true,
      visibleToClient: true,
      createdAt: true,
      project: {
        select: {
          id: true,
          name: true,
          slug: true
        }
      }
    },
    orderBy: [{ createdAt: "desc" }]
  });
}

export async function getAdminClientProjects(): Promise<AdminClientProject[]> {
  const projects = await prisma.project.findMany({
    include: {
      demoPage: {
        include: {
          model: {
            include: {
              category: true
            }
          }
        }
      },
      user: {
        select: {
          id: true,
          name: true,
          email: true,
          companyName: true
        }
      }
    },
    orderBy: [{ updatedAt: "desc" }, { createdAt: "desc" }]
  });

  return projects.map((project) => ({
    ...project,
    demoPageId: project.demoPageId,
    assignedDemo: project.demoPage
      ? {
          id: project.demoPage.id,
          slug: project.demoPage.slug,
          businessName: project.demoPage.businessName,
          sector: project.demoPage.sector,
          href: buildCanonicalDemoPath(project.demoPage.slug, {
            categorySlug: project.demoPage.model.category.slug,
            sector: project.demoPage.sector
          })
        }
      : null
  }));
}
