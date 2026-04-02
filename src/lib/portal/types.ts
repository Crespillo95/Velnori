import type {
  InvoiceStatus,
  PaymentPhaseKey,
  PaymentProvider,
  PaymentStatus,
  ProjectFileType,
  ProjectPhaseStatus,
  ProjectStatus,
  ProjectUpdateType,
  ProjectWorkflowPhase,
  SubscriptionStatus,
  UserRole
} from "@prisma/client";
import type { PhaseProposalDefinition } from "@/lib/projects/proposal-definition";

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
  phaseId: string | null;
  title: string;
  message: string;
  updateType: ProjectUpdateType;
  workflowPhaseSnapshot: ProjectWorkflowPhase | null;
  progressSnapshot: number | null;
  visibleToClient: boolean;
  metadata: Record<string, unknown> | null;
  createdAt: Date;
};

export type PortalProjectFile = {
  id: string;
  phaseId: string | null;
  name: string;
  url: string;
  type: ProjectFileType;
  visibleToClient: boolean;
  createdAt: Date;
};

export type PortalProjectPhase = {
  id: string;
  paymentPhaseKey: PaymentPhaseKey;
  title: string;
  description: string;
  proposalDefinition: PhaseProposalDefinition | null;
  deliverables: string[];
  percentage: number;
  amountCents: number;
  orderIndex: number;
  status: ProjectPhaseStatus;
  isPublished: boolean;
  clientAcceptedAt: Date | null;
  paymentStatus: PaymentStatus;
  paidAt: Date | null;
  deliveredAt: Date | null;
  approvedAt: Date | null;
  createdAt: Date;
  updatedAt: Date;
  latestPayment: PortalProjectPayment | null;
};

export type PortalProjectPayment = {
  id: string;
  clientId: string;
  projectId: string;
  phaseId: string;
  concept: string;
  paymentPhaseKey: PaymentPhaseKey;
  provider: PaymentProvider;
  stripeCustomerId: string | null;
  stripeSessionId: string | null;
  stripePaymentIntentId: string | null;
  providerPaymentId: string | null;
  providerCheckoutId: string | null;
  checkoutUrl: string | null;
  checkoutExpiresAt: Date | null;
  amountCents: number;
  currency: string;
  status: PaymentStatus;
  dueAt: Date | null;
  paidAt: Date | null;
  canceledAt: Date | null;
  lastSentAt: Date | null;
  failureCode: string | null;
  failureMessage: string | null;
  createdAt: Date;
  updatedAt: Date;
};

export type PortalProjectActivity = {
  id: string;
  phaseId: string | null;
  actorType: "ADMIN" | "CLIENT" | "SYSTEM";
  action: string;
  description: string;
  createdAt: Date;
};

export type PortalProject = {
  id: string;
  slug: string;
  name: string;
  description: string | null;
  serviceType: string;
  totalPriceCents: number;
  currency: string;
  requireSequentialPhasePayments: boolean;
  workflowPhase: ProjectWorkflowPhase;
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
  clientStatusTitle: string | null;
  clientStatusDescription: string | null;
  webCreatedAt: Date | null;
  webEntryPath: string | null;
  webAccessPath: string | null;
  lastUpdateAt: Date | null;
  launchUrl: string | null;
  stagingUrl: string | null;
  createdAt: Date;
  updatedAt: Date;
  startedAt: Date | null;
  launchedAt: Date | null;
  phases: PortalProjectPhase[];
  activePhase: PortalProjectPhase | null;
  canAccessTracking: boolean;
  canAccessTrackingView: boolean;
  trackingUnlockedAt: Date | null;
  webPreviewUrl: string | null;
  paymentTimeline: PortalProjectPayment[];
  activity: PortalProjectActivity[];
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

export type PortalShellData = {
  viewer: PortalViewer | null;
  activeProject: PortalProject | null;
};

export type AdminClientProject = {
  id: string;
  slug: string;
  name: string;
  description: string | null;
  serviceType: string;
  totalPriceCents: number;
  currency: string;
  requireSequentialPhasePayments: boolean;
  workflowPhase: ProjectWorkflowPhase;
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
  clientStatusTitle: string | null;
  clientStatusDescription: string | null;
  workspaceFolderName: string | null;
  workspacePath: string | null;
  webCreatedAt: Date | null;
  webEntryPath: string | null;
  webAccessPath: string | null;
  lastUpdateAt: Date | null;
  startedAt: Date | null;
  launchedAt: Date | null;
  stagingUrl: string | null;
  launchUrl: string | null;
  phases: PortalProjectPhase[];
  updates: PortalProjectUpdate[];
  paymentTimeline: PortalProjectPayment[];
  canAccessTracking: boolean;
  canAccessTrackingView: boolean;
  webPreviewUrl: string | null;
  user: {
    id: string;
    name: string;
    email: string;
    companyName: string | null;
  };
};

export type AdminPortalClient = {
  id: string;
  name: string;
  email: string;
  companyName: string | null;
};

export type AdminPaymentsOverview = {
  clients: Array<{
    id: string;
    name: string;
    email: string;
    companyName: string | null;
  }>;
  projects: Array<{
    id: string;
    name: string;
    clientId: string;
    currency: string;
    requireSequentialPhasePayments: boolean;
  }>;
  payments: PortalProjectPayment[];
};

export type AdminPaymentRecord = PortalProjectPayment & {
  client: {
    id: string;
    name: string;
    email: string;
    companyName: string | null;
  };
  project: {
    id: string;
    name: string;
    currency: string;
    requireSequentialPhasePayments: boolean;
  };
  phase: {
    id: string;
    title: string;
    orderIndex: number;
    paymentPhaseKey: PaymentPhaseKey;
    paymentStatus: PaymentStatus;
  };
};

export type AdminPaymentProjectOption = {
  id: string;
  name: string;
  clientId: string;
  currency: string;
  requireSequentialPhasePayments: boolean;
  phases: Array<{
    id: string;
    title: string;
    orderIndex: number;
    amountCents: number;
    paymentPhaseKey: PaymentPhaseKey;
    paymentStatus: PaymentStatus;
  }>;
};

export type AdminPaymentsWorkspace = {
  clients: AdminPaymentsOverview["clients"];
  projects: AdminPaymentProjectOption[];
  payments: AdminPaymentRecord[];
};

export type AdminClientIntakeProject = {
  intakeId: string;
  source: "quote_request" | "contract_request";
  projectLabel: string;
  serviceLabel: string | null;
  budgetRange: string | null;
  timeline: string | null;
  objectives: string;
  references: string | null;
  createdAt: Date;
};

export type AdminClientIntakeGroup = {
  key: string;
  email: string;
  contactName: string;
  phone: string | null;
  companyName: string | null;
  existingUserId: string | null;
  projects: AdminClientIntakeProject[];
};
