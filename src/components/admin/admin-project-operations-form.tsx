"use client";

import { ProjectStatus, ProjectWorkflowPhase } from "@prisma/client";
import { useActionState, useEffect, useState } from "react";
import { useFormStatus } from "react-dom";
import { useRouter } from "next/navigation";

import { FieldError } from "@/components/auth/field-error";
import { FormMessage } from "@/components/auth/form-message";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { idlePortalActionState, type PortalActionState } from "@/lib/portal/action-state";
import { adminProjectWorkflowPhaseSchema } from "@/lib/portal/schemas";
import type { AdminClientProject } from "@/lib/portal/types";
import { getProjectWorkflowPhaseMeta } from "@/lib/projects/workflow";

function PendingButton({
  idleLabel,
  pendingLabel,
  variant = "primary"
}: {
  idleLabel: string;
  pendingLabel: string;
  variant?: "primary" | "light";
}) {
  const { pending } = useFormStatus();

  return (
    <Button type="submit" variant={variant}>
      {pending ? pendingLabel : idleLabel}
    </Button>
  );
}

function getFirstError(
  clientErrors: Record<string, string[]>,
  serverErrors: Record<string, string[]> | undefined,
  field: string
) {
  return clientErrors[field]?.[0] ?? serverErrors?.[field]?.[0];
}

