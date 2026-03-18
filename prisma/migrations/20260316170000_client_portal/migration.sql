CREATE TYPE "UserRole" AS ENUM ('ADMIN', 'CLIENT');
CREATE TYPE "ProjectStatus" AS ENUM (
  'PENDING_BRIEFING',
  'BRIEFING_RECEIVED',
  'IN_DESIGN',
  'IN_DEVELOPMENT',
  'INTERNAL_REVIEW',
  'CLIENT_REVIEW',
  'CHANGES_REQUESTED',
  'READY_TO_PUBLISH',
  'PUBLISHED',
  'MAINTENANCE_ACTIVE'
);
CREATE TYPE "SubscriptionStatus" AS ENUM (
  'INACTIVE',
  'TRIALING',
  'ACTIVE',
  'PAST_DUE',
  'CANCELED',
  'PAUSED'
);
CREATE TYPE "InvoiceStatus" AS ENUM ('DRAFT', 'OPEN', 'PAID', 'VOID', 'UNCOLLECTIBLE');
CREATE TYPE "ProjectFileType" AS ENUM ('DELIVERABLE', 'DOCUMENT', 'ASSET', 'CONTRACT', 'OTHER');

ALTER TABLE "User"
  ADD COLUMN "role" "UserRole" NOT NULL DEFAULT 'CLIENT',
  ADD COLUMN "companyName" TEXT,
  ADD COLUMN "phone" TEXT,
  ADD COLUMN "taxId" TEXT;

CREATE TABLE "client_profiles" (
  "id" TEXT PRIMARY KEY,
  "userId" TEXT NOT NULL UNIQUE,
  "billingAddress" TEXT,
  "companyLegalName" TEXT,
  "vatNumber" TEXT,
  "stripeCustomerId" TEXT,
  "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
  "updatedAt" TIMESTAMP(3) NOT NULL
);

CREATE TABLE "projects" (
  "id" TEXT PRIMARY KEY,
  "userId" TEXT NOT NULL,
  "slug" TEXT NOT NULL UNIQUE,
  "name" TEXT NOT NULL,
  "serviceType" TEXT NOT NULL,
  "status" "ProjectStatus" NOT NULL DEFAULT 'PENDING_BRIEFING',
  "progress" INTEGER NOT NULL DEFAULT 0,
  "currentPhase" TEXT,
  "nextStep" TEXT,
  "lastUpdateAt" TIMESTAMP(3),
  "launchUrl" TEXT,
  "stagingUrl" TEXT,
  "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
  "updatedAt" TIMESTAMP(3) NOT NULL
);

CREATE TABLE "project_updates" (
  "id" TEXT PRIMARY KEY,
  "projectId" TEXT NOT NULL,
  "title" TEXT NOT NULL,
  "message" TEXT NOT NULL,
  "visibleToClient" BOOLEAN NOT NULL DEFAULT true,
  "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
  "updatedAt" TIMESTAMP(3) NOT NULL
);

CREATE TABLE "files" (
  "id" TEXT PRIMARY KEY,
  "projectId" TEXT NOT NULL,
  "name" TEXT NOT NULL,
  "url" TEXT NOT NULL,
  "type" "ProjectFileType" NOT NULL DEFAULT 'OTHER',
  "visibleToClient" BOOLEAN NOT NULL DEFAULT true,
  "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
  "updatedAt" TIMESTAMP(3) NOT NULL
);

CREATE TABLE "client_subscriptions" (
  "id" TEXT PRIMARY KEY,
  "userId" TEXT NOT NULL,
  "planName" TEXT NOT NULL,
  "status" "SubscriptionStatus" NOT NULL DEFAULT 'INACTIVE',
  "billingInterval" TEXT,
  "nextBillingDate" TIMESTAMP(3),
  "manageBillingUrl" TEXT,
  "stripeCustomerId" TEXT,
  "stripeSubscriptionId" TEXT,
  "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
  "updatedAt" TIMESTAMP(3) NOT NULL
);

