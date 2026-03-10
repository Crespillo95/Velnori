import { QuoteForm } from "@/components/marketing/quote-form";
import { FinalCta } from "@/components/marketing/final-cta";
import { PageHero } from "@/components/marketing/page-hero";
import { Button } from "@/components/ui/button";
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
        <div className="container-shell grid gap-8 xl:grid-cols-[0.9fr_1.1fr] xl:items-start">
          <div className="space-y-6">
            <Card variant="dark">
              <p className="subtle-kicker">Qué necesitamos</p>
              <h2 className="mt-4 max-w-[13ch] font-display text-[clamp(2.35rem,4vw,3.45rem)] leading-[0.92] tracking-[-0.05em] text-white">
                Un briefing corto pero útil para proponerte la solución correcta.
              </h2>
              <div className="mt-6 grid gap-3">
                {[
                  "Sector o tipo de negocio y qué debe resolver la web.",
                  "Referencias visuales o webs que te acercan al nivel que buscas.",
                  "Alcance aproximado, plazos y materiales disponibles."
                ].map((item) => (
                  <div className="rounded-[20px] border border-white/10 bg-white/6 px-4 py-4 text-sm leading-7 text-white/76" key={item}>
                    {item}
                  </div>
                ))}
              </div>
            </Card>
            <Card variant="dark">
              <div className="grid gap-4 sm:grid-cols-2">
                <div>
                  <p className="subtle-kicker">Qué recibirás</p>
                  <p className="mt-3 text-sm leading-7 text-white/72">
                    El siguiente paso recomendado: propuesta, llamada o aclaración previa si falta contexto.
                  </p>
                </div>
                <div>
                  <p className="subtle-kicker">Si aún comparas opciones</p>
                  <p className="mt-3 text-sm leading-7 text-white/72">
                    Puedes entrar primero al catálogo y revisar sectores, modelos y demos antes de decidir.
                  </p>
                </div>
              </div>
              <div className="mt-6 flex flex-wrap gap-3">
                <Button href="/catalogo" variant="secondary">
                  Explorar catálogo
                </Button>
                <Button href="/book" variant="ghost">
                  Reservar llamada
                </Button>
              </div>
            </Card>
          </div>
          <QuoteForm />
        </div>
      </section>
      <FinalCta />
    </>
  );
}
