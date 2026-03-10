import { QuoteForm } from "@/components/marketing/quote-form";
import { FinalCta } from "@/components/marketing/final-cta";
import { PageHero } from "@/components/marketing/page-hero";
import { Card } from "@/components/ui/card";

export default function QuotePage() {
  return (
    <>
      <PageHero
        eyebrow="Presupuesto"
        title="Pide presupuesto para tu página web y cuéntanos qué tipo de negocio tienes."
        description="Cuanto más claro tengamos sector, objetivos, referencias y alcance, más precisa será la propuesta."
      />
      <section className="section-space pt-0">
        <div className="container-shell grid gap-8 lg:grid-cols-[0.8fr_1fr]">
          <div className="space-y-6">
            <Card>
              <p className="text-xs uppercase tracking-[0.24em] text-black/45">Qué incluir</p>
              <p className="mt-4 text-sm leading-7 text-black/65">
                Objetivos, referencias, alcance deseado, plazos y cualquier material útil como briefings, PDFs, logos o capturas.
              </p>
            </Card>
            <Card>
              <p className="text-xs uppercase tracking-[0.24em] text-black/45">Respuesta</p>
              <p className="mt-4 text-sm leading-7 text-black/65">
                Recibirás el siguiente paso recomendado: presupuesto, llamada o aclaraciones previas si falta información.
              </p>
            </Card>
          </div>
          <QuoteForm />
        </div>
      </section>
      <FinalCta />
    </>
  );
}
