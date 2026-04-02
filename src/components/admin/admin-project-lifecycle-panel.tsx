"use client";

import { useActionState, useEffect } from "react";
import { useFormStatus } from "react-dom";
import { useRouter } from "next/navigation";

import { FormMessage } from "@/components/auth/form-message";
import { Button } from "@/components/ui/button";
import { idlePortalActionState, type PortalActionState } from "@/lib/portal/action-state";
import type { AdminClientProject } from "@/lib/portal/types";
import { buildSimpleLifecycle } from "@/lib/projects/lifecycle";
import { getLatestPhaseProposalFeedback } from "@/lib/projects/proposal-feedback";
import { getPhaseProposalSections } from "@/lib/projects/proposal-definition";
import { Textarea } from "@/components/ui/textarea";
import { cn, formatDate } from "@/lib/utils";

function formatMoney(amountCents: number, currency: string) {
  return new Intl.NumberFormat("es-ES", { style: "currency", currency }).format(amountCents / 100);
}

function PendingActionButton({
  idleLabel,
  pendingLabel,
  variant = "primary",
  disabled = false
}: {
  idleLabel: string;
  pendingLabel: string;
  variant?: "primary" | "light";
  disabled?: boolean;
}) {
  const { pending } = useFormStatus();

  return (
    <Button disabled={disabled || pending} type="submit" variant={variant}>
      {pending ? pendingLabel : idleLabel}
    </Button>
  );
}

function getProposalStatusMeta(status: "not_sent" | "sent" | "accepted") {
  switch (status) {
    case "accepted":
      return "border-emerald-200 bg-emerald-50 text-emerald-700";
    case "sent":
      return "border-sky-200 bg-sky-50 text-sky-700";
    default:
      return "border-slate-200 bg-slate-100 text-slate-700";
  }
}

function getProposalStatusLabel(status: "not_sent" | "sent" | "accepted") {
  switch (status) {
    case "accepted":
      return "accepted";
    case "sent":
      return "sent";
    default:
      return "not_sent";
  }
}

function getPhaseStatusMeta(status: ReturnType<typeof buildSimpleLifecycle>["phases"][number]["phaseStatus"]) {
  switch (status) {
    case "completed":
      return { label: "completed", className: "border-emerald-200 bg-emerald-50 text-emerald-700" };
    case "active":
      return { label: "active", className: "border-cyan-200 bg-cyan-50 text-cyan-700" };
    case "ready":
      return { label: "ready", className: "border-sky-200 bg-sky-50 text-sky-700" };
    default:
      return { label: "locked", className: "border-slate-200 bg-slate-100 text-slate-700" };
  }
}

