import { ActionTrustPanel } from "@/components/marketing/action-trust-panel";
import { QuoteForm } from "@/components/marketing/quote-form";
import { PageHero } from "@/components/marketing/page-hero";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { getRequestLocale } from "@/lib/i18n/request";
import {
  buildQuoteReferencePrefill,
  resolveQuoteReferenceContextBySlug
} from "@/lib/demo/quote-reference-resolver";
import {
  resolveQuoteFlowSource,
  resolveQuoteReferenceFromSearchParams
} from "@/lib/marketing/quote-entry-context";
import {
  getContractingPlanBySlug,
  type ContractingPlanSlug
} from "@/lib/marketing/contracting";
import { getCtaLabels } from "@/lib/marketing/cta";
import { buildPageMetadata } from "@/lib/marketing/metadata";
import { getPublicReplyWindowWithTimezone } from "@/lib/marketing/response-sla";
import { getWhatsAppCta, whatsappButtonClassName } from "@/lib/marketing/whatsapp";

export async function generateMetadata() {
  return buildPageMetadata({
    title: {
      es: "Presupuesto para diseño web y automatización",
      en: "Quote for web design and automation"
    },
    description: {
      es: "Envía el briefing para recibir una propuesta de diseño web premium, landing page, automatización o desarrollo a medida según sector, alcance y objetivo comercial.",
      en: "Send your brief to receive a proposal for premium web design, landing pages, automation, or custom development based on sector, scope, and commercial intent."
    },
    path: "/quote"
  });
}

