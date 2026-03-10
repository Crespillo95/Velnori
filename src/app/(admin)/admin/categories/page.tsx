import { AdminShell } from "@/components/admin/admin-shell";
import { DataTable } from "@/components/admin/data-table";
import { FormCard } from "@/components/admin/form-card";
import { saveCategoryAction } from "@/lib/actions/admin";
import { getAdminCollections } from "@/lib/data/queries";

export default async function AdminCategoriesPage() {
  const { categories } = await getAdminCollections();

  return (
    <AdminShell title="Categorias" description="Clasifica servicios y ordena el catálogo comercial del sitio.">
      <FormCard
        title="Nueva categoria"
        description="Crea agrupaciones útiles para ordenar el catálogo y mejorar la lectura comercial."
      >
        <form action={saveCategoryAction} className="grid gap-4 md:grid-cols-2">
          <input className="input-base" name="name" placeholder="Nombre" required />
          <input className="input-base" name="slug" placeholder="slug-categoria" required />
          <input className="input-base md:col-span-2" name="description" placeholder="Descripción" />
          <input className="input-base w-full md:max-w-[180px]" name="sortOrder" placeholder="Orden" type="number" />
          <button className="input-base max-w-[220px] bg-ink text-ivory" type="submit">
            Guardar categoria
          </button>
        </form>
      </FormCard>
      <DataTable
        columns={["Nombre", "Slug", "Estado"]}
        rows={categories.map((category) => [category.name, category.slug, String(category.status ?? "PUBLISHED")])}
        title="Categorias registradas"
      />
    </AdminShell>
  );
}