function ProjectLifecyclePhaseCard({
  projectId,
  currency,
  phase,
  projectPhase,
  projectUpdates,
  isCurrent,
  savePhaseDefinitionAction,
  sendPhaseProposalAction,
  confirmPaymentAction
}: {
  projectId: string;
  currency: string;
  phase: ReturnType<typeof buildSimpleLifecycle>["phases"][number];
  projectPhase: AdminClientProject["phases"][number];
  projectUpdates: AdminClientProject["updates"];
  isCurrent: boolean;
  savePhaseDefinitionAction: (state: PortalActionState, formData: FormData) => Promise<PortalActionState>;
  sendPhaseProposalAction: (state: PortalActionState, formData: FormData) => Promise<PortalActionState>;
  confirmPaymentAction: (state: PortalActionState, formData: FormData) => Promise<PortalActionState>;
}) {
  const router = useRouter();
  const [definitionState, definitionFormAction] = useActionState(
    savePhaseDefinitionAction,
    idlePortalActionState
  );
  const [proposalState, proposalFormAction] = useActionState(
    sendPhaseProposalAction,
    idlePortalActionState
  );
  const [paymentState, paymentFormAction] = useActionState(
    confirmPaymentAction,
    idlePortalActionState
  );
  const phaseStatusMeta = getPhaseStatusMeta(phase.phaseStatus);
  const latestFeedback = getLatestPhaseProposalFeedback(projectUpdates, projectPhase.id);

  useEffect(() => {
    if (
      definitionState.status === "success" ||
      proposalState.status === "success" ||
      paymentState.status === "success"
    ) {
      router.refresh();
    }
  }, [definitionState.status, paymentState.status, proposalState.status, router]);

  return (
    <article
      className={cn(
        "rounded-[28px] border bg-white p-5 shadow-[0_18px_40px_rgba(15,35,52,0.06)]",
        isCurrent
          ? "border-cyan-200 bg-[linear-gradient(180deg,#ffffff,#f5fcff)] p-6 shadow-[0_24px_70px_rgba(19,110,153,0.14)]"
          : "border-[--app-line]"
      )}
    >
      <div className="flex flex-wrap items-start justify-between gap-3">
        <div>
          <div className="flex flex-wrap items-center gap-2">
            <p className="text-xs uppercase tracking-[0.22em] text-[#6f8396]">{phase.name}</p>
            {isCurrent ? (
              <span className="inline-flex rounded-full border border-cyan-200 bg-cyan-50 px-3 py-1 text-[10px] font-semibold uppercase tracking-[0.18em] text-cyan-700">
                Fase actual
              </span>
            ) : null}
          </div>
          <h3 className="mt-2 text-xl font-semibold text-[#10263b]">{phase.title}</h3>
          <p className="mt-2 text-sm text-[#5b7084]">{phase.summary}</p>
          <p className="mt-3 text-sm font-medium text-[#10263b]">
            {phase.percentage}% · {formatMoney(phase.amountCents, currency)}
          </p>
        </div>
        <div className="flex flex-wrap gap-2">
          <span className={cn("inline-flex rounded-full border px-3 py-1 text-[11px] font-semibold uppercase tracking-[0.18em]", getProposalStatusMeta(phase.proposalStatus))}>
            {getProposalStatusLabel(phase.proposalStatus)}
          </span>
          <span
            className={cn(
              "inline-flex rounded-full border px-3 py-1 text-[11px] font-semibold uppercase tracking-[0.18em]",
              phase.paymentStatus === "paid"
                ? "border-emerald-200 bg-emerald-50 text-emerald-700"
                : "border-amber-200 bg-amber-50 text-amber-700"
            )}
          >
            {phase.paymentStatus}
          </span>
          <span
            className={cn(
              "inline-flex rounded-full border px-3 py-1 text-[11px] font-semibold uppercase tracking-[0.18em]",
              phaseStatusMeta.className
            )}
          >
            {phaseStatusMeta.label}
          </span>
        </div>
      </div>

      <div className="mt-5 flex flex-wrap gap-3">
        {phase.canSendProposal ? (
          <form action={proposalFormAction}>
            <input name="projectId" type="hidden" value={projectId} />
            <input name="phase" type="hidden" value={String(phase.phase)} />
            <PendingActionButton
              idleLabel={phase.proposalStatus === "sent" ? "Reenviar propuesta" : "Enviar propuesta"}
              pendingLabel={phase.proposalStatus === "sent" ? "Reenviando..." : "Enviando..."}
            />
          </form>
        ) : (
          <Button disabled variant="light">
            {phase.proposalStatus === "accepted"
              ? "Propuesta aceptada"
              : phase.proposalStatus === "sent"
                ? "Propuesta enviada"
                : "Envio bloqueado"}
          </Button>
        )}

        {phase.canConfirmPayment ? (
          <form action={paymentFormAction}>
            <input name="projectId" type="hidden" value={projectId} />
            <input name="phase" type="hidden" value={String(phase.phase)} />
            <PendingActionButton idleLabel="Confirmar pago" pendingLabel="Confirmando..." />
          </form>
        ) : (
          <Button disabled variant="light">
            {phase.paymentStatus === "paid" ? "Pago confirmado" : "Pago bloqueado"}
          </Button>
        )}
      </div>

      {latestFeedback ? (
        <div className="mt-5 rounded-[22px] border border-amber-200 bg-amber-50 px-4 py-4">
          <p className="text-xs uppercase tracking-[0.18em] text-amber-800">Feedback del cliente</p>
          <p className="mt-2 whitespace-pre-wrap text-sm text-amber-900">{latestFeedback.feedback}</p>
          <p className="mt-2 text-xs text-amber-700">
            {latestFeedback.rejectedAt ? `Recibido el ${formatDate(latestFeedback.rejectedAt)}` : "Pendiente"}
          </p>
        </div>
      ) : null}

      {projectPhase.orderIndex === 1 ? (
        <details
          className="mt-5 rounded-[24px] border border-[--app-line] bg-[#f7fbfe] p-4"
          open={isCurrent}
        >
          <summary className="cursor-pointer list-none text-sm font-semibold text-[#10263b]">
            Definicion del proyecto
          </summary>
          <p className="mt-2 text-sm text-[#5b7084]">
            Estructura ampliada de la propuesta para que el cliente revise exactamente que se va a construir antes de aceptar.
          </p>

          <form action={definitionFormAction} className="mt-4 grid gap-4">
            <input name="projectId" type="hidden" value={projectId} />
            <input name="phase" type="hidden" value="1" />

            <label className="grid gap-2">
              <span className="text-sm font-medium text-[#10263b]">Objetivo del proyecto</span>
              <Textarea defaultValue={projectPhase.proposalDefinition?.objective ?? ""} name="objective" rows={3} />
            </label>
            <label className="grid gap-2">
              <span className="text-sm font-medium text-[#10263b]">Alcance funcional</span>
              <Textarea defaultValue={projectPhase.proposalDefinition?.functionalScope ?? ""} name="functionalScope" rows={4} />
            </label>
            <label className="grid gap-2">
              <span className="text-sm font-medium text-[#10263b]">Alcance tecnico</span>
              <Textarea defaultValue={projectPhase.proposalDefinition?.technicalScope ?? ""} name="technicalScope" rows={4} />
            </label>
            <label className="grid gap-2">
              <span className="text-sm font-medium text-[#10263b]">Estructura inicial / roadmap</span>
              <Textarea defaultValue={projectPhase.proposalDefinition?.roadmap ?? ""} name="roadmap" rows={4} />
            </label>
            <label className="grid gap-2">
              <span className="text-sm font-medium text-[#10263b]">Entregables de esta fase</span>
              <Textarea defaultValue={projectPhase.proposalDefinition?.deliverables ?? ""} name="deliverables" rows={4} />
            </label>
            <label className="grid gap-2">
              <span className="text-sm font-medium text-[#10263b]">Exclusiones o no incluido</span>
              <Textarea defaultValue={projectPhase.proposalDefinition?.exclusions ?? ""} name="exclusions" rows={4} />
            </label>
            <label className="grid gap-2">
              <span className="text-sm font-medium text-[#10263b]">Observaciones</span>
              <Textarea defaultValue={projectPhase.proposalDefinition?.notes ?? ""} name="notes" rows={3} />
            </label>

            <div className="flex flex-wrap gap-3">
              <PendingActionButton idleLabel="Guardar definicion" pendingLabel="Guardando..." />
            </div>
            <FormMessage message={definitionState.message} status={definitionState.status} />
          </form>

          {getPhaseProposalSections(projectPhase.proposalDefinition).length > 0 ? (
            <div className="mt-5 grid gap-3">
              {getPhaseProposalSections(projectPhase.proposalDefinition).map((section) => (
                <div className="rounded-[18px] border border-white bg-white px-4 py-4" key={section.key}>
                  <p className="text-xs uppercase tracking-[0.18em] text-[#6f8396]">{section.title}</p>
                  <p className="mt-2 whitespace-pre-wrap text-sm text-[#40566a]">{section.content}</p>
                </div>
              ))}
            </div>
          ) : null}
        </details>
      ) : null}

      <div className="mt-4 space-y-3">
        <FormMessage message={proposalState.message} status={proposalState.status} />
        <FormMessage message={paymentState.message} status={paymentState.status} />
      </div>
    </article>
  );
}

