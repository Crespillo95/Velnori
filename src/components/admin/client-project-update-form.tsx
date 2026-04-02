"use client";

import { useActionState, useState } from "react";
import { useFormStatus } from "react-dom";

import { FieldError } from "@/components/auth/field-error";
import { FormMessage } from "@/components/auth/form-message";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { idlePortalActionState, type PortalActionState } from "@/lib/portal/action-state";
import { adminProjectUpdateSchema } from "@/lib/portal/schemas";
import type { AdminClientProject } from "@/lib/portal/types";
import { getProjectWorkflowPhaseMeta } from "@/lib/projects/workflow";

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
  const workflowMeta = getProjectWorkflowPhaseMeta(project.workflowPhase);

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
          description: formData.get("description"),
          totalPrice: formData.get("totalPrice"),
          currency: formData.get("currency"),
          requireSequentialPhasePayments:
            formData.get("requireSequentialPhasePayments") === "on",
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
        <div className="rounded-[22px] border border-[#dbe6ef] bg-[#f7fbfe] px-4 py-4 md:col-span-2">
          <p className="text-xs uppercase tracking-[0.22em] text-[#6f8396]">Resumen automático</p>
          <div className="mt-3 grid gap-3 md:grid-cols-2">
            <div>
              <p className="text-sm font-semibold text-[#10263b]">{workflowMeta.adminLabel}</p>
              <p className="mt-2 text-sm leading-7 text-[#5b7084]">{workflowMeta.adminDescription}</p>
            </div>
            <div>
              <p className="text-sm font-semibold text-[#10263b]">
                {project.clientStatusTitle ?? workflowMeta.clientTitle}
              </p>
              <p className="mt-2 text-sm leading-7 text-[#5b7084]">
                {project.clientStatusDescription ?? workflowMeta.clientDescription}
              </p>
            </div>
          </div>
        </div>

        <label className="block md:col-span-2">
          <span className="mb-2 block text-sm font-medium text-black/70">Descripcion</span>
          <Textarea defaultValue={project.description ?? ""} name="description" rows={4} />
          <FieldError error={getFirstError(clientErrors, state.fieldErrors, "description")} />
        </label>

        <label className="block">
          <span className="mb-2 block text-sm font-medium text-black/70">Importe total</span>
          <Input
            defaultValue={String(project.totalPriceCents / 100)}
            min={0}
            name="totalPrice"
            step="0.01"
            type="number"
          />
          <FieldError error={getFirstError(clientErrors, state.fieldErrors, "totalPrice")} />
        </label>

        <label className="block">
          <span className="mb-2 block text-sm font-medium text-black/70">Divisa</span>
          <Input defaultValue={project.currency} maxLength={3} name="currency" />
          <FieldError error={getFirstError(clientErrors, state.fieldErrors, "currency")} />
        </label>

        <label className="flex items-end gap-3 rounded-[22px] border border-black/8 bg-white/72 px-4 py-3">
          <input
            defaultChecked={project.requireSequentialPhasePayments}
            name="requireSequentialPhasePayments"
            type="checkbox"
          />
          <span className="text-sm text-black/70">Bloquear fases hasta confirmar el pago anterior</span>
        </label>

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
