import { AdminShell } from "@/components/admin/admin-shell";
import { DataTable } from "@/components/admin/data-table";
import { StatusPanel } from "@/components/admin/status-panel";
import { getAdminCollections } from "@/lib/data/queries";
import { formatDate } from "@/lib/utils";

export default async function AdminLeadsPage() {
  const { leads } = await getAdminCollections();

  return (
    <AdminShell title="Leads" description="Vista consolidada de contactos captados desde mensajes, presupuestos y reuniones.">
      <StatusPanel
        title="Flujo de trabajo"
        description="Cada lead registra actividad reciente y puede conectarse con mensajes, presupuestos, reuniones y archivos."
      />
      <DataTable
        columns={["Nombre", "Email", "Empresa", "Estado", "Alta"]}
        rows={leads.map((lead) => [
          lead.fullName,
          lead.email,
          lead.company ?? "-",
          String(lead.status),
          formatDate(lead.createdAt)
        ])}
        title="Leads captados"
      />
    </AdminShell>
  );
}
