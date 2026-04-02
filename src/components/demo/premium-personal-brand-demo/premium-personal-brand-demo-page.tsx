"use client";

import Image from "next/image";
import Link from "next/link";
import type { CSSProperties } from "react";
import { ArrowLeft, ArrowUpRight, Check, Sparkles } from "lucide-react";

import { CatalogDemoBridge } from "@/components/demo/catalog-demo-bridge";
import { Reveal, RevealText } from "@/components/motion/reveal";
import { Button } from "@/components/ui/button";
import type { PremiumPersonalBrandDemoDefinition } from "@/lib/demo/premium-personal-brand-demo";
import { premiumPersonalBrandDemo } from "@/lib/demo/premium-personal-brand-demo";
import { cn } from "@/lib/utils";
import { useLocale } from "@/components/i18n/locale-provider";
import { localizeDemoNode } from "@/lib/i18n/demo-translations";

type PremiumPersonalBrandDemoPageProps = {
  demo?: PremiumPersonalBrandDemoDefinition;
};

const panelClassName =
  "rounded-[34px] border border-[var(--personal-line)] bg-[linear-gradient(180deg,var(--personal-panel),rgba(11,14,19,0.88))] shadow-[0_34px_110px_rgba(0,0,0,0.34)] backdrop-blur-2xl";

const softPanelClassName =
  "rounded-[28px] border border-[var(--personal-line)] bg-[linear-gradient(180deg,var(--personal-panel-soft),rgba(255,255,255,0.03))] backdrop-blur-2xl";

function getThemeStyle(): CSSProperties {
  return {
    ["--personal-bg" as string]: "#0a0d12",
    ["--personal-panel" as string]: "rgba(15, 18, 24, 0.82)",
    ["--personal-panel-soft" as string]: "rgba(255, 255, 255, 0.04)",
    ["--personal-line" as string]: "rgba(224, 206, 182, 0.12)",
    ["--personal-line-strong" as string]: "rgba(224, 206, 182, 0.24)",
    ["--personal-ink" as string]: "#f3ede4",
    ["--personal-muted" as string]: "rgba(238, 230, 219, 0.72)",
    ["--personal-accent" as string]: "#d1b086",
    ["--personal-accent-soft" as string]: "rgba(209, 176, 134, 0.15)",
    ["--personal-font-display" as string]: "\"Iowan Old Style\", \"Palatino Linotype\", \"Book Antiqua\", Georgia, serif"
  };
}

function PersonalSectionIntro({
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
            "inline-flex items-center gap-2 rounded-full border border-[var(--personal-line)] bg-[var(--personal-panel-soft)] px-4 py-2 text-[10px] uppercase tracking-[0.3em] text-[var(--personal-muted)] backdrop-blur-xl",
            align === "center" ? "justify-center" : ""
          )}
        >
          <Sparkles className="h-3.5 w-3.5 text-[var(--personal-accent)]" />
          {eyebrow}
        </div>
      </Reveal>
      <RevealText
        as="h2"
        className={cn(
          "mt-5 text-safe [font-family:var(--personal-font-display)] text-[clamp(2.6rem,5vw,5rem)] leading-[0.88] tracking-[-0.06em] text-[var(--personal-ink)]",
          align === "center" ? "mx-auto max-w-[12ch]" : "max-w-[12ch]"
        )}
        delay={0.04}
      >
        {title}
      </RevealText>
      <Reveal as="p" className="mt-5 text-base leading-8 text-[var(--personal-muted)] sm:text-lg" delay={0.08} preset="text">
        {body}
      </Reveal>
    </div>
  );
}

