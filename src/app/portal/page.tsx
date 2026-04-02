import Link from "next/link";

import { PortalEmptyState } from "@/components/portal/portal-empty-state";
import { PortalProgressBar } from "@/components/portal/portal-progress-bar";
import { PortalStatusBadge } from "@/components/portal/portal-status-badge";
import { AppPageHeader, AppSection, AppStat, AppBadge } from "@/components/ui/workspace";
import { Button } from "@/components/ui/button";
import { getPortalDashboardData } from "@/lib/portal/queries";
import { formatDate } from "@/lib/utils";

export const dynamic = "force-dynamic";

function getClientNextAction(input: {
  hasProject: boolean;
  canAccessTracking: boolean;
  canAccessTrackingView: boolean;
  nextStep: string | null;
  pendingInvoices: number;
}) {
  if (!input.hasProject) {
    return {
      title: "Espera la activación del proyecto",
      detail: "En cuanto tu proyecto quede vinculado a esta cuenta verás aquí el estado, los pagos y los documentos."
    };
  }

  if (input.pendingInvoices > 0) {
    return {
      title: "Revisa el estado de pago",
      detail: "Tienes cobros o facturas pendientes. Revísalos primero para evitar bloqueos en el avance."
    };
  }

  if (!input.canAccessTracking && input.canAccessTrackingView) {
    return {
      title: "Revisa la web en creación",
      detail: "La construcción ya ha empezado y puedes entrar a la versión en proceso desde el portal."
    };
  }

  if (input.canAccessTracking) {
    return {
      title: "Consulta el seguimiento",
      detail: input.nextStep ?? "Revisa las últimas actualizaciones y valida el siguiente hito contigo."
    };
  }

  return {
    title: "Confirma la fase actual",
    detail: input.nextStep ?? "Acepta el alcance de la fase actual para continuar."
  };
}

