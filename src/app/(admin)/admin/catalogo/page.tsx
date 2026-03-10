import { AdminShell } from "@/components/admin/admin-shell";
import { DataTable } from "@/components/admin/data-table";
import { FormCard } from "@/components/admin/form-card";
import { saveCatalogCategoryAction, saveCatalogModelAction } from "@/lib/actions/admin";
import { getAdminCollections } from "@/lib/data/queries";

export default async function AdminCatalogoPage() {
  const { catalogCategories, catalogModels } = await getAdminCollections();

  return (
    <AdminShell
      title="Catalogo por sectores"
      description="Gestiona sectores de negocio y modelos de webs que se venden desde el catálogo público."
    >
      <div className="grid gap-6 xl:grid-cols-2">
        <FormCard title="Nuevo sector" description="Crea un nuevo sector de negocio para el catálogo comercial.">
          <form action={saveCatalogCategoryAction} className="grid gap-4">
            <div className="grid gap-4 lg:grid-cols-2">
              <input className="input-base" name="name" placeholder="Nombre" required />
              <input className="input-base" name="slug" placeholder="slug-sector" required />
            </div>
            <input className="input-base" name="shortDescription" placeholder="Descripción corta" />
            <textarea className="textarea-base" name="description" placeholder="Descripción" required />
            <div className="grid gap-4 lg:grid-cols-[1fr_180px]">
              <input className="input-base" name="coverImage" placeholder="URL imagen portada" required />
              <input className="input-base" name="sortOrder" placeholder="Orden" type="number" />
            </div>
            <button className="input-base max-w-[220px] bg-ink text-ivory" type="submit">
              Guardar sector
            </button>
          </form>
        </FormCard>

        <FormCard title="Nuevo modelo" description="Crea un modelo de web dentro de un sector concreto.">
          <form action={saveCatalogModelAction} className="grid gap-4">
            <select className="input-base" name="categoryId" required>
              {catalogCategories.map((category) => (
                <option key={category.id} value={category.id}>
                  {category.name}
                </option>
              ))}
            </select>
            <div className="grid gap-4 lg:grid-cols-2">
              <input className="input-base" name="name" placeholder="Nombre del modelo" required />
              <input className="input-base" name="slug" placeholder="slug-modelo" required />
            </div>
            <input className="input-base" name="subtitle" placeholder="Subtítulo" required />
            <textarea className="textarea-base" name="description" placeholder="Descripción" required />
            <div className="grid gap-4 lg:grid-cols-2">
              <input className="input-base" name="visualStyle" placeholder="Estilo visual" required />
              <input className="input-base" name="ctaLabel" placeholder="CTA" required />
            </div>
            <textarea className="textarea-base" name="features" placeholder="Features, una por línea" required />
            <input className="input-base" name="thumbnailImage" placeholder="Thumbnail image" required />
            <input className="input-base" name="coverImage" placeholder="Cover image" required />
            <input className="input-base max-w-[180px]" name="sortOrder" placeholder="Orden" type="number" />
            <button className="input-base max-w-[220px] bg-ink text-ivory" type="submit">
              Guardar modelo
            </button>
          </form>
        </FormCard>
      </div>

      <DataTable
        columns={["Sector", "Slug", "Modelos", "Descripción"]}
        rows={catalogCategories.map((category) => [
          category.name,
          category.slug,
          String(category._count?.models ?? 0),
          category.shortDescription ?? category.description
        ])}
        title="Sectores"
      />
      <DataTable
        columns={["Modelo", "Sector", "Estilo", "Demo enlazada"]}
        rows={catalogModels.map((model) => [
          model.name,
          model.category?.name ?? "-",
          model.visualStyle,
          model.demoPage?.slug ?? "No"
        ])}
        title="Modelos"
      />
    </AdminShell>
  );
}
