import { AdminShell } from "@/components/admin/admin-shell";
import { DataTable } from "@/components/admin/data-table";
import { FormCard } from "@/components/admin/form-card";
import { saveSeoEntryAction } from "@/lib/actions/admin";
import { getAdminCollections } from "@/lib/data/queries";

export default async function AdminSeoPage() {
  const { seoEntries, pages, services } = await getAdminCollections();

  return (
    <AdminShell
      title="SEO"
      description="Gestiona metadata básica para entradas legacy de páginas o servicios. El catálogo y las demos públicas usan su propia capa de metadata."
    >
      <FormCard
        title="Guardar metadata"
        description="Asocia una entrada SEO a una página pública legacy o a un servicio. No cubre catálogo ni demos."
      >
        <form action={saveSeoEntryAction} className="grid gap-4 lg:grid-cols-2">
          <select className="input-base" name="targetType" required>
            <option value="page">Página</option>
            <option value="service">Servicio</option>
          </select>
          <select className="input-base" name="targetId" required>
            {[...pages, ...services].map((item) => (
              <option key={item.id} value={item.id}>
                {"title" in item ? item.title : item.name}
              </option>
            ))}
          </select>
          <input className="input-base lg:col-span-2" name="title" placeholder="SEO title" required />
          <textarea className="textarea-base lg:col-span-2" name="description" placeholder="SEO description" required />
          <input className="input-base" name="canonicalUrl" placeholder="Canonical URL" />
          <input className="input-base" name="robots" placeholder="index,follow" />
          <button className="input-base max-w-[220px] bg-ink text-ivory" type="submit">
            Guardar SEO
          </button>
        </form>
      </FormCard>
      <DataTable
        columns={["Title", "Descripción", "Canonical", "Robots"]}
        rows={seoEntries.map((entry) => [entry.title, entry.description, entry.canonicalUrl ?? "-", entry.robots ?? "-"])}
        title="Entradas SEO"
      />
    </AdminShell>
  );
}
