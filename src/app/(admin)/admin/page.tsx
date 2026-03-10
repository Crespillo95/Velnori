import { AdminShell } from "@/components/admin/admin-shell";
import { DataTable } from "@/components/admin/data-table";
import { MetricCard } from "@/components/admin/metric-card";
import { getAdminDashboardData } from "@/lib/data/queries";
import { formatDate } from "@/lib/utils";

export default async function AdminDashboardPage() {
  const { metrics, recentLogs } = await getAdminDashboardData();

  return (
    <AdminShell
      title="Dashboard"
      description="Resumen operativo del estudio: catálogo, leads, presupuestos, reuniones y actividad reciente."
    >
      <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
        {metrics.map((metric) => (
          <MetricCard key={metric.label} label={metric.label} value={metric.value} />
        ))}
      </div>
      <DataTable
        columns={["Fecha", "Acción", "Entidad", "Actor", "Descripción"]}
        rows={recentLogs.map((log) => [
          formatDate(log.createdAt),
          log.action,
          log.entityType,
          log.actor?.name ?? "Sistema",
          log.description
        ])}
        title="Actividad reciente"
      />
    </AdminShell>
  );
}
