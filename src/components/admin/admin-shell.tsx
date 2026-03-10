import Link from "next/link";

import { logoutAdminAction } from "@/lib/actions/forms";
import { siteConfig } from "@/lib/constants/site";

const adminNavigation = [
  { href: "/admin", label: "Dashboard" },
  { href: "/admin/catalogo", label: "Catalogo sectores" },
  { href: "/admin/services", label: "Servicios" },
  { href: "/admin/categories", label: "Categorias" },
  { href: "/admin/portfolio", label: "Portfolio" },
  { href: "/admin/testimonials", label: "Testimonios" },
  { href: "/admin/faqs", label: "FAQs" },
  { href: "/admin/leads", label: "Leads" },
  { href: "/admin/messages", label: "Mensajes" },
  { href: "/admin/quotes", label: "Presupuestos" },
  { href: "/admin/meetings", label: "Reuniones" },
  { href: "/admin/files", label: "Archivos" },
  { href: "/admin/demos", label: "Demos" },
  { href: "/admin/seo", label: "SEO" },
  { href: "/admin/settings", label: "Ajustes" },
  { href: "/admin/admins", label: "Admins" },
  { href: "/admin/audit", label: "Auditoria" }
];

export function AdminShell({
  children,
  title,
  description
}: {
  children: React.ReactNode;
  title: string;
  description: string;
}) {
  return (
    <div className="min-h-screen bg-[#F7F5F1]">
      <div className="container-shell grid min-h-screen gap-6 py-6 lg:admin-grid">
        <aside className="glass-panel h-fit p-6">
          <div className="border-b border-black/10 pb-6">
            <p className="text-xs uppercase tracking-[0.28em] text-black/45">Backoffice</p>
            <h1 className="mt-2 font-display text-4xl">VELNORI-WEB</h1>
            <p className="mt-3 text-sm leading-6 text-black/60">{siteConfig.email}</p>
          </div>
          <nav className="mt-6 grid gap-1">
            {adminNavigation.map((item) => (
              <Link
                className="rounded-2xl px-4 py-3 text-sm text-black/65 transition hover:bg-black hover:text-white"
                href={item.href}
                key={item.href}
              >
                {item.label}
              </Link>
            ))}
          </nav>
        </aside>
        <main className="space-y-6">
          <div className="glass-panel p-8">
            <p className="text-xs uppercase tracking-[0.28em] text-black/45">Administracion</p>
          <div className="mt-4 flex flex-col gap-4 lg:flex-row lg:items-end lg:justify-between">
            <div>
              <h2 className="font-display text-5xl leading-none">{title}</h2>
              <p className="mt-3 max-w-2xl text-sm leading-7 text-black/60">{description}</p>
            </div>
            <div className="flex items-center gap-4">
              <Link className="text-sm text-black/50 transition hover:text-ink" href="/">
                Ver sitio publico
              </Link>
              <form action={logoutAdminAction}>
                <button className="text-sm text-black/50 transition hover:text-ink" type="submit">
                  Cerrar sesión
                </button>
              </form>
            </div>
          </div>
        </div>
        {children}
        </main>
      </div>
    </div>
  );
}
