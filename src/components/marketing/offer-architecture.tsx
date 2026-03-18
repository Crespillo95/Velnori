import { Layers3 } from "lucide-react";

import { Reveal, RevealText } from "@/components/motion/reveal";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { ctaLabels } from "@/lib/marketing/cta";
import { SectionHeading } from "@/components/ui/section-heading";
import { ServiceCard } from "@/components/marketing/service-card";
import { cn } from "@/lib/utils";

import {
  groupServicesByOfferLine,
  offerLines,
  type OfferLine
} from "@/lib/marketing/offer-architecture";

type OfferArchitectureSectionProps = {
  eyebrow: string;
  title: string;
  description: string;
  guideTitle: string;
  guideBody: string;
  guidePoints: string[];
};

type OfferServiceGroupsProps = {
  services: Array<{
    slug: string;
    name: string;
    shortDescription: string;
    coverImage: string;
    category?: { name: string };
  }>;
};

function OfferLineCard({
  line,
  className
}: {
  line: OfferLine;
  className?: string;
}) {
  return (
    <Reveal
      className={cn(
        "premium-panel relative overflow-hidden p-5 sm:p-6 xl:p-7",
        className
      )}
      preset="card"
    >
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_left,rgba(123,201,223,0.12),transparent_34%),radial-gradient(circle_at_80%_18%,rgba(97,196,187,0.09),transparent_28%)]" />
      <div className="relative">
        <div className="flex items-center justify-between gap-3">
          <p className="text-[11px] uppercase tracking-[0.28em] text-white/42">{line.label}</p>
          <div className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-white/10 bg-white/8 text-[#7bc9df]">
            <Layers3 className="h-4 w-4" />
          </div>
        </div>

        <RevealText
          as="h3"
          className="mt-5 max-w-[17ch] text-safe font-display text-[clamp(2rem,3.2vw,3.15rem)] leading-[0.94] tracking-[-0.05em] text-white"
        >
          {line.title}
        </RevealText>
        <p className="mt-4 max-w-[44rem] text-sm leading-7 text-white/72">{line.summary}</p>

        <div
          className={cn(
            "mt-6 grid gap-3",
            line.id === "custom-digital-systems" ? "lg:grid-cols-[1.05fr_1.05fr_0.9fr]" : "md:grid-cols-3"
          )}
        >
          {[
            { label: "Qué es", body: line.whatItIs },
            { label: "Para quién", body: line.whoItIsFor },
            { label: "Resultado", body: line.outcome }
          ].map((item) => (
            <div
              className="rounded-[22px] border border-white/10 bg-[linear-gradient(180deg,rgba(255,255,255,0.08),rgba(255,255,255,0.04))] px-4 py-4"
              key={item.label}
            >
              <p className="text-[11px] uppercase tracking-[0.24em] text-white/40">{item.label}</p>
              <p className="mt-3 text-sm leading-7 text-white/78">{item.body}</p>
            </div>
          ))}
        </div>

        <div className="mt-6 grid gap-4 lg:grid-cols-[1fr_auto] lg:items-end">
          <div className="space-y-4">
            <p className="text-sm leading-7 text-white/64">{line.selectionHint}</p>
            <div className="flex flex-wrap gap-2">
              {line.examples.map((item) => (
                <span
                  className="rounded-full border border-white/10 bg-white/7 px-3 py-2 text-[11px] uppercase tracking-[0.22em] text-white/70"
                  key={item}
                >
                  {item}
                </span>
              ))}
            </div>
          </div>

          <div className="flex flex-wrap gap-3 lg:justify-end">
            <Button href={line.primaryCta.href}>{line.primaryCta.label}</Button>
          </div>
        </div>
      </div>
    </Reveal>
  );
}

export function OfferArchitectureSection({
  eyebrow,
  title,
  description,
  guideTitle,
  guideBody,
  guidePoints
}: OfferArchitectureSectionProps) {
  return (
    <section className="section-space ambient-divider pt-6">
      <div className="container-shell space-y-8">
        <div className="grid gap-8 xl:grid-cols-[0.86fr_1.14fr] xl:items-start">
          <Reveal>
            <SectionHeading
              eyebrow={eyebrow}
              title={title}
              description={description}
            />
          </Reveal>
          <Reveal className="premium-panel overflow-hidden p-5 sm:p-6 xl:p-7" preset="card">
            <div className="grid gap-5 lg:grid-cols-[0.95fr_1.05fr] lg:items-start">
              <div>
                <p className="text-[11px] uppercase tracking-[0.3em] text-white/42">Cómo elegir</p>
                <p className="mt-4 max-w-[18ch] text-safe font-display text-[clamp(2rem,2.8vw,3rem)] leading-[0.95] tracking-[-0.05em] text-white">
                  {guideTitle}
                </p>
                <p className="mt-4 max-w-[34rem] text-sm leading-7 text-white/72">{guideBody}</p>
              </div>
              <div className="grid gap-3">
                {guidePoints.map((point) => (
                  <div
                    className="rounded-[22px] border border-white/10 bg-white/7 px-4 py-4 text-sm leading-7 text-white/78"
                    key={point}
                  >
                    {point}
                  </div>
                ))}
              </div>
            </div>
          </Reveal>
        </div>

        <div className="grid gap-5 xl:grid-cols-12 xl:gap-6">
          <OfferLineCard className="xl:col-span-7" line={offerLines[0]} />
          <OfferLineCard className="xl:col-span-5" line={offerLines[1]} />
          <OfferLineCard className="xl:col-span-12" line={offerLines[2]} />
        </div>
      </div>
    </section>
  );
}

