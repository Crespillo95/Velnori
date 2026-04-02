"use client";

import Link from "next/link";
import { useActionState, useDeferredValue, useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { useFormStatus } from "react-dom";

import { FieldError } from "@/components/auth/field-error";
import { FormMessage } from "@/components/auth/form-message";
import { Button } from "@/components/ui/button";
import { AppSection, AppStat } from "@/components/ui/workspace";
import { idlePortalActionState, type PortalActionState } from "@/lib/portal/action-state";
import type { AdminPaymentsWorkspace } from "@/lib/portal/types";
import { getPaymentUiState } from "@/lib/payments/state";
import { getPaymentPhaseKeyMeta } from "@/lib/projects/constants";
import { cn, formatDate } from "@/lib/utils";

function formatMoney(amountCents: number, currency: string) {
  return new Intl.NumberFormat("es-ES", {
    style: "currency",
    currency
  }).format(amountCents / 100);
}

function getToneClasses(tone: "pending" | "success" | "danger" | "neutral" | "warning") {
  if (tone === "success") return "border-emerald-200 bg-emerald-100 text-emerald-700";
  if (tone === "danger") return "border-rose-200 bg-rose-100 text-rose-700";
  if (tone === "warning") return "border-orange-200 bg-orange-100 text-orange-700";
  if (tone === "neutral") return "border-zinc-200 bg-zinc-100 text-zinc-700";
  return "border-amber-200 bg-amber-100 text-amber-700";
}

function CreateSubmitButton() {
  const { pending } = useFormStatus();
  return <Button disabled={pending} type="submit">{pending ? "Creando..." : "Crear pago"}</Button>;
}

function ResendSubmitButton() {
  const { pending } = useFormStatus();
  return (
    <Button className="min-h-10 px-4" disabled={pending} type="submit" variant="light">
      {pending ? "Reenviando..." : "Reenviar"}
    </Button>
  );
}

function ResendPaymentForm({
  paymentId,
  action
}: {
  paymentId: string;
  action: (state: PortalActionState, formData: FormData) => Promise<PortalActionState>;
}) {
  const router = useRouter();
  const [state, formAction] = useActionState(action, idlePortalActionState);

  useEffect(() => {
    if (state.status === "success") router.refresh();
  }, [router, state.status]);

  return (
    <form action={formAction} className="flex flex-wrap items-center gap-2">
      <input name="paymentId" type="hidden" value={paymentId} />
      <label className="flex items-center gap-2 text-xs text-[--app-copy]">
        <input defaultChecked name="sendEmail" type="checkbox" />
        Email
      </label>
      <ResendSubmitButton />
      {state.message ? (
        <span className={cn("text-xs", state.status === "success" ? "text-emerald-700" : "text-rose-700")}>
          {state.message}
        </span>
      ) : null}
    </form>
  );
}

export function AdminPaymentsPanel({
  workspace,
  createPaymentAction,
  resendPaymentAction
}: {
  workspace: AdminPaymentsWorkspace;
  createPaymentAction: (
    state: PortalActionState,
    formData: FormData
  ) => Promise<PortalActionState>;
  resendPaymentAction: (
    state: PortalActionState,
    formData: FormData
  ) => Promise<PortalActionState>;
}) {
  const router = useRouter();
  const [createState, createFormAction] = useActionState(createPaymentAction, idlePortalActionState);
  const [clientId, setClientId] = useState(workspace.clients[0]?.id ?? "");
  const [projectId, setProjectId] = useState(
    workspace.projects.find((project) => project.clientId === (workspace.clients[0]?.id ?? ""))?.id ??
      workspace.projects[0]?.id ??
      ""
  );
  const [phaseId, setPhaseId] = useState(
    workspace.projects.find((project) => project.id === projectId)?.phases[0]?.id ?? ""
  );
  const [concept, setConcept] = useState("");
  const [amount, setAmount] = useState("");
  const [currency, setCurrency] = useState(
    workspace.projects.find((project) => project.id === projectId)?.currency ?? "EUR"
  );
  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState<"ALL" | string>("ALL");
  const deferredSearch = useDeferredValue(search).trim().toLowerCase();

  const clientProjects = workspace.projects.filter((project) => project.clientId === clientId);
  const activeProject = clientProjects.find((project) => project.id === projectId) ?? clientProjects[0] ?? null;
  const activePhase = activeProject?.phases.find((phase) => phase.id === phaseId) ?? activeProject?.phases[0] ?? null;

  useEffect(() => {
    if (!clientProjects.find((project) => project.id === projectId)) setProjectId(clientProjects[0]?.id ?? "");
  }, [clientProjects, projectId]);

  useEffect(() => {
    if (!activeProject?.phases.find((phase) => phase.id === phaseId)) setPhaseId(activeProject?.phases[0]?.id ?? "");
  }, [activeProject, phaseId]);

  useEffect(() => {
    if (!activeProject || !activePhase) return;
    setCurrency(activeProject.currency);
    setAmount(String(activePhase.amountCents / 100));
    setConcept(`${activeProject.name} · ${activePhase.title}`);
  }, [activePhase?.id, activeProject?.id]); // eslint-disable-line react-hooks/exhaustive-deps

  useEffect(() => {
    if (createState.status === "success") router.refresh();
  }, [createState.status, router]);

  const filteredPayments = workspace.payments.filter((payment) => {
    if (statusFilter !== "ALL" && payment.status !== statusFilter) return false;
    if (!deferredSearch) return true;
    const haystack = [
      payment.client.name,
      payment.client.email,
      payment.client.companyName ?? "",
      payment.project.name,
      payment.phase.title,
      payment.concept
    ]
      .join(" ")
      .toLowerCase();
    return haystack.includes(deferredSearch);
  });

  const paidPaymentsCount = filteredPayments.filter((payment) => payment.status === "PAID").length;
  const actionablePaymentsCount = filteredPayments.filter((payment) =>
    getPaymentUiState({
      status: payment.status,
      dueAt: payment.dueAt,
      checkoutExpiresAt: payment.checkoutExpiresAt,
      paidAt: payment.paidAt
    }).isActionable
  ).length;

  return (
    <div className="grid gap-4">
      <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-4">
        <AppStat label="Cobros" value={workspace.payments.length} />
        <AppStat label="Pendientes" value={actionablePaymentsCount} />
        <AppStat label="Pagados" value={paidPaymentsCount} />
        <AppStat label="Clientes" value={workspace.clients.length} />
      </div>

      <AppSection
        description="Genera un cobro nuevo sin salir de la pantalla y con la fase ya precargada."
        eyebrow="Nuevo pago"
        title="Crear cobro"
      >
        <div className="grid gap-4 xl:grid-cols-[minmax(0,1.15fr)_340px]">
          <form action={createFormAction} className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
            <label className="block">
              <span className="mb-2 block text-sm font-medium text-black/70">Cliente</span>
              <select className="input-base" name="clientId_visual" onChange={(event) => setClientId(event.target.value)} value={clientId}>
                {workspace.clients.map((client) => (
                  <option key={client.id} value={client.id}>
                    {client.companyName ?? client.name}
                  </option>
                ))}
              </select>
            </label>

            <label className="block">
              <span className="mb-2 block text-sm font-medium text-black/70">Proyecto</span>
              <select className="input-base" name="projectId" onChange={(event) => setProjectId(event.target.value)} value={activeProject?.id ?? ""}>
                {clientProjects.map((project) => (
                  <option key={project.id} value={project.id}>
                    {project.name}
                  </option>
                ))}
              </select>
              <FieldError error={createState.fieldErrors?.projectId?.[0]} />
            </label>

            <label className="block">
              <span className="mb-2 block text-sm font-medium text-black/70">Fase</span>
              <select className="input-base" name="phaseId" onChange={(event) => setPhaseId(event.target.value)} value={activePhase?.id ?? ""}>
                {activeProject?.phases.map((phase) => (
                  <option key={phase.id} value={phase.id}>
                    {phase.orderIndex}. {phase.title}
                  </option>
                ))}
              </select>
              <FieldError error={createState.fieldErrors?.phaseId?.[0]} />
            </label>

            <label className="block">
              <span className="mb-2 block text-sm font-medium text-black/70">Fase de cobro</span>
              <input name="paymentPhaseKey" type="hidden" value={activePhase?.paymentPhaseKey ?? "CUSTOM"} />
              <input
                className="input-base"
                disabled
                value={activePhase ? getPaymentPhaseKeyMeta(activePhase.paymentPhaseKey).label : "Selecciona una fase"}
              />
            </label>

            <label className="block md:col-span-2">
              <span className="mb-2 block text-sm font-medium text-black/70">Concepto</span>
              <input className="input-base" name="concept" onChange={(event) => setConcept(event.target.value)} value={concept} />
              <FieldError error={createState.fieldErrors?.concept?.[0]} />
            </label>

            <label className="block">
              <span className="mb-2 block text-sm font-medium text-black/70">Importe</span>
              <input className="input-base" min={0} name="amount" onChange={(event) => setAmount(event.target.value)} step="0.01" type="number" value={amount} />
              <FieldError error={createState.fieldErrors?.amount?.[0]} />
            </label>

            <label className="block">
              <span className="mb-2 block text-sm font-medium text-black/70">Moneda</span>
              <input className="input-base" maxLength={3} name="currency" onChange={(event) => setCurrency(event.target.value.toUpperCase())} value={currency} />
              <FieldError error={createState.fieldErrors?.currency?.[0]} />
            </label>

            <label className="block">
              <span className="mb-2 block text-sm font-medium text-black/70">Vence el</span>
              <input className="input-base" name="dueAt" type="datetime-local" />
              <FieldError error={createState.fieldErrors?.dueAt?.[0]} />
            </label>

            <label className="flex items-center gap-3 rounded-[18px] border border-[--app-line] bg-white px-4 py-3 text-sm text-[--app-copy]">
              <input defaultChecked name="sendEmail" type="checkbox" />
              Enviar email al generar
            </label>

            <div className="md:col-span-2 xl:col-span-3">
              <FormMessage message={createState.message} status={createState.status} />
            </div>

            <div className="xl:col-span-3">
              <CreateSubmitButton />
            </div>
          </form>

          <div className="app-subtle-panel rounded-[24px] p-5">
            <p className="app-eyebrow">Resumen del proyecto</p>
            <h3 className="mt-2 text-lg font-semibold text-[--app-ink]">
              {activeProject?.name ?? "Selecciona un proyecto"}
            </h3>
            <div className="mt-4 grid gap-3">
              {activeProject?.phases.length ? (
                activeProject.phases.map((phase) => {
                  const latestPayment = workspace.payments.find((payment) => payment.phaseId === phase.id);
                  const uiState = getPaymentUiState({
                    status: latestPayment?.status ?? phase.paymentStatus,
                    dueAt: latestPayment?.dueAt ?? null,
                    checkoutExpiresAt: latestPayment?.checkoutExpiresAt ?? null,
                    paidAt: latestPayment?.paidAt ?? null
                  });

                  return (
                    <div className="rounded-[18px] border border-[--app-line] bg-white px-4 py-3" key={phase.id}>
                      <div className="flex items-start justify-between gap-3">
                        <div>
                          <p className="text-sm font-semibold text-[--app-ink]">
                            {phase.orderIndex}. {phase.title}
                          </p>
                          <p className="mt-1 text-xs text-[--app-copy]">
                            {getPaymentPhaseKeyMeta(phase.paymentPhaseKey).label}
                          </p>
                        </div>
                        <span className={`inline-flex rounded-full border px-3 py-1 text-[11px] font-semibold uppercase tracking-[0.18em] ${getToneClasses(uiState.tone)}`}>
                          {uiState.label}
                        </span>
                      </div>
                    </div>
                  );
                })
              ) : (
                <p className="text-sm text-[--app-copy]">
                  Este cliente todavía no tiene fases configuradas para generar cobros.
                </p>
              )}
            </div>
          </div>
        </div>
      </AppSection>

      <AppSection
        description="Busca por cliente, proyecto o concepto y reenvía enlaces desde el mismo listado."
        eyebrow="Historial"
        title="Pagos generados"
      >
        <div className="grid gap-4 md:grid-cols-3">
          <input className="input-base" onChange={(event) => setSearch(event.target.value)} placeholder="Buscar cliente, proyecto o fase" value={search} />
          <select className="input-base" onChange={(event) => setStatusFilter(event.target.value)} value={statusFilter}>
            <option value="ALL">Todos los estados</option>
            <option value="PENDING">Pendiente</option>
            <option value="PAID">Pagado</option>
            <option value="FAILED">Fallido</option>
            <option value="EXPIRED">Vencido</option>
            <option value="CANCELED">Cancelado</option>
            <option value="REFUNDED">Reembolsado</option>
          </select>
        </div>

        <div className="mt-5 grid gap-3">
          {filteredPayments.map((payment) => {
            const uiState = getPaymentUiState({
              status: payment.status,
              dueAt: payment.dueAt,
              checkoutExpiresAt: payment.checkoutExpiresAt,
              paidAt: payment.paidAt
            });

            return (
              <article className="app-subtle-panel rounded-[24px] p-5" key={payment.id}>
                <div className="flex flex-col gap-4 xl:flex-row xl:items-start xl:justify-between">
                  <div className="grid gap-3 md:grid-cols-2 xl:grid-cols-3">
                    <div>
                      <p className="text-sm font-semibold text-[--app-ink]">
                        {payment.client.companyName ?? payment.client.name}
                      </p>
                      <p className="mt-1 text-sm text-[--app-copy]">{payment.client.email}</p>
                    </div>
                    <div>
                      <p className="text-sm font-semibold text-[--app-ink]">{payment.project.name}</p>
                      <p className="mt-1 text-sm text-[--app-copy]">
                        {payment.phase.orderIndex}. {payment.phase.title}
                      </p>
                    </div>
                    <div>
                      <p className="text-sm font-semibold text-[--app-ink]">{payment.concept}</p>
                      <p className="mt-1 text-sm text-[--app-copy]">
                        {formatMoney(payment.amountCents, payment.currency)}
                      </p>
                    </div>
                  </div>

                  <div className="flex min-w-[280px] flex-col gap-3 xl:items-end">
                    <span className={`inline-flex rounded-full border px-3 py-1 text-[11px] font-semibold uppercase tracking-[0.18em] ${getToneClasses(uiState.tone)}`}>
                      {uiState.label}
                    </span>
                    <p className="max-w-[320px] text-sm text-[--app-copy] xl:text-right">{uiState.detail}</p>
                    <p className="text-sm text-[--app-copy]">
                      {payment.paidAt ? `Pagado: ${formatDate(payment.paidAt)}` : payment.dueAt ? `Vence: ${formatDate(payment.dueAt)}` : `Creado: ${formatDate(payment.createdAt)}`}
                    </p>
                    {payment.checkoutUrl ? (
                      <Link className="app-link text-sm font-medium" href={payment.checkoutUrl} target="_blank">
                        Abrir checkout
                      </Link>
                    ) : null}
                    {uiState.isActionable ? (
                      <ResendPaymentForm action={resendPaymentAction} paymentId={payment.id} />
                    ) : null}
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </AppSection>
    </div>
  );
}
