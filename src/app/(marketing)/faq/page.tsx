import { FaqList } from "@/components/marketing/faq-list";
import { FinalCta } from "@/components/marketing/final-cta";
import { PageHero } from "@/components/marketing/page-hero";
import { getFaqs } from "@/lib/data/queries";

export default async function FAQPage() {
  const faqs = await getFaqs();

  return (
    <>
      <PageHero
        eyebrow="FAQ"
        title="Preguntas frecuentes para entender qué hace Velnori-Web y cómo se contrata el proyecto."
        description="Tipo de webs, sectores, tiempos, demos adaptables, funcionalidades y forma de solicitar propuesta explicados con claridad."
      />
      <section className="section-space pt-0">
        <div className="container-shell">
          <FaqList faqs={faqs} />
        </div>
      </section>
      <FinalCta />
    </>
  );
}
