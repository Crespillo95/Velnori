import Link from "next/link";

import { PortalEmptyState } from "@/components/portal/portal-empty-state";
import { AppPageHeader, AppSection, AppStat } from "@/components/ui/workspace";
import { Button } from "@/components/ui/button";
import { buildBillingSnapshot } from "@/lib/portal/billing";
import { getPortalBilling } from "@/lib/portal/queries";
import { getPaymentPhaseKeyMeta } from "@/lib/projects/constants";
import { getPaymentUiState } from "@/lib/payments/state";
import { formatDate } from "@/lib/utils";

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

export const dynamic = "force-dynamic";

export default async function PortalBillingPage() {
  const billing = await getPortalBilling();
  const snapshot = buildBillingSnapshot(billing.subscription, billing.invoices);
  const paymentTimeline = billing.project?.paymentTimeline ?? [];
  const actionablePayments = paymentTimeline.filter((payment) =>
    getPaymentUiState({
      status: payment.status,
      dueAt: payment.dueAt,
      checkoutExpiresAt: payment.checkoutExpiresAt,
      paidAt: payment.paidAt
    }).isActionable
  );

  return (
    <div className="grid gap-4">
      <AppPageHeader
        aside={
          snapshot.manageUrl ? (
            <Button href={snapshot.manageUrl} variant="light">
              Gestionar facturación
            </Button>
          ) : null
        }
        eyebrow="Facturación"
        description="Esta pantalla muestra qué pagos existen, cuáles requieren acción y el estado real conciliado con Stripe."
        title="Pagos y facturas"
      />

      <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-4">
        <AppStat label="Pagos registrados" value={paymentTimeline.length} />
        <AppStat label="Pendientes de acción" value={actionablePayments.length} />
        <AppStat label="Facturas" value={billing.invoices.length} />
        <AppStat label="Plan" value={snapshot.subscription?.planName ?? "Sin plan activo"} />
      </div>

      {billing.project ? (
        <AppSection
          description="Cada fase muestra el importe, el estado y la acción disponible sin obligarte a interpretar términos técnicos."
          eyebrow="Proyecto"
          title={`Pagos de ${billing.project.name}`}
        >
          <div className="grid gap-3">
            {billing.project.phases.map((phase) => {
              const latestPayment = phase.latestPayment;
              const uiState = getPaymentUiState({
                status: latestPayment?.status ?? phase.paymentStatus,
                dueAt: latestPayment?.dueAt ?? null,
                checkoutExpiresAt: latestPayment?.checkoutExpiresAt ?? null,
                paidAt: latestPayment?.paidAt ?? null
              });

              return (
                <article className="app-subtle-panel rounded-[24px] p-5" key={phase.id}>
                  <div className="flex flex-col gap-4 lg:flex-row lg:items-start lg:justify-between">
                    <div className="max-w-2xl">
                      <p className="app-eyebrow">Fase {phase.orderIndex}</p>
                      <h3 className="mt-2 text-lg font-semibold text-[--app-ink]">{phase.title}</h3>
                      <p className="mt-2 text-sm text-[--app-copy]">{phase.description}</p>
                      <p className="mt-3 text-sm text-[--app-copy]">
                        {getPaymentPhaseKeyMeta(phase.paymentPhaseKey).label}
                      </p>
                    </div>

                    <div className="grid gap-3 sm:min-w-[260px]">
                      <p className="text-xl font-semibold text-[--app-ink]">
                        {formatMoney(phase.amountCents, billing.project?.currency ?? "EUR")}
                      </p>
                      <span className={`inline-flex w-fit rounded-full border px-3 py-1 text-[11px] font-semibold uppercase tracking-[0.18em] ${getToneClasses(uiState.tone)}`}>
                        {uiState.label}
                      </span>
                      <p className="text-sm text-[--app-copy]">{uiState.detail}</p>
                      {latestPayment?.checkoutUrl && uiState.isActionable ? (
                        <Button href={latestPayment.checkoutUrl}>Pagar ahora</Button>
                      ) : null}
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        </AppSection>
      ) : null}

      <AppSection
        description="Historial completo de cobros para revisar qué se ha pagado, qué está pendiente y qué enlaces siguen activos."
        eyebrow="Historial"
        title="Cronología de pagos"
      >
        {paymentTimeline.length === 0 ? (
          <PortalEmptyState
            description="Cuando administración genere un cobro para tu proyecto aparecerá aquí con su estado y su enlace de pago."
            title="Todavía no hay pagos registrados"
          />
        ) : (
          <div className="grid gap-3">
            {paymentTimeline.map((payment) => {
              const uiState = getPaymentUiState({
                status: payment.status,
                dueAt: payment.dueAt,
                checkoutExpiresAt: payment.checkoutExpiresAt,
                paidAt: payment.paidAt
              });

              return (
                <article className="app-subtle-panel rounded-[22px] p-4" key={payment.id}>
                  <div className="flex flex-col gap-4 lg:flex-row lg:items-start lg:justify-between">
                    <div>
                      <p className="text-sm font-semibold text-[--app-ink]">{payment.concept}</p>
                      <p className="mt-1 text-sm text-[--app-copy]">
                        {getPaymentPhaseKeyMeta(payment.paymentPhaseKey).label}
                      </p>
                    </div>
                    <div className="grid gap-2 text-sm text-[--app-copy] lg:text-right">
                      <p className="font-semibold text-[--app-ink]">
                        {formatMoney(payment.amountCents, payment.currency)}
                      </p>
                      <p>{payment.paidAt ? `Pagado el ${formatDate(payment.paidAt)}` : `Creado el ${formatDate(payment.createdAt)}`}</p>
                      <span className={`inline-flex w-fit rounded-full border px-3 py-1 text-[11px] font-semibold uppercase tracking-[0.18em] ${getToneClasses(uiState.tone)} lg:ml-auto`}>
                        {uiState.label}
                      </span>
                    </div>
                  </div>
                  {payment.checkoutUrl ? (
                    <div className="mt-4">
                      <Link className="app-link text-sm font-medium" href={payment.checkoutUrl}>
                        {uiState.isActionable ? "Abrir pago" : "Abrir detalle"}
                      </Link>
                    </div>
                  ) : null}
                </article>
              );
            })}
          </div>
        )}
      </AppSection>
    </div>
  );
}
