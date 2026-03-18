import { QuoteForm } from "@/components/marketing/quote-form";
import { PageHero } from "@/components/marketing/page-hero";
import { Card } from "@/components/ui/card";
import {
  buildQuoteReferencePrefill,
  resolveQuoteReferenceContextBySlug
} from "@/lib/demo/quote-reference-resolver";
import { ctaLabels } from "@/lib/marketing/cta";
import { buildPageMetadata } from "@/lib/marketing/metadata";
import { whatsappButtonClassName, whatsappCta } from "@/lib/marketing/whatsapp";

export const metadata = buildPageMetadata({
  title: "Pedir propuesta para tu página web",
  description:
    "Envía el briefing de tu proyecto para recibir una propuesta clara según el sector, alcance, referencias y objetivo comercial de la web.",
  path: "/quote"
});

export default async function QuotePage({
  searchParams
}: {
  searchParams?: Promise<Record<string, string | string[] | undefined>>;
}) {
  const resolvedSearchParams = searchParams ? await searchParams : {};
  const modelDescriptionParam = Array.isArray(resolvedSearchParams.modelDescription)
    ? resolvedSearchParams.modelDescription[0]
    : resolvedSearchParams.modelDescription;
  const demoParam = Array.isArray(resolvedSearchParams.demo)
    ? resolvedSearchParams.demo[0]
    : resolvedSearchParams.demo;
  const demoReference = await resolveQuoteReferenceContextBySlug(demoParam);
  const referencePrefill =
    modelDescriptionParam && modelDescriptionParam.trim()
      ? modelDescriptionParam
      : buildQuoteReferencePrefill(demoReference);
  const draftStorageKey =
    demoParam === "premium-lawyer-demo" ? "velnori:lawyer-intake-draft" : undefined;
  const introText =
    draftStorageKey
      ? "Si vienes desde la demo legal, hemos traído el contexto inicial sin exponerlo en la URL. Revísalo, completa el briefing y envíalo cuando quieras."
      : "Este formulario está pensado para proyectos con contexto suficiente. Cuanto más claro llegue el briefing, más clara será la valoración del siguiente paso.";

  return (
    <>
      <PageHero
        eyebrow="Propuesta"
        title="Usa esta vía cuando ya puedes explicar el proyecto con suficiente contexto."
        description="El briefing es el camino adecuado para negocios que ya saben qué quieren resolver y necesitan una valoración más seria del alcance, la dirección y el siguiente paso. Respondemos por email en el siguiente tramo laborable."
        primaryCta={{ href: "#briefing-form", label: ctaLabels.quote }}
        secondaryCta={{
          ariaLabel: whatsappCta.ariaLabel,
          className: whatsappButtonClassName,
          href: whatsappCta.href,
          label: whatsappCta.label,
          rel: "noopener noreferrer",
          target: "_blank"
        }}
        supportLabel="Recomendada para"
        supportTitle="Negocios que ya pueden compartir alcance, referencias y objetivo con suficiente contexto para valorar una propuesta seria."
        supportPoints={[
          "Si puedes explicar sector, objetivos y tipo de solución que necesitas.",
          "Si ya tienes referencias, materiales o una idea razonablemente definida del alcance.",
          "Si esperas una recomendación más concreta que un simple primer contacto."
        ]}
      />
      <section className="section-space pt-0">
        <div className="container-shell grid gap-8 xl:grid-cols-[0.9fr_1.1fr] xl:items-start">
          <div>
            <Card variant="dark">
              <p className="subtle-kicker">Recomendada para</p>
              <h2 className="mt-4 max-w-[13ch] font-display text-[clamp(2.35rem,4vw,3.45rem)] leading-[0.92] tracking-[-0.05em] text-white">
                El briefing funciona mejor cuando ya puedes dar contexto suficiente para valorar el proyecto.
              </h2>
              <div className="mt-6 grid gap-3">
                {[
                  "Qué debe resolver la web y para qué negocio o equipo se está planteando.",
                  "Qué referencias visuales, ejemplos o nivel de solución estás buscando.",
                  "Qué alcance aproximado imaginas y qué materiales o plazos ya tienes sobre la mesa.",
                  "Qué recibirás después: una valoración inicial, una petición de aclaración o la propuesta del siguiente paso más útil."
                ].map((item) => (
                  <div className="rounded-[20px] border border-white/10 bg-white/6 px-4 py-4 text-sm leading-7 text-white/76" key={item}>
                    {item}
                  </div>
                ))}
              </div>
            </Card>
          </div>
          <div id="briefing-form">
            <QuoteForm
              draftStorageKey={draftStorageKey}
              expectationText="Respuesta por email en el siguiente tramo laborable. Recibirás una valoración inicial, una aclaración concreta o la recomendación del siguiente paso antes de cerrar propuesta."
              introEyebrow="Briefing para propuesta"
              introText={introText}
              objectivesPlaceholder="Describe el proyecto, qué debe resolver y qué nivel de solución estás buscando."
              referencesDefaultValue={referencePrefill}
              referencesPlaceholder="Comparte referencias, links, materiales disponibles o notas que ayuden a valorar el caso."
              submitLabel="Enviar briefing"
            />
          </div>
        </div>
      </section>
    </>
  );
}
