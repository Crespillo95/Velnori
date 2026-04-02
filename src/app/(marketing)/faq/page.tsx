import { FaqList } from "@/components/marketing/faq-list";
import { FinalCta } from "@/components/marketing/final-cta";
import { PageHero } from "@/components/marketing/page-hero";
import { StructuredData } from "@/components/seo/structured-data";
import { getRequestLocale } from "@/lib/i18n/request";
import { getFaqs } from "@/lib/data/queries";
import { getCtaLabels } from "@/lib/marketing/cta";
import { buildPageMetadata } from "@/lib/marketing/metadata";
import { getWhatsAppCta, whatsappButtonClassName } from "@/lib/marketing/whatsapp";
import { buildBreadcrumbSchema, buildFaqSchema, buildSchemaGraph } from "@/lib/seo/schema";

export async function generateMetadata() {
  return buildPageMetadata({
    title: {
      es: "FAQ sobre diseño web premium y automatización",
      en: "FAQ about premium web design and automation"
    },
    description: {
      es: "Resuelve dudas sobre diseño web premium, landing pages, sectores, automatización, tiempos y contratación antes de pedir propuesta o una llamada.",
      en: "Answer common questions about premium web design, landing pages, sectors, automation, timelines, and the hiring process."
    },
    path: "/faq"
  });
}

export default async function FAQPage() {
  const locale = await getRequestLocale();
  const faqs = await getFaqs(locale);
  const ctas = getCtaLabels(locale);
  const whatsappCta = getWhatsAppCta(locale);
  const faqSchema = buildSchemaGraph(
    buildBreadcrumbSchema([
      { name: locale === "en" ? "Home" : "Inicio", path: "/" },
      { name: "FAQ", path: "/faq" }
    ]),
    buildFaqSchema(
      faqs.map((faq) => ({
        question: faq.question,
        answer: faq.answer
      }))
    )
  );
  const copy =
    locale === "en"
      ? {
          description:
            "Website types, sectors, timelines, adaptable demos, features, and the proposal process explained clearly.",
          eyebrow: "FAQ",
          supportLabel: "How to decide",
          supportPoints: [
            "If you already have enough context, move to proposal",
            "If you want a quick answer before the brief, use WhatsApp",
            "If you only need one clarification, use contact"
          ],
          supportTitle:
            "Resolve doubts before deciding whether it already makes sense to request a proposal or you prefer to write on WhatsApp.",
          title:
            "Frequently asked questions to understand what Velnori-Web does and how the project moves forward."
        }
      : {
          description:
            "Tipo de webs, sectores, tiempos, demos adaptables, funcionalidades y forma de solicitar propuesta explicados con claridad.",
          eyebrow: "FAQ",
          supportLabel: "Cómo decidir",
          supportPoints: [
            "Si ya tienes contexto suficiente, pasa a propuesta",
            "Si prefieres una respuesta rápida antes del briefing, usa WhatsApp",
            "Si solo te falta una aclaración puntual, usa contacto"
          ],
          supportTitle:
            "Resuelve dudas antes de elegir si ya te compensa pedir propuesta o prefieres escribir por WhatsApp.",
          title:
            "Preguntas frecuentes para entender qué hace Velnori-Web y cómo se contrata el proyecto."
        };

  return (
    <>
      <StructuredData data={faqSchema} />
      <PageHero
        eyebrow={copy.eyebrow}
        title={copy.title}
        description={copy.description}
        primaryCta={{ href: "/quote", label: ctas.quote }}
        secondaryCta={{
          ariaLabel: whatsappCta.ariaLabel,
          className: whatsappButtonClassName,
          href: whatsappCta.href,
          label: whatsappCta.label,
          rel: "noopener noreferrer",
          target: "_blank"
        }}
        supportLabel={copy.supportLabel}
        supportTitle={copy.supportTitle}
        supportPoints={copy.supportPoints}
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
