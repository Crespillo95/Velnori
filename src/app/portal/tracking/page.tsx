import Link from "next/link";

import { PortalEmptyState } from "@/components/portal/portal-empty-state";
import { PortalProgressBar } from "@/components/portal/portal-progress-bar";
import { PortalStatusBadge } from "@/components/portal/portal-status-badge";
import { PortalUpdateTimeline } from "@/components/portal/portal-update-timeline";
import { AppPageHeader, AppSection, AppStat } from "@/components/ui/workspace";
import { Button } from "@/components/ui/button";
import { getProjectStatusMeta } from "@/lib/portal/constants";
import { getPortalProject } from "@/lib/portal/queries";
import { getProjectPhaseStatusMeta } from "@/lib/projects/constants";
import { formatDate } from "@/lib/utils";

export const dynamic = "force-dynamic";

export default async function PortalTrackingPage() {
  const project = await getPortalProject();

  if (!project) {
    return (
      <PortalEmptyState
        description="No hemos encontrado un proyecto activo para esta cuenta."
        title="Seguimiento no disponible"
      />
    );
  }

  if (!project.canAccessTrackingView) {
    return (
      <PortalEmptyState
        description="Este apartado se activa cuando la fase publicada queda aceptada y pagada."
        title="Seguimiento bloqueado"
      />
    );
  }

  const statusMeta = getProjectStatusMeta(project.status);
  const phaseMeta = project.activePhase ? getProjectPhaseStatusMeta(project.activePhase.status) : null;

  return (
    <div className="grid gap-4">
      <AppPageHeader
        aside={<PortalStatusBadge status={project.status} />}
        eyebrow={project.canAccessTracking ? "Seguimiento" : "Web en creación"}
        description={project.clientStatusDescription ?? statusMeta.description}
        title={project.name}
      />

      <AppSection
        description="Primero ves el estado real del proyecto. Después, las actualizaciones visibles para ti."
        eyebrow="Estado actual"
        title={project.clientStatusTitle ?? "Seguimiento del proyecto"}
      >
        <PortalProgressBar progress={project.progress} status={project.status} />

        <div className="mt-5 grid gap-4 md:grid-cols-2 xl:grid-cols-4">
          <AppStat label="Progreso" value={`${project.progress}%`} />
          <AppStat label="Última actualización" value={project.lastUpdateAt ? formatDate(project.lastUpdateAt) : "Pendiente"} />
          <AppStat label="Siguiente paso" value={project.nextStep ?? "Pendiente de definir"} />
          <AppStat
            label="Fase"
            value={project.activePhase ? project.activePhase.title : "Preparación"}
          />
        </div>

        <div className="mt-4 grid gap-4 xl:grid-cols-[minmax(0,1.1fr)_minmax(320px,0.9fr)]">
          <div className="app-subtle-panel rounded-[24px] p-5">
            <p className="app-eyebrow">Qué está pasando ahora</p>
            <p className="mt-2 text-sm text-[--app-copy]">
              {project.canAccessTracking
                ? "Ya tienes acceso al seguimiento detallado de la fase activa."
                : "La construcción ya ha empezado y puedes seguir la evolución general mientras completamos la fase actual."}
            </p>
            {project.activePhase ? (
              <>
                <div className="mt-4 flex flex-wrap gap-2">
                  <span className={`inline-flex rounded-full border px-3 py-1 text-[11px] font-semibold uppercase tracking-[0.18em] ${phaseMeta?.badgeClassName ?? "border-slate-200 bg-slate-100 text-slate-700"}`}>
                    {phaseMeta?.label ?? "En preparación"}
                  </span>
                </div>
                <p className="mt-4 text-sm text-[--app-copy]">{project.activePhase.description}</p>
                <ul className="mt-4 grid gap-3">
                  {project.activePhase.deliverables.map((item) => (
                    <li className="rounded-[18px] border border-[--app-line] bg-white px-4 py-3 text-sm text-[--app-copy]" key={item}>
                      {item}
                    </li>
                  ))}
                </ul>
              </>
            ) : null}
          </div>

          <div className="grid gap-4">
            <div className="app-subtle-panel rounded-[24px] p-5">
              <p className="app-eyebrow">Acceso a tu web</p>
              <p className="mt-2 text-sm text-[--app-copy]">
                {project.launchUrl
                  ? "Tu web ya está publicada."
                  : project.webPreviewUrl
                    ? "La web en creación está disponible."
                    : "Todavía no hay una URL disponible."}
              </p>
              {project.webPreviewUrl ? (
                <div className="mt-4 flex flex-wrap gap-3">
                  <Button href={project.webPreviewUrl}>
                    {project.launchUrl ? "Abrir web" : "Abrir web en creación"}
                  </Button>
                </div>
              ) : null}
            </div>

            <div className="app-subtle-panel rounded-[24px] p-5">
              <p className="app-eyebrow">Detalle</p>
              <div className="mt-3 grid gap-2 text-sm text-[--app-copy]">
                <p><span className="font-semibold text-[--app-ink]">Inicio:</span> {project.startedAt ? formatDate(project.startedAt) : "Activado"}</p>
                <p><span className="font-semibold text-[--app-ink]">Desbloqueado:</span> {project.trackingUnlockedAt ? formatDate(project.trackingUnlockedAt) : "Pendiente"}</p>
              </div>
              <div className="mt-4">
                <Button href="/portal/project" variant="light">
                  Ver detalle del proyecto
                </Button>
              </div>
            </div>
          </div>
        </div>
      </AppSection>

      <AppSection
        actions={
          project.updates.length > 0 ? (
            <p className="text-sm text-[--app-copy]">{project.updates.length} actualizaciones</p>
          ) : null
        }
        description="Aquí agrupamos solo las novedades visibles para ti para que puedas entender el avance sin ruido técnico."
        eyebrow="Actividad"
        title="Actualizaciones"
      >
        <PortalUpdateTimeline updates={project.updates} />
      </AppSection>
    </div>
  );
}