export function AdminProjectLifecyclePanel({
  project,
  savePhaseDefinitionAction,
  sendPhaseProposalAction,
  confirmPaymentAction
}: {
  project: AdminClientProject;
  savePhaseDefinitionAction: (state: PortalActionState, formData: FormData) => Promise<PortalActionState>;
  sendPhaseProposalAction: (state: PortalActionState, formData: FormData) => Promise<PortalActionState>;
  confirmPaymentAction: (state: PortalActionState, formData: FormData) => Promise<PortalActionState>;
  activatePhaseAction?: (state: PortalActionState, formData: FormData) => Promise<PortalActionState>;
}) {
  const lifecycle = buildSimpleLifecycle(project);
  const orderedPhases = [
    ...lifecycle.phases.filter((phase) => phase.phase === lifecycle.currentPhase),
    ...lifecycle.phases.filter((phase) => phase.phase !== lifecycle.currentPhase)
  ];
  const currentPhase = orderedPhases[0] ?? null;
  const secondaryPhases = orderedPhases.slice(1);

  return (
    <div className="grid gap-5">
      <section className="rounded-[32px] border border-[#dbe6ef] bg-[linear-gradient(180deg,#ffffff,#f7fbfe)] p-6 shadow-[0_24px_60px_rgba(15,35,52,0.08)]">
        <div className="flex flex-wrap items-start justify-between gap-4">
          <div className="space-y-3">
            <p className="text-xs uppercase tracking-[0.24em] text-[#6f8396]">Resumen del proyecto</p>
            <h2 className="text-2xl font-semibold text-[#10263b]">{project.name}</h2>
            <p className="text-sm text-[#5b7084]">{project.serviceType}</p>
          </div>
          <div className="flex flex-wrap gap-3">
            {project.webPreviewUrl ? <Button href={project.webPreviewUrl}>Abrir portal</Button> : null}
          </div>
        </div>

        <div className="mt-6 grid gap-4 md:grid-cols-2 xl:grid-cols-5">
          <div>
            <p className="text-xs uppercase tracking-[0.18em] text-[#6f8396]">Presupuesto</p>
            <p className="mt-2 text-lg font-semibold text-[#10263b]">
              {formatMoney(project.totalPriceCents, project.currency)}
            </p>
          </div>
          <div>
            <p className="text-xs uppercase tracking-[0.18em] text-[#6f8396]">Fase actual</p>
            <p className="mt-2 text-lg font-semibold text-[#10263b]">{lifecycle.currentPhaseLabel}</p>
          </div>
          <div>
            <p className="text-xs uppercase tracking-[0.18em] text-[#6f8396]">Estado general</p>
            <p className="mt-2 text-lg font-semibold text-[#10263b]">{lifecycle.overallStatus}</p>
          </div>
          <div>
            <p className="text-xs uppercase tracking-[0.18em] text-[#6f8396]">Fases totales</p>
            <p className="mt-2 text-lg font-semibold text-[#10263b]">{lifecycle.phases.length}</p>
          </div>
          <div>
            <p className="text-xs uppercase tracking-[0.18em] text-[#6f8396]">Ultima actividad</p>
            <p className="mt-2 text-lg font-semibold text-[#10263b]">
              {project.lastUpdateAt ? formatDate(project.lastUpdateAt) : "Pendiente"}
            </p>
          </div>
        </div>
      </section>

      <section className="space-y-4">
        <div>
          <p className="text-xs uppercase tracking-[0.22em] text-[#6f8396]">Workflow</p>
          <h3 className="mt-2 text-2xl font-semibold text-[#10263b]">Solo 3 fases</h3>
          <p className="mt-2 text-sm text-[#5b7084]">
            Admin: enviar propuesta y confirmar pago. Cliente: revisar, aceptar y pagar. La activacion
            ocurre automaticamente cuando aceptacion y pago ya estan confirmados.
          </p>
        </div>

        {currentPhase ? (
          <div className="grid gap-4">
            <ProjectLifecyclePhaseCard
              confirmPaymentAction={confirmPaymentAction}
              currency={project.currency}
              isCurrent
              key={currentPhase.phase}
              phase={currentPhase}
              projectPhase={
                project.phases.find((item) => item.orderIndex === currentPhase.phase) ??
                project.phases[0]
              }
              projectId={project.id}
              projectUpdates={project.updates}
              savePhaseDefinitionAction={savePhaseDefinitionAction}
              sendPhaseProposalAction={sendPhaseProposalAction}
            />

            {secondaryPhases.length > 0 ? (
              <div className="grid gap-4 xl:grid-cols-2">
                {secondaryPhases.map((phase) => (
                  <ProjectLifecyclePhaseCard
                    confirmPaymentAction={confirmPaymentAction}
                    currency={project.currency}
                    isCurrent={false}
                    key={phase.phase}
                    phase={phase}
                    projectPhase={
                      project.phases.find((item) => item.orderIndex === phase.phase) ??
                      project.phases[0]
                    }
                    projectId={project.id}
                    projectUpdates={project.updates}
                    savePhaseDefinitionAction={savePhaseDefinitionAction}
                    sendPhaseProposalAction={sendPhaseProposalAction}
                  />
                ))}
              </div>
            ) : null}
          </div>
        ) : null}
      </section>
    </div>
  );
}
