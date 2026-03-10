import { AdminShell } from "@/components/admin/admin-shell";
import { DataTable } from "@/components/admin/data-table";
import { FormCard } from "@/components/admin/form-card";
import { saveServiceAction } from "@/lib/actions/admin";
import { getAdminCollections } from "@/lib/data/queries";
import { formatRange } from "@/lib/utils";

export default async function AdminServicesPage() {
  const { services, categories } = await getAdminCollections();

  return (
    <AdminShell title="Servicios" description="Gestiona servicios, catálogo, precios orientativos y posicionamiento.">
      <FormCard
        title="Nuevo servicio"
        description="Formulario rápido para ampliar el catálogo con una nueva solución comercial."
      >
        <form action={saveServiceAction} className="grid gap-4 lg:grid-cols-2">
          <select className="input-base" name="categoryId" required>
            {categories.map((category) => (
              <option key={category.id} value={category.id}>
                {category.name}
              </option>
            ))}
          </select>
          <input className="input-base" name="name" placeholder="Nombre del servicio" required />
          <input className="input-base" name="slug" placeholder="slug-servicio" required />
          <input className="input-base" name="ctaLabel" placeholder="CTA principal" required />
          <input className="input-base lg:col-span-2" name="shortDescription" placeholder="Descripción corta" required />
          <textarea className="textarea-base lg:col-span-2" name="longDescription" placeholder="Descripción larga" required />
          <textarea className="textarea-base" name="benefits" placeholder="Beneficios, uno por línea" required />
          <textarea className="textarea-base" name="includedFeatures" placeholder="Funcionalidades incluidas, una por línea" required />
          <textarea className="textarea-base" name="deliverables" placeholder="Entregables, uno por línea" required />
          <textarea className="textarea-base" name="idealClient" placeholder="Cliente ideal" required />
          <input className="input-base" name="startingPrice" placeholder="Precio inicial" required type="number" />
          <input className="input-base" name="maxPrice" placeholder="Precio máximo" required type="number" />
          <input className="input-base lg:col-span-2" name="coverImage" placeholder="URL de portada" required />
          <button className="input-base max-w-[220px] bg-ink text-ivory" type="submit">
            Guardar servicio
          </button>
        </form>
      </FormCard>
      <DataTable
        columns={["Servicio", "Categoria", "Precio", "CTA"]}
        rows={services.map((service) => [
          service.name,
          service.category?.name ?? "-",
          formatRange(service.startingPrice, service.maxPrice),
          service.ctaLabel
        ])}
        title="Servicios actuales"
      />
    </AdminShell>
  );
}
