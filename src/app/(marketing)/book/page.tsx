import { BookingForm } from "@/components/marketing/booking-form";
import { FinalCta } from "@/components/marketing/final-cta";
import { PageHero } from "@/components/marketing/page-hero";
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
        <div className="container-shell grid gap-8 lg:grid-cols-[0.8fr_1fr]">
          <div className="space-y-6">
            <Card>
              <p className="text-xs uppercase tracking-[0.24em] text-black/45">Qué revisaré antes</p>
              <p className="mt-4 text-sm leading-7 text-black/65">
                Objetivo del proyecto, contexto del negocio, referencias y si encaja mejor una web corporativa, landing, portfolio o rediseño.
              </p>
            </Card>
            <Card>
              <p className="text-xs uppercase tracking-[0.24em] text-black/45">Duración estándar</p>
              <p className="mt-4 text-sm leading-7 text-black/65">45 minutos. Zona horaria clara y confirmación persistida en base de datos.</p>
            </Card>
          </div>
          <BookingForm slots={slots} />
        </div>
      </section>
      <FinalCta />
    </>
  );
}
