"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

import { cn } from "@/lib/utils";

const items = [
  { href: "/portal", label: "Resumen" },
  { href: "/portal/account", label: "Cuenta" },
  { href: "/portal/billing", label: "Facturacion" },
  { href: "/portal/project", label: "Proyecto" },
  { href: "/portal/tracking", label: "Seguimiento" },
  { href: "/portal/files", label: "Documentos" }
];

export function PortalNav({
  canAccessTrackingView
}: {
  canAccessTrackingView: boolean;
}) {
  const pathname = usePathname();

  return (
    <nav aria-label="Navegación del portal" className="grid gap-2">
      {items.map((item) => {
        const isDisabled = item.href === "/portal/tracking" && !canAccessTrackingView;
        const isActive =
          item.href === "/portal" ? pathname === item.href : pathname.startsWith(item.href);

        if (isDisabled) {
          return (
            <span
              className="portal-tab portal-tab-disabled justify-start cursor-not-allowed"
              key={item.href}
            >
              {item.label} bloqueado
            </span>
          );
        }

        return (
          <Link
            className={cn(
              "portal-tab justify-start",
              isActive ? "portal-tab-active" : "portal-tab-idle"
            )}
            href={item.href}
            key={item.href}
          >
            {item.label}
          </Link>
        );
      })}
    </nav>
  );
}
