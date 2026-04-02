import { ActionTrustPanel } from "@/components/marketing/action-trust-panel";
import { BookingForm } from "@/components/marketing/booking-form";
import { CallRequestForm } from "@/components/marketing/call-request-form";
import { PageHero } from "@/components/marketing/page-hero";
import { Card } from "@/components/ui/card";
import { getAvailableSlots } from "@/lib/calendar";
import { getRequestLocale } from "@/lib/i18n/request";
import { getCtaLabels } from "@/lib/marketing/cta";
import { buildPageMetadata } from "@/lib/marketing/metadata";
import { getPublicReplyWindowWithTimezone } from "@/lib/marketing/response-sla";

export async function generateMetadata() {
  return buildPageMetadata({
    title: {
      es: "Llamada para diseño web premium y automatización",
      en: "Call about premium web design and automation"
    },
    description: {
      es: "Solicita una llamada para revisar el enfoque, alcance y siguiente paso de una web premium, landing page o automatización para tu negocio.",
      en: "Request a call to review the direction, scope, and next step for a premium website, landing page, or automation project."
    },
    path: "/book"
  });
}

export default async function BookPage() {
  const locale = await getRequestLocale();
  const slots = await getAvailableSlots();
  const hasSlots = slots.length > 0;
  const ctas = getCtaLabels(locale);
  const replyWindow = getPublicReplyWindowWithTimezone(locale);
  const copy =
    locale === "en"
      ? {
          actionDescription:
            "The call is positioned as a real fit review, not as an automatic calendar without context. If no public slots are visible, there is still a useful route forward.",
          actionItems: [
            {
              label: "Real availability",
              body: hasSlots
                ? "We show real slots and the final confirmation is handled manually to avoid double-bookings or fake automation."
                : "Even without visible availability, we still collect context and preferences to suggest the best manual alternative."
            },
            {
              label: "Preparation beforehand",
              body: "The call is based on the context you leave so we can enter with real judgement about scope, priority, and next step."
            },
            {
              label: "Clear outcome",
              body: "The conversation ends with a useful direction: proposal, additional clarification, or confirmation of the right slot."
            },
            {
              label: "Visible process and plans",
              body: "If you want to validate fit before the call, you also have the public process, catalog, demos, and plans with reference pricing."
            }
          ],
          actionTitle:
            "The call is confirmed against real availability and enough context to make it worthwhile.",
          availabilityNote: `When you send the request, we hold that slot and the studio confirms the conversation details manually ${replyWindow}.`,
          bookingExpectation: `Manual confirmation by email ${replyWindow}. If the slot needs adjusting, we will propose the closest alternative in the same conversation.`,
          bookingIntro: "Choose a real slot and add the minimum context so the call helps organise direction, scope, and the next step.",
          callExpectation: `Reply by email ${replyWindow} with a proposed slot, clarification, or the most useful next step so the process does not stall.`,
          callIntro:
            "Tell us about the project, the urgency, and the time windows that fit you best. This route still lets us coordinate the call without depending on a public calendar.",
          cardItems:
            hasSlots
              ? [
                  "It works for projects with several open decisions or with more fit complexity.",
                  "It is useful when several people need to align or the final format is still being defined.",
                  "The usual outcome is clearer direction, a later proposal, or a better focused definition phase."
                ]
              : [
                  "You leave us context, urgency, and the time windows that fit you best.",
                  "We review real availability and reply with confirmation or a useful alternative by email.",
                  "You receive a useful commercial outcome, not an internal note or an empty calendar."
                ],
          cardTitle: hasSlots
            ? "This is the right route when speaking live helps more than continuing by message."
            : "No public calendar does not mean losing the path or going back to a dead page.",
          description: hasSlots
            ? "This route fits when you would rather align direction, scope, and the next step live. We show real availability and confirm the conversation manually, without selling fake automation."
            : `Leave us the context and the time windows that fit you best. We review real availability and reply by email ${replyWindow} with a clear confirmation or alternative.`,
          heroEyebrow: "Call request",
          heroTitle: hasSlots
            ? "Request a call when speaking helps organise the project and close the next step with better judgement."
            : "Request a call and we will suggest the best time window even if there is no public calendar visible today.",
          introEyebrow: "Call request",
          supportLabel: "Best for",
          supportPoints: hasSlots
            ? [
                "Use this route when several decisions are still open and talking helps more than writing.",
                `Manual confirmation arrives by email ${replyWindow}.`,
                "If the slot needs adjusting, we refine it with you in the same conversation."
              ]
            : [
                "Leave us context and preferred slots even if the public calendar is not open right now.",
                `We review real availability and reply by email ${replyWindow} with a confirmation or alternative.`,
                "The outcome is still a conversation or a clear next step, not an empty calendar."
              ],
          supportTitle: hasSlots
            ? "Cases where organising the project by talking helps you decide better than continuing only in writing."
            : "Cases where a call is still the best route even if there are no visible public slots today."
        }
      : {
          actionDescription:
            "La llamada se plantea como una revisión real del encaje, no como una agenda automática sin contexto. Si no hay huecos públicos, seguimos dejando una salida útil.",
          actionItems: [
            {
              label: "Disponibilidad real",
              body: hasSlots
                ? "Mostramos franjas reales y la confirmación final se hace manualmente para evitar dobles reservas o automatizaciones falsas."
                : "Aunque no haya agenda visible, seguimos recogiendo contexto y preferencias para proponerte la mejor alternativa manualmente."
            },
            {
              label: "Preparación previa",
              body: "La llamada se apoya en el contexto que nos dejes para entrar ya con criterio sobre alcance, prioridad y siguiente paso."
            },
            {
              label: "Salida clara",
              body: "La conversación termina con una dirección útil: propuesta, aclaración adicional o confirmación de la franja correcta."
            },
            {
              label: "Proceso y contratación visibles",
              body: "Si antes de la llamada quieres validar encaje, también tienes proceso público, catálogo, demos y planes con precio de referencia."
            }
          ],
          actionTitle:
            "La llamada se confirma sobre disponibilidad real y con el contexto suficiente para que tenga sentido.",
          availabilityNote: `Al enviar la solicitud bloqueamos esa franja y el estudio te confirma manualmente los detalles de la conversación ${replyWindow}.`,
          bookingExpectation: `Confirmación manual por email ${replyWindow}. Si hay que ajustar la franja, te propondremos la alternativa más cercana en la misma conversación.`,
          bookingIntro:
            "Elige un horario real y añade el contexto mínimo para que la llamada sirva para ordenar enfoque, alcance y siguiente paso.",
          callExpectation: `Respuesta por email ${replyWindow} con una propuesta de franja, una aclaración o el siguiente paso más útil para no dejar el proceso parado.`,
          callIntro:
            "Cuéntanos el proyecto, la urgencia y las franjas que mejor te encajan. Esta vía sigue permitiendo coordinar la llamada sin depender de una agenda pública visible.",
          cardItems:
            hasSlots
              ? [
                  "Sirve para proyectos con varias decisiones abiertas o con más complejidad de encaje.",
                  "Es útil cuando varias personas deben alinearse o el formato final todavía se está definiendo.",
                  "La salida normal es una orientación más clara, una propuesta posterior o una fase de definición mejor enfocada."
                ]
              : [
                  "Nos dejas contexto, urgencia y las franjas que mejor te encajan.",
                  "Revisamos disponibilidad real y te respondemos con confirmación o alternativa útil por email.",
                  "Recibes una salida comercial útil, no un mensaje interno ni una agenda vacía."
                ],
          cardTitle: hasSlots
            ? "Es la vía adecuada cuando hablar en directo ayuda más que seguir cruzando mensajes."
            : "Sin agenda pública abierta no significa perder el camino ni volver a una página muerta.",
          description: hasSlots
            ? "Esta vía encaja cuando prefieres alinear enfoque, alcance y siguiente paso en directo. Mostramos disponibilidad real y confirmamos la conversación de forma manual, sin venderte una automatización falsa."
            : `Déjanos el contexto y las franjas que mejor te encajan. Revisamos disponibilidad real y te respondemos por email ${replyWindow} con confirmación o alternativa clara.`,
          heroEyebrow: "Solicitud de llamada",
          heroTitle: hasSlots
            ? "Solicita una llamada cuando convenga ordenar el proyecto hablando y cerrar el siguiente paso con más criterio."
            : "Solicita una llamada y te proponemos la mejor franja aunque hoy no haya agenda pública visible.",
          introEyebrow: "Solicitud de llamada",
          supportLabel: "Recomendada para",
          supportPoints: hasSlots
            ? [
                "Esta vía sirve cuando hay varias decisiones abiertas y hablar ordena mejor que seguir por escrito.",
                `La confirmación es manual y llega por email ${replyWindow}.`,
                "Si la franja necesita ajuste, la concretamos contigo en la misma conversación."
              ]
            : [
                "Nos dejas contexto y franjas preferidas aunque la agenda pública no esté abierta ahora mismo.",
                `Revisamos disponibilidad real y te proponemos confirmación o alternativa por email ${replyWindow}.`,
                "La salida sigue siendo una conversación o un siguiente paso claro, no una agenda vacía."
              ],
          supportTitle: hasSlots
            ? "Casos en los que ordenar el proyecto hablando te ayuda a decidir mejor que seguir solo por escrito."
            : "Casos en los que una llamada sigue siendo la mejor salida aunque hoy no haya huecos públicos visibles."
        };

  return (
    <>
      <PageHero
        eyebrow={copy.heroEyebrow}
        title={copy.heroTitle}
        description={copy.description}
        primaryCta={{
          href: hasSlots ? "#agenda" : "#solicitar-llamada",
          label: ctas.book
        }}
        secondaryCta={{
          href: "/contact",
          label: ctas.contact,
          variant: "secondary"
        }}
        supportLabel={copy.supportLabel}
        supportTitle={copy.supportTitle}
        supportPoints={copy.supportPoints}
      />
      <section className="section-space pt-0">
        <div className="container-shell grid gap-8 xl:grid-cols-[0.9fr_1.1fr] xl:items-start">
          <div className="space-y-6">
            <Card variant="dark">
              <p className="subtle-kicker">{copy.supportLabel}</p>
              <h2 className="mt-4 max-w-[12ch] font-display text-[clamp(2.35rem,4vw,3.45rem)] leading-[0.92] tracking-[-0.05em] text-white">
                {copy.cardTitle}
              </h2>
              <div className="mt-6 grid gap-3">
                {copy.cardItems.map((item) => (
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
          {hasSlots ? (
            <div id="agenda">
              <BookingForm
                availabilityNote={copy.availabilityNote}
                expectationText={copy.bookingExpectation}
                introEyebrow={copy.introEyebrow}
                introText={copy.bookingIntro}
                slots={slots}
                submitLabel={ctas.book}
              />
            </div>
          ) : (
            <div id="solicitar-llamada">
              <CallRequestForm
                expectationText={copy.callExpectation}
                introEyebrow={copy.introEyebrow}
                introText={copy.callIntro}
                submitLabel={ctas.book}
              />
            </div>
          )}
        </div>
      </section>
    </>
  );
}