export default async function QuotePage({
  searchParams
}: {
  searchParams?: Promise<Record<string, string | string[] | undefined>>;
}) {
  const resolvedSearchParams = searchParams ? await searchParams : {};
  const budgetRangeParam = Array.isArray(resolvedSearchParams.budgetRange)
    ? resolvedSearchParams.budgetRange[0]
    : resolvedSearchParams.budgetRange;
  const modelDescriptionParam = Array.isArray(resolvedSearchParams.modelDescription)
    ? resolvedSearchParams.modelDescription[0]
    : resolvedSearchParams.modelDescription;
  const demoParam = Array.isArray(resolvedSearchParams.demo)
    ? resolvedSearchParams.demo[0]
    : resolvedSearchParams.demo;
  const objectivesParam = Array.isArray(resolvedSearchParams.objectives)
    ? resolvedSearchParams.objectives[0]
    : resolvedSearchParams.objectives;
  const planParam = Array.isArray(resolvedSearchParams.plan)
    ? resolvedSearchParams.plan[0]
    : resolvedSearchParams.plan;
  const projectTypeParam = Array.isArray(resolvedSearchParams.projectType)
    ? resolvedSearchParams.projectType[0]
    : resolvedSearchParams.projectType;
  const referencesParam = Array.isArray(resolvedSearchParams.references)
    ? resolvedSearchParams.references[0]
    : resolvedSearchParams.references;
  const timelineParam = Array.isArray(resolvedSearchParams.timeline)
    ? resolvedSearchParams.timeline[0]
    : resolvedSearchParams.timeline;
  const flowSource = resolveQuoteFlowSource(resolvedSearchParams);
  const quoteReference = resolveQuoteReferenceFromSearchParams(resolvedSearchParams);
  const locale = await getRequestLocale();
  const demoReference = await resolveQuoteReferenceContextBySlug(demoParam, locale);
  const referencePrefill =
    referencesParam && referencesParam.trim()
      ? referencesParam
      : modelDescriptionParam && modelDescriptionParam.trim()
      ? modelDescriptionParam
      : buildQuoteReferencePrefill(demoReference, locale);
  const draftStorageKey =
    demoParam === "premium-lawyer-demo" ? "velnori:lawyer-intake-draft" : undefined;
  const selectedPlan = planParam
    ? getContractingPlanBySlug(planParam as ContractingPlanSlug, locale)
    : undefined;
  const planContext = selectedPlan?.name ?? projectTypeParam?.trim();
  const ctas = getCtaLabels(locale);
  const whatsappCta = getWhatsAppCta(locale);
  const replyWindow = getPublicReplyWindowWithTimezone(locale);
  const introText =
    draftStorageKey
      ? locale === "en"
        ? "If you are coming from the legal demo, we brought the initial context without exposing it in the URL. Review it, complete the brief, and send it whenever you want."
        : "Si vienes desde la demo legal, hemos traído el contexto inicial sin exponerlo en la URL. Revísalo, completa el briefing y envíalo cuando quieras."
      : planContext
        ? locale === "en"
          ? `You arrived with the ${planContext} plan already selected. Review the context, adjust what is needed, and send the brief to close the next step.`
          : `Has llegado con el plan ${planContext} ya seleccionado. Revisa el contexto, ajusta lo necesario y envía el briefing para cerrar el siguiente paso.`
      : locale === "en"
        ? "This form is designed for projects with enough context. The clearer the brief, the clearer the evaluation of the next step."
        : "Este formulario está pensado para proyectos con contexto suficiente. Cuanto más claro llegue el briefing, más clara será la valoración del siguiente paso.";
  const copy =
    locale === "en"
      ? {
          actionDescription:
            "Before sending the brief, you can review the studio's public references: catalog, live demos, visible process, and plans with reference pricing.",
          actionItems: [
            {
              label: "Public catalog and demos",
              body: "You can enter live demos and come back to the main site to compare direction before requesting a proposal."
            },
            {
              label: "Visible 6-step process",
              body: "The process page makes it clear how we move from the brief to delivery, without opaque gaps in between."
            },
            {
              label: "Plans with reference pricing",
              body: "If you are arriving from /contratar, you can already compare a visible base of scope and price before sending the brief."
            }
          ],
          actionTitle:
            "This is not an empty form drop: there is a visible base and a manual review behind it.",
          description: `The brief is the right route for businesses that already know what they need to solve and want a more serious assessment of scope, direction, and the next step. We reply by email ${replyWindow}.`,
          expectationText: `Reply by email ${replyWindow}. You will receive an initial assessment, a specific clarification, or the recommended next step before we close the proposal.`,
          heroEyebrow: "Proposal",
          heroTitle: "Use this route when you can already explain the project with enough context.",
          formEyebrow: "Proposal brief",
          objectivesPlaceholder:
            "Describe the project, what it should solve, and the level of solution you are looking for.",
          referencesPlaceholder:
            "Share references, links, available materials, or notes that help us assess the case.",
          inlineChecklist: [
            "What the website should solve and which business or team it is for.",
            "What visual references, examples, or level of solution you are looking for.",
            "What approximate scope you imagine and which materials or timings are already on the table.",
            "What you receive next: an initial assessment, a clarification request, or the most useful next-step proposal."
          ],
          panelTitle:
            "The brief works best when you can already provide enough context to assess the project.",
          planLabels: {
            next: "What happens now",
            nextBody: "Complete a guided 2-4 min brief with the plan already preselected.",
            price: "Reference price",
            return: "Clear way back",
            returnBody:
              "If you want to compare again, you have the direct route without losing the plan context.",
            selected: "Selected plan"
          },
          comparePlans: "Compare plans again",
          seeProcess: "See process before sending",
          primarySupportLabel: "Best for",
          primarySupportPoints: [
            "If you can explain sector, goals, and the type of solution you need.",
            "If you already have references, materials, or a reasonably defined idea of scope.",
            "If you expect a more concrete recommendation than a simple first contact."
          ],
          primarySupportTitle:
            "Businesses that can already share scope, references, and goals with enough context for a serious proposal assessment.",
          reviewEyebrow: "Best for",
          submitLabel: "Send brief"
        }
      : {
          actionDescription:
            "Antes de enviar el briefing puedes revisar referencias públicas del estudio: catálogo, demos navegables, proceso visible y planes con precio de referencia.",
          actionItems: [
            {
              label: "Catálogo y demos públicos",
              body: "Puedes entrar a demos reales y volver al sitio principal para comparar enfoque antes de pedir propuesta."
            },
            {
              label: "Proceso visible en 6 pasos",
              body: "La página de proceso deja claro cómo pasamos del briefing a la entrega, sin zonas opacas entre medias."
            },
            {
              label: "Planes con precio de referencia",
              body: "Si vienes desde /contratar ya puedes comparar una base visible de alcance y precio antes de enviar el briefing."
            }
          ],
          actionTitle:
            "Aquí no cae un formulario vacío: hay una base visible y una revisión manual detrás.",
          description: `El briefing es el camino adecuado para negocios que ya saben qué quieren resolver y necesitan una valoración más seria del alcance, la dirección y el siguiente paso. Respondemos por email ${replyWindow}.`,
          expectationText: `Respuesta por email ${replyWindow}. Recibirás una valoración inicial, una aclaración concreta o la recomendación del siguiente paso antes de cerrar propuesta.`,
          heroEyebrow: "Propuesta",
          heroTitle: "Usa esta vía cuando ya puedes explicar el proyecto con suficiente contexto.",
          formEyebrow: "Briefing para propuesta",
          objectivesPlaceholder:
            "Describe el proyecto, qué debe resolver y qué nivel de solución estás buscando.",
          referencesPlaceholder:
            "Comparte referencias, links, materiales disponibles o notas que ayuden a valorar el caso.",
          inlineChecklist: [
            "Qué debe resolver la web y para qué negocio o equipo se está planteando.",
            "Qué referencias visuales, ejemplos o nivel de solución estás buscando.",
            "Qué alcance aproximado imaginas y qué materiales o plazos ya tienes sobre la mesa.",
            "Qué recibirás después: una valoración inicial, una petición de aclaración o la propuesta del siguiente paso más útil."
          ],
          panelTitle:
            "El briefing funciona mejor cuando ya puedes dar contexto suficiente para valorar el proyecto.",
          planLabels: {
            next: "Qué pasa ahora",
            nextBody: "Completa un briefing guiado de 2-4 min con el plan ya preseleccionado.",
            price: "Precio de referencia",
            return: "Vuelta clara",
            returnBody:
              "Si quieres volver a comparar, tienes la ruta directa sin perder el contexto del plan.",
            selected: "Plan seleccionado"
          },
          comparePlans: "Volver a comparar planes",
          seeProcess: "Ver proceso antes de enviar",
          primarySupportLabel: "Recomendada para",
          primarySupportPoints: [
            "Si puedes explicar sector, objetivos y tipo de solución que necesitas.",
            "Si ya tienes referencias, materiales o una idea razonablemente definida del alcance.",
            "Si esperas una recomendación más concreta que un simple primer contacto."
          ],
          primarySupportTitle:
            "Negocios que ya pueden compartir alcance, referencias y objetivo con suficiente contexto para valorar una propuesta seria.",
          reviewEyebrow: "Recomendada para",
          submitLabel: "Enviar briefing"
        };

  return (
    <>
      <PageHero
        eyebrow={copy.heroEyebrow}
        title={copy.heroTitle}
        description={copy.description}
        primaryCta={{ href: "#briefing-form", label: ctas.quote }}
        secondaryCta={{
          ariaLabel: whatsappCta.ariaLabel,
          className: whatsappButtonClassName,
          href: whatsappCta.href,
          label: whatsappCta.label,
          rel: "noopener noreferrer",
          target: "_blank"
        }}
        supportLabel={copy.primarySupportLabel}
        supportTitle={copy.primarySupportTitle}
        supportPoints={copy.primarySupportPoints}
      />
      <section className="section-space pt-0">
        <div className="container-shell grid gap-8 xl:grid-cols-[0.9fr_1.1fr] xl:items-start">
          <div className="space-y-6">
            <Card variant="dark">
              <p className="subtle-kicker">{copy.reviewEyebrow}</p>
              <h2 className="mt-4 max-w-[13ch] font-display text-[clamp(2.35rem,4vw,3.45rem)] leading-[0.92] tracking-[-0.05em] text-white">
                {copy.panelTitle}
              </h2>
              <div className="mt-6 grid gap-3">
                {copy.inlineChecklist.map((item) => (
                  <div className="rounded-[20px] border border-white/10 bg-white/6 px-4 py-4 text-sm leading-7 text-white/76" key={item}>
                    {item}
                  </div>
                ))}
              </div>
            </Card>
            <ActionTrustPanel
              description={copy.actionDescription}
              items={copy.actionItems}
              title={copy.actionTitle}
            />
          </div>
          <div id="briefing-form">
            {selectedPlan ? (
              <Card className="mb-6 border-[#6fc8da]/18 bg-[linear-gradient(180deg,rgba(12,27,43,0.96),rgba(8,18,30,0.88))]" variant="dark">
                <p className="subtle-kicker">{copy.planLabels.selected}</p>
                <h2 className="mt-4 max-w-[14ch] font-display text-[clamp(2rem,3vw,2.8rem)] leading-[0.94] tracking-[-0.05em] text-white">
                  {selectedPlan.name}
                </h2>
                <div className="mt-5 grid gap-3 sm:grid-cols-3">
                  <div className="rounded-[20px] border border-white/10 bg-white/6 px-4 py-4 text-sm leading-7 text-white/76">
                    <p className="text-[11px] uppercase tracking-[0.24em] text-white/42">
                      {copy.planLabels.price}
                    </p>
                    <p className="mt-3 text-white">{selectedPlan.priceLabel}</p>
                  </div>
                  <div className="rounded-[20px] border border-white/10 bg-white/6 px-4 py-4 text-sm leading-7 text-white/76">
                    <p className="text-[11px] uppercase tracking-[0.24em] text-white/42">
                      {copy.planLabels.next}
                    </p>
                    <p className="mt-3 text-white/76">
                      {copy.planLabels.nextBody}
                    </p>
                  </div>
                  <div className="rounded-[20px] border border-white/10 bg-white/6 px-4 py-4 text-sm leading-7 text-white/76">
                    <p className="text-[11px] uppercase tracking-[0.24em] text-white/42">
                      {copy.planLabels.return}
                    </p>
                    <p className="mt-3 text-white/76">
                      {copy.planLabels.returnBody}
                    </p>
                  </div>
                </div>
                <div className="mt-5 flex flex-wrap gap-3">
                  <Button href="/contratar#planes" variant="secondary">
                    {copy.comparePlans}
                  </Button>
                  <Button href="/process" variant="ghost">
                    {copy.seeProcess}
                  </Button>
                </div>
              </Card>
            ) : null}
            <QuoteForm
              budgetRangeDefaultValue={budgetRangeParam}
              defaultServiceId={selectedPlan?.slug}
              draftStorageKey={draftStorageKey}
              expectationText={copy.expectationText}
              introEyebrow={copy.formEyebrow}
              introText={introText}
              objectivesDefaultValue={objectivesParam}
              objectivesPlaceholder={copy.objectivesPlaceholder}
              projectTypeDefaultValue={projectTypeParam}
              quoteReference={quoteReference}
              referencesDefaultValue={referencePrefill}
              referencesPlaceholder={copy.referencesPlaceholder}
              source={flowSource}
              submitLabel={copy.submitLabel}
              timelineDefaultValue={timelineParam}
            />
          </div>
        </div>
      </section>
    </>
  );
}
