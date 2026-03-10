import { AdminShell } from "@/components/admin/admin-shell";
import { DataTable } from "@/components/admin/data-table";
import { FormCard } from "@/components/admin/form-card";
import { savePortfolioAction } from "@/lib/actions/admin";
import { getAdminCollections } from "@/lib/data/queries";

export default async function AdminPortfolioPage() {
  const { projects } = await getAdminCollections();

  return (
    <AdminShell title="Portfolio" description="Publica nuevos casos y mantiene el showcase editorial del estudio.">
      <FormCard
        title="Nuevo proyecto"
        description="Añade un caso con narrativa, resultados y galería de imágenes."
      >
        <form action={savePortfolioAction} className="grid gap-4 lg:grid-cols-2">
          <input className="input-base" name="title" placeholder="Título" required />
          <input className="input-base" name="slug" placeholder="slug-proyecto" required />
          <input className="input-base" name="clientName" placeholder="Cliente" required />
          <input className="input-base" name="category" placeholder="Categoría" required />
          <input className="input-base lg:col-span-2" name="excerpt" placeholder="Excerpt" required />
          <textarea className="textarea-base lg:col-span-2" name="story" placeholder="Historia del proyecto" required />
          <textarea className="textarea-base" name="challenge" placeholder="Reto" required />
          <textarea className="textarea-base" name="solution" placeholder="Solución" required />
          <textarea className="textarea-base" name="results" placeholder="Resultados, uno por línea" required />
          <textarea className="textarea-base" name="tags" placeholder="Tags, uno por línea" required />
          <textarea className="textarea-base" name="gallery" placeholder="URLs de galería, una por línea" required />
          <input className="input-base" name="coverImage" placeholder="URL portada" required />
          <input className="input-base" name="year" placeholder="Año" required type="number" />
          <button className="input-base max-w-[220px] bg-ink text-ivory" type="submit">
            Guardar proyecto
          </button>
        </form>
      </FormCard>
      <DataTable
        columns={["Proyecto", "Cliente", "Categoría", "Año"]}
        rows={projects.map((project) => [project.title, project.clientName, project.category, String(project.year)])}
        title="Proyectos publicados"
      />
    </AdminShell>
  );
}
