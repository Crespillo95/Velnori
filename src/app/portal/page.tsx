import Link from "next/link";

import { PortalEmptyState } from "@/components/portal/portal-empty-state";
import { PortalProgressBar } from "@/components/portal/portal-progress-bar";
import { PortalStatusBadge } from "@/components/portal/portal-status-badge";
import { PortalSummaryCard } from "@/components/portal/portal-summary-card";
import { getPortalDashboardData } from "@/lib/portal/queries";
import { formatDate } from "@/lib/utils";

export const dynamic = "force-dynamic";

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

  return (
    <div className="grid gap-6">
      <section className="premium-panel rounded-[34px] p-6 text-white sm:p-8">
        <p className="text-xs uppercase tracking-[0.28em] text-white/52">Resumen privado</p>
        <h2 className="mt-3 font-display text-4xl leading-[0.92] tracking-[-0.04em] sm:text-5xl">
          Hola, {viewer.name.split(" ")[0] ?? viewer.name}.
        </h2>
        <p className="mt-4 max-w-3xl text-sm leading-7 text-white/72">
          Aqui tienes una vista clara del estado del servicio, los ultimos avances y los
          accesos rapidos que mas vas a usar.
        </p>

        {activeProject ? (
          <div className="mt-8 grid gap-5 lg:grid-cols-[minmax(0,1.3fr)_320px]">
            <div className="rounded-[28px] border border-white/10 bg-white/8 p-5 backdrop-blur-xl sm:p-6">
              <div className="flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
                <div>
                  <p className="text-xs uppercase tracking-[0.24em] text-white/48">
                    Proyecto activo
                  </p>
                  <h3 className="mt-3 text-3xl font-semibold leading-tight text-white">
                    {activeProject.name}
                  </h3>
                  <p className="mt-2 text-sm leading-7 text-white/68">
                    {activeProject.serviceType}
                  </p>
                </div>
                <PortalStatusBadge className="self-start" status={activeProject.status} />
              </div>

              <PortalProgressBar
                className="mt-6"
                progress={activeProject.progress}
                status={activeProject.status}
              />

              <div className="mt-6 grid gap-4 sm:grid-cols-2">
                <div className="rounded-[22px] border border-white/10 bg-white/6 p-4">
                  <p className="text-xs uppercase tracking-[0.22em] text-white/48">Ultimo update</p>
                  <p className="mt-2 text-sm leading-7 text-white/78">
                    {latestVisibleUpdate?.title ?? "Sin updates publicados todavia"}
                  </p>
                </div>
                <div className="rounded-[22px] border border-white/10 bg-white/6 p-4">
                  <p className="text-xs uppercase tracking-[0.22em] text-white/48">Siguiente paso</p>
                  <p className="mt-2 text-sm leading-7 text-white/78">
                    {activeProject.nextStep ?? "Pendiente de definir contigo"}
                  </p>
                </div>
              </div>
            </div>

            <div className="grid gap-4">
              <Link
                className="rounded-[26px] border border-white/10 bg-white/10 p-5 transition hover:bg-white/14"
                href="/portal/billing"
              >
                <p className="text-xs uppercase tracking-[0.24em] text-white/48">Facturacion</p>
                <p className="mt-3 text-xl font-semibold text-white">
                  {subscription?.planName ?? "Sin plan activo"}
                </p>
                <p className="mt-2 text-sm leading-7 text-white/68">
                  {invoices.length} factura{invoices.length === 1 ? "" : "s"} registrada
                  {invoices.length === 1 ? "" : "s"}.
                </p>
              </Link>

              <Link
                className="rounded-[26px] border border-white/10 bg-white/10 p-5 transition hover:bg-white/14"
                href="/portal/account"
              >
                <p className="text-xs uppercase tracking-[0.24em] text-white/48">Cuenta</p>
                <p className="mt-3 text-xl font-semibold text-white">
                  {viewer.companyName ?? "Completar datos de empresa"}
                </p>
                <p className="mt-2 text-sm leading-7 text-white/68">
                  Revisa contacto, empresa y datos fiscales.
                </p>
              </Link>

              <Link
                className="rounded-[26px] border border-white/10 bg-white/10 p-5 transition hover:bg-white/14"
                href="/portal/files"
              >
                <p className="text-xs uppercase tracking-[0.24em] text-white/48">Archivos</p>
                <p className="mt-3 text-xl font-semibold text-white">
                  {activeProject.files.length} archivo{activeProject.files.length === 1 ? "" : "s"}
                </p>
                <p className="mt-2 text-sm leading-7 text-white/68">
                  Descargas y entregables visibles para tu proyecto.
                </p>
              </Link>
            </div>
          </div>
        ) : (
          <div className="mt-8 rounded-[28px] border border-white/10 bg-white/8 p-6 text-sm leading-7 text-white/74">
            Todavia no tienes un proyecto activo enlazado a esta cuenta. En cuanto se asigne,
            veras aqui el estado, los updates y los archivos asociados.
          </div>
        )}
      </section>

      <section className="grid gap-4 lg:grid-cols-3">
        <PortalSummaryCard
          description="Referencia principal para seguir la produccion en curso."
          eyebrow="Proyecto"
          title="Estado actual"
          value={
            activeProject ? <PortalStatusBadge status={activeProject.status} /> : "Sin proyecto"
          }
        />
        <PortalSummaryCard
          description="Ultima fecha registrada con movimiento o publicacion relevante."
          eyebrow="Seguimiento"
          title="Ultima actividad"
          value={activeProject?.lastUpdateAt ? formatDate(activeProject.lastUpdateAt) : "Pendiente"}
        />
        <PortalSummaryCard
          description="Proximo hito operativo que impacta en la entrega."
          eyebrow="Siguiente paso"
          title="Bloque en curso"
          value={activeProject?.nextStep ?? "Lo definiremos en el siguiente update"}
        />
      </section>
    </div>
  );
}
