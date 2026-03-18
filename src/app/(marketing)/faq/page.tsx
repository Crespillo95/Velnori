import { FaqList } from "@/components/marketing/faq-list";
import { FinalCta } from "@/components/marketing/final-cta";
import { PageHero } from "@/components/marketing/page-hero";
import { getFaqs } from "@/lib/data/queries";
import { ctaLabels } from "@/lib/marketing/cta";
import { buildPageMetadata } from "@/lib/marketing/metadata";
import { whatsappButtonClassName, whatsappCta } from "@/lib/marketing/whatsapp";

export const metadata = buildPageMetadata({
  title: "Preguntas frecuentes sobre nuestros servicios web",
  description:
    "Resuelve dudas sobre tipos de web, sectores, demos, tiempos, funcionalidades y forma de contratación antes de pedir propuesta o solicitar una llamada.",
  path: "/faq"
});

export default async function FAQPage() {
  const faqs = await getFaqs();

  return (
    <>
      <PageHero
        eyebrow="FAQ"
        title="Preguntas frecuentes para entender qué hace Velnori-Web y cómo se contrata el proyecto."
        description="Tipo de webs, sectores, tiempos, demos adaptables, funcionalidades y forma de solicitar propuesta explicados con claridad."
        primaryCta={{ href: "/quote", label: ctaLabels.quote }}
        secondaryCta={{
          ariaLabel: whatsappCta.ariaLabel,
          className: whatsappButtonClassName,
          href: whatsappCta.href,
          label: whatsappCta.label,
          rel: "noopener noreferrer",
          target: "_blank"
        }}
        supportLabel="Cómo decidir"
        supportTitle="Resuelve dudas antes de elegir si ya te compensa pedir propuesta o prefieres escribir por WhatsApp."
        supportPoints={[
          "Si ya tienes contexto suficiente, pasa a propuesta",
          "Si prefieres una respuesta rápida antes del briefing, usa WhatsApp",
          "Si solo te falta una aclaración puntual, usa contacto"
        ]}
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
