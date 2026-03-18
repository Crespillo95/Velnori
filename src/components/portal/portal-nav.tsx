"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

import { cn } from "@/lib/utils";

const items = [
  { href: "/portal", label: "Resumen" },
  { href: "/portal/account", label: "Cuenta" },
  { href: "/portal/billing", label: "Facturacion" },
  { href: "/portal/project", label: "Proyecto" },
  { href: "/portal/files", label: "Archivos" }
];

export function PortalNav() {
  const pathname = usePathname();

  return (
    <nav className="flex flex-wrap gap-2">
      {items.map((item) => {
        const isActive =
          item.href === "/portal" ? pathname === item.href : pathname.startsWith(item.href);

        return (
          <Link
            className={cn(
              "inline-flex min-h-11 items-center rounded-full px-4 text-sm font-medium transition",
              isActive
                ? "bg-[linear-gradient(135deg,#0f5f8e,#16a3bf)] text-white shadow-[0_16px_34px_rgba(2,8,17,0.22)]"
                : "border border-black/10 bg-white/72 text-black/65 hover:border-black/18 hover:text-black"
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
