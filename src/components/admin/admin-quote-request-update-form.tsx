"use client";

import { QuoteStatus } from "@prisma/client";
import { useActionState, useState } from "react";
import { useFormStatus } from "react-dom";

import { FieldError } from "@/components/auth/field-error";
import { FormMessage } from "@/components/auth/form-message";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import type { AdminClientQuoteRequest } from "@/lib/admin/client-workspace";
import { idlePortalActionState, type PortalActionState } from "@/lib/portal/action-state";
import { adminQuoteRequestUpdateSchema } from "@/lib/portal/schemas";

function SubmitButton() {
  const { pending } = useFormStatus();

  return <Button type="submit">{pending ? "Guardando..." : "Guardar presupuesto"}</Button>;
}

function getFirstError(
  clientErrors: Record<string, string[]>,
  serverErrors: Record<string, string[]> | undefined,
  field: string
) {
  return clientErrors[field]?.[0] ?? serverErrors?.[field]?.[0];
}

const quoteStatusLabels: Record<QuoteStatus, string> = {
  NEW: "Nuevo",
  REVIEWING: "En revisión",
  SENT: "Enviado",
  ACCEPTED: "Aceptado",
  REJECTED: "Rechazado"
};

export function AdminQuoteRequestUpdateForm({
  action,
  quoteRequest
}: {
  action: (state: PortalActionState, formData: FormData) => Promise<PortalActionState>;
  quoteRequest: AdminClientQuoteRequest;
}) {
  const [state, formAction] = useActionState(action, idlePortalActionState);
  const [clientErrors, setClientErrors] = useState<Record<string, string[]>>({});
  const [draft, setDraft] = useState({
    serviceSelection:
      quoteRequest.serviceSlug ?? quoteRequest.serviceSelection ?? quoteRequest.serviceName ?? "",
    projectType: quoteRequest.projectType,
    budgetRange: quoteRequest.budgetRange,
    timeline: quoteRequest.timeline ?? "",
    objectives: quoteRequest.objectives,
    references: quoteRequest.references ?? "",
    status: quoteRequest.status
  });

  return (
    <form
      action={formAction}
      className="space-y-5"
      noValidate
      onSubmit={(event) => {
        const formData = new FormData(event.currentTarget);
        const parsed = adminQuoteRequestUpdateSchema.safeParse({
          quoteRequestId: formData.get("quoteRequestId"),
          serviceSelection: formData.get("serviceSelection"),
          projectType: formData.get("projectType"),
          budgetRange: formData.get("budgetRange"),
          timeline: formData.get("timeline"),
          objectives: formData.get("objectives"),
          references: formData.get("references"),
          status: formData.get("status")
        });

        if (!parsed.success) {
          event.preventDefault();
          setClientErrors(parsed.error.flatten().fieldErrors);
          return;
        }

        setClientErrors({});
      }}
    >
      <input name="quoteRequestId" type="hidden" value={quoteRequest.id} />

      <div className="grid gap-4 md:grid-cols-2">
        <label className="block">
          <span className="mb-2 block text-sm font-medium text-black/70">Servicio / plan</span>
          <Input
            name="serviceSelection"
            onChange={(event) =>
              setDraft((current) => ({ ...current, serviceSelection: event.target.value }))
            }
            placeholder="slug, id o etiqueta comercial"
            value={draft.serviceSelection}
          />
          <FieldError error={getFirstError(clientErrors, state.fieldErrors, "serviceSelection")} />
        </label>

        <label className="block">
          <span className="mb-2 block text-sm font-medium text-black/70">Estado</span>
          <select
            className="input-base"
            name="status"
            onChange={(event) =>
              setDraft((current) => ({
                ...current,
                status: event.target.value as QuoteStatus
              }))
            }
            value={draft.status}
          >
            {Object.values(QuoteStatus).map((status) => (
              <option key={status} value={status}>
                {quoteStatusLabels[status]}
              </option>
            ))}
          </select>
          <FieldError error={getFirstError(clientErrors, state.fieldErrors, "status")} />
        </label>

        <label className="block">
          <span className="mb-2 block text-sm font-medium text-black/70">Tipo de proyecto</span>
          <Input
            name="projectType"
            onChange={(event) =>
              setDraft((current) => ({ ...current, projectType: event.target.value }))
            }
            value={draft.projectType}
          />
          <FieldError error={getFirstError(clientErrors, state.fieldErrors, "projectType")} />
        </label>

        <label className="block">
          <span className="mb-2 block text-sm font-medium text-black/70">
            Presupuesto orientativo
          </span>
          <Input
            name="budgetRange"
            onChange={(event) =>
              setDraft((current) => ({ ...current, budgetRange: event.target.value }))
            }
            value={draft.budgetRange}
          />
          <FieldError error={getFirstError(clientErrors, state.fieldErrors, "budgetRange")} />
        </label>

        <label className="block md:col-span-2">
          <span className="mb-2 block text-sm font-medium text-black/70">Plazo</span>
          <Input
            name="timeline"
            onChange={(event) =>
              setDraft((current) => ({ ...current, timeline: event.target.value }))
            }
            value={draft.timeline}
          />
          <FieldError error={getFirstError(clientErrors, state.fieldErrors, "timeline")} />
        </label>

        <label className="block md:col-span-2">
          <span className="mb-2 block text-sm font-medium text-black/70">Objetivo / briefing</span>
          <Textarea
            name="objectives"
            onChange={(event) =>
              setDraft((current) => ({ ...current, objectives: event.target.value }))
            }
            rows={6}
            value={draft.objectives}
          />
          <FieldError error={getFirstError(clientErrors, state.fieldErrors, "objectives")} />
        </label>

        <label className="block md:col-span-2">
          <span className="mb-2 block text-sm font-medium text-black/70">Referencias</span>
          <Textarea
            name="references"
            onChange={(event) =>
              setDraft((current) => ({ ...current, references: event.target.value }))
            }
            rows={4}
            value={draft.references}
          />
          <FieldError error={getFirstError(clientErrors, state.fieldErrors, "references")} />
        </label>
      </div>

      <div className="rounded-[24px] border border-black/8 bg-[#f7fbfd] p-4 text-sm leading-7 text-black/60">
        <p>
          <span className="font-medium text-black">Origen:</span>{" "}
          {quoteRequest.source ?? "No informado"}
        </p>
        <p>
          <span className="font-medium text-black">Ruta:</span>{" "}
          {quoteRequest.originPath ?? "No informada"}
        </p>
        <p>
          <span className="font-medium text-black">URL:</span>{" "}
          {quoteRequest.originUrl ?? "No informada"}
        </p>
      </div>

      <FormMessage message={state.message} status={state.status} />
      <SubmitButton />
    </form>
  );
}
