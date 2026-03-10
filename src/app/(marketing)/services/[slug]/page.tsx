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
        <div className="container-shell grid gap-8 lg:grid-cols-[1fr_0.9fr]">
          <div className="space-y-6">
            <Card>
              <p className="text-xs uppercase tracking-[0.24em] text-black/45">Cliente ideal</p>
              <p className="mt-4 text-sm leading-7 text-black/70">{service.idealClient}</p>
            </Card>
            <Card>
              <p className="text-xs uppercase tracking-[0.24em] text-black/45">Beneficios</p>
              <div className="mt-4 grid gap-3">
                {service.benefits.map((item) => (
                  <div className="rounded-[20px] border border-black/10 bg-white/70 px-4 py-3 text-sm text-black/70" key={item}>
                    {item}
                  </div>
                ))}
              </div>
            </Card>
            <Card>
              <p className="text-xs uppercase tracking-[0.24em] text-black/45">Incluye</p>
              <div className="mt-4 grid gap-3 sm:grid-cols-2">
                {service.includedFeatures.map((item) => (
                  <div className="rounded-[20px] border border-black/10 px-4 py-3 text-sm text-black/70" key={item}>
                    {item}
                  </div>
                ))}
              </div>
            </Card>
          </div>
          <div className="space-y-6">
            <Card className="bg-ink text-ivory">
              <p className="text-xs uppercase tracking-[0.24em] text-white/45">Qué resuelve</p>
              <p className="mt-4 font-display text-5xl leading-[0.92] tracking-[-0.05em]">{meta.objectiveLabel}</p>
              <p className="mt-4 text-sm leading-7 text-white/75">
                Ajustamos estructura, narrativa y complejidad técnica según el contexto del negocio, el tipo de cliente y el objetivo comercial.
              </p>
              <div className="mt-5 inline-flex rounded-full border border-white/10 bg-white/8 px-4 py-2 text-[11px] uppercase tracking-[0.24em] text-white/70">
                {meta.supportLabel}
              </div>
              <div className="mt-6 flex gap-3">
                <Button href="/book" variant="secondary">
                  Reservar llamada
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
