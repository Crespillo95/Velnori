import { ArrowUpRight } from "lucide-react";

import { getRequestLocale } from "@/lib/i18n/request";
import { Reveal, RevealCta, RevealText } from "@/components/motion/reveal";
import { Button } from "@/components/ui/button";
import { getCatalogSectorCommercialProfile } from "@/lib/marketing/catalog-acquisition";
import { hasMeaningfulPublicCount } from "@/lib/marketing/public-state";

type CatalogSectorStoryProps = {
  category: {
    slug: string;
    name: string;
    description: string;
    models: Array<{
      id: string;
      name: string;
      visualStyle: string;
      features: string[];
      demoPage?: { slug: string } | null;
    }>;
  };
};

export async function CatalogSectorStory({ category }: CatalogSectorStoryProps) {
  const locale = await getRequestLocale();
  const story = getCatalogSectorCommercialProfile(category);
  const demoCount = category.models.filter((model) => model.demoPage?.slug).length;
  const hasDemos = hasMeaningfulPublicCount(demoCount);

  return (
    <section className="section-space pt-0">
      <div className="container-shell">
        <div className="grid gap-6 xl:grid-cols-12 xl:gap-8 2xl:gap-10">
          <div className="space-y-5 xl:col-span-6">
            <Reveal className="text-[11px] uppercase tracking-[0.28em] text-white/42" preset="metric">
              {locale === "en" ? "Sector commercial logic" : "Logica comercial del sector"}
            </Reveal>
            <RevealText as="h2" className="section-title max-w-[15ch] text-balance text-safe text-white xl:max-w-[13ch]" delay={0.04}>
              {locale === "en"
                ? `Why the web logic for ${category.name.toLowerCase()} should lead to a clearer next step.`
                : story.storyTitle}
            </RevealText>
            <Reveal as="p" className="body-large max-w-[56rem] xl:max-w-[44rem]" delay={0.08} preset="text">
              {locale === "en"
                ? "The goal is not to keep you browsing. It is to make the sector direction clearer enough that a demo, proposal, or call feels like the right move."
                : story.storyClosing}
            </Reveal>
          </div>

          <div className="grid gap-5 xl:col-span-6 xl:grid-cols-[1fr_1fr]">
            <Reveal className="tone-editorial-panel premium-panel p-5 sm:p-6" delay={0.12} preset="card">
              <div className="grid gap-3">
                {(locale === "en"
                  ? [
                      "The structure should clarify the real commercial decision for this sector.",
                      "The visual read should strengthen trust, positioning, and speed of understanding.",
                      "The demo should move the user toward a real next step rather than passive browsing."
                    ]
                  : story.storyPoints
                ).map((point, index) => (
                  <div className="rounded-[18px] border border-white/10 bg-white/6 px-4 py-3 text-sm leading-7 text-white/68" key={point}>
                    <span className="mr-2 text-white/34">0{index + 1}</span>
                    {point}
                  </div>
                ))}
              </div>
            </Reveal>

            <Reveal className="premium-panel p-5 sm:p-6" delay={0.16} preset="card">
              <p className="text-[11px] uppercase tracking-[0.28em] text-white/42">{locale === "en" ? "After exploring" : "Despues de explorar"}</p>
              <p className="mt-4 font-display text-[clamp(2rem,3vw,2.8rem)] leading-[0.94] tracking-[-0.05em] text-white">
                {hasDemos
                  ? locale === "en"
                    ? `${demoCount} demo${demoCount === 1 ? "" : "s"} ready to open, with a clearer next step afterwards.`
                    : `${demoCount} demo${demoCount === 1 ? "" : "s"} listas para abrir y un siguiente paso mas claro.`
                  : locale === "en"
                    ? "The next step does not depend on forcing a public demo when the case already calls for a proposal or a call."
                    : "El siguiente paso no depende de forzar una demo publica cuando el caso ya pide propuesta o llamada."}
              </p>
              <p className="mt-4 text-sm leading-7 text-white/68">
                {locale === "en"
                  ? "When the fit is clear, move from browsing to action: proposal for a grounded adaptation, or a call when the case needs to be organised live."
                  : story.nextStep}
              </p>
              <RevealCta className="mt-6 flex flex-wrap gap-3">
                <Button href="/quote">{locale === "en" ? "Request proposal" : "Pedir propuesta"}</Button>
              </RevealCta>
              <div className="mt-5 inline-flex items-center gap-2 text-sm text-white/52">
                <ArrowUpRight className="h-4 w-4" />
                {locale === "en"
                  ? "A sector showroom designed for projects where the demo should move you toward a real decision."
                  : "Showroom sectorial pensado para proyectos donde la demo debe acercarte a una decision real"}
              </div>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
}
