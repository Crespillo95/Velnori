import { PageHero } from "@/components/marketing/page-hero";
import { ServiceCard } from "@/components/marketing/service-card";
import { FinalCta } from "@/components/marketing/final-cta";
import { SectionHeading } from "@/components/ui/section-heading";
import { getServices } from "@/lib/data/queries";

export default async function ServicesPage() {
  const services = await getServices();

  return (
    <>
      <PageHero
        eyebrow="Servicios"
        title="Servicios de páginas web profesionales para negocios que necesitan una presencia clara y seria."
        description="Desde landings y webs corporativas hasta portfolio, e-commerce o soluciones por sector. Cada servicio está pensado para verse bien, cargar rápido y convertir mejor."
        primaryCta={{ href: "/catalogo", label: "Ver catálogo" }}
        secondaryCta={{ href: "/quote", label: "Pedir propuesta" }}
        supportLabel="Qué resuelven"
        supportTitle="Cada servicio responde a un tipo de negocio, objetivo y estructura comercial."
        supportPoints={[
          "Web corporativa, landing, portfolio o solución por sector",
          "Diseño profesional con desarrollo rápido y limpio",
          "Base lista para contacto, captación o catálogo"
        ]}
      />
      <section className="section-space pt-0">
        <div className="container-shell space-y-10">
          <SectionHeading
            eyebrow="Oferta"
            title="Elige el tipo de web que mejor encaja con tu negocio, tu objetivo y la forma en la que quieres presentarte."
            description="Cada solución explica para qué sirve, qué incluye y qué tipo de estructura comercial resuelve mejor."
          />
          <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-3 xl:gap-7">
            {services.map((service) => (
              <ServiceCard key={service.id} service={service} />
            ))}
          </div>
        </div>
      </section>
      <FinalCta />
    </>
  );
}
