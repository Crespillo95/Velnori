import { AdminShell } from "@/components/admin/admin-shell";
import { ClientProjectUpdateForm } from "@/components/admin/client-project-update-form";
import { Card } from "@/components/ui/card";
import { updateClientProjectAction } from "@/lib/actions/portal";
import { getAdminCollections } from "@/lib/data/queries";
import { getAdminClientProjects } from "@/lib/portal/queries";
import { buildCanonicalDemoPath } from "@/lib/seo/demo-routes";
import { formatDate } from "@/lib/utils";

export const dynamic = "force-dynamic";

export default async function AdminClientsPage() {
  const [projects, collections] = await Promise.all([
    getAdminClientProjects(),
    getAdminCollections()
  ]);
  const availableDemos = collections.demoPages.map((demo) => ({
    id: demo.id,
    businessName: demo.businessName,
    href: buildCanonicalDemoPath(demo.slug, {
      categorySlug: demo.model?.category?.slug,
      sector: demo.sector
    }),
    sector: demo.sector,
    slug: demo.slug
  }));

  return (
    <AdminShell
      description="Gestiona el estado del portal del cliente, publica avances visibles y actualiza enlaces operativos del proyecto."
      title="Clientes"
    >
      <div className="grid gap-6">
        {projects.map((project) => (
          <Card className="space-y-6" key={project.id}>
            <div className="flex flex-col gap-4 lg:flex-row lg:items-start lg:justify-between">
              <div>
                <p className="text-xs uppercase tracking-[0.24em] text-black/42">
                  {project.user.companyName ?? "Cliente"}
                </p>
                <h3 className="mt-2 font-display text-4xl leading-none text-black">
                  {project.name}
                </h3>
                <p className="mt-3 text-sm leading-7 text-black/60">
                  {project.user.name} · {project.user.email}
                </p>
              </div>
              <div className="text-sm leading-7 text-black/58">
                <p>Slug: {project.slug}</p>
                <p>Ultima actividad: {project.lastUpdateAt ? formatDate(project.lastUpdateAt) : "Pendiente"}</p>
              </div>
            </div>

            <ClientProjectUpdateForm
              action={updateClientProjectAction}
              availableDemos={availableDemos}
              project={project}
            />
          </Card>
        ))}
      </div>
    </AdminShell>
  );
}
