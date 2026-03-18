import Link from "next/link";

import { PortalEmptyState } from "@/components/portal/portal-empty-state";
import { getInvoiceStatusMeta, getSubscriptionStatusMeta } from "@/lib/portal/constants";
import { buildBillingSnapshot } from "@/lib/portal/billing";
import { getPortalBilling } from "@/lib/portal/queries";
import { isSafeHttpUrl } from "@/lib/security/url";
import { formatDate } from "@/lib/utils";

function formatMoney(amountCents: number, currency: string) {
  return new Intl.NumberFormat("es-ES", {
    style: "currency",
    currency
  }).format(amountCents / 100);
}

export const dynamic = "force-dynamic";

export default async function PortalBillingPage() {
  const billing = await getPortalBilling();
  const snapshot = buildBillingSnapshot(billing.subscription, billing.invoices);

  return (
    <div className="grid gap-6">
      <section className="glass-panel rounded-[34px] p-6 sm:p-8">
        <div className="flex flex-col gap-5 lg:flex-row lg:items-start lg:justify-between">
          <div>
            <p className="text-xs uppercase tracking-[0.28em] text-black/42">Facturacion</p>
            <h2 className="mt-3 font-display text-4xl leading-[0.94] tracking-[-0.04em] text-black">
              Suscripcion e historial de facturas
            </h2>
            <p className="mt-4 max-w-3xl text-sm leading-7 text-black/62">
              La estructura ya queda preparada para Stripe. Mientras no haya integracion activa,
              el portal usa los datos guardados en base de datos y un acceso de gestion manual.
            </p>
          </div>

          <Link
            className="inline-flex min-h-12 items-center justify-center rounded-full bg-[linear-gradient(135deg,#0f5f8e,#16a3bf)] px-5 text-sm font-medium text-white shadow-[0_20px_40px_rgba(2,8,17,0.18)] transition hover:-translate-y-0.5"
            href={snapshot.manageUrl ?? "/contact?intent=portal-billing"}
          >
            Gestionar facturacion
          </Link>
        </div>

        {snapshot.subscription ? (
          <div className="mt-8 grid gap-4 md:grid-cols-3">
            <div className="rounded-[24px] border border-black/8 bg-white/72 p-5">
              <p className="text-xs uppercase tracking-[0.22em] text-black/42">Plan</p>
              <p className="mt-3 text-xl font-semibold text-black">
                {snapshot.subscription.planName}
              </p>
              <p className="mt-2 text-sm text-black/58">
                {snapshot.subscription.billingInterval ?? "Intervalo no definido"}
              </p>
            </div>
            <div className="rounded-[24px] border border-black/8 bg-white/72 p-5">
              <p className="text-xs uppercase tracking-[0.22em] text-black/42">Estado</p>
              <span
                className={`mt-3 inline-flex rounded-full border px-3 py-1 text-[11px] font-semibold uppercase tracking-[0.22em] ${getSubscriptionStatusMeta(snapshot.subscription.status).className}`}
              >
                {getSubscriptionStatusMeta(snapshot.subscription.status).label}
              </span>
              <p className="mt-3 text-sm text-black/58">
                Fuente: {snapshot.source === "stored" ? "datos guardados" : "mock tipado"}
              </p>
            </div>
            <div className="rounded-[24px] border border-black/8 bg-white/72 p-5">
              <p className="text-xs uppercase tracking-[0.22em] text-black/42">Proximo cobro</p>
              <p className="mt-3 text-xl font-semibold text-black">
                {snapshot.subscription.nextBillingDate
                  ? formatDate(snapshot.subscription.nextBillingDate)
                  : "No disponible"}
              </p>
              <p className="mt-2 text-sm text-black/58">
                {snapshot.subscription.stripeCustomerId
                  ? "Cliente Stripe enlazado."
                  : "Sin customer Stripe enlazado todavia."}
              </p>
            </div>
          </div>
        ) : (
          <div className="mt-8">
            <PortalEmptyState
              description="Todavia no hay una suscripcion registrada para esta cuenta. La pagina ya soporta mostrarla en cuanto exista."
              title="Sin suscripcion activa"
            />
          </div>
        )}
      </section>

      <section className="glass-panel rounded-[34px] p-6 sm:p-8">
        <div className="flex items-center justify-between gap-4">
          <div>
            <p className="text-xs uppercase tracking-[0.28em] text-black/42">Facturas</p>
            <h3 className="mt-3 font-display text-3xl text-black">Historial</h3>
          </div>
          <p className="text-sm text-black/54">{snapshot.invoices.length} registradas</p>
        </div>

        {snapshot.invoices.length === 0 ? (
          <div className="mt-6">
            <PortalEmptyState
              description="Cuando emitamos facturas para esta cuenta apareceran aqui con su estado y enlaces de descarga."
              title="Sin facturas disponibles"
            />
          </div>
        ) : (
          <div className="mt-6 overflow-hidden rounded-[26px] border border-black/8 bg-white/72">
            <div className="hidden grid-cols-[1.1fr_0.8fr_0.7fr_0.9fr_0.9fr] gap-4 border-b border-black/8 px-5 py-4 text-xs uppercase tracking-[0.22em] text-black/42 md:grid">
              <span>Factura</span>
              <span>Fecha</span>
              <span>Importe</span>
              <span>Estado</span>
              <span>Acciones</span>
            </div>

            <div className="divide-y divide-black/8">
              {snapshot.invoices.map((invoice) => {
                const statusMeta = getInvoiceStatusMeta(invoice.status);

                return (
                  <div
                    className="grid gap-4 px-5 py-4 md:grid-cols-[1.1fr_0.8fr_0.7fr_0.9fr_0.9fr] md:items-center"
                    key={invoice.id}
                  >
                    <div>
                      <p className="text-sm font-semibold text-black">{invoice.invoiceNumber}</p>
                      <p className="mt-1 text-sm text-black/55">
                        {invoice.dueAt ? `Vence ${formatDate(invoice.dueAt)}` : "Sin vencimiento"}
                      </p>
                    </div>
                    <p className="text-sm text-black/62">{formatDate(invoice.issuedAt)}</p>
                    <p className="text-sm font-medium text-black">
                      {formatMoney(invoice.amountCents, invoice.currency)}
                    </p>
                    <span
                      className={`inline-flex w-fit rounded-full border px-3 py-1 text-[11px] font-semibold uppercase tracking-[0.22em] ${statusMeta.className}`}
                    >
                      {statusMeta.label}
                    </span>
                    <div className="flex flex-wrap gap-3">
                      {invoice.invoicePdfUrl && isSafeHttpUrl(invoice.invoicePdfUrl) ? (
                        <Link className="text-sm font-medium text-[#0f5f8e]" href={invoice.invoicePdfUrl}>
                          PDF
                        </Link>
                      ) : null}
                      {invoice.hostedInvoiceUrl && isSafeHttpUrl(invoice.hostedInvoiceUrl) ? (
                        <Link
                          className="text-sm font-medium text-[#0f5f8e]"
                          href={invoice.hostedInvoiceUrl}
                        >
                          Ver online
                        </Link>
                      ) : null}
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        )}
      </section>
    </div>
  );
}
