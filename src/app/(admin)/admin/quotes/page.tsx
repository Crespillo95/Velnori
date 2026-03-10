import { AdminShell } from "@/components/admin/admin-shell";
import { DataTable } from "@/components/admin/data-table";
import { getAdminCollections } from "@/lib/data/queries";
import { formatDate } from "@/lib/utils";

export default async function AdminQuotesPage() {
  const { quotes } = await getAdminCollections();

  return (
    <AdminShell title="Presupuestos" description="Solicitudes detalladas con contexto del proyecto, rango y materiales adjuntos.">
      <DataTable
        columns={["Fecha", "Nombre", "Proyecto", "Servicio", "Estado"]}
        rows={quotes.map((quote) => [
          formatDate(quote.createdAt),
          quote.name,
          quote.projectType,
          quote.service?.name ?? "-",
          String(quote.status)
        ])}
        title="Solicitudes de presupuesto"
      />
    </AdminShell>
  );
}
