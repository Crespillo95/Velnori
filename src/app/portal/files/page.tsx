import { PortalEmptyState } from "@/components/portal/portal-empty-state";
import { PortalFilesList } from "@/components/portal/portal-files-list";
import { getPortalFiles } from "@/lib/portal/queries";

export const dynamic = "force-dynamic";

export default async function PortalFilesPage() {
  const files = await getPortalFiles();

  return (
    <div className="grid gap-6">
      <section className="glass-panel rounded-[34px] p-6 sm:p-8">
        <p className="text-xs uppercase tracking-[0.28em] text-black/42">Archivos</p>
        <h2 className="mt-3 font-display text-4xl leading-[0.94] tracking-[-0.04em] text-black">
          Entregables y descargas
        </h2>
        <p className="mt-4 max-w-3xl text-sm leading-7 text-black/62">
          Aqui agrupamos documentos, recursos y entregables visibles para tu proyecto.
        </p>
      </section>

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
