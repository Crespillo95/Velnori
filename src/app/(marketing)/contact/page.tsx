import { ActionTrustPanel } from "@/components/marketing/action-trust-panel";
import { ContactForm } from "@/components/marketing/contact-form";
import { PageHero } from "@/components/marketing/page-hero";
import { Card } from "@/components/ui/card";
import { getPublicPhone, siteConfig } from "@/lib/constants/site";
import { getRequestLocale } from "@/lib/i18n/request";
import { resolveQuoteReferenceContextBySlug } from "@/lib/demo/quote-reference-resolver";
import { getCtaLabels } from "@/lib/marketing/cta";
import { buildPageMetadata } from "@/lib/marketing/metadata";
import {
  resolveQuoteFlowSource,
  resolveQuoteReferenceFromSearchParams
} from "@/lib/marketing/quote-entry-context";
import { getPublicReplyWindowWithTimezone } from "@/lib/marketing/response-sla";
import {
  buildSimilarRequestPrefill,
  buildSimilarRequestPrefillFromValues
} from "@/lib/marketing/similar-request";

export async function generateMetadata() {
  return buildPageMetadata({
    title: {
      es: "Contacto para diseño web premium y automatización",
      en: "Contact us about premium web design and automation"
    },
    description: {
      es: "Escribe si necesitas una web premium, una landing page, una web corporativa o automatización para tu negocio y te orientamos con un siguiente paso claro.",
      en: "Write to us if you need a premium website, landing page, business website, or automation support and we will guide you to the right next step."
    },
    path: "/contact"
  });
}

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
  const locale = await getRequestLocale();
  const demoReference = await resolveQuoteReferenceContextBySlug(demoParam, locale);
  const proposalFlowSource = resolveQuoteFlowSource(resolvedSearchParams);
  const quoteReference = resolveQuoteReferenceFromSearchParams(resolvedSearchParams);
  const proposalMode = proposalFlowSource === "catalog_contract";
  const ctas = getCtaLabels(locale);
  const replyWindow = getPublicReplyWindowWithTimezone(locale);
  const defaultMessage =
    buildSimilarRequestPrefill(demoReference, locale) ??
    buildSimilarRequestPrefillFromValues({
      modelName: modelNameParam,
      modelDescription: modelDescriptionParam
    }, locale);
  const phone = getPublicPhone();
  const copy =
    locale === "en"
      ? {
          actionDescription:
            "Before writing, you can review the catalog, demos, public process, and reference pricing. Trust here does not depend on an empty form or a preliminary call.",
          actionItems: [
            {
              label: "Public catalog and demos",
              body: "You can review sectors, models, and live demos before writing to validate style, level, and direction."
            },
            {
              label: "Visible 6-step process",
              body: "The working path is published from diagnosis to delivery so you know what happens after the first contact."
            },
            {
              label: "Plans with reference pricing",
              body: "On /contratar you can review plans and extras before writing to us, without starting blind or depending on WhatsApp."
            }
          ],
          actionTitle:
            "Trust here does not depend only on copy: you can already validate the approach before writing.",
          channels: "Direct channels",
          description: `This route is for businesses that do not yet need a full brief or a call, but do need a clear answer to understand the next step. We reply by email ${replyWindow}.`,
          emailIntro: "Initial message",
          emailIntroText:
            "Tell us the question, the type of business, or the point you want to clarify. This route works best when you need written guidance before deciding whether a proposal or a call is necessary.",
          expectation: `Reply by email ${replyWindow}. We will tell you which option fits best: resolving it in writing, moving to proposal, or coordinating a call.`,
          heroEyebrow: "Direct contact",
          heroTitle:
            "Write to us if you still need to check fit, ask a question, or open the conversation.",
          messageLabel: "What do you need to clarify?",
          messagePlaceholder:
            "Tell us about the business, your question, and what you need to resolve before moving forward.",
          panelFit: "Best for",
          panelFitBody:
            "Businesses that are still structuring the project, comparing paths, or need an answer before moving to proposal or call.",
          panelNext: "What happens next",
          panelNextBody: `We review the message and reply by email ${replyWindow} with a direct answer, proposal, or call depending on the case.`,
          phoneLabel: "Phone",
          primarySupportLabel: "Best for",
          primarySupportPoints: [
            "If you want to validate whether the project fits what we do.",
            "If you need to solve one concrete question before choosing the next step.",
            "If you prefer to open the conversation in writing and organise the fit afterwards."
          ],
          primarySupportTitle:
            "Businesses that are still clarifying fit, need a short answer, or prefer to open the conversation in writing.",
          titleBlock:
            "It is the best route for an initial fit check or a question that does not yet need a full brief.",
          trustLabel: "Best for",
          submitLabel: "Send enquiry"
        }
      : {
          actionDescription:
            "Antes de escribir puedes revisar catálogo, demos, proceso público y precios orientativos. La confianza no depende de un formulario vacío ni de una llamada previa.",
          actionItems: [
            {
              label: "Catálogo y demos públicos",
              body: "Puedes ver sectores, modelos y demos navegables antes de escribir para validar estilo, nivel y enfoque."
            },
            {
              label: "Proceso visible en 6 pasos",
              body: "La ruta de trabajo está publicada desde diagnóstico hasta entrega para que sepas qué ocurre después del primer contacto."
            },
            {
              label: "Planes con precio de referencia",
              body: "En /contratar puedes revisar planes y extras antes de escribirnos, sin empezar a ciegas ni depender de WhatsApp."
            }
          ],
          actionTitle:
            "La confianza aquí no depende solo del copy: ya puedes validar el enfoque antes de escribir.",
          channels: "Canales directos",
          description: `Esta vía es para negocios que todavía no necesitan un briefing completo ni una llamada, pero sí una respuesta clara para saber por dónde seguir. Respondemos por email ${replyWindow}.`,
          emailIntro: "Mensaje inicial",
          emailIntroText:
            "Cuéntanos la duda, el tipo de negocio o el punto que quieres aclarar. Esta vía funciona mejor cuando necesitas una primera orientación por escrito antes de decidir si hace falta propuesta o llamada.",
          expectation: `Respuesta por email ${replyWindow}. Te diremos qué opción encaja mejor: resolverlo por escrito, pasar a propuesta o coordinar una llamada.`,
          heroEyebrow: "Contacto directo",
          heroTitle:
            "Escríbenos si todavía necesitas aclarar encaje, plantear una duda o abrir la conversación.",
          messageLabel: "Qué necesitas aclarar",
          messagePlaceholder:
            "Explícanos el negocio, tu duda y qué necesitas resolver antes de seguir.",
          panelFit: "Para quién encaja",
          panelFitBody:
            "Negocios que están ordenando el proyecto, comparando caminos o necesitan una respuesta antes de pasar a propuesta o llamada.",
          panelNext: "Qué pasa después",
          panelNextBody: `Revisamos el mensaje y te respondemos por email ${replyWindow} con respuesta directa, propuesta o llamada según el caso.`,
          phoneLabel: "Teléfono",
          primarySupportLabel: "Recomendada para",
          primarySupportPoints: [
            "Si quieres validar si el proyecto encaja con lo que hacemos.",
            "Si necesitas resolver una duda concreta antes de decidir el siguiente paso.",
            "Si prefieres abrir conversación por escrito y dejar que el encaje se ordene después."
          ],
          primarySupportTitle:
            "Negocios que todavía están aclarando el encaje, necesitan una respuesta breve o prefieren abrir la conversación por escrito.",
          titleBlock:
            "Es la mejor vía para un primer encaje o una consulta que todavía no pide briefing completo.",
          trustLabel: "Recomendada para",
          submitLabel: "Enviar consulta"
        };

  return (
    <>
      <PageHero
        eyebrow={copy.heroEyebrow}
        title={copy.heroTitle}
        description={copy.description}
        primaryCta={{ href: "#contacto-form", label: ctas.contact }}
        secondaryCta={{ href: "/quote", label: ctas.quote, variant: "secondary" }}
        supportLabel={copy.primarySupportLabel}
        supportTitle={copy.primarySupportTitle}
        supportPoints={copy.primarySupportPoints}
      />
      <section className="section-space pt-0">
        <div className="container-shell grid gap-8 xl:grid-cols-[0.9fr_1.1fr] xl:items-start">
          <div className="space-y-6">
            <Card variant="dark">
              <p className="subtle-kicker">{copy.trustLabel}</p>
              <h2 className="mt-4 max-w-[12ch] font-display text-[clamp(2.4rem,4vw,3.6rem)] leading-[0.92] tracking-[-0.05em] text-white">
                {copy.titleBlock}
              </h2>
              <div className="mt-6 grid gap-3 sm:grid-cols-2">
                <div className="rounded-[22px] border border-white/10 bg-white/6 px-5 py-4 sm:col-span-2">
                  <p className="subtle-kicker">{copy.panelFit}</p>
                  <p className="mt-3 text-sm leading-7 text-white/76">
                    {copy.panelFitBody}
                  </p>
                </div>
                <div className="rounded-[22px] border border-white/10 bg-white/6 px-5 py-4">
                  <p className="subtle-kicker">{copy.panelNext}</p>
                  <p className="mt-3 text-sm leading-7 text-white/76">
                    {copy.panelNextBody}
                  </p>
                </div>
                <div className="rounded-[22px] border border-white/10 bg-white/6 px-5 py-4">
                  <p className="subtle-kicker">{copy.channels}</p>
                  <p className="mt-3 text-sm leading-7 text-white/76">
                    Email: {siteConfig.email}
                    {phone ? (
                      <>
                        <br />
                        {copy.phoneLabel}: {phone}
                      </>
                    ) : null}
                  </p>
                </div>
              </div>
            </Card>
            <ActionTrustPanel
              description={copy.actionDescription}
              items={copy.actionItems}
              title={copy.actionTitle}
            />
          </div>
          <div id="contacto-form">
            <ContactForm
              defaultMessage={defaultMessage}
              expectationText={copy.expectation}
              introEyebrow={copy.emailIntro}
              introText={copy.emailIntroText}
              messageLabel={copy.messageLabel}
              messagePlaceholder={copy.messagePlaceholder}
              proposalFlowSource={proposalFlowSource}
              proposalMode={proposalMode}
              quoteReference={quoteReference}
              submitLabel={copy.submitLabel}
            />
          </div>
        </div>
      </section>
    </>
  );
}
