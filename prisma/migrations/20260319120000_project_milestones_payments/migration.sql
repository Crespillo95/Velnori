-- CreateEnum
CREATE TYPE "ProjectPhaseStatus" AS ENUM (
  'DRAFT',
  'PENDING_CLIENT_REVIEW',
  'ACCEPTED_BY_CLIENT',
  'AWAITING_PAYMENT',
  'PAID',
  'IN_PROGRESS',
  'DELIVERED',
  'APPROVED',
  'CLOSED'
);

-- CreateEnum
CREATE TYPE "PaymentStatus" AS ENUM (
  'PENDING',
  'PAID',
  'FAILED',
  'CANCELED',
  'REFUNDED'
);

-- CreateEnum
CREATE TYPE "PaymentProvider" AS ENUM ('STRIPE', 'SYSTEM_MOCK');

-- CreateEnum
CREATE TYPE "ProjectActivityActorType" AS ENUM ('ADMIN', 'CLIENT', 'SYSTEM');

-- AlterTable
ALTER TABLE "projects"
ADD COLUMN "description" TEXT,
ADD COLUMN "totalPriceCents" INTEGER NOT NULL DEFAULT 0,
ADD COLUMN "currency" TEXT NOT NULL DEFAULT 'EUR';

-- AlterTable
ALTER TABLE "project_updates"
ADD COLUMN "phaseId" TEXT;

-- AlterTable
ALTER TABLE "files"
ADD COLUMN "phaseId" TEXT;

-- CreateTable
CREATE TABLE "project_phases" (
  "id" TEXT NOT NULL,
  "projectId" TEXT NOT NULL,
  "title" TEXT NOT NULL,
  "description" TEXT NOT NULL,
  "deliverables" TEXT[] NOT NULL,
  "percentage" INTEGER NOT NULL,
  "amountCents" INTEGER NOT NULL,
  "orderIndex" INTEGER NOT NULL,
  "status" "ProjectPhaseStatus" NOT NULL DEFAULT 'DRAFT',
  "isPublished" BOOLEAN NOT NULL DEFAULT false,
  "clientAcceptedAt" TIMESTAMP(3),
  "paymentStatus" "PaymentStatus" NOT NULL DEFAULT 'PENDING',
  "paidAt" TIMESTAMP(3),
  "deliveredAt" TIMESTAMP(3),
  "approvedAt" TIMESTAMP(3),
  "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
  "updatedAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,

  CONSTRAINT "project_phases_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "project_payments" (
  "id" TEXT NOT NULL,
  "projectId" TEXT NOT NULL,
  "phaseId" TEXT NOT NULL,
  "provider" "PaymentProvider" NOT NULL DEFAULT 'SYSTEM_MOCK',
  "providerPaymentId" TEXT,
  "providerCheckoutId" TEXT,
  "checkoutUrl" TEXT,
  "amountCents" INTEGER NOT NULL,
  "currency" TEXT NOT NULL DEFAULT 'EUR',
  "status" "PaymentStatus" NOT NULL DEFAULT 'PENDING',
  "paidAt" TIMESTAMP(3),
  "metadata" JSONB,
  "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
  "updatedAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,

  CONSTRAINT "project_payments_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "project_activity_logs" (
  "id" TEXT NOT NULL,
  "projectId" TEXT NOT NULL,
  "phaseId" TEXT,
  "actorType" "ProjectActivityActorType" NOT NULL,
  "actorUserId" TEXT,
  "action" TEXT NOT NULL,
  "description" TEXT NOT NULL,
  "metadata" JSONB,
  "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,

  CONSTRAINT "project_activity_logs_pkey" PRIMARY KEY ("id")
);

-- CreateIndex
CREATE INDEX "project_updates_phaseId_createdAt_idx" ON "project_updates"("phaseId", "createdAt");

-- CreateIndex
CREATE INDEX "files_phaseId_createdAt_idx" ON "files"("phaseId", "createdAt");

-- CreateIndex
CREATE INDEX "project_phases_projectId_orderIndex_idx" ON "project_phases"("projectId", "orderIndex");

-- CreateIndex
CREATE INDEX "project_payments_projectId_createdAt_idx" ON "project_payments"("projectId", "createdAt");

-- CreateIndex
CREATE INDEX "project_payments_phaseId_createdAt_idx" ON "project_payments"("phaseId", "createdAt");

-- CreateIndex
CREATE INDEX "project_activity_logs_projectId_createdAt_idx" ON "project_activity_logs"("projectId", "createdAt");

-- CreateIndex
CREATE INDEX "project_activity_logs_phaseId_createdAt_idx" ON "project_activity_logs"("phaseId", "createdAt");

-- AddForeignKey
ALTER TABLE "project_updates"
ADD CONSTRAINT "project_updates_phaseId_fkey" FOREIGN KEY ("phaseId") REFERENCES "project_phases"("id") ON DELETE SET NULL ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "files"
ADD CONSTRAINT "files_phaseId_fkey" FOREIGN KEY ("phaseId") REFERENCES "project_phases"("id") ON DELETE SET NULL ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "project_phases"
ADD CONSTRAINT "project_phases_projectId_fkey" FOREIGN KEY ("projectId") REFERENCES "projects"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "project_payments"
ADD CONSTRAINT "project_payments_projectId_fkey" FOREIGN KEY ("projectId") REFERENCES "projects"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "project_payments"
ADD CONSTRAINT "project_payments_phaseId_fkey" FOREIGN KEY ("phaseId") REFERENCES "project_phases"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "project_activity_logs"
ADD CONSTRAINT "project_activity_logs_projectId_fkey" FOREIGN KEY ("projectId") REFERENCES "projects"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "project_activity_logs"
ADD CONSTRAINT "project_activity_logs_phaseId_fkey" FOREIGN KEY ("phaseId") REFERENCES "project_phases"("id") ON DELETE SET NULL ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "project_activity_logs"
ADD CONSTRAINT "project_activity_logs_actorUserId_fkey" FOREIGN KEY ("actorUserId") REFERENCES "User"("id") ON DELETE SET NULL ON UPDATE CASCADE;
