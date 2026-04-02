import { ArrowRight, Layers3 } from "lucide-react";

import { ContractingAddonsGrid } from "@/components/marketing/contracting/contracting-addons-grid";
import { ContractingComparison } from "@/components/marketing/contracting/contracting-comparison";
import { ContractingFaqSection } from "@/components/marketing/contracting/contracting-faq-section";
import { ContractingHero } from "@/components/marketing/contracting/contracting-hero";
import { ContractingPlanCard } from "@/components/marketing/contracting/contracting-plan-card";
import { WhatsAppLink } from "@/components/marketing/whatsapp-button";
import { Reveal, RevealText } from "@/components/motion/reveal";
import { AnimatedGrid } from "@/components/motion/stagger";
import { Button } from "@/components/ui/button";
import { SectionHeading } from "@/components/ui/section-heading";
import { getRequestLocale } from "@/lib/i18n/request";
import { buildPageMetadata } from "@/lib/marketing/metadata";
import {
  buildContractingPlanQuoteHref,
  getContractingConfig
} from "@/lib/marketing/contracting";

export async function generateMetadata() {
  return buildPageMetadata({
    title: {
      es: "Diseño web premium y automatización | Planes y precios",
      en: "Premium web design and automation | Plans and pricing"
    },
    description: {
      es: "Contrata landing pages, webs corporativas, webs premium, ecommerce y automatización con planes claros, precio de referencia y un siguiente paso comercial útil.",
      en: "Choose landing pages, business websites, premium websites, ecommerce, and automation with clear plans, reference pricing, and a commercial next step."
    },
    path: "/contratar"
  });
}

