"use client";

import Link from "next/link";
import type { CSSProperties, ReactNode } from "react";
import { ArrowLeft, ArrowUpRight, Gauge, LifeBuoy, Radar, Sparkles, Wrench } from "lucide-react";

import { CatalogDemoBridge } from "@/components/demo/catalog-demo-bridge";
import { Reveal, RevealText } from "@/components/motion/reveal";
import { Button } from "@/components/ui/button";
import type { PremiumWebEvolutionDemoDefinition } from "@/lib/demo/premium-web-evolution-demo";
import { premiumWebEvolutionDemo } from "@/lib/demo/premium-web-evolution-demo";
import { getSimilarRequestHrefFromQuoteHref } from "@/lib/marketing/similar-request";
import { cn } from "@/lib/utils";
import { useLocale } from "@/components/i18n/locale-provider";
import { localizeDemoNode } from "@/lib/i18n/demo-translations";

type PremiumWebEvolutionDemoPageProps = {
  demo?: PremiumWebEvolutionDemoDefinition;
};

function getThemeStyle(): CSSProperties {
  return {
    ["--evo-bg" as string]: "#050b14",
    ["--evo-bg-strong" as string]: "#091120",
    ["--evo-bg-elevated" as string]: "#0f1726",
    ["--evo-panel" as string]: "rgba(10, 18, 30, 0.84)",
    ["--evo-panel-soft" as string]: "rgba(255, 255, 255, 0.04)",
    ["--evo-line" as string]: "rgba(125, 183, 255, 0.16)",
    ["--evo-line-strong" as string]: "rgba(125, 183, 255, 0.3)",
    ["--evo-ink" as string]: "#f3f8ff",
    ["--evo-muted" as string]: "rgba(223, 235, 255, 0.72)",
    ["--evo-accent" as string]: "#7db7ff",
    ["--evo-accent-strong" as string]: "#7ef0d1",
    ["--evo-accent-soft" as string]: "rgba(125, 183, 255, 0.16)",
    ["--evo-glow" as string]: "rgba(125, 183, 255, 0.24)",
    ["--evo-font-display" as string]:
      "\"Avenir Next Condensed\", \"Avenir Next\", \"Plus Jakarta Sans\", \"Segoe UI\", sans-serif"
  };
}

function SectionFrame({
  id,
  eyebrow,
  title,
  body,
  children,
  className
}: {
  id?: string;
  eyebrow: string;
  title: string;
  body: string;
  children: ReactNode;
  className?: string;
}) {
  return (
    <section className={cn("mx-auto max-w-[1600px] px-4 sm:px-6 lg:px-8", className)} id={id}>
      <div className="grid gap-8 xl:grid-cols-[0.84fr_1.16fr] xl:gap-10">
        <div className="xl:sticky xl:top-24 xl:h-fit">
          <Reveal className="text-[11px] uppercase tracking-[0.32em] text-[color:var(--evo-accent)]" preset="metric">
            {eyebrow}
          </Reveal>
          <RevealText
            as="h2"
            className="mt-5 max-w-[13ch] text-safe [font-family:var(--evo-font-display)] text-[clamp(2.5rem,4vw,4.5rem)] leading-[0.9] tracking-[-0.055em] text-[color:var(--evo-ink)]"
          >
            {title}
          </RevealText>
          <Reveal as="p" className="mt-5 max-w-[40rem] text-sm leading-8 text-[color:var(--evo-muted)]" preset="text">
            {body}
          </Reveal>
        </div>
        <div>{children}</div>
      </div>
    </section>
  );
}

function CareIcon({ id }: { id: PremiumWebEvolutionDemoDefinition["care"]["items"][number]["id"] }) {
  if (id === "monitoring") {
    return <Radar className="h-5 w-5" />;
  }

  if (id === "fixes") {
    return <Wrench className="h-5 w-5" />;
  }

  if (id === "performance") {
    return <Gauge className="h-5 w-5" />;
  }

  return <LifeBuoy className="h-5 w-5" />;
}

