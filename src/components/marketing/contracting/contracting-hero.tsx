"use client";

import { useEffect, useMemo, useState } from "react";
import { ArrowRight, CheckCircle2, Globe2 } from "lucide-react";

import { ContractingStickyCta } from "@/components/marketing/contracting/contracting-sticky-cta";
import { WhatsAppLink } from "@/components/marketing/whatsapp-button";
import { Reveal, RevealCta, RevealText } from "@/components/motion/reveal";
import { Button } from "@/components/ui/button";
import {
  buildContractingPlanQuoteHref,
  type ContractingConfig,
  type ContractingPlan,
  type ContractingPlanSlug
} from "@/lib/marketing/contracting";
import { cn } from "@/lib/utils";

export function ContractingHero({
  config,
  featuredPlanSlug,
  locale,
  plans
}: {
  config: ContractingConfig;
  featuredPlanSlug: ContractingPlanSlug;
  locale: ContractingConfig["locale"];
  plans: ContractingPlan[];
}) {
  const [selectedPlanSlug, setSelectedPlanSlug] = useState<ContractingPlanSlug>(featuredPlanSlug);

  useEffect(() => {
    setSelectedPlanSlug((current) => (plans.some((plan) => plan.slug === current) ? current : featuredPlanSlug));
  }, [featuredPlanSlug, plans]);

  const selectedPlan = useMemo(
    () => plans.find((plan) => plan.slug === selectedPlanSlug) ?? plans[0],
    [plans, selectedPlanSlug]
  );

  if (!selectedPlan) {
    return null;
  }

  const quoteHref = buildContractingPlanQuoteHref(selectedPlan, locale);

  return (
    <>
      <section className="section-space pb-8 pt-6 sm:pt-8">
        <div className="container-shell">
          <div className="dark-panel relative isolate overflow-hidden px-5 py-9 sm:px-8 sm:py-12 lg:px-10 lg:py-14 xl:px-12 xl:py-16 2xl:px-14 2xl:py-18">
            <div className="pointer-events-none absolute inset-0 z-0 bg-[radial-gradient(circle_at_top_left,rgba(123,201,223,0.14),transparent_34%),radial-gradient(circle_at_85%_14%,rgba(30,92,139,0.24),transparent_28%),radial-gradient(circle_at_bottom_left,rgba(22,163,191,0.12),transparent_34%)]" />
            <div className="pointer-events-none absolute -right-12 top-0 z-0 h-[17rem] w-[17rem] rounded-full bg-[radial-gradient(circle,rgba(22,163,191,0.22),transparent_64%)] sm:h-[22rem] sm:w-[22rem]" />

            <div className="relative z-[1] grid gap-8 xl:grid-cols-[1.08fr_0.92fr] xl:items-start xl:gap-8 2xl:gap-10">
              <div>
                <Reveal className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/8 px-4 py-2 text-[10px] font-medium uppercase tracking-[0.3em] text-white/62" preset="metric">
                  {config.hero.eyebrow}
                </Reveal>
                <RevealText
                  as="h1"
                  className="mt-6 max-w-[14ch] font-display text-[clamp(3.15rem,8vw,6.6rem)] leading-[0.88] tracking-[-0.06em] text-white"
                  delay={0.04}
                >
                  {config.hero.title}
                </RevealText>
                <Reveal className="mt-6 max-w-[48rem] text-[1.02rem] leading-8 text-white/70 sm:text-[1.08rem]" delay={0.08} preset="text">
                  {config.hero.description}
                </Reveal>
                <Reveal className="mt-5 max-w-[46rem] text-sm leading-7 text-white/56" delay={0.1} preset="text">
                  {config.hero.microcopy}
                </Reveal>

                <Reveal className="mt-6 flex flex-wrap gap-2" delay={0.12} preset="metric">
                  {config.commercialBadges.map((item) => (
                    <span
                      className="rounded-full border border-white/10 bg-white/7 px-3 py-1.5 text-[10px] uppercase tracking-[0.22em] text-white/52"
                      key={item}
                    >
                      {item}
                    </span>
                  ))}
                </Reveal>

                <RevealCta className="mt-8 flex flex-col gap-3 sm:flex-row sm:flex-wrap" delay={0.14}>
                  <Button className="min-h-[3.65rem] gap-2 px-7 text-base" href={quoteHref}>
                    {locale === "en" ? "Open brief (2-4 min)" : "Abrir briefing (2-4 min)"}
                    <ArrowRight className="h-4 w-4" />
                  </Button>
                  <Button className="min-h-[3.65rem] px-7 text-base" href={config.ctas.plans} variant="secondary">
                    {config.ui.viewPlansLabel}
                  </Button>
                </RevealCta>
                <Reveal className="mt-4 text-sm leading-7 text-white/56" delay={0.15} preset="text">
                  {config.ui.briefingExplainer}
                </Reveal>

                <Reveal className="mt-5 flex flex-wrap items-center gap-4 text-sm text-white/58" delay={0.16} preset="metric">
                  <span className="inline-flex items-center gap-2">
                    <CheckCircle2 className="h-4 w-4 text-[#7bc9df]/78" />
                    {config.currency.note}
                  </span>
                  <WhatsAppLink className="text-white/62 hover:text-white" label={config.ui.whatsappLabel} />
                </Reveal>
              </div>

              <Reveal
                className="relative isolate overflow-hidden rounded-[32px] border border-white/12 bg-[linear-gradient(180deg,rgba(255,255,255,0.08),rgba(255,255,255,0.04))] p-5 backdrop-blur-2xl sm:p-6 xl:p-7"
                delay={0.1}
                preset="card"
              >
                <div className="pointer-events-none absolute inset-0 z-0 bg-[radial-gradient(circle_at_top_left,rgba(123,201,223,0.18),transparent_34%),radial-gradient(circle_at_bottom_right,rgba(22,163,191,0.14),transparent_28%)]" />
                <div className="relative z-10">
                  <div className="flex items-center justify-between gap-3">
                    <div>
                      <p className="text-[11px] uppercase tracking-[0.28em] text-white/40">{config.ui.pricePresentationLabel}</p>
                      <p className="mt-2 text-sm leading-7 text-white/64">{config.currency.presentation}</p>
                    </div>
                    <Globe2 className="h-5 w-5 text-[#7bc9df]/78" />
                  </div>

                  <div className="mt-6 rounded-[28px] border border-[#7bc9df]/18 bg-[#16a3bf]/10 p-5">
                    <p className="text-[11px] uppercase tracking-[0.24em] text-[#dff7fb]/70">
                      {selectedPlan.slug === featuredPlanSlug
                        ? config.ui.comparisonRecommended
                        : config.ui.selectedPlanLabel}
                    </p>
                    <div className="mt-4 flex items-end gap-3">
                      <h2 className="font-display text-[2.4rem] leading-[0.9] tracking-[-0.05em] text-white">{selectedPlan.name}</h2>
                      <p className="pb-1 text-sm uppercase tracking-[0.18em] text-white/48">{selectedPlan.priceLabel}</p>
                    </div>
                    <p className="mt-3 text-sm leading-7 text-white/72">{selectedPlan.summary}</p>
                    <div className="mt-4 grid gap-3 sm:grid-cols-2">
                      <div className="rounded-[22px] border border-white/10 bg-black/12 px-4 py-4">
                        <p className="text-[10px] uppercase tracking-[0.22em] text-white/38">{config.ui.idealForLabel}</p>
                        <p className="mt-2 text-sm leading-7 text-white/72">{selectedPlan.idealFor}</p>
                      </div>
                      <div className="rounded-[22px] border border-white/10 bg-black/12 px-4 py-4">
                        <p className="text-[10px] uppercase tracking-[0.22em] text-white/38">{config.ui.differentialLabel}</p>
                        <p className="mt-2 text-sm leading-7 text-white/72">{selectedPlan.highlight}</p>
                      </div>
                    </div>
                    <div className="mt-4 rounded-[22px] border border-white/10 bg-black/12 px-4 py-4">
                      <p className="text-[10px] uppercase tracking-[0.22em] text-white/38">{config.ui.includesLabel}</p>
                      <div className="mt-3 grid gap-2 sm:grid-cols-2">
                        {selectedPlan.includes.slice(0, 4).map((item) => (
                          <p className="text-sm leading-6 text-white/72" key={item}>
                            {item}
                          </p>
                        ))}
                      </div>
                    </div>
                    <div className="mt-5 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
                      <Button className="gap-2" href={quoteHref}>
                        {config.ui.requestPlanLabel}
                        <ArrowRight className="h-4 w-4" />
                      </Button>
                      <span className="inline-flex items-center rounded-full border border-white/10 bg-white/8 px-3 py-2 text-[10px] uppercase tracking-[0.22em] text-white/50">
                        {selectedPlan.badge}
                      </span>
                    </div>
                  </div>

                  <div className="mt-6 grid gap-3">
                    {plans.map((plan) => {
                      const isSelected = plan.slug === selectedPlan.slug;

                      return (
                        <button
                          aria-pressed={isSelected}
                          data-state={isSelected ? "active" : "inactive"}
                          className={cn(
                            "relative isolate flex w-full cursor-pointer items-center justify-between gap-4 rounded-[22px] border px-4 py-4 text-left transition duration-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#8ee8f4]/50",
                            isSelected
                              ? "border-[#5fd0ea]/50 bg-[linear-gradient(180deg,rgba(20,88,115,0.55),rgba(12,48,67,0.72))] shadow-[inset_0_0_0_1px_rgba(143,232,244,0.18),0_24px_70px_rgba(6,18,29,0.22)]"
                              : "border-white/10 bg-white/6 hover:border-white/18 hover:bg-white/10"
                          )}
                          key={plan.slug}
                          onClick={() => setSelectedPlanSlug((current) => (current === plan.slug ? current : plan.slug))}
                          type="button"
                        >
                          <div className="relative z-10">
                            <div className="flex flex-wrap items-center gap-3">
                              <p className={cn("text-sm font-medium text-white", isSelected ? "text-[#effcff]" : undefined)}>{plan.name}</p>
                              {isSelected ? (
                                <span className="rounded-full border border-[#7bc9df]/28 bg-[#16a3bf]/20 px-2.5 py-1 text-[10px] uppercase tracking-[0.22em] text-[#effcff]">
                                  {config.ui.selectedLabel}
                                </span>
                              ) : null}
                            </div>
                            <p className={cn("mt-1 text-[11px] uppercase tracking-[0.2em]", isSelected ? "text-[#cfeef5]" : "text-white/42")}>{plan.badge}</p>
                          </div>
                          <p className={cn("relative z-10 shrink-0 text-sm font-semibold", isSelected ? "text-[#effcff]" : "text-[#dff7fb]")}>
                            {plan.priceLabel}
                          </p>
                        </button>
                      );
                    })}
                  </div>

                  <div className="mt-6 grid gap-3 sm:grid-cols-3">
                    {config.supportHighlights.map((item) => (
                      <div className="rounded-[22px] border border-white/10 bg-white/6 px-4 py-4 text-sm leading-7 text-white/70" key={item}>
                        {item}
                      </div>
                    ))}
                  </div>
                </div>
              </Reveal>
            </div>
          </div>
        </div>
      </section>

      <ContractingStickyCta
        primaryHref={quoteHref}
        primaryLabel={config.ui.contractNowLabel}
        secondaryLabel={`${selectedPlan.name} · ${selectedPlan.priceLabel}`}
        description={config.ui.stickyDescription}
        eyebrow={config.ui.stickyEyebrow}
        whatsappLabel={config.ui.whatsappLabel}
      />
    </>
  );
}
