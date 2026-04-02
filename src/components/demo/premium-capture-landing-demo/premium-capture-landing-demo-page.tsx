"use client";

import Link from "next/link";
import { useState, type CSSProperties } from "react";
import { ArrowLeft, ArrowUpRight, CalendarDays, Check, ChevronDown, ShieldCheck, Sparkles, TrendingUp } from "lucide-react";

import { CatalogDemoBridge } from "@/components/demo/catalog-demo-bridge";
import { Reveal, RevealCta, RevealText } from "@/components/motion/reveal";
import { Button } from "@/components/ui/button";
import type { PremiumCaptureLandingDemoDefinition } from "@/lib/demo/premium-capture-landing-demo";
import { premiumCaptureLandingDemo } from "@/lib/demo/premium-capture-landing-demo";
import { getSimilarRequestHrefFromQuoteHref } from "@/lib/marketing/similar-request";
import { cn } from "@/lib/utils";
import { useLocale } from "@/components/i18n/locale-provider";
import { localizeDemoNode } from "@/lib/i18n/demo-translations";

type PremiumCaptureLandingDemoPageProps = {
  demo?: PremiumCaptureLandingDemoDefinition;
};

const panelClassName =
  "rounded-[32px] border border-[var(--landing-line)] bg-[linear-gradient(180deg,var(--landing-panel),rgba(8,11,18,0.92))] shadow-[0_36px_120px_rgba(3,8,15,0.46)] backdrop-blur-2xl";

const softPanelClassName =
  "rounded-[28px] border border-[var(--landing-line)] bg-[linear-gradient(180deg,var(--landing-panel-soft),rgba(8,11,18,0.72))] backdrop-blur-2xl";

function getThemeStyle(): CSSProperties {
  return {
    ["--landing-bg" as string]: "#040a12",
    ["--landing-bg-strong" as string]: "#09111d",
    ["--landing-panel" as string]: "rgba(10, 18, 30, 0.86)",
    ["--landing-panel-soft" as string]: "rgba(255, 255, 255, 0.05)",
    ["--landing-line" as string]: "rgba(148, 219, 255, 0.16)",
    ["--landing-ink" as string]: "#f3fbff",
    ["--landing-muted" as string]: "rgba(222, 241, 255, 0.72)",
    ["--landing-accent" as string]: "#68e1ff",
    ["--landing-accent-strong" as string]: "#8ff4cf",
    ["--landing-accent-soft" as string]: "rgba(104, 225, 255, 0.16)",
    ["--landing-glow" as string]: "rgba(104, 225, 255, 0.26)",
    ["--landing-font-display" as string]:
      "\"Avenir Next Condensed\", \"Avenir Next\", \"Plus Jakarta Sans\", \"Segoe UI\", sans-serif"
  };
}

function LandingSectionIntro({
  eyebrow,
  title,
  body,
  align = "left"
}: {
  eyebrow: string;
  title: string;
  body: string;
  align?: "left" | "center";
}) {
  return (
    <div className={cn("max-w-3xl", align === "center" ? "mx-auto text-center" : "")}>
      <Reveal preset="metric">
        <div
          className={cn(
            "inline-flex items-center gap-2 rounded-full border border-[var(--landing-line)] bg-[var(--landing-panel-soft)] px-4 py-2 text-[10px] uppercase tracking-[0.28em] text-[var(--landing-muted)] backdrop-blur-xl",
            align === "center" ? "justify-center" : ""
          )}
        >
          <Sparkles className="h-3.5 w-3.5 text-[var(--landing-accent)]" />
          {eyebrow}
        </div>
      </Reveal>
      <RevealText
        as="h2"
        className={cn(
          "mt-5 text-safe [font-family:var(--landing-font-display)] text-[clamp(2.6rem,5vw,5.1rem)] leading-[0.88] tracking-[-0.06em] text-[var(--landing-ink)]",
          align === "center" ? "mx-auto max-w-[12ch]" : "max-w-[12ch]"
        )}
        delay={0.04}
      >
        {title}
      </RevealText>
      <Reveal as="p" className="mt-5 text-base leading-8 text-[var(--landing-muted)] sm:text-lg" delay={0.08} preset="text">
        {body}
      </Reveal>
    </div>
  );
}

