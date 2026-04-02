"use client";

import Link from "next/link";
import { useState } from "react";
import { usePathname } from "next/navigation";
import type { LucideIcon } from "lucide-react";
import {
  BriefcaseBusiness,
  Building2,
  CalendarDays,
  CreditCard,
  FileSignature,
  FolderOpen,
  Folders,
  GalleryVerticalEnd,
  Inbox,
  LayoutDashboard,
  Menu,
  MessageCircleQuestion,
  MonitorPlay,
  Radar,
  ReceiptText,
  SearchCode,
  Settings2,
  ShieldCheck,
  UsersRound,
  X
} from "lucide-react";

import { LogoutForm } from "@/components/auth/logout-form";
import { adminNavigationGroups, getAdminNavigationMatch, isAdminRouteActive } from "@/lib/admin/navigation";
import { siteConfig } from "@/lib/constants/site";
import { cn } from "@/lib/utils";

const iconMap: Record<string, LucideIcon> = {
  "briefcase-business": BriefcaseBusiness,
  "building-2": Building2,
  "calendar-days": CalendarDays,
  "credit-card": CreditCard,
  "file-signature": FileSignature,
  "folder-open": FolderOpen,
  folders: Folders,
  "gallery-vertical-end": GalleryVerticalEnd,
  inbox: Inbox,
  "layout-dashboard": LayoutDashboard,
  "message-circle-question": MessageCircleQuestion,
  "monitor-play": MonitorPlay,
  radar: Radar,
  "receipt-text": ReceiptText,
  "search-code": SearchCode,
  "settings-2": Settings2,
  "shield-check": ShieldCheck,
  "users-round": UsersRound
};

export function AdminAppShell({
  children,
  title,
  description,
  user,
  logoutAction,
  actions
}: {
  children: React.ReactNode;
  title: string;
  description: string;
  user: {
    email?: string | null;
    name?: string | null;
  } | null;
  logoutAction: () => Promise<void>;
  actions?: React.ReactNode;
}) {
  const pathname = usePathname();
  const [mobileOpen, setMobileOpen] = useState(false);
  const activeMatch = getAdminNavigationMatch(pathname);

  return (
    <div className="admin-page min-h-screen">
      <div className="container-shell py-4 sm:py-5 lg:py-6">
        <div className="grid gap-4 lg:grid-cols-[280px_minmax(0,1fr)] xl:gap-6">
          <div
            aria-hidden={!mobileOpen}
            className={cn(
              "fixed inset-0 z-40 bg-[#07111b]/36 backdrop-blur-sm transition lg:hidden",
              mobileOpen ? "pointer-events-auto opacity-100" : "pointer-events-none opacity-0"
            )}
            onClick={() => setMobileOpen(false)}
          />

          <aside
            className={cn(
              "admin-sidebar fixed inset-y-3 left-3 z-50 flex w-[min(88vw,320px)] flex-col rounded-[28px] border border-[--app-line] bg-[rgba(255,255,255,0.96)] p-4 shadow-[0_24px_70px_rgba(16,38,59,0.14)] transition lg:sticky lg:top-6 lg:z-10 lg:h-[calc(100vh-3rem)] lg:w-auto lg:translate-x-0",
              mobileOpen ? "translate-x-0" : "-translate-x-[108%]"
            )}
          >
            <div className="flex items-start justify-between gap-3 border-b border-[--app-line] px-2 pb-4">
              <div>
                <p className="app-eyebrow">Admin</p>
                <h1 className="mt-2 font-display text-3xl tracking-[-0.04em] text-[--app-ink]">
                  Velnori
                </h1>
                <p className="mt-2 text-sm text-[--app-copy]">{siteConfig.email}</p>
              </div>
              <button
                aria-label={mobileOpen ? "Cerrar navegación" : "Abrir navegación"}
                className="admin-icon-button lg:hidden"
                onClick={() => setMobileOpen((value) => !value)}
                type="button"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <div className="mt-4 flex-1 overflow-y-auto">
              <nav aria-label="Navegación de administración" className="space-y-5">
                {adminNavigationGroups.map((group) => (
                  <section key={group.id}>
                    <p className="px-3 text-[11px] font-semibold uppercase tracking-[0.24em] text-[--app-muted]">
                      {group.label}
                    </p>
                    <div className="mt-2 space-y-1">
                      {group.items.map((item) => {
                        const Icon = iconMap[item.icon] ?? LayoutDashboard;
                        const active = isAdminRouteActive(pathname, item.href);

                        return (
                          <Link
                            className={cn("app-nav-link", active && "app-nav-link-active")}
                            href={item.href}
                            key={item.href}
                            onClick={() => setMobileOpen(false)}
                          >
                            <Icon className="h-4 w-4 shrink-0" />
                            <span className="min-w-0">
                              <span className="block text-sm font-semibold">{item.label}</span>
                              <span className="block truncate text-xs text-[--app-muted]">
                                {item.description}
                              </span>
                            </span>
                          </Link>
                        );
                      })}
                    </div>
                  </section>
                ))}
              </nav>
            </div>

            <div className="mt-4 space-y-3 border-t border-[--app-line] px-2 pt-4">
              <div className="app-subtle-panel rounded-[20px] p-4">
                <p className="app-eyebrow">Sesión</p>
                <p className="mt-2 text-sm font-semibold text-[--app-ink]">
                  {user?.name ?? "Administrador"}
                </p>
                <p className="mt-1 text-sm text-[--app-copy]">{user?.email ?? "Sin email"}</p>
              </div>
              <LogoutForm action={logoutAction} />
            </div>
          </aside>

          <div className="admin-main min-w-0">
            <div className="admin-topbar app-panel flex items-start justify-between gap-4 rounded-[28px] px-4 py-4 sm:px-5">
              <div className="min-w-0">
                <div className="flex items-center gap-3">
                  <button
                    aria-label="Abrir navegación"
                    className="admin-icon-button lg:hidden"
                    onClick={() => setMobileOpen(true)}
                    type="button"
                  >
                    <Menu className="h-4 w-4" />
                  </button>
                  <div>
                    <p className="app-eyebrow">{activeMatch?.groupLabel ?? "Administración"}</p>
                    <h2 className="mt-1 text-lg font-semibold text-[--app-ink]">{title}</h2>
                  </div>
                </div>
                <p className="mt-3 max-w-3xl text-sm text-[--app-copy]">{description}</p>
              </div>
              {actions ? <div className="hidden shrink-0 flex-wrap gap-3 md:flex">{actions}</div> : null}
            </div>

            {actions ? <div className="mt-4 flex flex-wrap gap-3 md:hidden">{actions}</div> : null}

            <div className="mt-4">{children}</div>
          </div>
        </div>
      </div>
    </div>
  );
}
