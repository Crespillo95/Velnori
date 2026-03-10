import { AdminShell } from "@/components/admin/admin-shell";
import { DataTable } from "@/components/admin/data-table";
import { getAdminCollections } from "@/lib/data/queries";
import { formatDate } from "@/lib/utils";

export default async function AdminMessagesPage() {
  const { messages } = await getAdminCollections();

  return (
    <AdminShell title="Mensajes" description="Mensajes enviados desde el formulario de contacto con persistencia en base de datos.">
      <DataTable
        columns={["Fecha", "Nombre", "Email", "Asunto", "Estado"]}
        rows={messages.map((message) => [
          formatDate(message.createdAt),
          message.name,
          message.email,
          message.subject,
          String(message.status)
        ])}
        title="Mensajes de contacto"
      />
    </AdminShell>
  );
}
