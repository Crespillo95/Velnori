import { ContactForm } from "@/components/marketing/contact-form";
import { PageHero } from "@/components/marketing/page-hero";
import { Card } from "@/components/ui/card";
import { getPublicPhone, siteConfig } from "@/lib/constants/site";
import { resolveQuoteReferenceContextBySlug } from "@/lib/demo/quote-reference-resolver";
import { ctaLabels } from "@/lib/marketing/cta";
import { buildPageMetadata } from "@/lib/marketing/metadata";
import {
  buildSimilarRequestPrefill,
  buildSimilarRequestPrefillFromValues
} from "@/lib/marketing/similar-request";

export const metadata = buildPageMetadata({
  title: "Contacto para pedir una web profesional",
  description:
    "Escribe a Velnori-Web si necesitas una web premium para tu negocio. Revisamos sector, objetivos y siguiente paso con una respuesta clara.",
  path: "/contact"
});

export default async function ContactPage({
  searchParams
}: {
  searchParams?: Promise<Record<string, string | string[] | undefined>>;
}) {
  const resolvedSearchParams = searchParams ? await searchParams : {};
  const demoParam = Array.isArray(resolvedSearchParams.demo)
    ? resolvedSearchParams.demo[0]
    : resolvedSearchParams.demo;
  const modelNameParam = Array.isArray(resolvedSearchParams.modelName)
    ? resolvedSearchParams.modelName[0]
    : resolvedSearchParams.modelName;
  const modelDescriptionParam = Array.isArray(resolvedSearchParams.modelDescription)
    ? resolvedSearchParams.modelDescription[0]
    : resolvedSearchParams.modelDescription;
  const demoReference = await resolveQuoteReferenceContextBySlug(demoParam);
  const defaultMessage =
    buildSimilarRequestPrefill(demoReference) ??
    buildSimilarRequestPrefillFromValues({
      modelName: modelNameParam,
      modelDescription: modelDescriptionParam
    });
  const phone = getPublicPhone();

  return (
    <>
      <PageHero
        eyebrow="Contacto directo"
        title="Escríbenos si todavía necesitas aclarar encaje, plantear una duda o abrir la conversación."
        description="Esta vía es para negocios que todavía no necesitan un briefing completo ni una llamada, pero sí una respuesta clara para saber por dónde seguir. Respondemos por email en el siguiente tramo laborable."
        primaryCta={{ href: "#contacto-form", label: "Escribir ahora" }}
        secondaryCta={{ href: "/quote", label: ctaLabels.quote, variant: "secondary" }}
        supportLabel="Recomendada para"
        supportTitle="Negocios que todavía están aclarando el encaje, necesitan una respuesta breve o prefieren abrir la conversación por escrito."
        supportPoints={[
          "Si quieres validar si el proyecto encaja con lo que hacemos.",
          "Si necesitas resolver una duda concreta antes de decidir el siguiente paso.",
          "Si prefieres abrir conversación por escrito y dejar que el encaje se ordene después."
        ]}
      />
      <section className="section-space pt-0">
        <div className="container-shell grid gap-8 xl:grid-cols-[0.9fr_1.1fr] xl:items-start">
          <div>
            <Card variant="dark">
              <p className="subtle-kicker">Recomendada para</p>
              <h2 className="mt-4 max-w-[12ch] font-display text-[clamp(2.4rem,4vw,3.6rem)] leading-[0.92] tracking-[-0.05em] text-white">
                Es la mejor vía para un primer encaje o una consulta que todavía no pide briefing completo.
              </h2>
              <div className="mt-6 grid gap-3 sm:grid-cols-2">
                <div className="rounded-[22px] border border-white/10 bg-white/6 px-5 py-4 sm:col-span-2">
                  <p className="subtle-kicker">Para quién encaja</p>
                  <p className="mt-3 text-sm leading-7 text-white/76">
                    Negocios que están ordenando el proyecto, comparando caminos o necesitan una respuesta antes de pasar a propuesta o llamada.
                  </p>
                </div>
                <div className="rounded-[22px] border border-white/10 bg-white/6 px-5 py-4">
                  <p className="subtle-kicker">Qué pasa después</p>
                  <p className="mt-3 text-sm leading-7 text-white/76">
                    Revisamos el mensaje y te respondemos por email en el siguiente tramo laborable con respuesta directa, propuesta o llamada según el caso.
                  </p>
                </div>
                <div className="rounded-[22px] border border-white/10 bg-white/6 px-5 py-4">
                  <p className="subtle-kicker">Canales directos</p>
                  <p className="mt-3 text-sm leading-7 text-white/76">
                    Email: {siteConfig.email}
                    {phone ? (
                      <>
                        <br />
                        Teléfono: {phone}
                      </>
                    ) : null}
                  </p>
                </div>
              </div>
            </Card>
          </div>
          <div id="contacto-form">
            <ContactForm
              defaultMessage={defaultMessage}
              expectationText="Respuesta por email en el siguiente tramo laborable. Te diremos qué opción encaja mejor: resolverlo por escrito, pasar a propuesta o coordinar una llamada."
              introEyebrow="Mensaje inicial"
              introText="Cuéntanos la duda, el tipo de negocio o el punto que quieres aclarar. Esta vía funciona mejor cuando necesitas una primera orientación por escrito antes de decidir si hace falta propuesta o llamada."
              messageLabel="Qué necesitas aclarar"
              messagePlaceholder="Explícanos el negocio, tu duda y qué necesitas resolver antes de seguir."
              submitLabel="Enviar consulta"
            />
          </div>
        </div>
      </section>
    </>
  );
}