CREATE TABLE "invoices" (
  "id" TEXT PRIMARY KEY,
  "userId" TEXT NOT NULL,
  "subscriptionId" TEXT,
  "invoiceNumber" TEXT NOT NULL,
  "status" "InvoiceStatus" NOT NULL DEFAULT 'OPEN',
  "amountCents" INTEGER NOT NULL,
  "currency" TEXT NOT NULL DEFAULT 'EUR',
  "issuedAt" TIMESTAMP(3) NOT NULL,
  "dueAt" TIMESTAMP(3),
  "paidAt" TIMESTAMP(3),
  "hostedInvoiceUrl" TEXT,
  "invoicePdfUrl" TEXT,
  "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
  "updatedAt" TIMESTAMP(3) NOT NULL
);

CREATE TABLE "client_access_invites" (
  "id" TEXT PRIMARY KEY,
  "userId" TEXT NOT NULL,
  "email" TEXT NOT NULL,
  "tokenHash" TEXT NOT NULL UNIQUE,
  "expiresAt" TIMESTAMP(3) NOT NULL,
  "acceptedAt" TIMESTAMP(3),
  "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
  "updatedAt" TIMESTAMP(3) NOT NULL
);

CREATE INDEX "projects_userId_idx" ON "projects" ("userId");
CREATE INDEX "project_updates_projectId_createdAt_idx" ON "project_updates" ("projectId", "createdAt");
CREATE INDEX "files_projectId_createdAt_idx" ON "files" ("projectId", "createdAt");
CREATE INDEX "client_subscriptions_userId_status_idx" ON "client_subscriptions" ("userId", "status");
CREATE INDEX "invoices_userId_issuedAt_idx" ON "invoices" ("userId", "issuedAt");
CREATE INDEX "client_access_invites_userId_createdAt_idx" ON "client_access_invites" ("userId", "createdAt");
CREATE INDEX "client_access_invites_email_createdAt_idx" ON "client_access_invites" ("email", "createdAt");

ALTER TABLE "client_profiles"
  ADD CONSTRAINT "client_profiles_userId_fkey"
  FOREIGN KEY ("userId") REFERENCES "User"("id")
  ON DELETE CASCADE
  ON UPDATE CASCADE;

ALTER TABLE "projects"
  ADD CONSTRAINT "projects_userId_fkey"
  FOREIGN KEY ("userId") REFERENCES "User"("id")
  ON DELETE CASCADE
  ON UPDATE CASCADE;

ALTER TABLE "project_updates"
  ADD CONSTRAINT "project_updates_projectId_fkey"
  FOREIGN KEY ("projectId") REFERENCES "projects"("id")
  ON DELETE CASCADE
  ON UPDATE CASCADE;

ALTER TABLE "files"
  ADD CONSTRAINT "files_projectId_fkey"
  FOREIGN KEY ("projectId") REFERENCES "projects"("id")
  ON DELETE CASCADE
  ON UPDATE CASCADE;

ALTER TABLE "client_subscriptions"
  ADD CONSTRAINT "client_subscriptions_userId_fkey"
  FOREIGN KEY ("userId") REFERENCES "User"("id")
  ON DELETE CASCADE
  ON UPDATE CASCADE;

ALTER TABLE "invoices"
  ADD CONSTRAINT "invoices_userId_fkey"
  FOREIGN KEY ("userId") REFERENCES "User"("id")
  ON DELETE CASCADE
  ON UPDATE CASCADE;

ALTER TABLE "invoices"
  ADD CONSTRAINT "invoices_subscriptionId_fkey"
  FOREIGN KEY ("subscriptionId") REFERENCES "client_subscriptions"("id")
  ON DELETE SET NULL
  ON UPDATE CASCADE;

ALTER TABLE "client_access_invites"
  ADD CONSTRAINT "client_access_invites_userId_fkey"
  FOREIGN KEY ("userId") REFERENCES "User"("id")
  ON DELETE CASCADE
  ON UPDATE CASCADE;
