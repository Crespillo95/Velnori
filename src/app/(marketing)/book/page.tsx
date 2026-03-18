import { BookingForm } from "@/components/marketing/booking-form";
import { CallRequestForm } from "@/components/marketing/call-request-form";
import { PageHero } from "@/components/marketing/page-hero";
import { Card } from "@/components/ui/card";
import { getAvailableSlots } from "@/lib/calendar";
import { ctaLabels } from "@/lib/marketing/cta";
import { buildPageMetadata } from "@/lib/marketing/metadata";

export const metadata = buildPageMetadata({
  title: "Solicitar una llamada sobre tu proyecto web",
  description:
    "Consulta disponibilidad real si está abierta o solicita una llamada para revisar enfoque, alcance y siguiente paso para tu web con Velnori-Web.",
  path: "/book"
});

export default async function BookPage() {
  const slots = await getAvailableSlots();
  const hasSlots = slots.length > 0;

  return (
    <>
      <PageHero
        eyebrow="Solicitud de llamada"
        title={
          hasSlots
            ? "Solicita una llamada cuando convenga ordenar el proyecto hablando y cerrar el siguiente paso con más criterio."
            : "Solicita una llamada y te proponemos la mejor franja aunque hoy no haya agenda pública visible."
        }
        description={
          hasSlots
            ? "Esta vía encaja cuando prefieres alinear enfoque, alcance y siguiente paso en directo. Mostramos disponibilidad real y confirmamos la conversación de forma manual, sin venderte una automatización falsa."
            : "Déjanos el contexto y las franjas que mejor te encajan. Revisamos disponibilidad real y te respondemos por email en el siguiente tramo laborable con confirmación o alternativa clara."
        }
        primaryCta={{
          href: hasSlots ? "#agenda" : "#solicitar-llamada",
          label: ctaLabels.book
        }}
        secondaryCta={{
          href: "/contact",
          label: "Abrir contacto",
          variant: "secondary"
        }}
        supportLabel="Recomendada para"
        supportTitle={
          hasSlots
            ? "Casos en los que ordenar el proyecto hablando te ayuda a decidir mejor que seguir solo por escrito."
            : "Casos en los que una llamada sigue siendo la mejor salida aunque hoy no haya huecos públicos visibles."
        }
        supportPoints={
          hasSlots
            ? [
                "Esta vía sirve cuando hay varias decisiones abiertas y hablar ordena mejor que seguir por escrito.",
                "La confirmación es manual y llega por email en el siguiente tramo laborable.",
                "Si la franja necesita ajuste, la concretamos contigo en la misma conversación."
              ]
            : [
                "Nos dejas contexto y franjas preferidas aunque la agenda pública no esté abierta ahora mismo.",
                "Revisamos disponibilidad real y te proponemos confirmación o alternativa por email en el siguiente tramo laborable.",
                "La salida sigue siendo una conversación o un siguiente paso claro, no una agenda vacía."
              ]
        }
      />
      <section className="section-space pt-0">
        <div className="container-shell grid gap-8 xl:grid-cols-[0.9fr_1.1fr] xl:items-start">
          <div className="space-y-6">
            <Card variant="dark">
              <p className="subtle-kicker">Recomendada para</p>
              <h2 className="mt-4 max-w-[12ch] font-display text-[clamp(2.35rem,4vw,3.45rem)] leading-[0.92] tracking-[-0.05em] text-white">
                {hasSlots
                  ? "Es la vía adecuada cuando hablar en directo ayuda más que seguir cruzando mensajes."
                  : "Sin agenda pública abierta no significa perder el camino ni volver a una página muerta."}
              </h2>
              <div className="mt-6 grid gap-3">
                {(hasSlots
                  ? [
                      "Sirve para proyectos con varias decisiones abiertas o con más complejidad de encaje.",
                      "Es útil cuando varias personas deben alinearse o el formato final todavía se está definiendo.",
                      "La salida normal es una orientación más clara, una propuesta posterior o una fase de definición mejor enfocada."
                    ]
                  : [
                      "Nos dejas contexto, urgencia y las franjas que mejor te encajan.",
                      "Revisamos disponibilidad real y te respondemos con confirmación o alternativa útil por email.",
                      "Recibes una salida comercial útil, no un mensaje interno ni una agenda vacía."
                    ]).map((item) => (
                  <div className="rounded-[20px] border border-white/10 bg-white/6 px-4 py-4 text-sm leading-7 text-white/76" key={item}>
                    {item}
                  </div>
                ))}
              </div>
            </Card>
          </div>
          {hasSlots ? (
            <div id="agenda">
              <BookingForm
                availabilityNote="Al enviar la solicitud bloqueamos esa franja y el estudio te confirma manualmente los detalles de la conversación."
                expectationText="Confirmación manual por email en el siguiente tramo laborable. Si hay que ajustar la franja, te propondremos la alternativa más cercana en la misma conversación."
                introEyebrow="Solicitud de llamada"
                introText="Elige un horario real y añade el contexto mínimo para que la llamada sirva para ordenar enfoque, alcance y siguiente paso."
                slots={slots}
                submitLabel={ctaLabels.book}
              />
            </div>
          ) : (
            <div id="solicitar-llamada">
              <CallRequestForm
                expectationText="Respuesta por email en el siguiente tramo laborable con una propuesta de franja, una aclaración o el siguiente paso más útil para no dejar el proceso parado."
                introEyebrow="Solicitud de llamada"
                introText="Cuéntanos el proyecto, la urgencia y las franjas que mejor te encajan. Esta vía sigue permitiendo coordinar la llamada sin depender de una agenda pública visible."
                submitLabel={ctaLabels.book}
              />
            </div>
          )}
        </div>
      </section>
    </>
  );
}
