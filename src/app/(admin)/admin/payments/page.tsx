import { AdminPaymentsPanel } from "@/components/admin/admin-payments-panel";
import { AdminShell } from "@/components/admin/admin-shell";
import { createProjectPaymentAction, resendProjectPaymentLinkAction } from "@/lib/actions/payments";
import { getAdminPaymentsWorkspace } from "@/lib/payments/queries";

export const dynamic = "force-dynamic";

export default async function AdminPaymentsPage() {
  const workspace = await getAdminPaymentsWorkspace();

  return (
    <AdminShell
      description="Control centralizado de cobros por fase con Stripe, reenvío de enlaces y trazabilidad para cliente y administración."
      title="Pagos"
    >
      <AdminPaymentsPanel
        createPaymentAction={createProjectPaymentAction}
        resendPaymentAction={resendProjectPaymentLinkAction}
        workspace={workspace}
      />
    </AdminShell>
  );
}
