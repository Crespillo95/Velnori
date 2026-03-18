import Link from "next/link";

import { LogoutForm } from "@/components/auth/logout-form";
import { PortalNav } from "@/components/portal/portal-nav";
import { logoutUserAction } from "@/lib/actions/auth";
import type { PortalViewer } from "@/lib/portal/types";
import { formatDate } from "@/lib/utils";

export function PortalShell({
  viewer,
  children
}: {
  viewer: PortalViewer | null;
  children: React.ReactNode;
}) {
  return (
    <main className="min-h-screen bg-[radial-gradient(circle_at_top,rgba(22,163,191,0.16),transparent_28%),linear-gradient(180deg,#f6fbfd_0%,#edf3f7_100%)] px-4 py-6 sm:px-6 sm:py-8">
      <div className="mx-auto flex w-full max-w-7xl flex-col gap-6">
        <section className="glass-panel rounded-[34px] p-6 sm:p-8">
          <div className="flex flex-col gap-6 xl:flex-row xl:items-end xl:justify-between">
            <div className="space-y-4">
              <div>
                <p className="text-xs uppercase tracking-[0.28em] text-black/45">
                  Portal de cliente
                </p>
                <h1 className="mt-3 font-display text-4xl leading-[0.92] tracking-[-0.04em] text-black sm:text-5xl">
                  Servicio, seguimiento y entregables en un mismo espacio.
                </h1>
              </div>
              <p className="max-w-3xl text-sm leading-7 text-black/62">
                Consulta el estado de tu proyecto, revisa facturacion y manten tus datos al dia
                sin salir del portal.
              </p>
            </div>

            <div className="grid gap-4 rounded-[28px] border border-black/8 bg-white/70 p-5 shadow-[0_18px_44px_rgba(10,10,10,0.05)] sm:min-w-[300px]">
              <div>
                <p className="text-xs uppercase tracking-[0.24em] text-black/42">Cuenta</p>
                <p className="mt-2 text-xl font-semibold text-black">
                  {viewer?.name ?? "Cliente"}
                </p>
                <p className="mt-1 text-sm text-black/58">{viewer?.email ?? "Sin email"}</p>
                {viewer?.companyName ? (
                  <p className="mt-2 text-sm text-black/58">{viewer.companyName}</p>
                ) : null}
              </div>
              <p className="text-xs uppercase tracking-[0.22em] text-black/38">
                Cliente desde {viewer ? formatDate(viewer.createdAt) : "ahora"}
              </p>
            </div>
          </div>

          <div className="mt-6 flex flex-col gap-4 border-t border-black/8 pt-6 lg:flex-row lg:items-center lg:justify-between">
            <PortalNav />
            <div className="flex flex-wrap items-center gap-3">
              <Link
                className="inline-flex min-h-12 items-center justify-center rounded-full border border-black/10 px-5 text-sm font-medium text-black/70 transition hover:border-black/18 hover:bg-white/70 hover:text-black"
                href="/"
              >
                Ver web publica
              </Link>
              <LogoutForm action={logoutUserAction} />
            </div>
          </div>
        </section>

        {children}
      </div>
    </main>
  );
}
