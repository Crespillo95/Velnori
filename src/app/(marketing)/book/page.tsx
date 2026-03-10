import { BookingForm } from "@/components/marketing/booking-form";
import { FinalCta } from "@/components/marketing/final-cta";
import { PageHero } from "@/components/marketing/page-hero";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { getAvailableSlots } from "@/lib/calendar";

export default async function BookPage() {
  const slots = await getAvailableSlots();

  return (
    <>
      <PageHero
        eyebrow="Reserva"
        title="Reserva una reunión desde la disponibilidad real del estudio."
        description="Los slots se calculan desde reglas de disponibilidad y se bloquean al confirmar para evitar dobles reservas."
      />
      <section className="section-space pt-0">
        <div className="container-shell grid gap-8 xl:grid-cols-[0.9fr_1.1fr] xl:items-start">
          <div className="space-y-6">
            <Card variant="dark">
              <p className="subtle-kicker">Cómo trabajamos la llamada</p>
              <h2 className="mt-4 max-w-[12ch] font-display text-[clamp(2.35rem,4vw,3.45rem)] leading-[0.92] tracking-[-0.05em] text-white">
                Una reunión breve para aterrizar enfoque, no una llamada genérica de venta.
              </h2>
              <div className="mt-6 grid gap-3">
                {[
                  "Objetivo del proyecto y contexto del negocio.",
                  "Qué estructura encaja mejor: corporativa, landing, catálogo o solución por sector.",
                  "Próximo paso claro al terminar: propuesta, briefing o demo de referencia."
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
                  <p className="subtle-kicker">Duración estándar</p>
                  <p className="mt-3 text-sm leading-7 text-white/72">
                    45 minutos, zona horaria visible y confirmación persistida para evitar fricción.
                  </p>
                </div>
                <div>
                  <p className="subtle-kicker">Si todavía no tienes claro el enfoque</p>
                  <p className="mt-3 text-sm leading-7 text-white/72">
                    Revisa antes el catálogo para llegar con referencias más cercanas a tu negocio.
                  </p>
                </div>
              </div>
              <div className="mt-6">
                <Button href="/catalogo" variant="secondary">
                  Ver catálogo
                </Button>
              </div>
            </Card>
          </div>
          <BookingForm slots={slots} />
        </div>
      </section>
      <FinalCta />
    </>
  );
}
