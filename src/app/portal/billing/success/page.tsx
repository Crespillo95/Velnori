import Link from "next/link";

import { requireUserSession } from "@/lib/auth/user-session";
import { getPortalPaymentDetail } from "@/lib/payments/queries";
import { syncStripeCheckoutOnReturn } from "@/lib/payments/service";
import { getPaymentStatusMeta } from "@/lib/projects/constants";
import { formatDate } from "@/lib/utils";

export const dynamic = "force-dynamic";

function formatMoney(amountCents: number, currency: string) {
  return new Intl.NumberFormat("es-ES", {
    style: "currency",
    currency
  }).format(amountCents / 100);
}

export default async function PortalBillingSuccessPage({
  searchParams
}: {
  searchParams: Promise<Record<string, string | string[] | undefined>>;
}) {
  const session = await requireUserSession();
  const params = await searchParams;
  const paymentId = Array.isArray(params.paymentId) ? params.paymentId[0] : params.paymentId;
  const sessionId = Array.isArray(params.session_id) ? params.session_id[0] : params.session_id;

  if (paymentId && sessionId) {
    try {
      await syncStripeCheckoutOnReturn({
        clientId: session.user.id,
        paymentId,
        stripeSessionId: sessionId
      });
    } catch (error) {
      console.error("Stripe checkout return sync failed.", error);
    }
  }

  const payment = paymentId ? await getPortalPaymentDetail(paymentId, session.user.id) : null;

  return (
    <div className="grid gap-6">
      <section className="glass-panel portal-panel rounded-[34px] p-6 sm:p-8">
        <p className="portal-muted text-xs uppercase tracking-[0.28em]">Pago confirmado</p>
        <h2 className="portal-heading mt-3 font-display text-4xl leading-[0.94] tracking-[-0.04em]">
          El pago se ha registrado correctamente
        </h2>
        <p className="portal-copy mt-4 max-w-3xl text-sm leading-7">
          Hemos recibido la confirmación de Stripe. El estado operativo del proyecto se actualizará
          automáticamente en cuanto el backend termine de sincronizar el evento.
        </p>

        {payment ? (
          <div className="mt-8 grid gap-4 md:grid-cols-2 xl:grid-cols-4">
            <div className="portal-card rounded-[24px] p-5">
              <p className="portal-muted text-xs uppercase tracking-[0.22em]">Proyecto</p>
              <p className="portal-heading mt-3 text-lg font-semibold">{payment.project.name}</p>
            </div>
            <div className="portal-card rounded-[24px] p-5">
              <p className="portal-muted text-xs uppercase tracking-[0.22em]">Concepto</p>
              <p className="portal-heading mt-3 text-lg font-semibold">{payment.concept}</p>
            </div>
            <div className="portal-card rounded-[24px] p-5">
              <p className="portal-muted text-xs uppercase tracking-[0.22em]">Importe</p>
              <p className="portal-heading mt-3 text-lg font-semibold">
                {formatMoney(payment.amountCents, payment.currency)}
              </p>
            </div>
            <div className="portal-card rounded-[24px] p-5">
              <p className="portal-muted text-xs uppercase tracking-[0.22em]">Estado actual</p>
              <span
                className={`mt-3 inline-flex rounded-full border px-3 py-1 text-[11px] font-semibold uppercase tracking-[0.22em] ${getPaymentStatusMeta(payment.status).badgeClassName}`}
              >
                {getPaymentStatusMeta(payment.status).label}
              </span>
              <p className="mt-3 text-sm text-[#24415b]">
                {payment.paidAt ? `Pagado el ${formatDate(payment.paidAt)}` : "Sincronizando confirmación"}
              </p>
            </div>
          </div>
        ) : null}

        <div className="mt-8 flex flex-wrap gap-3">
          <Link className="portal-action" href="/portal/project">
            Volver al proyecto
          </Link>
          <Link className="portal-action-subtle" href="/portal/billing">
            Ver facturación
          </Link>
        </div>
      </section>
    </div>
  );
}
