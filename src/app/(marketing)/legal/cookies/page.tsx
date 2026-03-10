import { PageHero } from "@/components/marketing/page-hero";
import { Card } from "@/components/ui/card";

export default function CookiesPage() {
  return (
    <>
      <PageHero
        eyebrow="Legal"
        title="Política de cookies"
        description="Uso de cookies técnicas, analíticas y preferencias cuando proceda."
      />
      <section className="section-space pt-0">
        <div className="container-shell">
          <Card>
            <p className="text-sm leading-8 text-black/65">
              Este sitio puede utilizar cookies técnicas imprescindibles para el funcionamiento, así como cookies analíticas o de rendimiento si se habilitan herramientas de medición. Cuando sea necesario, se mostrará un sistema de consentimiento para aceptar, rechazar o configurar dichas cookies antes de su activación.
            </p>
          </Card>
        </div>
      </section>
    </>
  );
}
