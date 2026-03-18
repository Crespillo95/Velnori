"use client";

import { ProjectStatus } from "@prisma/client";
import { useActionState, useState } from "react";
import { useFormStatus } from "react-dom";

import { FieldError } from "@/components/auth/field-error";
import { FormMessage } from "@/components/auth/form-message";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { idlePortalActionState, type PortalActionState } from "@/lib/portal/action-state";
import { getProjectStatusMeta } from "@/lib/portal/constants";
import { adminProjectUpdateSchema } from "@/lib/portal/schemas";
import type { AdminClientProject } from "@/lib/portal/types";

function SubmitButton() {
  const { pending } = useFormStatus();

  return <Button type="submit">{pending ? "Guardando..." : "Actualizar proyecto"}</Button>;
}

function getFirstError(
  clientErrors: Record<string, string[]>,
  serverErrors: Record<string, string[]> | undefined,
  field: string
) {
  return clientErrors[field]?.[0] ?? serverErrors?.[field]?.[0];
}

export function ClientProjectUpdateForm({
  availableDemos,
  project,
  action
}: {
  availableDemos: Array<{
    id: string;
    businessName: string;
    href: string;
    sector: string;
    slug: string;
  }>;
  project: AdminClientProject;
  action: (state: PortalActionState, formData: FormData) => Promise<PortalActionState>;
}) {
  const [state, formAction] = useActionState(action, idlePortalActionState);
  const [clientErrors, setClientErrors] = useState<Record<string, string[]>>({});

  return (
    <form
      action={formAction}
      className="space-y-5"
      noValidate
      onSubmit={(event) => {
        const formData = new FormData(event.currentTarget);
        const parsed = adminProjectUpdateSchema.safeParse({
          projectId: formData.get("projectId"),
          demoPageId: formData.get("demoPageId"),
          status: formData.get("status"),
          progress: formData.get("progress"),
          currentPhase: formData.get("currentPhase"),
          nextStep: formData.get("nextStep"),
          stagingUrl: formData.get("stagingUrl"),
          launchUrl: formData.get("launchUrl"),
          updateTitle: formData.get("updateTitle"),
          updateMessage: formData.get("updateMessage"),
          visibleToClient: formData.get("visibleToClient") === "on"
        });

        if (!parsed.success) {
          event.preventDefault();
          setClientErrors(parsed.error.flatten().fieldErrors);
          return;
        }

        setClientErrors({});
      }}
    >
      <input name="projectId" type="hidden" value={project.id} />

      <div className="grid gap-4 md:grid-cols-2">
        <label className="block md:col-span-2">
          <span className="mb-2 block text-sm font-medium text-black/70">Web asignada</span>
          <select className="input-base" defaultValue={project.demoPageId ?? ""} name="demoPageId">
            <option value="">Sin demo enlazada</option>
            {availableDemos.map((demo) => (
              <option key={demo.id} value={demo.id}>
                {demo.businessName} · {demo.sector}
              </option>
            ))}
          </select>
          <FieldError error={getFirstError(clientErrors, state.fieldErrors, "demoPageId")} />
          {project.assignedDemo ? (
            <p className="mt-2 text-sm text-black/58">
              Vista actual:{" "}
              <a
                className="font-medium text-[#0f5f8e]"
                href={project.assignedDemo.href}
                rel="noreferrer"
                target="_blank"
              >
                {project.assignedDemo.businessName}
              </a>
            </p>
          ) : null}
        </label>

        <label className="block">
          <span className="mb-2 block text-sm font-medium text-black/70">Estado</span>
          <select className="input-base" defaultValue={project.status} name="status">
            {Object.values(ProjectStatus).map((status) => (
              <option key={status} value={status}>
                {getProjectStatusMeta(status).label}
              </option>
            ))}
          </select>
          <FieldError error={getFirstError(clientErrors, state.fieldErrors, "status")} />
        </label>

        <label className="block">
          <span className="mb-2 block text-sm font-medium text-black/70">Progreso (%)</span>
          <Input
            defaultValue={String(project.progress)}
            max={100}
            min={0}
            name="progress"
            type="number"
          />
          <FieldError error={getFirstError(clientErrors, state.fieldErrors, "progress")} />
        </label>

        <label className="block">
          <span className="mb-2 block text-sm font-medium text-black/70">Fase actual</span>
          <Input defaultValue={project.currentPhase ?? ""} name="currentPhase" />
          <FieldError error={getFirstError(clientErrors, state.fieldErrors, "currentPhase")} />
        </label>

        <label className="block">
          <span className="mb-2 block text-sm font-medium text-black/70">Siguiente paso</span>
          <Input defaultValue={project.nextStep ?? ""} name="nextStep" />
          <FieldError error={getFirstError(clientErrors, state.fieldErrors, "nextStep")} />
        </label>

        <label className="block">
          <span className="mb-2 block text-sm font-medium text-black/70">URL staging</span>
          <Input defaultValue={project.stagingUrl ?? ""} name="stagingUrl" type="url" />
          <FieldError error={getFirstError(clientErrors, state.fieldErrors, "stagingUrl")} />
        </label>

        <label className="block">
          <span className="mb-2 block text-sm font-medium text-black/70">URL publicada</span>
          <Input defaultValue={project.launchUrl ?? ""} name="launchUrl" type="url" />
          <FieldError error={getFirstError(clientErrors, state.fieldErrors, "launchUrl")} />
        </label>

        <label className="block">
          <span className="mb-2 block text-sm font-medium text-black/70">Titulo del update</span>
          <Input name="updateTitle" />
          <FieldError error={getFirstError(clientErrors, state.fieldErrors, "updateTitle")} />
        </label>

        <label className="flex items-end gap-3 rounded-[22px] border border-black/8 bg-white/72 px-4 py-3">
          <input className="h-4 w-4" defaultChecked name="visibleToClient" type="checkbox" />
          <span className="text-sm text-black/70">Visible para cliente</span>
        </label>

        <label className="block md:col-span-2">
          <span className="mb-2 block text-sm font-medium text-black/70">Mensaje del update</span>
          <Textarea name="updateMessage" />
          <FieldError error={getFirstError(clientErrors, state.fieldErrors, "updateMessage")} />
        </label>
      </div>

      <FormMessage message={state.message} status={state.status} />
      <SubmitButton />
    </form>
  );
}