export function PremiumPersonalBrandDemoPage({ demo = premiumPersonalBrandDemo }: PremiumPersonalBrandDemoPageProps) {
    const { locale: demoLocale } = useLocale();
return localizeDemoNode( (
    <main
      className="min-h-screen overflow-x-hidden bg-[var(--personal-bg)] text-[var(--personal-ink)] [background-image:radial-gradient(circle_at_top_left,rgba(209,176,134,0.12),transparent_24%),radial-gradient(circle_at_84%_14%,rgba(255,255,255,0.06),transparent_18%),linear-gradient(180deg,#0a0d12,#0f1319_42%,#090c10)]"
      style={getThemeStyle()}
    >
      <div className="relative overflow-hidden">
        <div className="pointer-events-none absolute inset-0">
          <div className="absolute left-[-8rem] top-[-2rem] h-[22rem] w-[22rem] rounded-full bg-[radial-gradient(circle,rgba(209,176,134,0.18),transparent_62%)] blur-3xl" />
          <div className="absolute right-[-10rem] top-[12rem] h-[24rem] w-[24rem] rounded-full bg-[radial-gradient(circle,rgba(130,149,171,0.12),transparent_62%)] blur-3xl" />
        </div>

        <div className="relative mx-auto max-w-[1600px] px-4 pb-8 pt-4 sm:px-6 lg:px-8 lg:pb-12 lg:pt-6">
          <div className="flex items-start justify-between gap-4">
            <Link
              className="inline-flex items-center gap-2 rounded-full border border-[var(--personal-line)] bg-[var(--personal-panel-soft)] px-4 py-2.5 text-[11px] uppercase tracking-[0.26em] text-[var(--personal-ink)]/76 backdrop-blur-2xl transition hover:-translate-y-0.5 hover:border-[var(--personal-line-strong)]"
              href={demo.backHref}
            >
              <ArrowLeft className="h-3.5 w-3.5" />
              Volver al catálogo
            </Link>

            <div className="hidden items-center gap-3 md:flex">
              <div className="hidden items-center gap-3 lg:flex">
                {demo.navigation.map((item) => (
                  <Link
                    className="rounded-full border border-transparent px-4 py-2 text-[11px] uppercase tracking-[0.24em] text-[var(--personal-ink)]/52 transition hover:border-[var(--personal-line)] hover:text-[var(--personal-ink)]"
                    href={item.href}
                    key={item.href}
                  >
                    {item.label}
                  </Link>
                ))}
              </div>
              <Button
                className="min-h-10 shrink-0 border border-[var(--personal-line)] bg-[linear-gradient(180deg,rgba(209,176,134,0.18),rgba(209,176,134,0.08))] px-5 text-[11px] uppercase tracking-[0.24em] text-[var(--personal-ink)] hover:border-[var(--personal-line-strong)] hover:bg-[rgba(209,176,134,0.14)]"
                href={demo.quoteHref}
                variant="ghost"
              >
                Solicitar este estilo
              </Button>
            </div>
          </div>
        </div>

        <section className="relative mx-auto max-w-[1600px] px-4 pb-16 sm:px-6 lg:px-8 lg:pb-24">
          <div className="grid gap-8 xl:grid-cols-[0.84fr_1.16fr] xl:items-end xl:gap-10">
            <div>
              <Reveal className="text-[11px] uppercase tracking-[0.34em] text-[var(--personal-accent)]" preset="metric">
                {demo.hero.eyebrow}
              </Reveal>
              <RevealText
                as="h1"
                className="mt-6 max-w-[9ch] text-safe [font-family:var(--personal-font-display)] text-[clamp(3.4rem,8vw,6.9rem)] leading-[0.83] tracking-[-0.07em] text-[var(--personal-ink)]"
              >
                {demo.hero.title}
              </RevealText>
              <Reveal as="p" className="mt-6 max-w-[46rem] text-lg leading-8 text-[var(--personal-ink)]/84" preset="text">
                {demo.hero.statement}
              </Reveal>
              <Reveal as="p" className="mt-5 max-w-[44rem] text-sm leading-8 text-[var(--personal-muted)]" preset="text" delay={0.06}>
                {demo.hero.description}
              </Reveal>

              <Reveal className="mt-8 flex flex-wrap gap-3" preset="card" delay={0.12}>
                <Button
                  className="min-h-12 border border-[var(--personal-line)] bg-[linear-gradient(180deg,rgba(209,176,134,0.18),rgba(209,176,134,0.08))] px-7 text-[12px] uppercase tracking-[0.24em] text-[var(--personal-ink)] hover:border-[var(--personal-line-strong)] hover:bg-[rgba(209,176,134,0.14)]"
                  href={demo.quoteHref}
                  variant="ghost"
                >
                  {demo.pageMeta.primaryCta}
                </Button>
                <Button
                  className="min-h-12 border border-[var(--personal-line)] bg-[var(--personal-panel-soft)] px-7 text-[12px] uppercase tracking-[0.24em] text-[var(--personal-ink)]/84 hover:bg-white/6"
                  href="#expertise"
                  variant="ghost"
                >
                  {demo.pageMeta.secondaryCta}
                </Button>
              </Reveal>

              <Reveal className="mt-8 flex flex-wrap gap-2.5" preset="card" delay={0.16}>
                {demo.hero.badges.map((badge) => (
                  <div
                    className="rounded-full border border-[var(--personal-line)] bg-[var(--personal-panel-soft)] px-4 py-2 text-[11px] uppercase tracking-[0.22em] text-[var(--personal-ink)]/66 backdrop-blur-xl"
                    key={badge}
                  >
                    {badge}
                  </div>
                ))}
              </Reveal>
            </div>

            <Reveal className="grid gap-4 lg:grid-cols-[0.96fr_0.64fr]" delay={0.08} preset="card">
              <div className={panelClassName}>
                <div className="p-3">
                  <div className="relative aspect-[4/4.7] overflow-hidden rounded-[30px]">
                    <Image
                      alt={demo.pageMeta.businessName}
                      className="object-cover"
                      fill
                      priority
                      sizes="(min-width: 1280px) 40vw, 100vw"
                      src={demo.pageMeta.heroImage}
                    />
                    <div className="absolute inset-0 bg-[linear-gradient(180deg,rgba(8,10,14,0.02),rgba(8,10,14,0.12)_34%,rgba(8,10,14,0.58)_100%)]" />
                    <div className="absolute inset-x-0 bottom-0 p-6 sm:p-7">
                      <p className="text-[11px] uppercase tracking-[0.28em] text-[var(--personal-accent)]">{demo.pageMeta.sector}</p>
                      <p className="mt-3 max-w-[24rem] text-sm leading-7 text-white/78">{demo.pageMeta.tagline}</p>
                    </div>
                  </div>
                </div>
              </div>

              <div className="grid gap-4">
                {demo.hero.metrics.map((metric, index) => (
                  <Reveal className={softPanelClassName} delay={0.12 + index * 0.05} key={metric.label} preset="card">
                    <div className="p-5">
                      <p className="[font-family:var(--personal-font-display)] text-[2.25rem] leading-none tracking-[-0.05em] text-[var(--personal-ink)]">
                        {metric.value}
                      </p>
                      <p className="mt-3 text-sm leading-7 text-[var(--personal-muted)]">{metric.label}</p>
                    </div>
                  </Reveal>
                ))}
              </div>
            </Reveal>
          </div>
        </section>
      </div>

      <div className="space-y-16 pb-16 lg:space-y-24 lg:pb-24">
        <section className="mx-auto max-w-[1600px] px-4 sm:px-6 lg:px-8" id="about">
          <PersonalSectionIntro eyebrow={demo.bio.eyebrow} title={demo.bio.heading} body={demo.bio.body} />

          <div className="mt-8 grid gap-4 xl:grid-cols-[0.86fr_1.14fr]">
            <Reveal className={panelClassName} preset="image">
              <div className="p-3">
                <div className="relative aspect-[4/4.8] overflow-hidden rounded-[30px]">
                  <Image
                    alt="Founder advisor meeting and editorial personal brand scene"
                    className="object-cover"
                    fill
                    sizes="(min-width: 1280px) 36vw, 100vw"
                    src={demo.bio.image}
                  />
                </div>
              </div>
            </Reveal>

            <div className="grid gap-4">
              {demo.bio.highlights.map((item, index) => (
                <Reveal className={panelClassName} delay={index * 0.05} key={item} preset="card">
                  <div className="flex items-start gap-4 p-6 sm:p-7">
                    <div className="rounded-full border border-[var(--personal-line)] bg-[var(--personal-accent-soft)] p-3">
                      <Check className="h-4 w-4 text-[var(--personal-accent)]" />
                    </div>
                    <p className="text-sm leading-8 text-[var(--personal-ink)]/76">{item}</p>
                  </div>
                </Reveal>
              ))}
            </div>
          </div>
        </section>

        <section className="mx-auto max-w-[1600px] px-4 sm:px-6 lg:px-8" id="expertise">
          <PersonalSectionIntro eyebrow={demo.expertise.eyebrow} title={demo.expertise.heading} body={demo.expertise.body} />

          <div className="mt-8 grid gap-4 lg:grid-cols-3">
            {demo.expertise.items.map((item, index) => (
              <Reveal className={panelClassName} delay={index * 0.05} key={item.title} preset="card">
                <div className="p-6 sm:p-7">
                  <p className="text-[10px] uppercase tracking-[0.28em] text-[var(--personal-accent)]">{`Expertise 0${index + 1}`}</p>
                  <h3 className="mt-4 text-safe [font-family:var(--personal-font-display)] text-[2.15rem] leading-[0.92] tracking-[-0.05em] text-[var(--personal-ink)]">
                    {item.title}
                  </h3>
                  <p className="mt-4 text-sm leading-8 text-[var(--personal-muted)]">{item.body}</p>
                  <div className="mt-5 rounded-[22px] border border-[var(--personal-line)] bg-[var(--personal-panel-soft)] px-4 py-4 text-sm leading-7 text-[var(--personal-ink)]/72">
                    {item.note}
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
        </section>

        <section className="mx-auto max-w-[1600px] px-4 sm:px-6 lg:px-8" id="proof">
          <PersonalSectionIntro eyebrow={demo.proof.eyebrow} title={demo.proof.heading} body={demo.proof.body} />

          <div className="mt-8 grid gap-4 xl:grid-cols-[0.72fr_1.28fr]">
            <Reveal className={panelClassName} preset="card">
              <div className="grid gap-3 p-6 sm:p-7">
                {demo.proof.indicators.map((item) => (
                  <div
                    className="rounded-[22px] border border-[var(--personal-line)] bg-[var(--personal-panel-soft)] px-4 py-4 text-sm leading-7 text-[var(--personal-ink)]/74"
                    key={item}
                  >
                    {item}
                  </div>
                ))}
              </div>
            </Reveal>

            <div className="grid gap-4">
              <div className="grid gap-4 md:grid-cols-2">
                {demo.proof.testimonials.map((item, index) => (
                  <Reveal className={panelClassName} delay={index * 0.05} key={item.author} preset="card">
                    <div className="p-6 sm:p-7">
                      <p className="text-safe [font-family:var(--personal-font-display)] text-[2.05rem] leading-[0.98] tracking-[-0.05em] text-[var(--personal-ink)]">
                        “{item.quote}”
                      </p>
                      <p className="mt-6 text-sm font-medium text-[var(--personal-ink)]">{item.author}</p>
                      <p className="mt-1 text-sm leading-7 text-[var(--personal-muted)]">{item.role}</p>
                    </div>
                  </Reveal>
                ))}
              </div>

              <Reveal className={panelClassName} preset="card">
                <div className="grid gap-3 p-6 sm:grid-cols-3 sm:p-7">
                  {demo.proof.media.map((item) => (
                    <div
                      className="rounded-[22px] border border-[var(--personal-line)] bg-[var(--personal-panel-soft)] px-4 py-4"
                      key={item.label}
                    >
                      <p className="text-[10px] uppercase tracking-[0.28em] text-[var(--personal-accent)]">{item.label}</p>
                      <p className="mt-3 text-sm leading-7 text-[var(--personal-ink)]/72">{item.note}</p>
                    </div>
                  ))}
                </div>
              </Reveal>
            </div>
          </div>
        </section>

        <section className="mx-auto max-w-[1600px] px-4 sm:px-6 lg:px-8" id="insights">
          <PersonalSectionIntro eyebrow={demo.insights.eyebrow} title={demo.insights.heading} body={demo.insights.body} />

          <div className="mt-8 grid gap-4 lg:grid-cols-3">
            {demo.insights.items.map((item, index) => (
              <Reveal className={panelClassName} delay={index * 0.05} key={item.title} preset="card">
                <div className="p-6 sm:p-7">
                  <p className="text-[10px] uppercase tracking-[0.28em] text-[var(--personal-accent)]">{item.category}</p>
                  <h3 className="mt-4 text-safe [font-family:var(--personal-font-display)] text-[2rem] leading-[0.94] tracking-[-0.05em] text-[var(--personal-ink)]">
                    {item.title}
                  </h3>
                  <p className="mt-4 text-sm leading-8 text-[var(--personal-muted)]">{item.summary}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </section>

        <section className="mx-auto max-w-[1600px] px-4 sm:px-6 lg:px-8" id="contact">
          <Reveal className={panelClassName} preset="card">
            <div className="grid gap-8 p-6 sm:p-8 lg:grid-cols-[0.92fr_1.08fr] lg:items-end lg:p-10">
              <div>
                <p className="text-[11px] uppercase tracking-[0.32em] text-[var(--personal-accent)]">{demo.contact.eyebrow}</p>
                <h2 className="mt-5 max-w-[10ch] text-safe [font-family:var(--personal-font-display)] text-[clamp(2.7rem,4vw,4.8rem)] leading-[0.88] tracking-[-0.06em] text-[var(--personal-ink)]">
                  {demo.contact.heading}
                </h2>
                <p className="mt-5 max-w-[44rem] text-sm leading-8 text-[var(--personal-muted)]">{demo.contact.body}</p>
                <div className="mt-8 flex flex-wrap gap-3">
                  <Button
                    className="min-h-12 border border-[var(--personal-line)] bg-[linear-gradient(180deg,rgba(209,176,134,0.18),rgba(209,176,134,0.08))] px-7 text-[12px] uppercase tracking-[0.24em] text-[var(--personal-ink)] hover:border-[var(--personal-line-strong)] hover:bg-[rgba(209,176,134,0.14)]"
                    href={demo.quoteHref}
                    variant="ghost"
                  >
                    {demo.pageMeta.primaryCta}
                  </Button>
                  <Button
                    className="min-h-12 border border-[var(--personal-line)] bg-[var(--personal-panel-soft)] px-7 text-[12px] uppercase tracking-[0.24em] text-[var(--personal-ink)]/84 hover:bg-white/6"
                    href="/book"
                    variant="ghost"
                  >
                    Solicitar llamada
                  </Button>
                </div>
              </div>

              <div className="grid gap-4 lg:grid-cols-[0.88fr_1.12fr]">
                <div className="grid gap-3">
                  {demo.contact.bullets.map((item) => (
                    <div className={softPanelClassName} key={item}>
                      <div className="flex items-start gap-3 px-4 py-4 text-sm leading-7 text-[var(--personal-ink)]/74">
                        <Check className="mt-1 h-4 w-4 shrink-0 text-[var(--personal-accent)]" />
                        <span>{item}</span>
                      </div>
                    </div>
                  ))}
                </div>

                <div className={softPanelClassName}>
                  <div className="grid gap-3 p-5">
                    {demo.contact.details.map((item) => (
                      <div className="rounded-[20px] border border-[var(--personal-line)] bg-[rgba(255,255,255,0.04)] px-4 py-4" key={item.label}>
                        <p className="text-[10px] uppercase tracking-[0.28em] text-[var(--personal-accent)]">{item.label}</p>
                        <p className="mt-3 text-sm leading-7 text-[var(--personal-ink)]/74">{item.value}</p>
                      </div>
                    ))}
                    <Link
                      className="mt-2 inline-flex items-center gap-2 text-sm uppercase tracking-[0.24em] text-[var(--personal-ink)]/72 transition hover:text-[var(--personal-ink)]"
                      href={demo.quoteHref}
                    >
                      Abrir briefing de asesoramiento
                      <ArrowUpRight className="h-4 w-4" />
                    </Link>
                  </div>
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