export function AdminProjectOperationsForm({
  project,
  saveWorkflowAction,
  startBuildAction
}: {
  project: AdminClientProject;
  saveWorkflowAction: (
    state: PortalActionState,
    formData: FormData
  ) => Promise<PortalActionState>;
  startBuildAction: (
    state: PortalActionState,
    formData: FormData
  ) => Promise<PortalActionState>;
}) {
  const [buildState, buildFormAction] = useActionState(startBuildAction, idlePortalActionState);
  const [workflowState, workflowFormAction] = useActionState(
    saveWorkflowAction,
    idlePortalActionState
  );
  const [workflowClientErrors, setWorkflowClientErrors] = useState<Record<string, string[]>>({});
  const router = useRouter();
  const workflowMeta = getProjectWorkflowPhaseMeta(project.workflowPhase);
  const isPendingApproval = project.status === ProjectStatus.PENDING_APPROVAL;

  useEffect(() => {
    if (buildState.status === "success") {
      router.refresh();
    }
  }, [buildState.status, router]);

  useEffect(() => {
    if (workflowState.status === "success") {
      router.refresh();
    }
  }, [router, workflowState.status]);

  return (
    <div className="grid gap-4 xl:grid-cols-[minmax(0,0.45fr)_minmax(0,0.55fr)]">
      <div className="space-y-4">
        <div className="admin-card-muted rounded-[24px] p-5">
          <p className="text-xs uppercase tracking-[0.22em] text-[#6f8396]">Estado visible</p>
          <h5 className="mt-3 text-2xl font-semibold text-[#10263b]">
            {project.clientStatusTitle ?? workflowMeta.clientTitle}
          </h5>
          <p className="mt-3 text-sm leading-7 text-[#5b7084]">
            {project.clientStatusDescription ?? workflowMeta.clientDescription}
          </p>
        </div>

        <div className="admin-card-muted rounded-[24px] p-5">
          <p className="text-xs uppercase tracking-[0.22em] text-[#6f8396]">Crear web</p>
          <h5 className="mt-3 text-2xl font-semibold text-[#10263b]">Acción centralizada</h5>
          <p className="mt-3 text-sm leading-7 text-[#5b7084]">
            Esta acción valida el proyecto, garantiza la carpeta física correcta, genera la web
            base y actualiza el estado visible en cliente sin duplicar la web si ya existe.
          </p>
          {isPendingApproval ? (
            <p className="mt-4 rounded-[20px] border border-amber-200 bg-amber-50 px-4 py-4 text-sm leading-7 text-amber-800">
              Este proyecto está pendiente de aprobación. No puede crear web ni activar producción
              hasta que administración lo apruebe desde el bloque de workflow.
            </p>
          ) : null}
          <p className="mt-4 break-all rounded-[20px] border border-[#dbe6ef] bg-[#f7fbfe] px-4 py-4 font-mono text-sm text-[#10263b]">
            {project.workspacePath ?? "Todavía no creado"}
          </p>
          <div className="mt-6 flex justify-center">
            <form
              action={buildFormAction}
              onSubmit={(event) => {
                if (isPendingApproval) {
                  event.preventDefault();
                  return;
                }
                if (
                  !window.confirm(
                    "Se iniciará el desarrollo, se verificará la carpeta y el portal cliente mostrará el nuevo estado. ¿Continuar?"
                  )
                ) {
                  event.preventDefault();
                }
              }}
            >
              <input name="projectId" type="hidden" value={project.id} />
              <PendingButton
                idleLabel={isPendingApproval ? "Pendiente de aprobación" : "Crear web"}
                pendingLabel="Creando web..."
              />
            </form>
          </div>
          <div className="mt-4">
            <FormMessage message={buildState.message} status={buildState.status} />
          </div>
        </div>
      </div>

      <form
        action={workflowFormAction}
        className="space-y-5 rounded-[24px] border border-black/8 bg-white/72 p-5"
        noValidate
        onSubmit={(event) => {
          const formData = new FormData(event.currentTarget);
          const parsed = adminProjectWorkflowPhaseSchema.safeParse({
            projectId: formData.get("projectId"),
            workflowPhase: formData.get("workflowPhase"),
            updateTitle: formData.get("updateTitle"),
            updateMessage: formData.get("updateMessage"),
            visibleToClient: formData.get("visibleToClient") === "on"
          });

          if (!parsed.success) {
            event.preventDefault();
            setWorkflowClientErrors(parsed.error.flatten().fieldErrors);
            return;
          }

          const nextPhase = String(formData.get("workflowPhase") ?? "");

          if (
            nextPhase !== project.workflowPhase &&
            !window.confirm(
              "La fase operativa cambiará y el portal cliente actualizará el estado visible. ¿Aplicar cambio?"
            )
          ) {
            event.preventDefault();
            return;
          }

          setWorkflowClientErrors({});
        }}
      >
        <input name="projectId" type="hidden" value={project.id} />

        <div>
          <p className="text-xs uppercase tracking-[0.24em] text-[#6f8396]">Fase operativa</p>
          <h5 className="mt-2 text-2xl font-semibold text-[#10263b]">
            Control de ciclo del proyecto
          </h5>
          <p className="mt-3 text-sm leading-7 text-[#5b7084]">
            Esta fase es la que alimenta el estado visible del portal del cliente y la trazabilidad
            general del proyecto.
          </p>
          {isPendingApproval ? (
            <p className="mt-3 rounded-[20px] border border-amber-200 bg-amber-50 px-4 py-4 text-sm leading-7 text-amber-800">
              Este proyecto es adicional para un cliente existente y arranca en pendiente de
              aprobación. El siguiente guardado actuará como aprobación del proyecto y activará la
              fase seleccionada.
            </p>
          ) : null}
        </div>

        <label className="block">
          <span className="mb-2 block text-sm font-medium text-black/70">Nueva fase</span>
          <select className="input-base" defaultValue={project.workflowPhase} name="workflowPhase">
            {Object.values(ProjectWorkflowPhase).map((phase) => {
              const phaseMeta = getProjectWorkflowPhaseMeta(phase);

              return (
                <option key={phase} value={phase}>
                  {phaseMeta.adminLabel}
                </option>
              );
            })}
          </select>
          <FieldError
            error={getFirstError(
              workflowClientErrors,
              workflowState.fieldErrors,
              "workflowPhase"
            )}
          />
        </label>

        <div className="rounded-[20px] border border-[#dbe6ef] bg-[#f7fbfe] px-4 py-4">
          <p className="text-xs uppercase tracking-[0.2em] text-[#6f8396]">Fase actual</p>
          <p className="mt-2 text-base font-semibold text-[#10263b]">{workflowMeta.adminLabel}</p>
          <p className="mt-2 text-sm leading-7 text-[#5b7084]">{workflowMeta.adminDescription}</p>
        </div>

        <label className="block">
          <span className="mb-2 block text-sm font-medium text-black/70">
            Título visible opcional
          </span>
          <Input
            defaultValue=""
            name="updateTitle"
            placeholder={workflowMeta.updateTitle}
          />
          <FieldError
            error={getFirstError(workflowClientErrors, workflowState.fieldErrors, "updateTitle")}
          />
        </label>

        <label className="block">
          <span className="mb-2 block text-sm font-medium text-black/70">
            Mensaje visible opcional
          </span>
          <Textarea
            defaultValue=""
            name="updateMessage"
            placeholder={workflowMeta.updateMessage}
            rows={4}
          />
          <FieldError
            error={getFirstError(workflowClientErrors, workflowState.fieldErrors, "updateMessage")}
          />
        </label>

        <label className="flex items-end gap-3 rounded-[22px] border border-black/8 bg-white/72 px-4 py-3">
          <input className="h-4 w-4" defaultChecked name="visibleToClient" type="checkbox" />
          <span className="text-sm text-black/70">Generar update visible para cliente</span>
        </label>

        <FormMessage message={workflowState.message} status={workflowState.status} />
        <PendingButton
          idleLabel={isPendingApproval ? "Aprobar proyecto" : "Actualizar fase"}
          pendingLabel="Guardando fase..."
        />
      </form>
    </div>
  );
}
