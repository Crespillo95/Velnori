import { PageHero } from "@/components/marketing/page-hero";
import { FinalCta } from "@/components/marketing/final-cta";
import { Card } from "@/components/ui/card";
import { getServices } from "@/lib/data/queries";
import { getServiceMeta } from "@/lib/marketing/service-meta";

export default async function CatalogPage() {
  const services = await getServices();

  return (
    <>
      <PageHero
        eyebrow="Catalogo"
        title="Tipos de proyectos web que podemos diseñar y desarrollar para tu negocio."
        description="El catálogo actúa como pieza comercial y como sistema administrable para orientar la venta de soluciones concretas."
      />
      <section className="section-space pt-0">
        <div className="container-shell grid gap-6">
          {services.map((service) => {
            const meta = getServiceMeta(service.slug, service.category?.name);

            return (
              <Card className="grid gap-6 lg:grid-cols-[1fr_1.1fr_0.6fr]" key={service.id}>
                <div>
                  <p className="text-xs uppercase tracking-[0.24em] text-black/45">{meta.typeLabel}</p>
                  <h2 className="mt-3 font-display text-[2.9rem] leading-[0.95] tracking-[-0.045em]">{service.name}</h2>
                  <p className="mt-4 text-sm leading-7 text-black/65">{service.longDescription}</p>
                </div>
                <div className="grid gap-3">
                  {service.includedFeatures.slice(0, 4).map((item) => (
                    <div className="rounded-[18px] border border-black/10 bg-white/60 px-4 py-3 text-sm text-black/70" key={item}>
                      {item}
                    </div>
                  ))}
                </div>
                <div className="flex flex-col justify-between rounded-[24px] bg-[linear-gradient(180deg,rgba(214,191,154,0.26),rgba(255,255,255,0.5))] p-5">
                  <div>
                    <p className="text-xs uppercase tracking-[0.24em] text-black/45">Objetivo principal</p>
                    <p className="mt-3 font-display text-[2.2rem] leading-[0.95] tracking-[-0.04em]">{meta.objectiveLabel}</p>
                    <p className="mt-3 text-sm leading-7 text-black/65">{meta.supportLabel}</p>
                  </div>
                  <a className="mt-6 text-sm text-black/70 underline underline-offset-4" href={`/services/${service.slug}`}>
                    Ver detalle
                  </a>
                </div>
              </Card>
            );
          })}
        </div>
      </section>
      <FinalCta />
    </>
  );
}
