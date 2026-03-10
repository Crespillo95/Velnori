import { AdminShell } from "@/components/admin/admin-shell";
import { DataTable } from "@/components/admin/data-table";
import { FormCard } from "@/components/admin/form-card";
import { saveFaqAction } from "@/lib/actions/admin";
import { getAdminCollections } from "@/lib/data/queries";

export default async function AdminFaqsPage() {
  const { faqs } = await getAdminCollections();

  return (
    <AdminShell title="FAQs" description="Resuelve objeciones y dudas frecuentes desde el panel.">
      <FormCard title="Nueva FAQ" description="Crea respuestas claras para acelerar decisiones y filtrar mejores leads.">
        <form action={saveFaqAction} className="grid gap-4">
          <input className="input-base" name="topic" placeholder="Tema" required />
          <input className="input-base" name="question" placeholder="Pregunta" required />
          <textarea className="textarea-base" name="answer" placeholder="Respuesta" required />
          <label className="flex items-center gap-3 text-sm text-black/60">
            <input name="isFeatured" type="checkbox" />
            Mostrar también como destacada
          </label>
          <button className="input-base max-w-[220px] bg-ink text-ivory" type="submit">
            Guardar FAQ
          </button>
        </form>
      </FormCard>
      <DataTable
        columns={["Tema", "Pregunta", "Respuesta"]}
        rows={faqs.map((faq) => [faq.topic, faq.question, faq.answer])}
        title="Preguntas frecuentes"
      />
    </AdminShell>
  );
}
