import { notFound, redirect } from "next/navigation";
import { PaymentProvider } from "@prisma/client";

import {
  cancelMockProjectPaymentAction,
  confirmMockProjectPaymentAction
} from "@/lib/actions/project-workflow";
import { requireUserSession } from "@/lib/auth/user-session";
import { Button } from "@/components/ui/button";
import { getPaymentStatusMeta } from "@/lib/projects/constants";
import { getPortalPaymentDetail } from "@/lib/payments/queries";
import { formatDate } from "@/lib/utils";

export const dynamic = "force-dynamic";

function formatMoney(amountCents: number, currency: string) {
  return new Intl.NumberFormat("es-ES", {
    style: "currency",
    currency
  }).format(amountCents / 100);
}

export default async function PortalBillingPaymentPage({
  params
}: {
  params: Promise<{ paymentId: string }>;
}) {
  const session = await requireUserSession();
  const { paymentId } = await params;

  const payment = await getPortalPaymentDetail(paymentId, session.user.id);

  if (!payment) {
    notFound();
  }

  if (payment.provider === PaymentProvider.STRIPE && payment.checkoutUrl) {
    redirect(payment.checkoutUrl);
  }

  const statusMeta = getPaymentStatusMeta(payment.status);

  return (
    <div className="grid gap-6">
      <section className="glass-panel portal-panel rounded-[34px] p-6 sm:p-8">
        <p className="portal-muted text-xs uppercase tracking-[0.28em]">Pago de prueba</p>
        <h2 className="portal-heading mt-3 font-display text-4xl leading-[0.94] tracking-[-0.04em]">
          Confirmacion segura del hito
        </h2>
        <p className="portal-copy mt-4 max-w-3xl text-sm leading-7">
          No hay credenciales Stripe activas en este entorno. Este checkout tipado mantiene el flujo
          completo de aceptacion, persistencia de pago y desbloqueo del seguimiento.
        </p>

        <div className="mt-8 grid gap-4 md:grid-cols-2">
          <div className="portal-card rounded-[24px] p-5">
            <p className="portal-muted text-xs uppercase tracking-[0.22em]">Proyecto</p>
            <p className="portal-heading mt-3 text-lg font-semibold">{payment.project.name}</p>
          </div>
          <div className="portal-card rounded-[24px] p-5">
            <p className="portal-muted text-xs uppercase tracking-[0.22em]">Fase</p>
            <p className="portal-heading mt-3 text-lg font-semibold">{payment.phase.title}</p>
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
            <p className="portal-muted text-xs uppercase tracking-[0.22em]">Estado</p>
            <span className={`mt-3 inline-flex rounded-full border px-3 py-1 text-[11px] font-semibold uppercase tracking-[0.22em] ${statusMeta.badgeClassName}`}>
              {statusMeta.label}
            </span>
          </div>
          <div className="portal-card rounded-[24px] p-5">
            <p className="portal-muted text-xs uppercase tracking-[0.22em]">Vencimiento</p>
            <p className="portal-heading mt-3 text-lg font-semibold">
              {payment.dueAt ? formatDate(payment.dueAt) : "Sin fecha limite"}
            </p>
          </div>
        </div>

        <div className="mt-8 flex flex-wrap gap-4">
          <form action={confirmMockProjectPaymentAction}>
            <input name="paymentId" type="hidden" value={payment.id} />
            <Button type="submit">Confirmar pago de prueba</Button>
          </form>
          <form action={cancelMockProjectPaymentAction}>
            <input name="paymentId" type="hidden" value={payment.id} />
            <Button type="submit" variant="light">Cancelar</Button>
          </form>
        </div>
      </section>
    </div>
  );
}
