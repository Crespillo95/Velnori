"use client";

import { PaymentStatus, ProjectPhaseStatus } from "@prisma/client";
import { useActionState, useState } from "react";
import { useFormStatus } from "react-dom";

import { FieldError } from "@/components/auth/field-error";
import { FormMessage } from "@/components/auth/form-message";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { idlePortalActionState, type PortalActionState } from "@/lib/portal/action-state";
import { adminProjectPhaseSchema } from "@/lib/portal/schemas";
import type { PortalProjectPhase } from "@/lib/portal/types";
import { getPaymentStatusMeta, getProjectPhaseStatusMeta } from "@/lib/projects/constants";
import { formatDate } from "@/lib/utils";

function formatMoney(amountCents: number, currency: string) {
  return new Intl.NumberFormat("es-ES", {
    style: "currency",
    currency
  }).format(amountCents / 100);
}

function SubmitButton({ phaseId }: { phaseId?: string }) {
  const { pending } = useFormStatus();

  return <Button type="submit">{pending ? "Guardando..." : phaseId ? "Actualizar fase" : "Crear fase"}</Button>;
}

function getFirstError(
  clientErrors: Record<string, string[]>,
  serverErrors: Record<string, string[]> | undefined,
  field: string
) {
  return clientErrors[field]?.[0] ?? serverErrors?.[field]?.[0];
}

