-- CreateEnum
CREATE TYPE "ProjectWorkflowPhase" AS ENUM (
  'INTAKE',
  'PREPARATION',
  'BUILD_IN_PROGRESS',
  'FIRST_DEMO_READY',
  'CLIENT_FEEDBACK',
  'APPLYING_CHANGES',
  'FINAL_DELIVERY',
  'LIVE_MAINTENANCE'
);

-- CreateEnum
CREATE TYPE "ProjectUpdateType" AS ENUM (
  'SYSTEM_EVENT',
  'MANUAL_NOTE',
  'PHASE_TRANSITION',
  'WORKSPACE_CREATED',
  'DEMO_ASSIGNED',
  'DEVELOPMENT_STARTED'
);

-- AlterTable
ALTER TABLE "projects"
ADD COLUMN "workflowPhase" "ProjectWorkflowPhase" NOT NULL DEFAULT 'INTAKE',
ADD COLUMN "clientStatusTitle" TEXT,
ADD COLUMN "clientStatusDescription" TEXT,
ADD COLUMN "workspaceFolderName" TEXT,
ADD COLUMN "workspacePath" TEXT,
ADD COLUMN "startedAt" TIMESTAMP(3),
ADD COLUMN "launchedAt" TIMESTAMP(3);

-- AlterTable
ALTER TABLE "project_updates"
ADD COLUMN "updateType" "ProjectUpdateType" NOT NULL DEFAULT 'SYSTEM_EVENT',
ADD COLUMN "workflowPhaseSnapshot" "ProjectWorkflowPhase",
ADD COLUMN "progressSnapshot" INTEGER,
ADD COLUMN "metadata" JSONB;

-- CreateIndex
CREATE INDEX "projects_userId_workflowPhase_idx" ON "projects"("userId", "workflowPhase");

-- CreateIndex
CREATE INDEX "project_updates_projectId_updateType_createdAt_idx" ON "project_updates"("projectId", "updateType", "createdAt");

-- Backfill existing projects to the new workflow model.
UPDATE "projects"
SET
  "workflowPhase" = CASE
    WHEN "status" = 'PENDING_BRIEFING' THEN 'INTAKE'::"ProjectWorkflowPhase"
    WHEN "status" = 'BRIEFING_RECEIVED' THEN 'PREPARATION'::"ProjectWorkflowPhase"
    WHEN "status" = 'IN_DESIGN' THEN 'PREPARATION'::"ProjectWorkflowPhase"
    WHEN "status" = 'IN_DEVELOPMENT' THEN 'BUILD_IN_PROGRESS'::"ProjectWorkflowPhase"
    WHEN "status" = 'INTERNAL_REVIEW' THEN 'FIRST_DEMO_READY'::"ProjectWorkflowPhase"
    WHEN "status" = 'CLIENT_REVIEW' THEN 'CLIENT_FEEDBACK'::"ProjectWorkflowPhase"
    WHEN "status" = 'CHANGES_REQUESTED' THEN 'APPLYING_CHANGES'::"ProjectWorkflowPhase"
    WHEN "status" = 'READY_TO_PUBLISH' THEN 'FINAL_DELIVERY'::"ProjectWorkflowPhase"
    WHEN "status" = 'PUBLISHED' THEN 'LIVE_MAINTENANCE'::"ProjectWorkflowPhase"
    WHEN "status" = 'MAINTENANCE_ACTIVE' THEN 'LIVE_MAINTENANCE'::"ProjectWorkflowPhase"
    ELSE 'INTAKE'::"ProjectWorkflowPhase"
  END,
  "clientStatusTitle" = COALESCE(
    "clientStatusTitle",
    CASE
      WHEN "status" = 'PENDING_BRIEFING' THEN 'Proyecto preparado'
      WHEN "status" IN ('BRIEFING_RECEIVED', 'IN_DESIGN') THEN 'Preparando tu proyecto'
      WHEN "status" = 'IN_DEVELOPMENT' THEN 'Tu web está en desarrollo'
      WHEN "status" = 'INTERNAL_REVIEW' THEN 'Primera demo en preparación'
      WHEN "status" = 'CLIENT_REVIEW' THEN 'Primera demo disponible'
      WHEN "status" = 'CHANGES_REQUESTED' THEN 'Revisando cambios solicitados'
      WHEN "status" = 'READY_TO_PUBLISH' THEN 'Entrega final completada'
      WHEN "status" IN ('PUBLISHED', 'MAINTENANCE_ACTIVE') THEN 'Proyecto publicado'
      ELSE 'Proyecto preparado'
    END
  ),
  "clientStatusDescription" = COALESCE(
    "clientStatusDescription",
    CASE
      WHEN "status" = 'PENDING_BRIEFING' THEN 'Estamos preparando la base del proyecto y organizando el trabajo inicial.'
      WHEN "status" IN ('BRIEFING_RECEIVED', 'IN_DESIGN') THEN 'Estamos ordenando estructura, materiales y demo base para arrancar con claridad.'
      WHEN "status" = 'IN_DEVELOPMENT' THEN 'Estamos construyendo la primera fase y conectando las piezas principales del proyecto.'
      WHEN "status" = 'INTERNAL_REVIEW' THEN 'Estamos cerrando la primera versión para compartirla contigo.'
      WHEN "status" = 'CLIENT_REVIEW' THEN 'Ya puedes revisar la primera propuesta y trasladarnos feedback.'
      WHEN "status" = 'CHANGES_REQUESTED' THEN 'Estamos aplicando los ajustes acordados sobre la última revisión.'
      WHEN "status" = 'READY_TO_PUBLISH' THEN 'La versión final está preparada para entrega o publicación.'
      WHEN "status" IN ('PUBLISHED', 'MAINTENANCE_ACTIVE') THEN 'El proyecto está publicado y queda en seguimiento activo.'
      ELSE 'Estamos organizando el arranque del proyecto.'
    END
  );
