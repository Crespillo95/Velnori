import { AdminShell } from "@/components/admin/admin-shell";
import { DataTable } from "@/components/admin/data-table";
import { FormCard } from "@/components/admin/form-card";
import { saveTestimonialAction } from "@/lib/actions/admin";
import { getAdminCollections } from "@/lib/data/queries";

export default async function AdminTestimonialsPage() {
  const { testimonials } = await getAdminCollections();

  return (
    <AdminShell title="Testimonios" description="Gestiona prueba social y citas destacadas para reforzar confianza.">
      <FormCard title="Nuevo testimonio" description="Añade una cita breve y creíble con contexto profesional.">
        <form action={saveTestimonialAction} className="grid gap-4 lg:grid-cols-2">
          <input className="input-base" name="authorName" placeholder="Nombre" required />
          <input className="input-base" name="role" placeholder="Cargo" required />
          <input className="input-base" name="company" placeholder="Empresa" required />
          <label className="flex items-center gap-3 text-sm text-black/60">
            <input name="isFeatured" type="checkbox" />
            Destacar en home
          </label>
          <textarea className="textarea-base lg:col-span-2" name="quote" placeholder="Cita" required />
          <button className="input-base max-w-[220px] bg-ink text-ivory" type="submit">
            Guardar testimonio
          </button>
        </form>
      </FormCard>
      <DataTable
        columns={["Autor", "Rol", "Empresa", "Cita"]}
        rows={testimonials.map((testimonial) => [
          testimonial.authorName,
          testimonial.role,
          testimonial.company,
          testimonial.quote
        ])}
        title="Testimonios"
      />
    </AdminShell>
  );
}