export function ProjectPhaseForm({
  projectId,
  currency,
  phase,
  nextOrderIndex,
  action
}: {
  projectId: string;
  currency: string;
  phase?: PortalProjectPhase | null;
  nextOrderIndex: number;
  action: (state: PortalActionState, formData: FormData) => Promise<PortalActionState>;
}) {
  const [state, formAction] = useActionState(action, idlePortalActionState);
  const [clientErrors, setClientErrors] = useState<Record<string, string[]>>({});
  const statusMeta = phase ? getProjectPhaseStatusMeta(phase.status) : null;
  const paymentMeta = phase ? getPaymentStatusMeta(phase.paymentStatus) : null;

  return (
    <form
      action={formAction}
      className="space-y-5 rounded-[24px] border border-black/8 bg-white/72 p-5"
      noValidate
      onSubmit={(event) => {
        const formData = new FormData(event.currentTarget);
        const parsed = adminProjectPhaseSchema.safeParse({
          projectId: formData.get("projectId"),
          phaseId: formData.get("phaseId"),
          title: formData.get("title"),
          description: formData.get("description"),
          deliverables: formData.get("deliverables"),
          percentage: formData.get("percentage"),
          amount: formData.get("amount"),
          orderIndex: formData.get("orderIndex"),
          status: formData.get("status"),
          paymentStatus: formData.get("paymentStatus"),
          clientAccepted: formData.get("clientAccepted") === "on",
          isPublished: formData.get("isPublished") === "on"
        });

        if (!parsed.success) {
          event.preventDefault();
          setClientErrors(parsed.error.flatten().fieldErrors);
          return;
        }

        setClientErrors({});
      }}
    >
      <input name="projectId" type="hidden" value={projectId} />
      <input name="phaseId" type="hidden" value={phase?.id ?? ""} />

      <div className="flex flex-col gap-3 lg:flex-row lg:items-start lg:justify-between">
        <div>
          <p className="text-xs uppercase tracking-[0.24em] text-black/42">
            {phase ? `Fase ${phase.orderIndex}` : "Nueva fase"}
          </p>
          <h4 className="mt-2 text-2xl font-semibold text-black">
            {phase?.title ?? "Anadir fase extra"}
          </h4>
          {phase ? (
            <p className="mt-2 text-sm text-black/58">
              {formatMoney(phase.amountCents, currency)} · {phase.percentage}% del proyecto
            </p>
          ) : (
            <p className="mt-2 text-sm text-black/58">
              Usa esta tarjeta para anadir un hito adicional sin duplicar logica.
            </p>
          )}
        </div>

        {phase ? (
          <div className="flex flex-wrap gap-2">
            <span className={`inline-flex rounded-full border px-3 py-1 text-[11px] font-semibold uppercase tracking-[0.22em] ${statusMeta?.badgeClassName}`}>
              {statusMeta?.label}
            </span>
            <span className={`inline-flex rounded-full border px-3 py-1 text-[11px] font-semibold uppercase tracking-[0.22em] ${paymentMeta?.badgeClassName}`}>
              Pago {paymentMeta?.label}
            </span>
          </div>
        ) : null}
      </div>

      {phase ? (
        <div className="grid gap-3 text-sm text-black/60 md:grid-cols-2 xl:grid-cols-4">
          <p>Aceptada: {phase.clientAcceptedAt ? formatDate(phase.clientAcceptedAt) : "Pendiente"}</p>
          <p>Pagada: {phase.paidAt ? formatDate(phase.paidAt) : "Pendiente"}</p>
          <p>Entregada: {phase.deliveredAt ? formatDate(phase.deliveredAt) : "Pendiente"}</p>
          <p>Aprobada: {phase.approvedAt ? formatDate(phase.approvedAt) : "Pendiente"}</p>
        </div>
      ) : null}

      <div className="grid gap-4 md:grid-cols-2">
        <label className="block">
          <span className="mb-2 block text-sm font-medium text-black/70">Titulo</span>
          <Input defaultValue={phase?.title ?? ""} name="title" />
          <FieldError error={getFirstError(clientErrors, state.fieldErrors, "title")} />
        </label>

        <label className="block">
          <span className="mb-2 block text-sm font-medium text-black/70">Orden</span>
          <Input defaultValue={String(phase?.orderIndex ?? nextOrderIndex)} min={1} name="orderIndex" type="number" />
          <FieldError error={getFirstError(clientErrors, state.fieldErrors, "orderIndex")} />
        </label>

        <label className="block md:col-span-2">
          <span className="mb-2 block text-sm font-medium text-black/70">Alcance</span>
          <Textarea defaultValue={phase?.description ?? ""} name="description" rows={4} />
          <FieldError error={getFirstError(clientErrors, state.fieldErrors, "description")} />
        </label>

        <label className="block md:col-span-2">
          <span className="mb-2 block text-sm font-medium text-black/70">Entregables</span>
          <Textarea defaultValue={phase?.deliverables.join("\n") ?? ""} name="deliverables" rows={4} />
          <FieldError error={getFirstError(clientErrors, state.fieldErrors, "deliverables")} />
        </label>

        <label className="block">
          <span className="mb-2 block text-sm font-medium text-black/70">Porcentaje</span>
          <Input defaultValue={String(phase?.percentage ?? 10)} max={100} min={1} name="percentage" type="number" />
          <FieldError error={getFirstError(clientErrors, state.fieldErrors, "percentage")} />
        </label>

        <label className="block">
          <span className="mb-2 block text-sm font-medium text-black/70">Importe</span>
          <Input
            defaultValue={phase ? String(phase.amountCents / 100) : ""}
            min={0}
            name="amount"
            step="0.01"
            type="number"
          />
          <FieldError error={getFirstError(clientErrors, state.fieldErrors, "amount")} />
        </label>

        <label className="block">
          <span className="mb-2 block text-sm font-medium text-black/70">Estado</span>
          <select className="input-base" defaultValue={phase?.status ?? ProjectPhaseStatus.DRAFT} name="status">
            {Object.values(ProjectPhaseStatus).map((status) => (
              <option key={status} value={status}>
                {getProjectPhaseStatusMeta(status).label}
              </option>
            ))}
          </select>
          <FieldError error={getFirstError(clientErrors, state.fieldErrors, "status")} />
        </label>

        <label className="block">
          <span className="mb-2 block text-sm font-medium text-black/70">Pago</span>
          <select
            className="input-base"
            defaultValue={phase?.paymentStatus ?? PaymentStatus.PENDING}
            name="paymentStatus"
          >
            {Object.values(PaymentStatus).map((status) => (
              <option key={status} value={status}>
                {getPaymentStatusMeta(status).label}
              </option>
            ))}
          </select>
          <FieldError error={getFirstError(clientErrors, state.fieldErrors, "paymentStatus")} />
        </label>

        <label className="flex items-end gap-3 rounded-[22px] border border-black/8 bg-white/72 px-4 py-3">
          <input
            className="h-4 w-4"
            defaultChecked={Boolean(phase?.clientAcceptedAt) || phase?.paymentStatus === PaymentStatus.PAID}
            name="clientAccepted"
            type="checkbox"
          />
          <span className="text-sm text-black/70">Alcance validado por cliente</span>
        </label>

        <label className="flex items-end gap-3 rounded-[22px] border border-black/8 bg-white/72 px-4 py-3">
          <input
            className="h-4 w-4"
            defaultChecked={phase?.isPublished ?? false}
            name="isPublished"
            type="checkbox"
          />
          <span className="text-sm text-black/70">Publicada para revision del cliente</span>
        </label>
      </div>

      <FormMessage message={state.message} status={state.status} />
      <SubmitButton phaseId={phase?.id} />
    </form>
  );
}
