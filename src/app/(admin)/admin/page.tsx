import { AdminShell } from "@/components/admin/admin-shell";
import { DataTable } from "@/components/admin/data-table";
import { MetricCard } from "@/components/admin/metric-card";
import { getAdminDashboardData } from "@/lib/data/queries";
import { formatDate } from "@/lib/utils";

export default async function AdminDashboardPage() {
  const { metrics, recentLogs, isDegraded } = await getAdminDashboardData();

  return (
    <AdminShell
      title="Dashboard"
      description="Resumen operativo del estudio: catálogo, leads, presupuestos, reuniones y actividad reciente."
    >
      {isDegraded ? (
        <div className="rounded-[24px] border border-amber-300/60 bg-amber-50 px-5 py-4 text-sm leading-7 text-amber-950">
          La base de datos no está disponible o ha fallado la consulta. El dashboard muestra estado vacío de forma deliberada para no maquillar métricas con datos demo.
        </div>
      ) : null}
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
          (
            typeof log.metadata === "object" &&
            log.metadata &&
            "actorName" in log.metadata &&
            typeof log.metadata.actorName === "string"
              ? log.metadata.actorName
              : log.actor?.name
          ) ?? "Sistema",
          log.description
        ])}
        title="Actividad reciente"
      />
    </AdminShell>
  );
}
