import { AdminShell } from "@/components/admin/admin-shell";
import { DataTable } from "@/components/admin/data-table";
import { getAdminCollections } from "@/lib/data/queries";

export default async function AdminFilesPage() {
  const { files } = await getAdminCollections();

  return (
    <AdminShell title="Archivos" description="Metadata de uploads enviados por usuarios en formularios de contacto o presupuesto.">
      <DataTable
        columns={["Archivo", "Owner", "Tipo", "Peso", "URL"]}
        rows={files.map((file) => [
          file.originalName,
          String(file.owner),
          file.mimeType,
          `${Math.round(file.sizeBytes / 1024)} KB`,
          file.url
        ])}
        title="Archivos subidos"
      />
    </AdminShell>
  );
}
