import { AdminShell } from "@/components/admin/admin-shell";
import { AppPageHeader, AppSection, AppStat, AppEmptyState } from "@/components/ui/workspace";
import { getAdminDashboardData } from "@/lib/data/queries";
import { formatDate } from "@/lib/utils";

export default async function AdminDashboardPage() {
  const { metrics, recentLogs, isDegraded } = await getAdminDashboardData();
  const primaryMetrics = metrics.slice(0, 5);

  return (
    <AdminShell
      title="Dashboard"
      description="Resumen operativo del estudio con foco en clientes, proyectos, pagos y actividad reciente."
    >
      <div className="grid gap-4">
        <AppPageHeader
          eyebrow="Visión general"
          title="Panel operativo"
          description="La página principal prioriza lo que requiere atención ahora y reduce el ruido del resto del backoffice."
        />

        {isDegraded ? (
          <div className="app-panel rounded-[24px] border-amber-300/60 bg-amber-50 px-5 py-4 text-sm leading-7 text-amber-950">
            La base de datos no está disponible. El panel muestra un estado vacío de forma deliberada para no enseñar métricas incorrectas.
          </div>
        ) : null}

        <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-5">
          {primaryMetrics.map((metric, index) => (
            <AppStat
              detail="Dato operativo actualizado desde administración."
              key={metric.label}
              label={metric.label}
              tone={index === 0 ? "accent" : "default"}
              value={metric.value}
            />
          ))}
        </div>

        <div className="grid gap-4 xl:grid-cols-[minmax(0,1.15fr)_minmax(340px,0.85fr)]">
          <AppSection
            description="Registro reciente de cambios y acciones sensibles para entender qué ha pasado sin salir del dashboard."
            eyebrow="Actividad"
            title="Últimos movimientos"
          >
            {recentLogs.length === 0 ? (
              <AppEmptyState
                description="Cuando se registren acciones en clientes, proyectos, cobros o sistema aparecerán aquí."
                title="Todavía no hay actividad reciente"
              />
            ) : (
              <div className="overflow-hidden rounded-[24px] border border-[--app-line]">
                <div className="hidden grid-cols-[120px_160px_140px_140px_minmax(0,1fr)] gap-4 bg-[#f8fafc] px-4 py-3 text-xs font-semibold uppercase tracking-[0.18em] text-[--app-muted] lg:grid">
                  <span>Fecha</span>
                  <span>Acción</span>
                  <span>Entidad</span>
                  <span>Actor</span>
                  <span>Descripción</span>
                </div>
                <div className="divide-y divide-[--app-line]">
                  {recentLogs.map((log) => (
                    <article className="grid gap-2 px-4 py-4 lg:grid-cols-[120px_160px_140px_140px_minmax(0,1fr)] lg:gap-4" key={log.id}>
                      <p className="text-sm font-medium text-[--app-ink]">{formatDate(log.createdAt)}</p>
                      <p className="text-sm text-[--app-copy]">{log.action}</p>
                      <p className="text-sm text-[--app-copy]">{log.entityType}</p>
                      <p className="text-sm text-[--app-copy]">
                        {(typeof log.metadata === "object" &&
                        log.metadata &&
                        "actorName" in log.metadata &&
                        typeof log.metadata.actorName === "string"
                          ? log.metadata.actorName
                          : log.actor?.name) ?? "Sistema"}
                      </p>
                      <p className="text-sm text-[--app-copy]">{log.description}</p>
                    </article>
                  ))}
                </div>
              </div>
            )}
          </AppSection>

          <AppSection
            description="Bloques rápidos para leer el estado del panel sin abrir otras secciones."
            eyebrow="En foco"
            title="Resumen rápido"
          >
            <div className="grid gap-3">
              {primaryMetrics.map((metric) => (
                <div className="app-subtle-panel rounded-[22px] p-4" key={metric.label}>
                  <p className="app-eyebrow">{metric.label}</p>
                  <p className="mt-2 text-lg font-semibold text-[--app-ink]">{metric.value}</p>
                </div>
              ))}
            </div>
          </AppSection>
        </div>
      </div>
    </AdminShell>
  );
}
