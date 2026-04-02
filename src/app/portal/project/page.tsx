import { PaymentStatus } from "@prisma/client";

import {
  acceptProjectPhaseAction,
  rejectProjectPhaseAction,
  startProjectPhaseCheckoutAction
} from "@/lib/actions/project-workflow";
import { PortalEmptyState } from "@/components/portal/portal-empty-state";
import { PortalPhaseAcceptanceForm } from "@/components/portal/portal-phase-acceptance-form";
import { PortalPhaseRejectionForm } from "@/components/portal/portal-phase-rejection-form";
import { AppPageHeader, AppSection, AppStat } from "@/components/ui/workspace";
import { Button } from "@/components/ui/button";
import { getPortalProject } from "@/lib/portal/queries";
import { buildSimpleLifecycle } from "@/lib/projects/lifecycle";
import { getLatestPhaseProposalFeedback } from "@/lib/projects/proposal-feedback";
import { getPhaseProposalSections, hasDetailedPhaseProposal } from "@/lib/projects/proposal-definition";
import { formatDate } from "@/lib/utils";

export const dynamic = "force-dynamic";

function formatMoney(amountCents: number, currency: string) {
  return new Intl.NumberFormat("es-ES", {
    style: "currency",
    currency
  }).format(amountCents / 100);
}

function getCurrentPhase(project: NonNullable<Awaited<ReturnType<typeof getPortalProject>>>) {
  const lifecycle = buildSimpleLifecycle(project);
  const currentPhaseNumber = lifecycle.currentPhase;

  return {
    lifecycle,
    phase:
      project.phases.find((phase) => phase.orderIndex === currentPhaseNumber) ??
      project.phases[0] ??
      null
  };
}

