import Link from "next/link";

import { requireUserSession } from "@/lib/auth/user-session";
import { getPortalPaymentDetail } from "@/lib/payments/queries";
import { getPaymentStatusMeta } from "@/lib/projects/constants";

export const dynamic = "force-dynamic";

function formatMoney(amountCents: number, currency: string) {
  return new Intl.NumberFormat("es-ES", {
    style: "currency",
    currency
  }).format(amountCents / 100);
}

export default async function PortalBillingCancelledPage({
  searchParams
}: {
  searchParams: Promise<Record<string, string | string[] | undefined>>;
}) {
  const session = await requireUserSession();
  const params = await searchParams;
  const paymentId = Array.isArray(params.paymentId) ? params.paymentId[0] : params.paymentId;
  const payment = paymentId ? await getPortalPaymentDetail(paymentId, session.user.id) : null;

  return (
    <div className="grid gap-6">
      <section className="glass-panel portal-panel rounded-[34px] p-6 sm:p-8">
        <p className="portal-muted text-xs uppercase tracking-[0.28em]">Pago cancelado</p>
        <h2 className="portal-heading mt-3 font-display text-4xl leading-[0.94] tracking-[-0.04em]">
          El proceso de pago se ha cancelado
        </h2>
        <p className="portal-copy mt-4 max-w-3xl text-sm leading-7">
          No se ha confirmado ningún cargo. Puedes volver a intentarlo cuando quieras desde tu
          portal o solicitar a administración un nuevo enlace si el anterior caduca.
        </p>

        {payment ? (
          <div className="mt-8 grid gap-4 md:grid-cols-3">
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
              <span
                className={`mt-3 inline-flex rounded-full border px-3 py-1 text-[11px] font-semibold uppercase tracking-[0.22em] ${getPaymentStatusMeta(payment.status).badgeClassName}`}
              >
                {getPaymentStatusMeta(payment.status).label}
              </span>
            </div>
          </div>
        ) : null}

        <div className="mt-8 flex flex-wrap gap-3">
          <Link className="portal-action" href="/portal/project">
            Volver al proyecto
          </Link>
          <Link className="portal-action-subtle" href="/portal/billing">
            Revisar pagos
          </Link>
        </div>
      </section>
    </div>
  );
}