export function PremiumWebEvolutionDemoPage({ demo = premiumWebEvolutionDemo }: PremiumWebEvolutionDemoPageProps) {
    const { locale: demoLocale } = useLocale();
return localizeDemoNode( (
    <main
      className="min-h-screen overflow-x-hidden bg-[color:var(--evo-bg)] text-[color:var(--evo-ink)] [background-image:radial-gradient(circle_at_top_left,rgba(125,183,255,0.16),transparent_24%),radial-gradient(circle_at_78%_14%,rgba(126,240,209,0.12),transparent_20%),linear-gradient(180deg,#050b14,#091120_42%,#050b14)]"
      style={getThemeStyle()}
    >
      <div className="relative overflow-hidden">
        <div className="pointer-events-none absolute inset-0">
          <div className="absolute left-[-8rem] top-[-4rem] h-[22rem] w-[22rem] rounded-full bg-[radial-gradient(circle,rgba(125,183,255,0.2),transparent_62%)] blur-3xl" />
          <div className="absolute right-[-10rem] top-[14rem] h-[26rem] w-[26rem] rounded-full bg-[radial-gradient(circle,rgba(126,240,209,0.14),transparent_62%)] blur-3xl" />
          <div className="absolute inset-0 bg-[linear-gradient(to_right,rgba(125,183,255,0.06)_1px,transparent_1px),linear-gradient(to_bottom,rgba(125,183,255,0.04)_1px,transparent_1px)] bg-[size:128px_128px] opacity-30" />
        </div>

        <div className="relative mx-auto max-w-[1600px] px-4 pb-8 pt-4 sm:px-6 lg:px-8 lg:pb-12 lg:pt-6">
          <div className="flex items-start justify-between gap-4">
            <Link
              className="inline-flex items-center gap-2 rounded-full border border-[color:var(--evo-line)] bg-[color:var(--evo-panel-soft)] px-4 py-2.5 text-[11px] uppercase tracking-[0.26em] text-[color:var(--evo-ink)]/78 backdrop-blur-2xl transition hover:-translate-y-0.5 hover:border-[color:var(--evo-line-strong)]"
              href={demo.backHref}
            >
              <ArrowLeft className="h-3.5 w-3.5" />
              Volver al catálogo
            </Link>

            <div className="hidden items-center gap-3 md:flex">
              <div className="hidden items-center gap-3 lg:flex">
                {demo.navigation.map((item) => (
                  <Link
                    className="rounded-full border border-transparent px-4 py-2 text-[11px] uppercase tracking-[0.24em] text-[color:var(--evo-ink)]/56 transition hover:border-[color:var(--evo-line)] hover:text-[color:var(--evo-ink)]"
                    href={item.href}
                    key={item.href}
                  >
                    {item.label}
                  </Link>
                ))}
              </div>
              <Button
                className="min-h-10 shrink-0 border border-[color:var(--evo-line)] bg-[linear-gradient(135deg,var(--evo-accent),var(--evo-accent-strong))] px-5 text-[11px] uppercase tracking-[0.24em] text-[#041018] shadow-[0_20px_60px_var(--evo-glow)] hover:brightness-105"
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
              <Reveal className="text-[11px] uppercase tracking-[0.34em] text-[color:var(--evo-accent)]" preset="metric">
                {demo.hero.eyebrow}
              </Reveal>
              <RevealText
                as="h1"
                className="mt-6 max-w-[10ch] text-safe [font-family:var(--evo-font-display)] text-[clamp(3.5rem,9vw,7.3rem)] leading-[0.82] tracking-[-0.075em] text-[color:var(--evo-ink)]"
              >
                {demo.hero.title}
              </RevealText>
              <Reveal as="p" className="mt-6 max-w-[48rem] text-lg leading-8 text-[color:var(--evo-ink)]/84" preset="text">
                {demo.hero.statement}
              </Reveal>
              <Reveal as="p" className="mt-5 max-w-[44rem] text-sm leading-8 text-[color:var(--evo-muted)]" preset="text" delay={0.06}>
                {demo.hero.description}
              </Reveal>

              <Reveal className="mt-8 flex flex-wrap gap-3" preset="card" delay={0.12}>
                <Button
                  className="min-h-12 border border-[color:var(--evo-line)] bg-[linear-gradient(135deg,var(--evo-accent),var(--evo-accent-strong))] px-7 text-[12px] uppercase tracking-[0.24em] text-[#041018] shadow-[0_20px_60px_var(--evo-glow)] hover:brightness-105"
                  href={demo.quoteHref}
                  variant="ghost"
                >
                  {demo.pageMeta.primaryCta}
                </Button>
                <Button
                  className="min-h-12 border border-[color:var(--evo-line)] bg-[var(--evo-panel-soft)] px-7 text-[12px] uppercase tracking-[0.24em] text-[var(--evo-ink)]/84 hover:bg-white/8"
                  href="#cycles"
                  variant="ghost"
                >
                  {demo.pageMeta.secondaryCta}
                </Button>
              </Reveal>

              <Reveal className="mt-8 flex flex-wrap gap-2.5" preset="card" delay={0.16}>
                {demo.hero.badges.map((badge) => (
                  <div
                    className="rounded-full border border-[color:var(--evo-line)] bg-[var(--evo-panel-soft)] px-4 py-2 text-[11px] uppercase tracking-[0.22em] text-[color:var(--evo-ink)]/68 backdrop-blur-xl"
                    key={badge}
                  >
                    {badge}
                  </div>
                ))}
              </Reveal>
            </div>

            <Reveal className="grid gap-4 xl:grid-cols-[1.02fr_0.52fr]" preset="card" delay={0.08}>
              <div className="rounded-[32px] border border-[var(--evo-line)] bg-[linear-gradient(180deg,var(--evo-panel),rgba(8,11,18,0.92))] shadow-[0_36px_120px_rgba(3,8,15,0.46)] backdrop-blur-2xl">
                <div className="rounded-[32px] border border-[var(--evo-line)] bg-[linear-gradient(180deg,rgba(255,255,255,0.06),rgba(255,255,255,0.02))] p-5 sm:p-6">
                  <div className="flex items-start justify-between gap-4">
                    <div>
                      <p className="text-[10px] uppercase tracking-[0.3em] text-[var(--evo-accent)]">{demo.hero.supportCard.eyebrow}</p>
                      <h2 className="mt-4 max-w-[12ch] text-safe [font-family:var(--evo-font-display)] text-[clamp(2.1rem,4vw,3.3rem)] leading-[0.9] tracking-[-0.055em] text-[var(--evo-ink)]">
                        {demo.hero.supportCard.title}
                      </h2>
                    </div>
                    <div className="rounded-full border border-[var(--evo-line)] bg-[var(--evo-accent-soft)] p-3">
                      <Sparkles className="h-5 w-5 text-[var(--evo-accent)]" />
                    </div>
                  </div>
                  <p className="mt-5 text-sm leading-8 text-[var(--evo-muted)]">{demo.hero.supportCard.body}</p>
                  <div className="mt-6 grid gap-3">
                    {demo.hero.supportCard.bullets.map((bullet) => (
                      <div
                        className="flex items-start gap-3 rounded-[20px] border border-[var(--evo-line)] bg-[var(--evo-panel-soft)] px-4 py-4 text-sm leading-7 text-[var(--evo-ink)]/76"
                        key={bullet}
                      >
                        <Sparkles className="mt-1 h-4 w-4 shrink-0 text-[var(--evo-accent)]" />
                        <span>{bullet}</span>
                      </div>
                    ))}
                  </div>
                  <div className="mt-6 flex flex-wrap items-center justify-between gap-4 rounded-[22px] border border-[var(--evo-line)] bg-[rgba(125,183,255,0.08)] px-4 py-4">
                    <p className="text-sm leading-7 text-[var(--evo-ink)]/78">{demo.hero.supportCard.note}</p>
                    <Button
                      className="min-h-11 border border-[var(--evo-line)] bg-[linear-gradient(135deg,var(--evo-accent),var(--evo-accent-strong))] px-5 text-[11px] uppercase tracking-[0.24em] text-[#041018] shadow-[0_18px_40px_var(--evo-glow)] hover:brightness-105"
                      href={demo.quoteHref}
                      variant="ghost"
                    >
                      Start a support line
                    </Button>
                  </div>
                </div>
              </div>

              <div className="grid gap-4">
                {demo.hero.stats.map((stat, index) => (
                  <Reveal
                    className="rounded-[28px] border border-[var(--evo-line)] bg-[linear-gradient(180deg,var(--evo-panel-soft),rgba(8,11,18,0.72))] backdrop-blur-2xl"
                    delay={0.12 + index * 0.05}
                    key={stat.label}
                    preset="card"
                  >
                    <div className="p-5">
                      <p className="text-[10px] uppercase tracking-[0.28em] text-[var(--evo-accent)]">Support metric</p>
                      <p className="mt-4 [font-family:var(--evo-font-display)] text-[2.8rem] leading-none tracking-[-0.06em] text-[var(--evo-ink)]">
                        {stat.value}
                      </p>
                      <p className="mt-3 text-sm leading-7 text-[var(--evo-muted)]">{stat.label}</p>
                    </div>
                  </Reveal>
                ))}
              </div>
            </Reveal>
          </div>
        </section>
      </div>

      <div className="space-y-16 pb-20 lg:space-y-24 lg:pb-24">
        <SectionFrame body={demo.included.body} eyebrow={demo.included.eyebrow} id="included" title={demo.included.heading}>
          <div className="grid gap-4 lg:grid-cols-3">
            {demo.included.items.map((item, index) => (
              <Reveal
                className="rounded-[30px] border border-[color:var(--evo-line)] bg-[color:var(--evo-panel)] p-6 backdrop-blur-2xl"
                delay={index * 0.05}
                key={item.title}
                preset="card"
              >
                <h3 className="text-safe [font-family:var(--evo-font-display)] text-[2rem] leading-[0.95] tracking-[-0.045em] text-[color:var(--evo-ink)]">
                  {item.title}
                </h3>
                <p className="mt-4 text-sm leading-8 text-[color:var(--evo-muted)]">{item.body}</p>
                <div className="mt-5 grid gap-3">
                  {item.bullets.map((bullet) => (
                    <div className="rounded-[18px] border border-[color:var(--evo-line)] bg-[color:var(--evo-panel-soft)] px-4 py-3 text-sm leading-7 text-[color:var(--evo-ink)]/74" key={bullet}>
                      {bullet}
                    </div>
                  ))}
                </div>
              </Reveal>
            ))}
          </div>
        </SectionFrame>

        <SectionFrame body={demo.cycles.body} eyebrow={demo.cycles.eyebrow} id="cycles" title={demo.cycles.heading}>
          <div className="grid gap-4 lg:grid-cols-2">
            {demo.cycles.items.map((item, index) => (
              <Reveal
                className="rounded-[30px] border border-[color:var(--evo-line)] bg-[linear-gradient(180deg,rgba(12,19,31,0.92),rgba(8,12,20,0.84))] p-6 backdrop-blur-2xl"
                delay={index * 0.05}
                key={item.title}
                preset="card"
              >
                <p className="text-[10px] uppercase tracking-[0.28em] text-[color:var(--evo-accent)]">{item.cycle}</p>
                <h3 className="mt-4 text-safe [font-family:var(--evo-font-display)] text-[2.2rem] leading-[0.92] tracking-[-0.05em] text-[color:var(--evo-ink)]">
                  {item.title}
                </h3>
                <p className="mt-4 text-sm leading-8 text-[color:var(--evo-muted)]">{item.body}</p>
                <div className="mt-5 flex flex-wrap gap-2">
                  {item.outputs.map((output) => (
                    <div className="rounded-full border border-[color:var(--evo-line)] bg-[color:var(--evo-panel-soft)] px-3 py-1.5 text-[10px] uppercase tracking-[0.22em] text-[color:var(--evo-ink)]/72" key={output}>
                      {output}
                    </div>
                  ))}
                </div>
              </Reveal>
            ))}
          </div>
        </SectionFrame>

        <SectionFrame body={demo.enhancements.body} eyebrow={demo.enhancements.eyebrow} id="enhancements" title={demo.enhancements.heading}>
          <div className="grid gap-4 lg:grid-cols-2">
            {demo.enhancements.items.map((item, index) => (
              <Reveal
                className="rounded-[30px] border border-[color:var(--evo-line)] bg-[color:var(--evo-panel)] p-6 backdrop-blur-2xl"
                delay={index * 0.05}
                key={item.title}
                preset="card"
              >
                <div className="flex flex-wrap items-start justify-between gap-3">
                  <div>
                    <p className="text-[10px] uppercase tracking-[0.28em] text-[color:var(--evo-accent)]">{item.category}</p>
                    <h3 className="mt-4 text-safe [font-family:var(--evo-font-display)] text-[2rem] leading-[0.95] tracking-[-0.045em] text-[color:var(--evo-ink)]">
                      {item.title}
                    </h3>
                  </div>
                  <div className="rounded-full border border-[color:var(--evo-line)] bg-[color:var(--evo-accent-soft)] px-4 py-2 text-[11px] uppercase tracking-[0.24em] text-[color:var(--evo-ink)]">
                    {item.metric}
                  </div>
                </div>
                <p className="mt-4 text-sm leading-8 text-[color:var(--evo-muted)]">{item.body}</p>
              </Reveal>
            ))}
          </div>
        </SectionFrame>

        <SectionFrame body={demo.care.body} eyebrow={demo.care.eyebrow} id="care" title={demo.care.heading}>
          <div className="grid gap-4 lg:grid-cols-2">
            {demo.care.items.map((item, index) => (
              <Reveal
                className="rounded-[30px] border border-[color:var(--evo-line)] bg-[linear-gradient(180deg,rgba(13,20,32,0.94),rgba(9,14,22,0.86))] p-6 backdrop-blur-2xl"
                delay={index * 0.05}
                key={item.title}
                preset="card"
              >
                <div className="flex items-start gap-4">
                  <div className="rounded-[20px] border border-[color:var(--evo-line)] bg-[color:var(--evo-accent-soft)] p-3 text-[color:var(--evo-accent)]">
                    <CareIcon id={item.id} />
                  </div>
                  <div className="min-w-0">
                    <h3 className="text-safe [font-family:var(--evo-font-display)] text-[2rem] leading-[0.95] tracking-[-0.045em] text-[color:var(--evo-ink)]">
                      {item.title}
                    </h3>
                    <p className="mt-4 text-sm leading-8 text-[color:var(--evo-muted)]">{item.body}</p>
                  </div>
                </div>
                <div className="mt-5 grid gap-3">
                  {item.bullets.map((bullet) => (
                    <div className="rounded-[18px] border border-[color:var(--evo-line)] bg-[color:var(--evo-panel-soft)] px-4 py-3 text-sm leading-7 text-[color:var(--evo-ink)]/74" key={bullet}>
                      {bullet}
                    </div>
                  ))}
                </div>
              </Reveal>
            ))}
          </div>
        </SectionFrame>

        <SectionFrame body={demo.plans.body} eyebrow={demo.plans.eyebrow} id="plans" title={demo.plans.heading}>
          <div className="grid gap-4 lg:grid-cols-3">
            {demo.plans.items.map((item, index) => (
              <Reveal
                className="rounded-[30px] border border-[color:var(--evo-line)] bg-[color:var(--evo-panel)] p-6 backdrop-blur-2xl"
                delay={index * 0.05}
                key={item.name}
                preset="card"
              >
                <p className="text-[10px] uppercase tracking-[0.28em] text-[color:var(--evo-accent)]">{item.cadence}</p>
                <h3 className="mt-4 text-safe [font-family:var(--evo-font-display)] text-[2.3rem] leading-[0.92] tracking-[-0.05em] text-[color:var(--evo-ink)]">
                  {item.name}
                </h3>
                <p className="mt-4 text-sm leading-8 text-[color:var(--evo-muted)]">{item.focus}</p>
                <div className="mt-5 grid gap-3">
                  {item.bullets.map((bullet) => (
                    <div className="rounded-[18px] border border-[color:var(--evo-line)] bg-[color:var(--evo-panel-soft)] px-4 py-3 text-sm leading-7 text-[color:var(--evo-ink)]/74" key={bullet}>
                      {bullet}
                    </div>
                  ))}
                </div>
                <p className="mt-5 border-t border-[color:var(--evo-line)] pt-4 text-sm leading-7 text-[color:var(--evo-muted)]">{item.note}</p>
              </Reveal>
            ))}
          </div>
        </SectionFrame>

        <section className="mx-auto max-w-[1600px] px-4 sm:px-6 lg:px-8">
          <Reveal
            className="rounded-[36px] border border-[color:var(--evo-line)] bg-[linear-gradient(180deg,rgba(12,18,29,0.94),rgba(8,12,18,0.9))] p-6 shadow-[0_40px_120px_rgba(3,8,15,0.4)] backdrop-blur-2xl sm:p-8 lg:p-10"
            preset="card"
          >
            <div className="grid gap-8 lg:grid-cols-[0.94fr_1.06fr] lg:items-start">
              <div>
                <p className="text-[10px] uppercase tracking-[0.3em] text-[color:var(--evo-accent)]">{demo.finalCta.eyebrow}</p>
                <h2 className="mt-5 max-w-[10ch] text-safe [font-family:var(--evo-font-display)] text-[clamp(2.9rem,5vw,5.2rem)] leading-[0.9] tracking-[-0.055em] text-[color:var(--evo-ink)]">
                  {demo.finalCta.heading}
                </h2>
                <p className="mt-5 max-w-[40rem] text-base leading-8 text-[color:var(--evo-muted)] sm:text-lg">{demo.finalCta.body}</p>
              </div>

              <div>
                <div className="grid gap-3">
                  {demo.finalCta.bullets.map((bullet) => (
                    <div className="rounded-[20px] border border-[color:var(--evo-line)] bg-[color:var(--evo-panel-soft)] px-4 py-4 text-sm leading-7 text-[color:var(--evo-ink)]/78" key={bullet}>
                      {bullet}
                    </div>
                  ))}
                </div>

                <div className="mt-6 flex flex-col gap-3 sm:flex-row">
                  <Button
                    className="min-h-12 flex-1 border border-[color:var(--evo-line)] bg-[linear-gradient(135deg,var(--evo-accent),var(--evo-accent-strong))] px-7 text-[12px] uppercase tracking-[0.24em] text-[#041018] shadow-[0_20px_60px_var(--evo-glow)] hover:brightness-105"
                    href={demo.quoteHref}
                    variant="ghost"
                  >
                    {demo.pageMeta.primaryCta}
                  </Button>
                  <Button
                    className="min-h-12 flex-1 border border-[color:var(--evo-line)] bg-[var(--evo-panel-soft)] px-7 text-[12px] uppercase tracking-[0.24em] text-[var(--evo-ink)]/84 hover:bg-white/8"
                    href="/book"
                    variant="ghost"
                  >
                    Solicitar llamada de revision
                    <ArrowUpRight className="h-4 w-4" />
                  </Button>
                </div>
              </div>
            </div>
          </Reveal>
        </section>
      </div>

      <div className="fixed inset-x-0 bottom-0 z-50 border-t border-[color:var(--evo-line)] bg-[rgba(5,11,20,0.9)] px-4 py-3 backdrop-blur-2xl md:hidden">
        <div className="mx-auto flex max-w-[36rem] items-center justify-between gap-3">
          <div className="min-w-0">
            <p className="truncate text-[10px] uppercase tracking-[0.24em] text-[color:var(--evo-muted)]">Soporte continuo</p>
            <p className="truncate text-sm font-medium text-[color:var(--evo-ink)]">{demo.pageMeta.primaryCta}</p>
          </div>
          <Button
            className="min-h-11 border border-[color:var(--evo-line)] bg-[linear-gradient(135deg,var(--evo-accent),var(--evo-accent-strong))] px-5 text-sm text-[#041018] shadow-[0_16px_34px_var(--evo-glow)] hover:brightness-105"
            href={getSimilarRequestHrefFromQuoteHref(demo.quoteHref)}
            variant="ghost"
          >
            Contacto
          </Button>
        </div>
      </div>
      <CatalogDemoBridge backHref={demo.backHref} businessName={demo.pageMeta.businessName} quoteHref={demo.quoteHref} sector={demo.pageMeta.sector} />
    </main>
  ), { locale: demoLocale });
}