export default async function ContractingPage() {
  const locale = await getRequestLocale();
  const config = getContractingConfig(locale);
  const buildPlans = config.plans.filter((plan) => plan.category === "build");
  const supportPlans = config.plans.filter((plan) => plan.category !== "build");
  const featuredPlan =
    config.plans.find((plan) => plan.slug === config.featuredPlanSlug) ??
    config.plans[0];

  if (!featuredPlan) {
    return null;
  }

  return (
    <>
      <ContractingHero
        config={config}
        featuredPlanSlug={config.featuredPlanSlug}
        locale={locale}
        plans={config.plans}
      />

      <section className="pb-8 sm:pb-10">
        <div className="container-shell">
          <AnimatedGrid className="grid gap-4 lg:grid-cols-3" delay={0.04} stagger={0.06}>
            {config.quickSteps.map((item) => (
              <article
                className="rounded-[28px] border border-white/10 bg-[linear-gradient(180deg,rgba(10,21,34,0.84),rgba(8,18,29,0.78))] p-5 backdrop-blur-2xl sm:p-6"
                key={item.step}
              >
                <p className="text-[11px] uppercase tracking-[0.28em] text-white/36">{item.step}</p>
                <h2 className="mt-4 font-display text-[2rem] leading-[0.94] tracking-[-0.045em] text-white">{item.title}</h2>
                <p className="mt-4 text-sm leading-7 text-white/68">{item.body}</p>
              </article>
            ))}
          </AnimatedGrid>
        </div>
      </section>

      <section className="section-space pt-8" id="planes">
        <div className="container-shell">
          <SectionHeading
            eyebrow={config.page.plansEyebrow}
            title={config.page.plansTitle}
            description={config.page.plansDescription}
          />

          <AnimatedGrid className="mt-10 grid gap-5 xl:grid-cols-2 2xl:grid-cols-4" delay={0.04} stagger={0.08}>
            {buildPlans.map((plan) => (
              <ContractingPlanCard
                config={config}
                featured={plan.slug === config.featuredPlanSlug}
                key={plan.slug}
                locale={locale}
                plan={plan}
              />
            ))}
          </AnimatedGrid>

          <div className="mt-6 grid gap-5 xl:grid-cols-2">
            {supportPlans.map((plan) => (
              <ContractingPlanCard config={config} key={plan.slug} locale={locale} plan={plan} />
            ))}
          </div>

          <Reveal className="mt-8 rounded-[30px] border border-white/10 bg-[linear-gradient(180deg,rgba(9,19,31,0.92),rgba(7,15,25,0.88))] px-5 py-6 backdrop-blur-2xl sm:px-6 sm:py-7" delay={0.06} preset="card">
            <div className="grid gap-6 lg:grid-cols-[1fr_auto] lg:items-center">
              <div>
                <p className="text-[11px] uppercase tracking-[0.28em] text-white/42">{config.page.outOfScopeEyebrow}</p>
                <p className="mt-4 max-w-[56rem] text-base leading-8 text-white/72">{config.finePrint.customQuote}</p>
                <p className="mt-3 text-sm leading-7 text-white/54">{config.finePrint.payment}</p>
              </div>
              <Button className="min-h-[3.55rem] px-7" href={config.ctas.customQuote} variant="secondary">
                {config.page.customQuoteLabel}
              </Button>
            </div>
          </Reveal>
        </div>
      </section>

      <section className="section-space pt-8" id="comparativa">
        <div className="container-shell">
          <SectionHeading
            eyebrow={config.page.comparisonEyebrow}
            title={config.page.comparisonTitle}
            description={config.page.comparisonDescription}
          />
          <div className="mt-10">
            <ContractingComparison config={config} locale={locale} />
          </div>
        </div>
      </section>

      <section className="section-space pt-8" id="addons">
        <div className="container-shell">
          <div className="grid gap-8 xl:grid-cols-[0.9fr_1.1fr] xl:items-end">
            <SectionHeading
              eyebrow={config.page.addonsEyebrow}
              title={config.page.addonsTitle}
              description={config.page.addonsDescription}
            />
            <Reveal
              className="rounded-[28px] border border-white/10 bg-[linear-gradient(180deg,rgba(10,21,34,0.88),rgba(8,18,29,0.82))] p-5 backdrop-blur-2xl sm:p-6"
              delay={0.08}
              preset="card"
            >
              <div className="flex items-center justify-between gap-4">
                <div>
                  <p className="text-[11px] uppercase tracking-[0.28em] text-white/42">{config.page.addonsCardEyebrow}</p>
                  <p className="mt-3 text-sm leading-7 text-white/68">{config.finePrint.addons}</p>
                </div>
                <Layers3 className="h-5 w-5 shrink-0 text-[#7bc9df]/74" />
              </div>
            </Reveal>
          </div>

          <div className="mt-10">
            <ContractingAddonsGrid addons={config.addons} config={config} />
          </div>
        </div>
      </section>

      <section className="section-space pt-8">
        <div className="container-shell grid gap-8 xl:grid-cols-[0.88fr_1.12fr] xl:items-start">
          <div className="space-y-6">
            <SectionHeading
              eyebrow={config.page.faqEyebrow}
              title={config.page.faqTitle}
              description={config.page.faqDescription}
            />
            <Reveal className="rounded-[30px] border border-white/10 bg-[linear-gradient(180deg,rgba(10,21,34,0.9),rgba(8,18,29,0.84))] p-5 backdrop-blur-2xl sm:p-6" delay={0.08} preset="card">
              <p className="text-[11px] uppercase tracking-[0.28em] text-white/42">{config.page.faqCardEyebrow}</p>
              <p className="mt-4 max-w-[32rem] font-display text-[clamp(2rem,3vw,3rem)] leading-[0.94] tracking-[-0.05em] text-white">
                {config.page.faqCardTitle}
              </p>
              <p className="mt-4 text-sm leading-7 text-white/68">
                {config.page.faqCardBody}
              </p>
              <div className="mt-6 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
                <Button href={buildContractingPlanQuoteHref(featuredPlan, locale)}>
                  {config.ui.contractNowLabel}
                </Button>
                <Button href={config.ctas.customQuote} variant="secondary">
                  {config.ui.customQuoteLabel}
                </Button>
              </div>
            </Reveal>
          </div>

          <ContractingFaqSection faqs={config.faqs} />
        </div>
      </section>

      <section className="section-space pb-24 pt-8 sm:pb-10 md:pb-8">
        <div className="container-shell">
          <div className="dark-panel relative isolate overflow-hidden px-6 py-10 sm:px-8 sm:py-12 lg:px-12 lg:py-16 xl:px-14">
            <div className="pointer-events-none absolute inset-0 z-0 bg-[radial-gradient(circle_at_top_right,rgba(63,112,183,0.24),transparent_28%),radial-gradient(circle_at_bottom_left,rgba(21,157,176,0.16),transparent_26%)]" />
            <div className="relative z-10 grid gap-8 xl:grid-cols-[1.05fr_0.95fr] xl:items-center">
              <div>
                <p className="text-[11px] uppercase tracking-[0.28em] text-white/42">{config.page.closingEyebrow}</p>
                <RevealText
                  as="h2"
                  className="mt-5 max-w-[14ch] font-display text-[clamp(3rem,6vw,5rem)] leading-[0.9] tracking-[-0.055em] text-white"
                  delay={0.04}
                >
                  {config.page.closingTitle}
                </RevealText>
              </div>
              <Reveal className="rounded-[28px] border border-white/10 bg-white/6 p-5 backdrop-blur-xl sm:p-6" delay={0.08} preset="card">
                <p className="text-sm leading-7 text-white/72">
                  {config.page.closingBody}
                </p>
                <div className="mt-6 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
                  <Button className="gap-2" href={buildContractingPlanQuoteHref(featuredPlan, locale)}>
                    {config.ui.contractNowLabel}
                    <ArrowRight className="h-4 w-4" />
                  </Button>
                  <Button href={config.ctas.customQuote} variant="secondary">
                    {config.ui.customQuoteLabel}
                  </Button>
                </div>
                <div className="mt-5 flex flex-wrap items-center gap-4 text-sm text-white/58">
                  <span>{config.currency.note}</span>
                  <WhatsAppLink className="text-white/62 hover:text-white" label={config.ui.whatsappLabel} />
                </div>
              </Reveal>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
