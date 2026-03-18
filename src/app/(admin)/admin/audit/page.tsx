import { AdminShell } from "@/components/admin/admin-shell";
import { DataTable } from "@/components/admin/data-table";
import { getAdminCollections } from "@/lib/data/queries";
import { formatDate } from "@/lib/utils";

export default async function AdminAuditPage() {
  const { auditLogs } = await getAdminCollections();

  return (
    <AdminShell title="Auditoria" description="Registro de acciones relevantes del panel y de los flujos de captación.">
      <DataTable
        columns={["Fecha", "Actor", "Acción", "Entidad", "Descripción"]}
        rows={auditLogs.map((log) => [
          formatDate(log.createdAt),
          (
            typeof log.metadata === "object" &&
            log.metadata &&
            "actorName" in log.metadata &&
            typeof log.metadata.actorName === "string"
              ? log.metadata.actorName
              : log.actor?.name
          ) ?? "Sistema",
          log.action,
          log.entityType,
          log.description
        ])}
        title="Logs de auditoría"
      />
    </AdminShell>
  );
}
