-- AlterEnum
ALTER TYPE "PaymentStatus" ADD VALUE IF NOT EXISTS 'EXPIRED';

-- CreateEnum
CREATE TYPE "PaymentPhaseKey" AS ENUM (
  'PHASE_1_INITIAL',
  'PHASE_2_ADVANCED',
  'PHASE_3_FINAL',
  'CUSTOM'
);

-- CreateEnum
CREATE TYPE "StripeEventProcessingStatus" AS ENUM (
  'RECEIVED',
  'PROCESSED',
  'IGNORED',
  'FAILED'
);

-- AlterTable
ALTER TABLE "projects"
ADD COLUMN "requireSequentialPhasePayments" BOOLEAN NOT NULL DEFAULT true;

-- AlterTable
ALTER TABLE "project_phases"
ADD COLUMN "paymentPhaseKey" "PaymentPhaseKey" NOT NULL DEFAULT 'CUSTOM';

-- AlterTable
ALTER TABLE "project_payments"
ADD COLUMN "clientId" TEXT,
ADD COLUMN "concept" TEXT,
ADD COLUMN "paymentPhaseKey" "PaymentPhaseKey" NOT NULL DEFAULT 'CUSTOM',
ADD COLUMN "stripeCustomerId" TEXT,
ADD COLUMN "stripeSessionId" TEXT,
ADD COLUMN "stripePaymentIntentId" TEXT,
ADD COLUMN "checkoutExpiresAt" TIMESTAMP(3),
ADD COLUMN "dueAt" TIMESTAMP(3),
ADD COLUMN "canceledAt" TIMESTAMP(3),
ADD COLUMN "lastSentAt" TIMESTAMP(3),
ADD COLUMN "failureCode" TEXT,
ADD COLUMN "failureMessage" TEXT;

-- Backfill phase key by default 40/20/40 order
UPDATE "project_phases"
SET "paymentPhaseKey" = CASE
  WHEN "orderIndex" = 1 THEN 'PHASE_1_INITIAL'::"PaymentPhaseKey"
  WHEN "orderIndex" = 2 THEN 'PHASE_2_ADVANCED'::"PaymentPhaseKey"
  WHEN "orderIndex" = 3 THEN 'PHASE_3_FINAL'::"PaymentPhaseKey"
  ELSE 'CUSTOM'::"PaymentPhaseKey"
END;

-- Backfill payment ownership and metadata from linked project/phase
UPDATE "project_payments" AS p
SET
  "clientId" = pr."userId",
  "concept" = COALESCE(
    (SELECT ph."title" FROM "project_phases" AS ph WHERE ph."id" = p."phaseId"),
    'Pago de proyecto'
  ),
  "paymentPhaseKey" = COALESCE(
    (SELECT ph."paymentPhaseKey" FROM "project_phases" AS ph WHERE ph."id" = p."phaseId"),
    'CUSTOM'::"PaymentPhaseKey"
  )
FROM "projects" AS pr
WHERE pr."id" = p."projectId";

-- Make required after backfill
ALTER TABLE "project_payments"
ALTER COLUMN "clientId" SET NOT NULL,
ALTER COLUMN "concept" SET NOT NULL;

-- CreateTable
CREATE TABLE "stripe_events" (
  "id" TEXT NOT NULL,
  "stripeEventId" TEXT NOT NULL,
  "type" TEXT NOT NULL,
  "apiVersion" TEXT,
  "livemode" BOOLEAN NOT NULL DEFAULT false,
  "status" "StripeEventProcessingStatus" NOT NULL DEFAULT 'RECEIVED',
  "projectId" TEXT,
  "paymentId" TEXT,
  "payload" JSONB NOT NULL,
  "errorMessage" TEXT,
  "processedAt" TIMESTAMP(3),
  "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
  "updatedAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,

  CONSTRAINT "stripe_events_pkey" PRIMARY KEY ("id")
);

-- CreateIndex
CREATE UNIQUE INDEX "project_payments_stripeSessionId_key" ON "project_payments"("stripeSessionId");

-- CreateIndex
CREATE UNIQUE INDEX "project_payments_stripePaymentIntentId_key" ON "project_payments"("stripePaymentIntentId");

-- CreateIndex
CREATE INDEX "project_payments_clientId_createdAt_idx" ON "project_payments"("clientId", "createdAt");

-- CreateIndex
CREATE INDEX "project_payments_clientId_status_createdAt_idx" ON "project_payments"("clientId", "status", "createdAt");

-- CreateIndex
CREATE INDEX "project_payments_projectId_status_createdAt_idx" ON "project_payments"("projectId", "status", "createdAt");

-- CreateIndex
CREATE INDEX "project_payments_stripePaymentIntentId_idx" ON "project_payments"("stripePaymentIntentId");

-- CreateIndex
CREATE INDEX "project_payments_stripeSessionId_idx" ON "project_payments"("stripeSessionId");

-- CreateIndex
CREATE UNIQUE INDEX "stripe_events_stripeEventId_key" ON "stripe_events"("stripeEventId");

-- CreateIndex
CREATE INDEX "stripe_events_paymentId_createdAt_idx" ON "stripe_events"("paymentId", "createdAt");

-- CreateIndex
CREATE INDEX "stripe_events_projectId_createdAt_idx" ON "stripe_events"("projectId", "createdAt");

-- CreateIndex
CREATE INDEX "stripe_events_type_createdAt_idx" ON "stripe_events"("type", "createdAt");

-- AddForeignKey
ALTER TABLE "project_payments"
ADD CONSTRAINT "project_payments_clientId_fkey" FOREIGN KEY ("clientId") REFERENCES "User"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "stripe_events"
ADD CONSTRAINT "stripe_events_projectId_fkey" FOREIGN KEY ("projectId") REFERENCES "projects"("id") ON DELETE SET NULL ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "stripe_events"
ADD CONSTRAINT "stripe_events_paymentId_fkey" FOREIGN KEY ("paymentId") REFERENCES "project_payments"("id") ON DELETE SET NULL ON UPDATE CASCADE;
