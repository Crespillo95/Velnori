"use client";

import Image from "next/image";
import Link from "next/link";
import { ArrowLeft, ArrowUpRight } from "lucide-react";
import type { CSSProperties, ReactNode } from "react";

import { CatalogDemoBridge } from "@/components/demo/catalog-demo-bridge";
import { Reveal, RevealText } from "@/components/motion/reveal";
import { Button } from "@/components/ui/button";
import type { PremiumCorporateDemoDefinition } from "@/lib/demo/premium-corporate-demo";
import { premiumCorporateDemo } from "@/lib/demo/premium-corporate-demo";
import { cn } from "@/lib/utils";
import { useLocale } from "@/components/i18n/locale-provider";
import { localizeDemoNode } from "@/lib/i18n/demo-translations";

type PremiumCorporateDemoPageProps = {
  demo?: PremiumCorporateDemoDefinition;
};

function getThemeStyle(): CSSProperties {
  return {
    ["--corp-bg" as string]: "#070b10",
    ["--corp-bg-soft" as string]: "#0d1219",
    ["--corp-bg-elevated" as string]: "#111722",
    ["--corp-panel" as string]: "rgba(15, 20, 28, 0.82)",
    ["--corp-panel-soft" as string]: "rgba(255, 255, 255, 0.04)",
    ["--corp-line" as string]: "rgba(217, 196, 160, 0.14)",
    ["--corp-line-strong" as string]: "rgba(217, 196, 160, 0.28)",
    ["--corp-ink" as string]: "#f4efe7",
    ["--corp-muted" as string]: "rgba(235, 229, 219, 0.72)",
    ["--corp-accent" as string]: "#d9c4a0",
    ["--corp-accent-soft" as string]: "rgba(217, 196, 160, 0.16)",
    ["--corp-glow" as string]: "rgba(217, 196, 160, 0.22)"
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
          <Reveal className="text-[11px] uppercase tracking-[0.32em] text-[color:var(--corp-accent)]" preset="metric">
            {eyebrow}
          </Reveal>
          <RevealText
            as="h2"
            className="mt-5 max-w-[13ch] text-safe font-display text-[clamp(2.4rem,4vw,4.4rem)] leading-[0.9] tracking-[-0.055em] text-[color:var(--corp-ink)]"
          >
            {title}
          </RevealText>
          <Reveal as="p" className="mt-5 max-w-[40rem] text-sm leading-8 text-[color:var(--corp-muted)]" preset="text">
            {body}
          </Reveal>
        </div>
        <div>{children}</div>
      </div>
    </section>
  );
}

