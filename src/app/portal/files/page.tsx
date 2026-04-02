import { PortalEmptyState } from "@/components/portal/portal-empty-state";
import { PortalFilesList } from "@/components/portal/portal-files-list";
import { AppPageHeader } from "@/components/ui/workspace";
import { getPortalFiles } from "@/lib/portal/queries";

export const dynamic = "force-dynamic";

export default async function PortalFilesPage() {
  const files = await getPortalFiles();

  return (
    <div className="grid gap-6">
      <AppPageHeader
        eyebrow="Archivos"
        description="Aquí agrupamos documentos generales del proyecto y, cuando la fase correspondiente queda desbloqueada, también archivos operativos y entregables."
        title="Documentos disponibles"
      />

      {files.length === 0 ? (
        <PortalEmptyState
          description="Cuando publiquemos archivos visibles para cliente apareceran aqui listos para descarga."
          title="Todavia no hay archivos disponibles"
        />
      ) : (
        <PortalFilesList files={files} />
      )}
    </div>
  );
}
