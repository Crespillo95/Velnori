import type {
  InvoiceStatus,
  ProjectFileType,
  ProjectStatus,
  SubscriptionStatus,
  UserRole
} from "@prisma/client";

export type PortalViewer = {
  id: string;
  name: string;
  email: string;
  role: UserRole;
  companyName: string | null;
  phone: string | null;
  taxId: string | null;
  createdAt: Date;
  clientProfile: {
    billingAddress: string | null;
    companyLegalName: string | null;
    vatNumber: string | null;
    stripeCustomerId: string | null;
  } | null;
};

export type PortalProjectUpdate = {
  id: string;
  title: string;
  message: string;
  visibleToClient: boolean;
  createdAt: Date;
};

export type PortalProjectFile = {
  id: string;
  name: string;
  url: string;
  type: ProjectFileType;
  visibleToClient: boolean;
  createdAt: Date;
};

export type PortalProject = {
  id: string;
  slug: string;
  name: string;
  serviceType: string;
  assignedDemo: {
    id: string;
    slug: string;
    businessName: string;
    sector: string;
    href: string;
  } | null;
  status: ProjectStatus;
  progress: number;
  currentPhase: string | null;
  nextStep: string | null;
  lastUpdateAt: Date | null;
  launchUrl: string | null;
  stagingUrl: string | null;
  createdAt: Date;
  updatedAt: Date;
  updates: PortalProjectUpdate[];
  files: PortalProjectFile[];
};

export type PortalSubscription = {
  id: string;
  planName: string;
  status: SubscriptionStatus;
  billingInterval: string | null;
  nextBillingDate: Date | null;
  manageBillingUrl: string | null;
  stripeCustomerId: string | null;
  stripeSubscriptionId: string | null;
  createdAt: Date;
  updatedAt: Date;
};

export type PortalInvoice = {
  id: string;
  invoiceNumber: string;
  status: InvoiceStatus;
  amountCents: number;
  currency: string;
  issuedAt: Date;
  dueAt: Date | null;
  paidAt: Date | null;
  hostedInvoiceUrl: string | null;
  invoicePdfUrl: string | null;
};

export type PortalDashboardData = {
  viewer: PortalViewer | null;
  activeProject: PortalProject | null;
  latestVisibleUpdate: PortalProjectUpdate | null;
  subscription: PortalSubscription | null;
  invoices: PortalInvoice[];
};

export type AdminClientProject = {
  id: string;
  slug: string;
  name: string;
  serviceType: string;
  demoPageId: string | null;
  assignedDemo: {
    id: string;
    slug: string;
    businessName: string;
    sector: string;
    href: string;
  } | null;
  status: ProjectStatus;
  progress: number;
  currentPhase: string | null;
  nextStep: string | null;
  lastUpdateAt: Date | null;
  stagingUrl: string | null;
  launchUrl: string | null;
  user: {
    id: string;
    name: string;
    email: string;
    companyName: string | null;
  };
};