export function PremiumCaptureLandingDemoPage({ demo = premiumCaptureLandingDemo }: PremiumCaptureLandingDemoPageProps) {
    const { locale: demoLocale } = useLocale();
const [openFaq, setOpenFaq] = useState(0);

  return localizeDemoNode( (
    <main
      className="min-h-screen overflow-x-hidden bg-[var(--landing-bg)] text-[var(--landing-ink)] [background-image:radial-gradient(circle_at_top_left,rgba(104,225,255,0.18),transparent_24%),radial-gradient(circle_at_78%_14%,rgba(143,244,207,0.12),transparent_20%),linear-gradient(180deg,#040a12,#09111d_42%,#040a12)]"
      style={getThemeStyle()}
    >
      <div className="relative overflow-hidden">
        <div className="pointer-events-none absolute inset-0">
          <div className="absolute left-[-8rem] top-[-4rem] h-[22rem] w-[22rem] rounded-full bg-[radial-gradient(circle,rgba(104,225,255,0.2),transparent_62%)] blur-3xl" />
          <div className="absolute right-[-10rem] top-[14rem] h-[26rem] w-[26rem] rounded-full bg-[radial-gradient(circle,rgba(143,244,207,0.14),transparent_62%)] blur-3xl" />
          <div className="absolute inset-0 bg-[linear-gradient(to_right,rgba(148,219,255,0.06)_1px,transparent_1px),linear-gradient(to_bottom,rgba(148,219,255,0.04)_1px,transparent_1px)] bg-[size:128px_128px] opacity-30" />
        </div>

        <div className="relative mx-auto max-w-[1600px] px-4 pb-8 pt-4 sm:px-6 lg:px-8 lg:pb-12 lg:pt-6">
          <div className="flex items-start justify-between gap-4">
            <Link
              className="inline-flex items-center gap-2 rounded-full border border-[var(--landing-line)] bg-[var(--landing-panel-soft)] px-4 py-2.5 text-[11px] uppercase tracking-[0.26em] text-[var(--landing-ink)]/78 backdrop-blur-2xl transition hover:-translate-y-0.5 hover:border-white/18"
              href={demo.backHref}
            >
              <ArrowLeft className="h-3.5 w-3.5" />
              Volver al catálogo
            </Link>

            <div className="hidden items-center gap-3 md:flex">
              {demo.navigation.map((item) => (
                <Link
                  className="rounded-full border border-transparent px-4 py-2 text-[11px] uppercase tracking-[0.24em] text-[var(--landing-ink)]/56 transition hover:border-[var(--landing-line)] hover:text-[var(--landing-ink)]"
                  href={item.href}
                  key={item.href}
                >
                  {item.label}
                </Link>
              ))}
              <Button
                className="min-h-10 border border-[var(--landing-line)] bg-[linear-gradient(135deg,var(--landing-accent),var(--landing-accent-strong))] px-5 text-[11px] uppercase tracking-[0.24em] text-[#041018] shadow-[0_20px_60px_var(--landing-glow)] hover:brightness-105"
                href={demo.quoteHref}
                variant="ghost"
              >
                Solicitar este estilo
              </Button>
            </div>
          </div>
        </div>

        <section className="relative mx-auto max-w-[1600px] px-4 pb-16 sm:px-6 lg:px-8 lg:pb-24">
          <div className="grid gap-8 xl:grid-cols-[0.88fr_1.12fr] xl:items-end xl:gap-10">
            <div>
              <Reveal className="text-[11px] uppercase tracking-[0.34em] text-[var(--landing-accent)]" preset="metric">
                {demo.hero.eyebrow}
              </Reveal>
              <RevealText
                as="h1"
                className="mt-6 max-w-[9ch] text-safe [font-family:var(--landing-font-display)] text-[clamp(3.6rem,9vw,7.4rem)] leading-[0.82] tracking-[-0.075em] text-[var(--landing-ink)]"
              >
                {demo.hero.title}
              </RevealText>
              <Reveal as="p" className="mt-6 max-w-[48rem] text-lg leading-8 text-[var(--landing-ink)]/84" preset="text">
                {demo.hero.statement}
              </Reveal>
              <Reveal as="p" className="mt-5 max-w-[44rem] text-sm leading-8 text-[var(--landing-muted)]" preset="text" delay={0.06}>
                {demo.hero.description}
              </Reveal>

              <Reveal className="mt-8 flex flex-wrap gap-3" preset="card" delay={0.12}>
                <Button
                  className="min-h-12 border border-[var(--landing-line)] bg-[linear-gradient(135deg,var(--landing-accent),var(--landing-accent-strong))] px-7 text-[12px] uppercase tracking-[0.24em] text-[#041018] shadow-[0_20px_60px_var(--landing-glow)] hover:brightness-105"
                  href={demo.quoteHref}
                  variant="ghost"
                >
                  {demo.pageMeta.primaryCta}
                </Button>
                <Button
                  className="min-h-12 border border-[var(--landing-line)] bg-[var(--landing-panel-soft)] px-7 text-[12px] uppercase tracking-[0.24em] text-[var(--landing-ink)]/84 hover:bg-white/8"
                  href="#offer"
                  variant="ghost"
                >
                  {demo.pageMeta.secondaryCta}
                </Button>
              </Reveal>

              <Reveal className="mt-8 flex flex-wrap gap-2.5" preset="card" delay={0.16}>
                {demo.hero.badges.map((badge) => (
                  <div
                    className="rounded-full border border-[var(--landing-line)] bg-[var(--landing-panel-soft)] px-4 py-2 text-[11px] uppercase tracking-[0.22em] text-[var(--landing-ink)]/68 backdrop-blur-xl"
                    key={badge}
                  >
                    {badge}
                  </div>
                ))}
              </Reveal>
            </div>

            <Reveal className="grid gap-4 xl:grid-cols-[1.02fr_0.52fr]" preset="card" delay={0.08}>
              <div className={cn(panelClassName, "overflow-hidden p-4 sm:p-5")}>
                <div className="rounded-[28px] border border-[var(--landing-line)] bg-[linear-gradient(180deg,rgba(255,255,255,0.06),rgba(255,255,255,0.02))] p-5 sm:p-6">
                  <div className="flex items-start justify-between gap-4">
                    <div>
                      <p className="text-[10px] uppercase tracking-[0.3em] text-[var(--landing-accent)]">{demo.hero.offerCard.eyebrow}</p>
                      <h2 className="mt-4 max-w-[12ch] text-safe [font-family:var(--landing-font-display)] text-[clamp(2.1rem,4vw,3.3rem)] leading-[0.9] tracking-[-0.055em] text-[var(--landing-ink)]">
                        {demo.hero.offerCard.title}
                      </h2>
                    </div>
                    <div className="rounded-full border border-[var(--landing-line)] bg-[var(--landing-accent-soft)] p-3">
                      <TrendingUp className="h-5 w-5 text-[var(--landing-accent)]" />
                    </div>
                  </div>
                  <p className="mt-5 text-sm leading-8 text-[var(--landing-muted)]">{demo.hero.offerCard.body}</p>
                  <div className="mt-6 grid gap-3">
                    {demo.hero.offerCard.bullets.map((bullet) => (
                      <div
                        className="flex items-start gap-3 rounded-[20px] border border-[var(--landing-line)] bg-[var(--landing-panel-soft)] px-4 py-4 text-sm leading-7 text-[var(--landing-ink)]/76"
                        key={bullet}
                      >
                        <Check className="mt-1 h-4 w-4 shrink-0 text-[var(--landing-accent)]" />
                        <span>{bullet}</span>
                      </div>
                    ))}
                  </div>
                  <div className="mt-6 flex flex-wrap items-center justify-between gap-4 rounded-[22px] border border-[var(--landing-line)] bg-[rgba(104,225,255,0.08)] px-4 py-4">
                    <p className="text-sm leading-7 text-[var(--landing-ink)]/78">{demo.hero.offerCard.note}</p>
                    <Button
                      className="min-h-11 border border-[var(--landing-line)] bg-[linear-gradient(135deg,var(--landing-accent),var(--landing-accent-strong))] px-5 text-[11px] uppercase tracking-[0.24em] text-[#041018] shadow-[0_18px_40px_var(--landing-glow)] hover:brightness-105"
                      href={demo.quoteHref}
                      variant="ghost"
                    >
                      Apply now
                    </Button>
                  </div>
                </div>
              </div>

              <div className="grid gap-4">
                {demo.hero.stats.map((stat, index) => (
                  <Reveal className={softPanelClassName} delay={0.12 + index * 0.05} key={stat.label} preset="card">
                    <div className="p-5">
                      <p className="text-[10px] uppercase tracking-[0.28em] text-[var(--landing-accent)]">Momentum metric</p>
                      <p className="mt-4 [font-family:var(--landing-font-display)] text-[2.8rem] leading-none tracking-[-0.06em] text-[var(--landing-ink)]">
                        {stat.value}
                      </p>
                      <p className="mt-3 text-sm leading-7 text-[var(--landing-muted)]">{stat.label}</p>
                    </div>
                  </Reveal>
                ))}
              </div>
            </Reveal>
          </div>
        </section>
      </div>

      <div className="space-y-16 pb-20 lg:space-y-24 lg:pb-24">
        <section className="mx-auto max-w-[1600px] px-4 sm:px-6 lg:px-8" id="value">
          <LandingSectionIntro eyebrow={demo.valueProps.eyebrow} title={demo.valueProps.heading} body={demo.valueProps.body} />
          <div className="mt-8 grid gap-4 lg:grid-cols-3">
            {demo.valueProps.items.map((item, index) => (
              <Reveal className={panelClassName} delay={index * 0.05} key={item.title} preset="card">
                <div className="p-6 sm:p-7">
                  <h3 className="text-safe [font-family:var(--landing-font-display)] text-[2rem] leading-[0.92] tracking-[-0.05em] text-[var(--landing-ink)]">
                    {item.title}
                  </h3>
                  <p className="mt-4 text-sm leading-8 text-[var(--landing-muted)]">{item.body}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </section>

        <section className="mx-auto max-w-[1600px] px-4 sm:px-6 lg:px-8" id="offer">
          <LandingSectionIntro eyebrow={demo.offer.eyebrow} title={demo.offer.heading} body={demo.offer.body} />
          <div className="mt-8 grid gap-4">
            {demo.offer.blocks.map((block, index) => (
              <Reveal className={panelClassName} delay={index * 0.05} key={block.title} preset="card">
                <div className="grid gap-6 p-6 sm:p-7 lg:grid-cols-[0.88fr_1.12fr_auto] lg:items-start">
                  <div>
                    <p className="text-[10px] uppercase tracking-[0.28em] text-[var(--landing-accent)]">{`Block 0${index + 1}`}</p>
                    <h3 className="mt-4 max-w-[10ch] text-safe [font-family:var(--landing-font-display)] text-[2.45rem] leading-[0.9] tracking-[-0.055em] text-[var(--landing-ink)]">
                      {block.title}
                    </h3>
                  </div>
                  <div>
                    <p className="text-sm leading-8 text-[var(--landing-muted)]">{block.body}</p>
                    <div className="mt-5 grid gap-3 sm:grid-cols-3">
                      {block.bullets.map((bullet) => (
                        <div
                          className="rounded-[22px] border border-[var(--landing-line)] bg-[var(--landing-panel-soft)] px-4 py-4 text-sm leading-7 text-[var(--landing-ink)]/74"
                          key={bullet}
                        >
                          {bullet}
                        </div>
                      ))}
                    </div>
                  </div>
                  <div className="rounded-[24px] border border-[var(--landing-line)] bg-[rgba(255,255,255,0.05)] px-5 py-4 text-sm leading-7 text-[var(--landing-ink)]/74">
                    {block.note}
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
        </section>

        <section className="mx-auto max-w-[1600px] px-4 sm:px-6 lg:px-8" id="proof">
          <LandingSectionIntro eyebrow={demo.proof.eyebrow} title={demo.proof.heading} body={demo.proof.body} />
          <div className="mt-8 grid gap-4 xl:grid-cols-[0.86fr_1.14fr]">
            <Reveal className={panelClassName} preset="card">
              <div className="grid gap-4 p-6 sm:p-7">
                {demo.proof.metrics.map((metric) => (
                  <div className="rounded-[24px] border border-[var(--landing-line)] bg-[var(--landing-panel-soft)] p-5" key={metric.label}>
                    <p className="[font-family:var(--landing-font-display)] text-[2.8rem] leading-none tracking-[-0.06em] text-[var(--landing-ink)]">
                      {metric.value}
                    </p>
                    <p className="mt-3 text-sm font-medium leading-7 text-[var(--landing-ink)]/82">{metric.label}</p>
                    <p className="mt-2 text-sm leading-7 text-[var(--landing-muted)]">{metric.detail}</p>
                  </div>
                ))}
              </div>
            </Reveal>

            <div className="grid gap-4">
              <Reveal className={panelClassName} preset="card">
                <div className="grid gap-3 p-6 sm:p-7 sm:grid-cols-2">
                  {demo.proof.trustMarks.map((item) => (
                    <div
                      className="rounded-[22px] border border-[var(--landing-line)] bg-[var(--landing-panel-soft)] px-4 py-4 text-sm leading-7 text-[var(--landing-ink)]/74"
                      key={item}
                    >
                      {item}
                    </div>
                  ))}
                </div>
              </Reveal>
              <div className="grid gap-4 md:grid-cols-2">
                {demo.proof.testimonials.map((item, index) => (
                  <Reveal className={panelClassName} delay={index * 0.05} key={item.author} preset="card">
                    <div className="p-6 sm:p-7">
                      <p className="text-safe [font-family:var(--landing-font-display)] text-[2.2rem] leading-[0.96] tracking-[-0.05em] text-[var(--landing-ink)]">
                        “{item.quote}”
                      </p>
                      <p className="mt-6 text-sm font-medium text-[var(--landing-ink)]">{item.author}</p>
                      <p className="mt-1 text-sm leading-7 text-[var(--landing-muted)]">{item.role}</p>
                    </div>
                  </Reveal>
                ))}
              </div>
            </div>
          </div>
        </section>

        <section className="mx-auto max-w-[1600px] px-4 sm:px-6 lg:px-8" id="process">
          <LandingSectionIntro eyebrow={demo.process.eyebrow} title={demo.process.heading} body={demo.process.body} />
          <div className="mt-8 grid gap-4">
            {demo.process.steps.map((step, index) => (
              <Reveal className={panelClassName} delay={index * 0.05} key={step.step} preset="card">
                <div className="grid gap-5 p-6 sm:p-7 lg:grid-cols-[auto_0.86fr_1.14fr] lg:items-start">
                  <div className="inline-flex h-12 w-12 items-center justify-center rounded-full border border-[var(--landing-line)] bg-[var(--landing-accent-soft)] text-sm tracking-[0.24em] text-[var(--landing-ink)]">
                    {step.step}
                  </div>
                  <h3 className="text-safe [font-family:var(--landing-font-display)] text-[2.2rem] leading-[0.92] tracking-[-0.05em] text-[var(--landing-ink)]">
                    {step.title}
                  </h3>
                  <p className="text-sm leading-8 text-[var(--landing-muted)]">{step.body}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </section>

        <section className="mx-auto max-w-[1600px] px-4 sm:px-6 lg:px-8" id="faq">
          <LandingSectionIntro eyebrow={demo.faqs.eyebrow} title={demo.faqs.heading} body={demo.faqs.body} />
          <div className="mt-8 grid gap-4">
            {demo.faqs.items.map((item, index) => {
              const isOpen = openFaq === index;

              return (
                <Reveal className={panelClassName} delay={index * 0.04} key={item.question} preset="card">
                  <button
                    className="flex w-full items-start justify-between gap-4 p-6 text-left sm:p-7"
                    onClick={() => setOpenFaq(isOpen ? -1 : index)}
                    type="button"
                  >
                    <div className="min-w-0">
                      <p className="text-safe [font-family:var(--landing-font-display)] text-[1.95rem] leading-[0.95] tracking-[-0.045em] text-[var(--landing-ink)]">
                        {item.question}
                      </p>
                      <div
                        className={cn(
                          "grid overflow-hidden transition-all duration-300",
                          isOpen ? "mt-4 grid-rows-[1fr] opacity-100" : "grid-rows-[0fr] opacity-0"
                        )}
                      >
                        <p className="min-h-0 text-sm leading-8 text-[var(--landing-muted)]">{item.answer}</p>
                      </div>
                    </div>
                    <div className="mt-1 shrink-0 rounded-full border border-[var(--landing-line)] bg-[var(--landing-panel-soft)] p-3 text-[var(--landing-accent)]">
                      <ChevronDown className={cn("h-4 w-4 transition-transform duration-300", isOpen ? "rotate-180" : "rotate-0")} />
                    </div>
                  </button>
                </Reveal>
              );
            })}
          </div>
        </section>

        <section className="mx-auto max-w-[1600px] px-4 sm:px-6 lg:px-8">
          <Reveal className={panelClassName} preset="card">
            <div className="grid gap-8 p-6 sm:p-8 lg:grid-cols-[0.92fr_1.08fr] lg:items-end lg:p-10">
              <div>
                <p className="text-[11px] uppercase tracking-[0.32em] text-[var(--landing-accent)]">{demo.finalCta.eyebrow}</p>
                <h2 className="mt-5 max-w-[10ch] text-safe [font-family:var(--landing-font-display)] text-[clamp(2.8rem,4vw,5rem)] leading-[0.88] tracking-[-0.06em] text-[var(--landing-ink)]">
                  {demo.finalCta.heading}
                </h2>
                <p className="mt-5 max-w-[46rem] text-sm leading-8 text-[var(--landing-muted)]">{demo.finalCta.body}</p>
                <div className="mt-8 flex flex-wrap gap-3">
                  <Button
                    className="min-h-12 border border-[var(--landing-line)] bg-[linear-gradient(135deg,var(--landing-accent),var(--landing-accent-strong))] px-7 text-[12px] uppercase tracking-[0.24em] text-[#041018] shadow-[0_20px_60px_var(--landing-glow)] hover:brightness-105"
                    href={demo.quoteHref}
                    variant="ghost"
                  >
                    {demo.pageMeta.primaryCta}
                  </Button>
                  <Button
                    className="min-h-12 border border-[var(--landing-line)] bg-[var(--landing-panel-soft)] px-7 text-[12px] uppercase tracking-[0.24em] text-[var(--landing-ink)]/84 hover:bg-white/8"
                    href="/book"
                    variant="ghost"
                  >
                    Solicitar llamada de lanzamiento
                  </Button>
                </div>
              </div>

              <div className="grid gap-4 lg:grid-cols-[0.82fr_1.18fr]">
                <div className="grid gap-3">
                  {demo.finalCta.bullets.map((item) => (
                    <div className={softPanelClassName} key={item}>
                      <div className="flex items-start gap-3 px-4 py-4 text-sm leading-7 text-[var(--landing-ink)]/76">
                        <ShieldCheck className="mt-1 h-4 w-4 shrink-0 text-[var(--landing-accent)]" />
                        <span>{item}</span>
                      </div>
                    </div>
                  ))}
                </div>

                <div className={softPanelClassName}>
                  <div className="p-6">
                    <p className="text-[10px] uppercase tracking-[0.28em] text-[var(--landing-accent)]">Next action</p>
                    <h3 className="mt-4 text-safe [font-family:var(--landing-font-display)] text-[2.2rem] leading-[0.92] tracking-[-0.05em] text-[var(--landing-ink)]">
                      Lock the page direction before the launch window slips.
                    </h3>
                    <p className="mt-4 text-sm leading-8 text-[var(--landing-muted)]">
                      This is where the landing stops being “a page we should probably make” and becomes an actual conversion asset with a live CTA path.
                    </p>
                    <Link
                      className="mt-6 inline-flex items-center gap-2 text-sm uppercase tracking-[0.24em] text-[var(--landing-ink)]/78 transition hover:text-[var(--landing-ink)]"
                      href={demo.quoteHref}
                    >
                      Abrir briefing de propuesta
                      <ArrowUpRight className="h-4 w-4" />
                    </Link>
                  </div>
                </div>
              </div>
            </div>
          </Reveal>
        </section>
      </div>

      <RevealCta className="fixed inset-x-0 bottom-[max(0.9rem,env(safe-area-inset-bottom))] z-40 px-3 sm:right-6 sm:left-auto sm:w-auto sm:px-0" delay={0.24}>
        <div className="mx-auto flex max-w-md items-center justify-between gap-4 rounded-full border border-[var(--landing-line)] bg-[rgba(7,13,21,0.92)] px-4 py-3 shadow-[0_24px_80px_rgba(0,0,0,0.42)] backdrop-blur-2xl sm:max-w-none">
          <div className="min-w-0">
            <p className="text-[10px] uppercase tracking-[0.28em] text-[var(--landing-accent)]">Siguiente paso</p>
            <p className="truncate text-sm text-[var(--landing-ink)]/78">{demo.pageMeta.primaryCta}</p>
          </div>
          <Button
            className="min-h-10 shrink-0 border border-[var(--landing-line)] bg-[linear-gradient(135deg,var(--landing-accent),var(--landing-accent-strong))] px-4 text-[11px] uppercase tracking-[0.24em] text-[#041018] shadow-[0_16px_40px_var(--landing-glow)] hover:brightness-105"
            href={getSimilarRequestHrefFromQuoteHref(demo.quoteHref)}
            variant="ghost"
          >
            <CalendarDays className="mr-1 h-4 w-4" />
            Contacto
          </Button>
        </div>
      </RevealCta>
      <CatalogDemoBridge backHref={demo.backHref} businessName={demo.pageMeta.businessName} quoteHref={demo.quoteHref} sector={demo.pageMeta.sector} />
    </main>
  ), { locale: demoLocale });
}
