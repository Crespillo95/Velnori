"use client";

import { useLocale } from "@/components/i18n/locale-provider";
import { Button } from "@/components/ui/button";
import { Reveal, RevealCta, RevealText } from "@/components/motion/reveal";
import { DemoShowcaseCarousel } from "@/components/marketing/demo-showcase-carousel";
import type { DemoShowcaseItem } from "@/lib/marketing/demo-showcase";
import { getCtaLabels } from "@/lib/marketing/cta";

type HomeDemoShowcaseProps = {
  items: DemoShowcaseItem[];
};

export function HomeDemoShowcase({ items }: HomeDemoShowcaseProps) {
  const { locale } = useLocale();
  const ctaLabels = getCtaLabels(locale);
  const activeSectors = new Set(items.map((item) => item.sectorSlug)).size;
  const copy =
    locale === "en"
      ? {
          eyebrow: "Live demos",
          emptyTitle:
            "There are no visible demos right now, but the useful path is still catalog or proposal.",
          emptyQuote: "Request proposal",
          emptyCatalog: "View catalog",
          title: "Explore real demos without going through a static grid.",
          body:
            "Swipe them on mobile, compare them on desktop, and open the demo that best fits your business tone straight away.",
          demos: "demos",
          sectors: "sectors"
        }
      : {
          eyebrow: "Demos activas",
          emptyTitle:
            "Ahora mismo no hay demos visibles, pero la vía útil sigue siendo entrar por catálogo o propuesta.",
          emptyQuote: "Pedir propuesta",
          emptyCatalog: "Ver catálogo",
          title: "Explora demos reales sin pasar por una rejilla estática.",
          body:
            "Desliza en móvil, compáralas en desktop y abre al instante la demo que mejor encaje con el tono comercial de tu negocio.",
          demos: "demos",
          sectors: "sectores"
        };

  if (!items.length) {
    return (
      <section className="section-space pt-0">
        <div className="container-shell">
          <div className="dark-panel relative overflow-hidden px-6 py-8 sm:px-8 sm:py-10">
            <Reveal className="eyebrow" preset="metric">
              {copy.eyebrow}
            </Reveal>
            <RevealText as="h2" className="mt-5 max-w-[12ch] text-safe font-display text-[clamp(2.4rem,5vw,4rem)] leading-[0.92] tracking-[-0.05em] text-white" delay={0.04}>
              {copy.emptyTitle}
            </RevealText>
            <RevealCta className="mt-6 flex flex-wrap gap-3" delay={0.08}>
              <Button href="/quote">{copy.emptyQuote}</Button>
              <Button href="/catalogo" variant="secondary">
                {copy.emptyCatalog}
              </Button>
            </RevealCta>
          </div>
        </div>
      </section>
    );
  }

  return (
    <section className="section-space pt-0">
      <div className="container-shell">
        <div className="dark-panel relative overflow-hidden px-4 py-5 sm:px-6 sm:py-6 lg:px-8 lg:py-8">
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_left,rgba(111,200,218,0.16),transparent_28%),radial-gradient(circle_at_88%_14%,rgba(85,123,184,0.16),transparent_24%),linear-gradient(180deg,rgba(255,255,255,0.02),transparent_24%)]" />
          <div className="absolute inset-0 opacity-30 [background-image:linear-gradient(to_right,rgba(255,255,255,0.05)_1px,transparent_1px),linear-gradient(to_bottom,rgba(255,255,255,0.04)_1px,transparent_1px)] [background-size:120px_120px]" />

          <div className="relative space-y-6">
            <div className="grid gap-5 xl:grid-cols-[minmax(0,1fr)_auto] xl:items-end">
              <div className="max-w-[52rem]">
                <Reveal className="eyebrow" preset="metric">
                  {copy.eyebrow}
                </Reveal>
                <RevealText
                  as="h2"
                  className="mt-5 max-w-[14ch] text-balance text-safe font-display text-[clamp(2.4rem,5vw,4.35rem)] leading-[0.92] tracking-[-0.055em] text-white"
                  delay={0.04}
                >
                  {copy.title}
                </RevealText>
                <Reveal as="p" className="mt-4 max-w-[42rem] text-sm leading-7 text-white/68 sm:text-base" delay={0.08} preset="text">
                  {copy.body}
                </Reveal>
              </div>

              <RevealCta className="flex flex-wrap gap-2.5 xl:justify-end" delay={0.12}>
                <span className="inline-flex items-center rounded-full border border-white/12 bg-white/8 px-4 py-2 text-[11px] uppercase tracking-[0.24em] text-white/72">
                  {items.length} {copy.demos}
                </span>
                <span className="inline-flex items-center rounded-full border border-white/12 bg-white/8 px-4 py-2 text-[11px] uppercase tracking-[0.24em] text-white/72">
                  {activeSectors} {copy.sectors}
                </span>
                <Button href="/quote">
                  {ctaLabels.quote}
                </Button>
                <Button href="/catalogo" variant="secondary">
                  {ctaLabels.catalog}
                </Button>
              </RevealCta>
            </div>

            <DemoShowcaseCarousel items={items} />
          </div>
        </div>
      </div>
    </section>
  );
}