export function PremiumCorporateDemoPage({ demo = premiumCorporateDemo }: PremiumCorporateDemoPageProps) {
    const { locale: demoLocale } = useLocale();
return localizeDemoNode( (
    <main
      className="min-h-screen bg-[color:var(--corp-bg)] text-[color:var(--corp-ink)] [background-image:radial-gradient(circle_at_top_left,rgba(217,196,160,0.12),transparent_26%),radial-gradient(circle_at_78%_14%,rgba(255,255,255,0.06),transparent_18%),linear-gradient(180deg,#070b10,#0a1018_42%,#070b10)]"
      style={getThemeStyle()}
    >
      <div className="relative overflow-hidden">
        <div className="pointer-events-none absolute inset-0">
          <div className="absolute left-[-8rem] top-[-4rem] h-[22rem] w-[22rem] rounded-full bg-[radial-gradient(circle,rgba(217,196,160,0.16),transparent_62%)] blur-3xl" />
          <div className="absolute right-[-10rem] top-[18rem] h-[24rem] w-[24rem] rounded-full bg-[radial-gradient(circle,rgba(116,136,159,0.12),transparent_62%)] blur-3xl" />
        </div>

        <div className="relative mx-auto max-w-[1600px] px-4 pb-12 pt-4 sm:px-6 lg:px-8 lg:pb-16 lg:pt-6">
          <div className="flex items-start justify-between gap-4">
            <Link
              className="inline-flex items-center gap-2 rounded-full border border-[color:var(--corp-line)] bg-[color:var(--corp-panel-soft)] px-4 py-2.5 text-[11px] uppercase tracking-[0.26em] text-[color:var(--corp-ink)]/78 backdrop-blur-2xl transition hover:-translate-y-0.5 hover:border-[color:var(--corp-line-strong)]"
              href={demo.backHref}
            >
              <ArrowLeft className="h-3.5 w-3.5" />
              Volver al catálogo
            </Link>

            <div className="hidden items-center gap-3 md:flex">
              <div className="hidden items-center gap-3 lg:flex">
                {demo.navigation.map((item) => (
                  <Link
                    className="rounded-full border border-transparent px-4 py-2 text-[11px] uppercase tracking-[0.24em] text-[color:var(--corp-ink)]/56 transition hover:border-[color:var(--corp-line)] hover:text-[color:var(--corp-ink)]"
                    href={item.href}
                    key={item.href}
                  >
                    {item.label}
                  </Link>
                ))}
              </div>
              <Button
                className="min-h-10 shrink-0 border border-[color:var(--corp-line)] bg-[linear-gradient(180deg,rgba(217,196,160,0.18),rgba(217,196,160,0.1))] px-5 text-[11px] uppercase tracking-[0.24em] text-[color:var(--corp-ink)] hover:border-[color:var(--corp-line-strong)] hover:bg-[rgba(217,196,160,0.18)]"
                href={demo.quoteHref}
                variant="ghost"
              >
                Solicitar este estilo
              </Button>
            </div>
          </div>
        </div>

        <section className="relative mx-auto max-w-[1600px] px-4 pb-16 sm:px-6 lg:px-8 lg:pb-24">
          <div className="grid gap-8 xl:grid-cols-[0.92fr_1.08fr] xl:items-end xl:gap-10">
            <div>
              <Reveal className="text-[11px] uppercase tracking-[0.34em] text-[color:var(--corp-accent)]" preset="metric">
                {demo.hero.eyebrow}
              </Reveal>
              <RevealText
                as="h1"
                className="mt-6 max-w-[11ch] text-safe font-display text-[clamp(3.4rem,8vw,7rem)] leading-[0.84] tracking-[-0.065em] text-[color:var(--corp-ink)]"
              >
                {demo.hero.title}
              </RevealText>
              <Reveal as="p" className="mt-6 max-w-[52rem] text-lg leading-8 text-[color:var(--corp-ink)]/82" preset="text">
                {demo.hero.statement}
              </Reveal>
              <Reveal as="p" className="mt-5 max-w-[46rem] text-sm leading-8 text-[color:var(--corp-muted)]" preset="text" delay={0.06}>
                {demo.hero.description}
              </Reveal>

              <Reveal className="mt-8 flex flex-wrap gap-3" preset="card" delay={0.12}>
                <Button
                  className="min-h-12 border border-[color:var(--corp-line)] bg-[linear-gradient(180deg,rgba(217,196,160,0.2),rgba(217,196,160,0.12))] px-7 text-[12px] uppercase tracking-[0.24em] text-[color:var(--corp-ink)] hover:border-[color:var(--corp-line-strong)] hover:bg-[rgba(217,196,160,0.18)]"
                  href={demo.quoteHref}
                  variant="ghost"
                >
                  {demo.pageMeta.primaryCta}
                </Button>
                <Button
                  className="min-h-12 border border-[color:var(--corp-line)] bg-[color:var(--corp-panel-soft)] px-7 text-[12px] uppercase tracking-[0.24em] text-[color:var(--corp-ink)]/82 hover:border-[color:var(--corp-line-strong)] hover:bg-[rgba(255,255,255,0.06)]"
                  href="#proof"
                  variant="ghost"
                >
                  {demo.pageMeta.secondaryCta}
                </Button>
              </Reveal>

              <Reveal className="mt-8 flex flex-wrap gap-2.5" preset="card" delay={0.16}>
                {demo.hero.badges.map((badge) => (
                  <div
                    className="rounded-full border border-[color:var(--corp-line)] bg-[color:var(--corp-panel-soft)] px-4 py-2 text-[11px] uppercase tracking-[0.22em] text-[color:var(--corp-ink)]/68 backdrop-blur-xl"
                    key={badge}
                  >
                    {badge}
                  </div>
                ))}
              </Reveal>
            </div>

            <Reveal className="grid gap-4 xl:grid-cols-[1.04fr_0.5fr]" preset="card" delay={0.08}>
              <div className="overflow-hidden rounded-[38px] border border-[color:var(--corp-line)] bg-[color:var(--corp-panel)] p-3 shadow-[0_40px_120px_rgba(0,0,0,0.34)] backdrop-blur-2xl">
                <div className="relative aspect-[4/4.6] overflow-hidden rounded-[30px]">
                  <Image
                    alt={demo.pageMeta.businessName}
                    className="object-cover"
                    fill
                    priority
                    sizes="(min-width: 1280px) 42vw, 100vw"
                    src={demo.pageMeta.heroImage}
                  />
                  <div className="absolute inset-0 bg-[linear-gradient(180deg,rgba(4,6,10,0.02),rgba(4,6,10,0.18)_36%,rgba(4,6,10,0.72)_100%)]" />
                  <div className="absolute inset-x-0 bottom-0 p-6 sm:p-7">
                    <p className="text-[11px] uppercase tracking-[0.28em] text-[color:var(--corp-accent)]">{demo.pageMeta.sector}</p>
                    <p className="mt-3 max-w-[24rem] text-sm leading-7 text-white/78">{demo.pageMeta.tagline}</p>
                  </div>
                </div>
              </div>

              <div className="grid gap-4">
                {demo.hero.spotlight.map((item, index) => (
                  <Reveal
                    className="rounded-[28px] border border-[color:var(--corp-line)] bg-[linear-gradient(180deg,rgba(17,23,34,0.88),rgba(11,16,24,0.72))] p-6 backdrop-blur-2xl"
                    delay={0.12 + index * 0.05}
                    key={item.title}
                    preset="card"
                  >
                    <p className="text-[10px] uppercase tracking-[0.28em] text-[color:var(--corp-accent)]">{item.label}</p>
                    <h2 className="mt-4 text-safe font-display text-[2.15rem] leading-[0.95] tracking-[-0.045em] text-[color:var(--corp-ink)]">
                      {item.title}
                    </h2>
                    <p className="mt-4 text-sm leading-7 text-[color:var(--corp-muted)]">{item.body}</p>
                  </Reveal>
                ))}
              </div>
            </Reveal>
          </div>

          <Reveal className="mt-8 grid gap-4 md:grid-cols-3" preset="card" delay={0.18}>
            {demo.hero.metrics.map((metric) => (
              <div
                className="rounded-[28px] border border-[color:var(--corp-line)] bg-[linear-gradient(180deg,rgba(255,255,255,0.04),rgba(255,255,255,0.02))] px-5 py-6 backdrop-blur-xl"
                key={metric.label}
              >
                <p className="font-display text-[2.2rem] leading-none tracking-[-0.04em] text-[color:var(--corp-ink)]">{metric.value}</p>
                <p className="mt-3 text-sm leading-7 text-[color:var(--corp-muted)]">{metric.label}</p>
              </div>
            ))}
          </Reveal>
        </section>
      </div>

      <div className="space-y-16 pb-16 lg:space-y-24 lg:pb-24">
        <SectionFrame
          body={demo.positioning.body}
          eyebrow={demo.positioning.eyebrow}
          id="positioning"
          title={demo.positioning.heading}
        >
          <div className="grid gap-4 lg:grid-cols-3">
            {demo.positioning.pillars.map((pillar, index) => (
              <Reveal
                className="rounded-[30px] border border-[color:var(--corp-line)] bg-[color:var(--corp-panel)] p-6 backdrop-blur-2xl"
                delay={index * 0.05}
                key={pillar.title}
                preset="card"
              >
                <h3 className="text-safe font-display text-[2rem] leading-[0.95] tracking-[-0.045em] text-[color:var(--corp-ink)]">
                  {pillar.title}
                </h3>
                <p className="mt-4 text-sm leading-8 text-[color:var(--corp-muted)]">{pillar.body}</p>
              </Reveal>
            ))}
          </div>
        </SectionFrame>

        <SectionFrame
          body={demo.services.body}
          eyebrow={demo.services.eyebrow}
          id="services"
          title={demo.services.heading}
        >
          <div className="grid gap-4">
            {demo.services.items.map((item, index) => (
              <Reveal
                className="rounded-[32px] border border-[color:var(--corp-line)] bg-[linear-gradient(180deg,rgba(15,20,28,0.84),rgba(11,15,22,0.72))] p-6 sm:p-7 backdrop-blur-2xl"
                delay={index * 0.05}
                key={item.title}
                preset="card"
              >
                <div className="grid gap-5 lg:grid-cols-[0.9fr_1.1fr_auto] lg:items-start">
                  <div>
                    <p className="text-[10px] uppercase tracking-[0.28em] text-[color:var(--corp-accent)]">{`Service 0${index + 1}`}</p>
                    <h3 className="mt-4 max-w-[12ch] text-safe font-display text-[2.4rem] leading-[0.92] tracking-[-0.05em] text-[color:var(--corp-ink)]">
                      {item.title}
                    </h3>
                  </div>
                  <p className="text-sm leading-8 text-[color:var(--corp-muted)]">{item.body}</p>
                  <div className="rounded-[24px] border border-[color:var(--corp-line)] bg-[color:var(--corp-panel-soft)] px-5 py-4 text-sm leading-7 text-[color:var(--corp-ink)]/72">
                    {item.note}
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
        </SectionFrame>

        <SectionFrame body={demo.proof.body} eyebrow={demo.proof.eyebrow} id="proof" title={demo.proof.heading}>
          <div className="grid gap-4 lg:grid-cols-3">
            {demo.proof.cases.map((item, index) => (
              <Reveal
                className="rounded-[30px] border border-[color:var(--corp-line)] bg-[color:var(--corp-panel)] p-6 backdrop-blur-2xl"
                delay={index * 0.05}
                key={item.title}
                preset="card"
              >
                <p className="text-[10px] uppercase tracking-[0.28em] text-[color:var(--corp-accent)]">{item.sector}</p>
                <h3 className="mt-4 text-safe font-display text-[2rem] leading-[0.95] tracking-[-0.045em] text-[color:var(--corp-ink)]">
                  {item.title}
                </h3>
                <p className="mt-4 text-sm leading-8 text-[color:var(--corp-muted)]">{item.summary}</p>
                <div className="mt-6 rounded-[22px] border border-[color:var(--corp-line)] bg-[color:var(--corp-panel-soft)] px-4 py-4 text-sm leading-7 text-[color:var(--corp-ink)]/74">
                  {item.outcome}
                </div>
              </Reveal>
            ))}
          </div>
        </SectionFrame>

        <SectionFrame body={demo.method.body} eyebrow={demo.method.eyebrow} id="method" title={demo.method.heading}>
          <div className="grid gap-4">
            {demo.method.steps.map((step, index) => (
              <Reveal
                className="rounded-[32px] border border-[color:var(--corp-line)] bg-[linear-gradient(180deg,rgba(15,20,28,0.84),rgba(11,15,22,0.72))] p-6 sm:p-7 backdrop-blur-2xl"
                delay={index * 0.05}
                key={step.step}
                preset="card"
              >
                <div className="grid gap-5 lg:grid-cols-[auto_0.85fr_1.15fr] lg:items-start">
                  <div className="inline-flex h-12 w-12 items-center justify-center rounded-full border border-[color:var(--corp-line)] bg-[color:var(--corp-accent-soft)] text-sm tracking-[0.24em] text-[color:var(--corp-ink)]">
                    {step.step}
                  </div>
                  <h3 className="text-safe font-display text-[2.15rem] leading-[0.95] tracking-[-0.045em] text-[color:var(--corp-ink)]">
                    {step.title}
                  </h3>
                  <p className="text-sm leading-8 text-[color:var(--corp-muted)]">{step.body}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </SectionFrame>

        <SectionFrame body={demo.trust.body} eyebrow={demo.trust.eyebrow} title={demo.trust.heading}>
          <div className="grid gap-4 xl:grid-cols-[0.82fr_1.18fr]">
            <Reveal className="rounded-[32px] border border-[color:var(--corp-line)] bg-[color:var(--corp-panel)] p-6 sm:p-7 backdrop-blur-2xl" preset="card">
              <div className="grid gap-3">
                {demo.trust.indicators.map((item) => (
                  <div
                    className="rounded-[22px] border border-[color:var(--corp-line)] bg-[color:var(--corp-panel-soft)] px-4 py-4 text-sm leading-7 text-[color:var(--corp-ink)]/74"
                    key={item}
                  >
                    {item}
                  </div>
                ))}
              </div>
            </Reveal>

            <div className="grid gap-4 md:grid-cols-2">
              {demo.trust.testimonials.map((item, index) => (
                <Reveal
                  className="rounded-[32px] border border-[color:var(--corp-line)] bg-[linear-gradient(180deg,rgba(255,255,255,0.05),rgba(255,255,255,0.02))] p-6 sm:p-7 backdrop-blur-2xl"
                  delay={index * 0.05}
                  key={item.author}
                  preset="card"
                >
                  <p className="text-safe font-display text-[2.2rem] leading-[1.02] tracking-[-0.045em] text-[color:var(--corp-ink)]">
                    “{item.quote}”
                  </p>
                  <p className="mt-6 text-sm font-medium text-[color:var(--corp-ink)]">{item.author}</p>
                  <p className="mt-1 text-sm leading-7 text-[color:var(--corp-muted)]">{item.role}</p>
                </Reveal>
              ))}
            </div>
          </div>
        </SectionFrame>

        <section className="mx-auto max-w-[1600px] px-4 sm:px-6 lg:px-8" id="contact">
          <Reveal
            className="overflow-hidden rounded-[38px] border border-[color:var(--corp-line)] bg-[linear-gradient(135deg,rgba(16,22,32,0.96),rgba(10,14,20,0.9))] p-6 sm:p-8 lg:p-10 shadow-[0_40px_140px_rgba(0,0,0,0.36)] backdrop-blur-2xl"
            preset="card"
          >
            <div className="grid gap-8 xl:grid-cols-[0.92fr_1.08fr] xl:items-end">
              <div>
                <p className="text-[11px] uppercase tracking-[0.32em] text-[color:var(--corp-accent)]">{demo.contact.eyebrow}</p>
                <h2 className="mt-5 max-w-[10ch] text-safe font-display text-[clamp(2.6rem,4vw,4.6rem)] leading-[0.9] tracking-[-0.055em] text-[color:var(--corp-ink)]">
                  {demo.contact.heading}
                </h2>
                <p className="mt-5 max-w-[44rem] text-sm leading-8 text-[color:var(--corp-muted)]">{demo.contact.body}</p>
                <div className="mt-8 flex flex-wrap gap-3">
                  <Button
                    className="min-h-12 border border-[color:var(--corp-line)] bg-[linear-gradient(180deg,rgba(217,196,160,0.2),rgba(217,196,160,0.12))] px-7 text-[12px] uppercase tracking-[0.24em] text-[color:var(--corp-ink)] hover:border-[color:var(--corp-line-strong)] hover:bg-[rgba(217,196,160,0.18)]"
                    href={demo.quoteHref}
                    variant="ghost"
                  >
                    {demo.pageMeta.primaryCta}
                  </Button>
                  <Button
                    className="min-h-12 border border-[color:var(--corp-line)] bg-[color:var(--corp-panel-soft)] px-7 text-[12px] uppercase tracking-[0.24em] text-[color:var(--corp-ink)]/82 hover:border-[color:var(--corp-line-strong)] hover:bg-[rgba(255,255,255,0.06)]"
                    href="/book"
                    variant="ghost"
                  >
                    Solicitar llamada estrategica
                  </Button>
                </div>
              </div>

              <div className="grid gap-4 lg:grid-cols-[0.92fr_1.08fr]">
                <div className="grid gap-3">
                  {demo.contact.details.map((detail) => (
                    <div
                      className="rounded-[24px] border border-[color:var(--corp-line)] bg-[color:var(--corp-panel-soft)] px-5 py-5"
                      key={detail.label}
                    >
                      <p className="text-[10px] uppercase tracking-[0.28em] text-[color:var(--corp-accent)]">{detail.label}</p>
                      <p className="mt-3 text-sm leading-7 text-[color:var(--corp-ink)]/78">{detail.value}</p>
                    </div>
                  ))}
                </div>

                <div className="rounded-[28px] border border-[color:var(--corp-line)] bg-[color:var(--corp-panel)] p-6">
                  <p className="text-[10px] uppercase tracking-[0.28em] text-[color:var(--corp-accent)]">Que pasa despues</p>
                  <div className="mt-5 grid gap-3">
                    {demo.contact.bullets.map((item) => (
                      <div
                        className="rounded-[20px] border border-[color:var(--corp-line)] bg-[color:var(--corp-panel-soft)] px-4 py-4 text-sm leading-7 text-[color:var(--corp-ink)]/74"
                        key={item}
                      >
                        {item}
                      </div>
                    ))}
                  </div>
                  <Link
                    className="mt-6 inline-flex items-center gap-2 text-sm uppercase tracking-[0.24em] text-[color:var(--corp-ink)]/76 transition hover:text-[color:var(--corp-ink)]"
                    href={demo.quoteHref}
                  >
                    Abrir briefing de propuesta
                    <ArrowUpRight className="h-4 w-4" />
                  </Link>
                </div>
              </div>
            </div>
          </Reveal>
        </section>
      </div>
      <CatalogDemoBridge backHref={demo.backHref} businessName={demo.pageMeta.businessName} quoteHref={demo.quoteHref} sector={demo.pageMeta.sector} />
    </main>
  ), { locale: demoLocale });
}
