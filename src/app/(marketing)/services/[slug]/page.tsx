import { notFound } from "next/navigation";

import { PageHero } from "@/components/marketing/page-hero";
import { QuoteForm } from "@/components/marketing/quote-form";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { getServiceBySlug } from "@/lib/data/queries";
import { getServiceMeta } from "@/lib/marketing/service-meta";

export default async function ServiceDetailPage({
  params
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const service = await getServiceBySlug(slug);

  if (!service) {
    notFound();
  }

  const meta = getServiceMeta(service.slug, service.category?.name);

  return (
    <>
      <PageHero
        eyebrow={meta.typeLabel}
        title={service.name}
        description={service.longDescription}
      />
      <section className="section-space pt-0">
        <div className="container-shell grid gap-8 xl:grid-cols-[1fr_0.94fr] xl:items-start">
          <div className="space-y-6">
            <Card variant="dark">
              <p className="subtle-kicker">Cliente ideal</p>
              <p className="mt-4 text-sm leading-7 text-white/78">{service.idealClient}</p>
            </Card>
            <Card variant="dark">
              <p className="subtle-kicker">Beneficios</p>
              <div className="mt-4 grid gap-3">
                {service.benefits.map((item) => (
                  <div className="rounded-[20px] border border-white/10 bg-white/6 px-4 py-3 text-sm text-white/76" key={item}>
                    {item}
                  </div>
                ))}
              </div>
            </Card>
            <Card variant="dark">
              <p className="subtle-kicker">Incluye</p>
              <div className="mt-4 grid gap-3 sm:grid-cols-2">
                {service.includedFeatures.map((item) => (
                  <div className="rounded-[20px] border border-white/10 bg-white/6 px-4 py-3 text-sm text-white/76" key={item}>
                    {item}
                  </div>
                ))}
              </div>
            </Card>
          </div>
          <div className="space-y-6">
            <Card className="border-[#6fc8da]/18 bg-[linear-gradient(180deg,rgba(12,27,43,0.96),rgba(8,18,30,0.88))]" variant="dark">
              <p className="subtle-kicker">Qué resuelve</p>
              <p className="mt-4 font-display text-[clamp(2.8rem,4vw,4.2rem)] leading-[0.92] tracking-[-0.05em] text-white">
                {meta.objectiveLabel}
              </p>
              <p className="mt-4 text-sm leading-7 text-white/75">
                Ajustamos estructura, narrativa y complejidad técnica según el contexto del negocio, el tipo de cliente y el objetivo comercial.
              </p>
              <div className="mt-5 inline-flex rounded-full border border-white/10 bg-white/8 px-4 py-2 text-[11px] uppercase tracking-[0.24em] text-white/70">
                {meta.supportLabel}
              </div>
              <div className="mt-6 flex gap-3">
                <Button href="/book" variant="inverted">
                  Reservar llamada
                </Button>
                <Button href="/catalogo" variant="ghost">
                  Ver catálogo
                </Button>
              </div>
            </Card>
            <QuoteForm defaultServiceId={service.id} />
          </div>
        </div>
      </section>
    </>
  );
}
