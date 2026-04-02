import Link from "next/link";
import { Mail, Phone } from "lucide-react";

import { LogoutForm } from "@/components/auth/logout-form";
import { PortalNav } from "@/components/portal/portal-nav";
import { Button } from "@/components/ui/button";
import { logoutUserAction } from "@/lib/actions/auth";
import type { PortalProject, PortalViewer } from "@/lib/portal/types";
import { formatDate } from "@/lib/utils";

export function PortalShell({
  viewer,
  activeProject,
  children
}: {
  viewer: PortalViewer | null;
  activeProject: PortalProject | null;
  children: React.ReactNode;
}) {
  return (
    <main className="portal-page min-h-screen px-4 py-5 sm:px-6 sm:py-6">
      <div className="container-shell">
        <div className="grid gap-4 lg:grid-cols-[280px_minmax(0,1fr)] xl:gap-6">
          <aside className="app-panel h-fit rounded-[28px] p-4 lg:sticky lg:top-6">
            <div className="border-b border-[--app-line] pb-4">
              <p className="app-eyebrow">Portal cliente</p>
              <h1 className="mt-2 font-display text-3xl tracking-[-0.04em] text-[--app-ink]">
                {activeProject?.name ?? "Tu proyecto"}
              </h1>
              <p className="mt-3 text-sm text-[--app-copy]">
                Estado, pagos, archivos y siguientes pasos en un solo espacio.
              </p>
            </div>

            <div className="mt-4">
              <PortalNav canAccessTrackingView={activeProject?.canAccessTrackingView ?? false} />
            </div>

            <div className="mt-4 space-y-3 border-t border-[--app-line] pt-4">
              <div className="app-subtle-panel rounded-[22px] p-4">
                <p className="app-eyebrow">Cuenta</p>
                <p className="mt-2 text-sm font-semibold text-[--app-ink]">
                  {viewer?.name ?? "Cliente"}
                </p>
                <p className="mt-1 text-sm text-[--app-copy]">{viewer?.email ?? "Sin email"}</p>
                {viewer?.companyName ? (
                  <p className="mt-1 text-sm text-[--app-copy]">{viewer.companyName}</p>
                ) : null}
                <p className="mt-3 text-xs text-[--app-muted]">
                  Cliente desde {viewer ? formatDate(viewer.createdAt) : "ahora"}
                </p>
              </div>

              {viewer?.phone ? (
                <a className="app-nav-link app-focus-ring" href={`tel:${viewer.phone}`}>
                  <Phone className="h-4 w-4 shrink-0" />
                  <span>
                    <span className="block text-sm font-semibold text-[--app-ink]">
                      Llamar
                    </span>
                    <span className="block text-xs text-[--app-muted]">{viewer.phone}</span>
                  </span>
                </a>
              ) : null}

              {viewer?.email ? (
                <a className="app-nav-link app-focus-ring" href={`mailto:${viewer.email}`}>
                  <Mail className="h-4 w-4 shrink-0" />
                  <span>
                    <span className="block text-sm font-semibold text-[--app-ink]">
                      Escribir
                    </span>
                    <span className="block text-xs text-[--app-muted]">{viewer.email}</span>
                  </span>
                </a>
              ) : null}

              <div className="flex flex-wrap gap-3">
                {activeProject?.webPreviewUrl ? (
                  <Button href={activeProject.webPreviewUrl} variant="light">
                    Abrir web
                  </Button>
                ) : null}
                <Button href="/" variant="light">
                  Web pública
                </Button>
              </div>

              <LogoutForm action={logoutUserAction} />
            </div>
          </aside>

          <div className="min-w-0 space-y-4">{children}</div>
        </div>
      </div>
    </main>
  );
}
