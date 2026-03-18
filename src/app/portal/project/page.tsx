import Link from "next/link";

import { PortalEmptyState } from "@/components/portal/portal-empty-state";
import { PortalProgressBar } from "@/components/portal/portal-progress-bar";
import { PortalStatusBadge } from "@/components/portal/portal-status-badge";
import { PortalUpdateTimeline } from "@/components/portal/portal-update-timeline";
import { getProjectStatusMeta } from "@/lib/portal/constants";
import { getPortalProject } from "@/lib/portal/queries";
import { isSafeHttpUrl } from "@/lib/security/url";
import { formatDate } from "@/lib/utils";

export const dynamic = "force-dynamic";

export default async function PortalProjectPage() {
  const project = await getPortalProject();

  if (!project) {
    return (
      <PortalEmptyState
        description="Todavia no hay un proyecto enlazado a esta cuenta. En cuanto se active, aparecera aqui con su timeline completo."
        title="Proyecto no disponible"
      />
    );
  }

  const statusMeta = getProjectStatusMeta(project.status);

  return (
    <div className="grid gap-6">
      <section className="glass-panel rounded-[34px] p-6 sm:p-8">
        <div className="flex flex-col gap-4 lg:flex-row lg:items-start lg:justify-between">
          <div>
            <p className="text-xs uppercase tracking-[0.28em] text-black/42">Proyecto</p>
            <h2 className="mt-3 font-display text-4xl leading-[0.94] tracking-[-0.04em] text-black">
              {project.name}
            </h2>
            <p className="mt-4 max-w-3xl text-sm leading-7 text-black/62">
              {statusMeta.description}
            </p>
          </div>
          <PortalStatusBadge status={project.status} />
        </div>

        <PortalProgressBar
          className="mt-8"
          progress={project.progress}
          status={project.status}
        />

        <div className="mt-8 grid gap-4 md:grid-cols-2 xl:grid-cols-4">
          <div className="rounded-[24px] border border-black/8 bg-white/72 p-5">
            <p className="text-xs uppercase tracking-[0.22em] text-black/42">Servicio</p>
            <p className="mt-3 text-lg font-semibold text-black">{project.serviceType}</p>
          </div>
          <div className="rounded-[24px] border border-black/8 bg-white/72 p-5">
            <p className="text-xs uppercase tracking-[0.22em] text-black/42">Fase actual</p>
            <p className="mt-3 text-lg font-semibold text-black">
              {project.currentPhase ?? "En definicion"}
            </p>
          </div>
          <div className="rounded-[24px] border border-black/8 bg-white/72 p-5">
            <p className="text-xs uppercase tracking-[0.22em] text-black/42">Ultima actualizacion</p>
            <p className="mt-3 text-lg font-semibold text-black">
              {project.lastUpdateAt ? formatDate(project.lastUpdateAt) : "Pendiente"}
            </p>
          </div>
          <div className="rounded-[24px] border border-black/8 bg-white/72 p-5">
            <p className="text-xs uppercase tracking-[0.22em] text-black/42">Siguiente paso</p>
            <p className="mt-3 text-lg font-semibold text-black">
              {project.nextStep ?? "Pendiente de definir"}
            </p>
          </div>
        </div>

        <div className="mt-6 grid gap-4 md:grid-cols-2">
          <div className="rounded-[24px] border border-black/8 bg-white/72 p-5">
            <p className="text-xs uppercase tracking-[0.22em] text-black/42">Web asignada</p>
            {project.assignedDemo ? (
              <>
                <p className="mt-3 text-lg font-semibold text-black">
                  {project.assignedDemo.businessName}
                </p>
                <Link
                  className="mt-2 inline-block text-sm font-medium text-[#0f5f8e]"
                  href={project.assignedDemo.href}
                >
                  Ver demo asignada
                </Link>
              </>
            ) : (
              <p className="mt-3 text-sm text-black/58">
                Aun no hay una demo o web enlazada al proyecto.
              </p>
            )}
          </div>
          <div className="rounded-[24px] border border-black/8 bg-white/72 p-5">
            <p className="text-xs uppercase tracking-[0.22em] text-black/42">URL staging</p>
            {project.stagingUrl && isSafeHttpUrl(project.stagingUrl) ? (
              <Link className="mt-3 inline-block text-sm font-medium text-[#0f5f8e]" href={project.stagingUrl}>
                {project.stagingUrl}
              </Link>
            ) : (
              <p className="mt-3 text-sm text-black/58">No disponible por ahora.</p>
            )}
          </div>
          <div className="rounded-[24px] border border-black/8 bg-white/72 p-5">
            <p className="text-xs uppercase tracking-[0.22em] text-black/42">URL final</p>
            {project.launchUrl && isSafeHttpUrl(project.launchUrl) ? (
              <Link className="mt-3 inline-block text-sm font-medium text-[#0f5f8e]" href={project.launchUrl}>
                {project.launchUrl}
              </Link>
            ) : (
              <p className="mt-3 text-sm text-black/58">Aun no publicada.</p>
            )}
          </div>
        </div>
      </section>

      <section className="glass-panel rounded-[34px] p-6 sm:p-8">
        <p className="text-xs uppercase tracking-[0.28em] text-black/42">Timeline</p>
        <h3 className="mt-3 font-display text-3xl text-black">Actualizaciones del proyecto</h3>
        <div className="mt-6">
          <PortalUpdateTimeline updates={project.updates} />
        </div>
      </section>
    </div>
  );
}