export default async function PortalDashboardPage() {
  const { viewer, activeProject, latestVisibleUpdate, subscription, invoices } =
    await getPortalDashboardData();

  if (!viewer) {
    return (
      <PortalEmptyState
        description="No hemos podido cargar los datos de tu cuenta en este momento."
        title="Cuenta no disponible"
      />
    );
  }

  const pendingInvoices = invoices.filter((invoice) => !invoice.paidAt).length;
  const nextAction = getClientNextAction({
    hasProject: Boolean(activeProject),
    canAccessTracking: activeProject?.canAccessTracking ?? false,
    canAccessTrackingView: activeProject?.canAccessTrackingView ?? false,
    nextStep: activeProject?.nextStep ?? null,
    pendingInvoices
  });

  return (
    <div className="grid gap-4">
      <AppPageHeader
        aside={
          activeProject ? (
            <div className="flex flex-wrap gap-3">
              <Button href="/portal/project" variant="light">
                Ver proyecto
              </Button>
              <Button
                href={activeProject.canAccessTrackingView ? "/portal/tracking" : "/portal/billing"}
              >
                {activeProject.canAccessTrackingView ? "Ver seguimiento" : "Ver pagos"}
              </Button>
            </div>
          ) : null
        }
        eyebrow="Resumen"
        description="Este espacio te dice qué proyecto estás viendo, en qué estado está y cuál es el siguiente paso importante."
        title={`Hola, ${viewer.name.split(" ")[0] ?? viewer.name}`}
      />

      {activeProject ? (
        <>
          <AppSection
            actions={<PortalStatusBadge status={activeProject.status} />}
            description={activeProject.clientStatusDescription ?? latestVisibleUpdate?.message ?? "Iremos mostrando aquí el estado visible del proyecto con lenguaje claro."}
            eyebrow="Proyecto actual"
            title={activeProject.name}
          >
            <div className="grid gap-4 xl:grid-cols-[minmax(0,1.15fr)_minmax(320px,0.85fr)]">
              <div className="space-y-4">
                <div className="app-subtle-panel rounded-[24px] p-5">
                  <p className="app-eyebrow">Siguiente paso</p>
                  <h3 className="mt-2 text-xl font-semibold text-[--app-ink]">{nextAction.title}</h3>
                  <p className="app-copy mt-2 text-sm">{nextAction.detail}</p>
                  <div className="mt-4 flex flex-wrap gap-3">
                    <Button href="/portal/project">Abrir detalle</Button>
                    {activeProject.canAccessTrackingView ? (
                      <Button href="/portal/tracking" variant="light">
                        Ver seguimiento
                      </Button>
                    ) : null}
                  </div>
                </div>
                <div className="app-subtle-panel rounded-[24px] p-5">
                  <p className="app-eyebrow">Progreso del proyecto</p>
                  <PortalProgressBar className="mt-4" progress={activeProject.progress} status={activeProject.status} />
                  <div className="mt-4 grid gap-3 sm:grid-cols-2">
                    <div>
                      <p className="text-sm font-semibold text-[--app-ink]">Fase visible</p>
                      <p className="mt-1 text-sm text-[--app-copy]">
                        {activeProject.clientStatusTitle ?? activeProject.currentPhase ?? "Pendiente"}
                      </p>
                    </div>
                    <div>
                      <p className="text-sm font-semibold text-[--app-ink]">Servicio</p>
                      <p className="mt-1 text-sm text-[--app-copy]">{activeProject.serviceType}</p>
                    </div>
                  </div>
                </div>
              </div>

              <div className="grid gap-4">
                <div className="app-subtle-panel rounded-[24px] p-5">
                  <p className="app-eyebrow">Estado rápido</p>
                  <div className="mt-3 grid gap-3">
                    <div>
                      <p className="text-sm font-semibold text-[--app-ink]">Pago</p>
                      <p className="mt-1 text-sm text-[--app-copy]">
                        {pendingInvoices > 0 ? "Hay pagos pendientes" : "Sin pagos pendientes"}
                      </p>
                    </div>
                    <div>
                      <p className="text-sm font-semibold text-[--app-ink]">Seguimiento</p>
                      <p className="mt-1 text-sm text-[--app-copy]">
                        {activeProject.canAccessTracking
                          ? "Seguimiento completo desbloqueado"
                          : activeProject.canAccessTrackingView
                            ? "Web en creación disponible"
                            : "Se abrirá cuando la fase actual quede aceptada y pagada"}
                      </p>
                    </div>
                    {activeProject.webPreviewUrl ? (
                      <div>
                        <p className="text-sm font-semibold text-[--app-ink]">Acceso web</p>
                        <Link className="app-link mt-1 inline-block text-sm font-medium" href={activeProject.webPreviewUrl}>
                          Abrir vista disponible
                        </Link>
                      </div>
                    ) : null}
                  </div>
                </div>
                <div className="app-subtle-panel rounded-[24px] p-5">
                  <p className="app-eyebrow">Última actualización</p>
                  <p className="mt-2 text-sm font-semibold text-[--app-ink]">
                    {activeProject.lastUpdateAt ? formatDate(activeProject.lastUpdateAt) : "Pendiente"}
                  </p>
                  <p className="app-copy mt-2 text-sm">
                    {latestVisibleUpdate?.title ?? "Publicaremos aquí cada avance visible para ti."}
                  </p>
                </div>
              </div>
            </div>
          </AppSection>

          <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-4">
            <AppStat
              detail="Proyecto activo"
              label="Proyecto"
              tone="accent"
              value={activeProject.name}
            />
            <AppStat
              detail="Estado visible actual"
              label="Estado"
              value={<PortalStatusBadge status={activeProject.status} />}
            />
            <AppStat
              detail="Próximo paso"
              label="Siguiente paso"
              value={activeProject.nextStep ?? "Lo definiremos en la próxima actualización"}
            />
            <AppStat
              detail="Plan o suscripción"
              label="Facturación"
              value={subscription?.planName ?? "Sin plan activo"}
            />
          </div>
        </>
      ) : (
        <PortalEmptyState
          description="Todavía no tienes un proyecto activo enlazado a esta cuenta. En cuanto se asigne verás aquí el estado, los pagos y los documentos asociados."
          title="Sin proyecto activo"
        />
      )}

      <AppSection
        description="Información útil para saber dónde mirar y cómo contactar sin tener que buscar en varias pantallas."
        eyebrow="Soporte"
        title="Tu cuenta"
      >
        <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-4">
          <AppStat label="Email" value={viewer.email} />
          <AppStat label="Empresa" value={viewer.companyName ?? "Sin empresa"} />
          <AppStat label="Pendientes de pago" value={pendingInvoices} />
          <AppStat
            label="Actualizaciones"
            value={
              latestVisibleUpdate ? (
                <AppBadge>{formatDate(latestVisibleUpdate.createdAt)}</AppBadge>
              ) : (
                "Sin novedades"
              )
            }
          />
        </div>
      </AppSection>
    </div>
  );
}