export function OfferServiceGroups({ services }: OfferServiceGroupsProps) {
  const groupedServices = groupServicesByOfferLine(services);

  return (
    <section className="section-space pt-0">
      <div className="container-shell space-y-12">
        {groupedServices.map(({ line, services: lineServices }) => (
          <section className="grid gap-7 xl:grid-cols-[0.74fr_1.26fr] xl:items-start" id={line.id} key={line.id}>
            <Reveal className="xl:sticky xl:top-28" preset="card">
              <Card className="border-white/10 bg-[linear-gradient(180deg,rgba(11,23,37,0.94),rgba(8,18,30,0.84))]" variant="dark">
                <p className="section-kicker text-white/42">{line.label}</p>
                <h2 className="mt-5 max-w-[13ch] font-display text-[clamp(2.4rem,4vw,3.4rem)] leading-[0.94] tracking-[-0.05em] text-white">
                  {line.title}
                </h2>
                <p className="mt-4 text-sm leading-7 text-white/72">{line.summary}</p>

                <div className="mt-6 grid gap-3">
                  {[
                    { label: "Qué es", body: line.whatItIs },
                    { label: "Para quién", body: line.whoItIsFor },
                    { label: "Resultado", body: line.outcome }
                  ].map((item) => (
                    <div className="rounded-[20px] border border-white/10 bg-white/6 px-4 py-4" key={item.label}>
                      <p className="text-[11px] uppercase tracking-[0.24em] text-white/40">{item.label}</p>
                      <p className="mt-3 text-sm leading-7 text-white/76">{item.body}</p>
                    </div>
                  ))}
                </div>

                <p className="mt-6 text-sm leading-7 text-white/64">{line.note}</p>
                <div className="mt-6 flex flex-wrap gap-3">
                  <Button href={line.primaryCta.href}>{line.primaryCta.label}</Button>
                </div>
              </Card>
            </Reveal>

            {lineServices.length > 0 ? (
              <div className="grid gap-6 md:grid-cols-2">
                {lineServices.map((service) => (
                  <ServiceCard key={service.slug} service={service} />
                ))}
              </div>
            ) : (
              <Reveal preset="card">
                <Card className="border-[#6fc8da]/18 bg-[linear-gradient(180deg,rgba(12,27,43,0.96),rgba(8,18,30,0.88))]" variant="dark">
                  <p className="subtle-kicker">Diagnóstico antes que paquete</p>
                  <p className="mt-4 max-w-[14ch] font-display text-[clamp(2.2rem,3.6vw,3.3rem)] leading-[0.95] tracking-[-0.05em] text-white">
                    Esta línea se define caso a caso, no como una tarjeta genérica más.
                  </p>
                  <p className="mt-4 max-w-[38rem] text-sm leading-7 text-white/74">
                    Cuando el proyecto pide datos, áreas privadas, paneles, lógica operativa o integraciones más profundas,
                    primero ordenamos qué piezas hacen falta y qué conviene construir antes.
                  </p>
                  <div className="mt-6 grid gap-3 sm:grid-cols-2">
                    {[
                      "La llamada sirve para entender flujo, roles, estados y complejidad real.",
                      "La propuesta define alcance, fases y relación entre capa pública y operativa."
                    ].map((item) => (
                      <div className="rounded-[20px] border border-white/10 bg-white/6 px-4 py-4 text-sm leading-7 text-white/76" key={item}>
                        {item}
                      </div>
                    ))}
                  </div>
                  <div className="mt-7 flex flex-wrap gap-3">
                    <Button href="/quote">{ctaLabels.quote}</Button>
                    <Button href="/book" variant="secondary">
                      {ctaLabels.book}
                    </Button>
                  </div>
                </Card>
              </Reveal>
            )}
          </section>
        ))}

        <Reveal className="premium-panel overflow-hidden p-5 sm:p-6 xl:p-7" preset="card">
          <div className="grid gap-5 xl:grid-cols-[0.82fr_1.18fr] xl:items-end">
            <div>
              <p className="text-[11px] uppercase tracking-[0.28em] text-white/42">Siguiente paso</p>
              <p className="mt-4 max-w-[15ch] text-safe font-display text-[clamp(2rem,3vw,3rem)] leading-[0.95] tracking-[-0.05em] text-white">
                Si dudas entre dos vías, lo importante no es adivinar: es diagnosticar bien.
              </p>
            </div>
            <div className="space-y-4">
              <p className="max-w-[46rem] text-sm leading-7 text-white/74">
                Revisamos nivel de presencia, necesidades reales y complejidad del proyecto para decirte si
                conviene una web premium, una web conectada o una solución más amplia solo cuando haga falta.
              </p>
              <div className="flex flex-wrap gap-3">
                <Button href="/quote" variant="secondary">
                  {ctaLabels.quote}
                </Button>
                <Button href="/catalogo" variant="ghost">
                  Ver catálogo
                </Button>
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