export default async function PortalProjectPage({
  searchParams
}: {
  searchParams?: Promise<Record<string, string | string[] | undefined>>;
}) {
  const resolvedSearchParams = searchParams ? await searchParams : {};
  const paymentParam = Array.isArray(resolvedSearchParams.payment)
    ? resolvedSearchParams.payment[0]
    : resolvedSearchParams.payment;
  const paymentMessages: Record<string, string> = {
    success: "Pago confirmado correctamente.",
    cancelled: "El pago se ha cancelado. Puedes reintentarlo cuando quieras.",
    failed: "No se pudo abrir el checkout. Intentalo de nuevo.",
    "invalid-phase": "La fase seleccionada no admite un nuevo pago en este momento.",
    "blocked-by-previous-phase": "No puedes pagar esta fase todavia.",
    "db-unavailable": "La facturacion no esta disponible temporalmente."
  };
  const project = await getPortalProject();

  if (!project) {
    return (
      <PortalEmptyState
        description="Todavia no hay un proyecto enlazado a esta cuenta."
        title="Proyecto no disponible"
      />
    );
  }

  const { lifecycle, phase } = getCurrentPhase(project);
  const lifecyclePhase = phase
    ? lifecycle.phases.find((item) => item.phase === phase.orderIndex)
    : null;
  const latestFeedback = phase ? getLatestPhaseProposalFeedback(project.updates, phase.id) : null;

  return (
    <div className="grid gap-4">
      <AppPageHeader
        eyebrow="Proyecto"
        description="Revisa la propuesta actual, confirma que estas de acuerdo y completa el pago cuando corresponda."
        title={project.name}
      />

      {paymentParam && paymentMessages[paymentParam] ? (
        <div className="app-panel rounded-[24px] px-5 py-4 text-sm text-[--app-ink]">
          {paymentMessages[paymentParam]}
        </div>
      ) : null}

      <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-4">
        <AppStat label="Fase actual" value={lifecycle.currentPhaseLabel} />
        <AppStat label="Estado general" value={lifecycle.overallStatus} />
        <AppStat label="Total contratado" value={formatMoney(project.totalPriceCents, project.currency)} />
        <AppStat label="Fases totales" value={String(project.phases.length)} />
      </div>

      <div className="grid gap-4 xl:grid-cols-[minmax(0,1.15fr)_minmax(320px,0.85fr)]">
        <AppSection
          description="Solo necesitas revisar la propuesta de la fase actual, aceptarla y pagarla."
          eyebrow="Fase actual"
          title={phase?.title ?? "Pendiente"}
        >
          {phase && lifecyclePhase ? (
            <div className="grid gap-4 lg:grid-cols-[minmax(0,1fr)_320px]">
              <div className="app-subtle-panel rounded-[24px] p-5">
                <p className="app-eyebrow">{lifecyclePhase.name}</p>
                <h3 className="mt-2 text-xl font-semibold text-[--app-ink]">{phase.title}</h3>
                <p className="app-copy mt-2 text-sm">{phase.description}</p>
                <div className="mt-4 grid gap-3 text-sm text-[--app-copy]">
                  <p><span className="font-semibold text-[--app-ink]">Importe:</span> {formatMoney(phase.amountCents, project.currency)}</p>
                  <p><span className="font-semibold text-[--app-ink]">Porcentaje:</span> {phase.percentage}%</p>
                  <p><span className="font-semibold text-[--app-ink]">Propuesta:</span> {lifecyclePhase.proposalStatus}</p>
                  <p><span className="font-semibold text-[--app-ink]">Pago:</span> {lifecyclePhase.paymentStatus}</p>
                  <p><span className="font-semibold text-[--app-ink]">Estado de fase:</span> {lifecyclePhase.phaseStatus}</p>
                  <p><span className="font-semibold text-[--app-ink]">Aceptada:</span> {phase.clientAcceptedAt ? formatDate(phase.clientAcceptedAt) : "Pendiente"}</p>
                </div>

                {hasDetailedPhaseProposal(phase) ? (
                  <details className="mt-5 rounded-[22px] border border-[--app-line] bg-white px-4 py-4">
                    <summary className="cursor-pointer list-none text-sm font-semibold text-[--app-ink]">
                      Ver detalle de la propuesta
                    </summary>
                    <p className="mt-3 text-sm text-[--app-copy]">
                      Revisa esta definicion antes de aceptar la Fase 1.
                    </p>
                    <div className="mt-4 grid gap-3">
                      {getPhaseProposalSections(phase.proposalDefinition).map((section) => (
                        <section className="rounded-[18px] border border-[--app-line] bg-[#f8fbfd] px-4 py-4" key={section.key}>
                          <p className="text-xs uppercase tracking-[0.18em] text-[#6f8396]">{section.title}</p>
                          <p className="mt-2 whitespace-pre-wrap text-sm leading-7 text-[--app-copy]">{section.content}</p>
                        </section>
                      ))}
                    </div>
                  </details>
                ) : null}
              </div>

              <div className="app-subtle-panel rounded-[24px] p-5">
                <p className="app-eyebrow">Accion cliente</p>
                {lifecyclePhase.phaseStatus === "locked" ? (
                  <p className="mt-3 text-sm text-[--app-copy]">
                    Esta fase sigue bloqueada hasta que termine la anterior.
                  </p>
                ) : null}

                {lifecyclePhase.proposalStatus === "sent" ? (
                  <div className="mt-4 space-y-4">
                    <p className="text-sm text-[--app-copy]">
                      {phase.orderIndex === 1 && hasDetailedPhaseProposal(phase)
                        ? 'Abre "Ver detalle de la propuesta", revisa la definicion y luego confirma que estas de acuerdo.'
                        : 'Revisa la propuesta y confirma: "He revisado la propuesta y estoy de acuerdo".'}
                    </p>
                    {latestFeedback ? (
                      <div className="rounded-[20px] border border-amber-200 bg-amber-50 px-4 py-4 text-sm text-amber-800">
                        <p className="font-semibold">Ultimo feedback enviado</p>
                        <p className="mt-2 whitespace-pre-wrap">{latestFeedback.feedback}</p>
                      </div>
                    ) : null}
                    <PortalPhaseAcceptanceForm action={acceptProjectPhaseAction} phaseId={phase.id} />
                    <div className="rounded-[22px] border border-[--app-line] bg-white px-4 py-4">
                      <p className="text-sm font-semibold text-[--app-ink]">¿Necesitas cambios?</p>
                      <p className="mt-2 text-sm text-[--app-copy]">
                        Si la propuesta no esta lista para aceptar, puedes rechazarla y pedir ajustes concretos.
                      </p>
                      <div className="mt-4">
                        <PortalPhaseRejectionForm action={rejectProjectPhaseAction} phaseId={phase.id} />
                      </div>
                    </div>
                  </div>
                ) : null}

                {lifecyclePhase.proposalStatus === "accepted" && phase.paymentStatus !== PaymentStatus.PAID ? (
                  <div className="mt-4 space-y-4">
                    <p className="text-sm text-[--app-copy]">
                      La propuesta ya esta aceptada. Ahora puedes proceder al pago.
                    </p>
                    <form action={startProjectPhaseCheckoutAction}>
                      <input name="phaseId" type="hidden" value={phase.id} />
                      <Button type="submit">Pagar ahora</Button>
                    </form>
                  </div>
                ) : null}

                {phase.paymentStatus === PaymentStatus.PAID ? (
                  <div className="mt-4 rounded-[20px] border border-emerald-200 bg-emerald-50 px-4 py-4 text-sm text-emerald-700">
                    Pago confirmado. La fase se activara automaticamente si ya estaba aceptada.
                  </div>
                ) : null}

                {lifecyclePhase.proposalStatus === "not_sent" ? (
                  <p className="mt-4 text-sm text-[--app-copy]">
                    La propuesta todavia no ha sido enviada por administracion.
                  </p>
                ) : null}
              </div>
            </div>
          ) : null}
        </AppSection>

        <AppSection
          description="El proyecto siempre tiene solo estas 3 fases."
          eyebrow="Plan"
          title="Fases"
        >
          <div className="grid gap-3">
            {project.phases.map((phase) => {
              const item = lifecycle.phases.find((entry) => entry.phase === phase.orderIndex);

              return (
                <article className="app-subtle-panel rounded-[22px] p-4" key={phase.id}>
                  <div className="flex flex-wrap items-start justify-between gap-3">
                    <div>
                      <p className="app-eyebrow">Fase {phase.orderIndex}</p>
                      <h3 className="mt-2 text-lg font-semibold text-[--app-ink]">{phase.title}</h3>
                      <p className="mt-1 text-sm text-[--app-copy]">
                        {phase.percentage}% · {formatMoney(phase.amountCents, project.currency)}
                      </p>
                    </div>
                  </div>
                  <div className="mt-3 grid gap-2 text-sm text-[--app-copy]">
                    <p><span className="font-semibold text-[--app-ink]">Propuesta:</span> {item?.proposalStatus ?? "not_sent"}</p>
                    <p><span className="font-semibold text-[--app-ink]">Pago:</span> {item?.paymentStatus ?? "pending"}</p>
                    <p><span className="font-semibold text-[--app-ink]">Estado:</span> {item?.phaseStatus ?? "locked"}</p>
                    {phase.orderIndex === 1 && hasDetailedPhaseProposal(phase) ? (
                      <p><span className="font-semibold text-[--app-ink]">Detalle:</span> Disponible</p>
                    ) : null}
                  </div>
                </article>
              );
            })}
          </div>
        </AppSection>
      </div>
    </div>
  );
}
