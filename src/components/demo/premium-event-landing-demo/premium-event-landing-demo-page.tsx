"use client";

import type { CSSProperties, ReactNode } from "react";
import { useActionState } from "react";
import Image from "next/image";
import Link from "next/link";
import { motion, useReducedMotion } from "framer-motion";
import { ArrowLeft, ArrowUpRight, CalendarRange, Check, Clock3, MapPin, Sparkles, Ticket, Users } from "lucide-react";
import { useFormStatus } from "react-dom";

import { CatalogDemoBridge } from "@/components/demo/catalog-demo-bridge";
import { FormRuntimeMetadataFields } from "@/components/marketing/form-runtime-metadata-fields";
import { AnimatedGrid } from "@/components/motion/stagger";
import { Reveal, RevealCta, RevealImage, RevealText } from "@/components/motion/reveal";
import { submitEventRegistrationLeadAction } from "@/lib/actions/forms";
import { idleActionState } from "@/lib/actions/shared";
import { premiumEventLandingDemo, type PremiumEventLandingDemoDefinition } from "@/lib/demo/premium-event-landing-demo";
import { legalRoutes } from "@/lib/legal/config";
import {
  getSimilarRequestHrefFromQuoteHref,
  shouldUseDocumentNavigationHref
} from "@/lib/marketing/similar-request";
import { cn } from "@/lib/utils";
import { useLocale } from "@/components/i18n/locale-provider";
import { localizeDemoNode } from "@/lib/i18n/demo-translations";

type PremiumEventLandingDemoPageProps = {
  demo?: PremiumEventLandingDemoDefinition;
};

const containerClass = "mx-auto w-full max-w-[1600px] px-4 sm:px-6 lg:px-8";
const sectionClass = "relative py-16 sm:py-20 lg:py-28";
const displayFontClass = "[font-family:var(--event-font-display)]";
const bodyFontClass = "[font-family:var(--event-font-body)]";
const panelClass =
  "rounded-[32px] border border-[color:var(--event-line)] bg-[color:var(--event-panel)] shadow-[0_30px_110px_rgba(9,3,5,0.34)] backdrop-blur-2xl";
const softPanelClass =
  "rounded-[28px] border border-[color:var(--event-line)] bg-[color:var(--event-panel-soft)] shadow-[0_20px_70px_rgba(9,3,5,0.22)] backdrop-blur-2xl";
const pillClass =
  "inline-flex items-center gap-2 rounded-full border border-[color:var(--event-line)] bg-white/7 px-4 py-2 text-[10px] font-medium uppercase tracking-[0.3em] text-[color:var(--event-muted)]";

function getThemeStyle(demo: PremiumEventLandingDemoDefinition): CSSProperties {
  const palette = demo.palette;

  return {
    ["--event-bg" as string]: palette.bg,
    ["--event-bg-soft" as string]: palette.bgSoft,
    ["--event-panel" as string]: palette.panel,
    ["--event-panel-soft" as string]: palette.panelSoft,
    ["--event-line" as string]: palette.line,
    ["--event-line-strong" as string]: palette.lineStrong,
    ["--event-ink" as string]: palette.ink,
    ["--event-muted" as string]: palette.muted,
    ["--event-accent" as string]: palette.accent,
    ["--event-accent-strong" as string]: palette.accentStrong,
    ["--event-accent-soft" as string]: palette.accentSoft,
    ["--event-burgundy" as string]: palette.burgundy,
    ["--event-gold" as string]: palette.gold,
    ["--event-cocoa" as string]: palette.cocoa,
    ["--event-cta-ink" as string]: palette.ctaInk,
    ["--event-font-display" as string]:
      "\"Iowan Old Style\", \"Palatino Linotype\", \"Book Antiqua\", Georgia, serif",
    ["--event-font-body" as string]: "\"Avenir Next\", \"Plus Jakarta Sans\", \"Segoe UI\", sans-serif"
  };
}

function EventButton({
  href,
  children,
  variant = "primary",
  className
}: {
  href: string;
  children: ReactNode;
  variant?: "primary" | "secondary" | "ghost";
  className?: string;
}) {
  const classes =
    variant === "primary"
      ? "border-transparent bg-[linear-gradient(135deg,var(--event-accent),var(--event-accent-strong))] text-[color:var(--event-cta-ink)] shadow-[0_18px_44px_rgba(217,141,102,0.28)] hover:-translate-y-0.5 hover:brightness-105"
      : variant === "secondary"
        ? "border border-[color:var(--event-line-strong)] bg-white/8 text-[color:var(--event-ink)] hover:-translate-y-0.5 hover:bg-white/12"
        : "border border-transparent bg-transparent text-[color:var(--event-muted)] hover:bg-white/8 hover:text-[color:var(--event-ink)]";

  const classNames = cn(
    "inline-flex min-h-12 items-center justify-center gap-2 rounded-full px-6 text-sm font-medium tracking-[0.04em] transition duration-300",
    classes,
    className
  );

  if (shouldUseDocumentNavigationHref(href)) {
    return (
      <a className={classNames} href={href}>
        {children}
      </a>
    );
  }

  return (
    <Link className={classNames} href={href}>
      {children}
    </Link>
  );
}

function SectionIntro({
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
    <div className={cn("max-w-3xl", align === "center" ? "mx-auto text-center" : undefined)}>
      <Reveal preset="metric">
        <span className={cn(pillClass, align === "center" ? "justify-center" : undefined)}>
          <Sparkles className="h-3.5 w-3.5 text-[color:var(--event-accent-strong)]" />
          {eyebrow}
        </span>
      </Reveal>
      <RevealText
        as="h2"
        className={cn(
          displayFontClass,
          "mt-5 text-[clamp(2.8rem,5vw,5.2rem)] leading-[0.9] tracking-[-0.055em] text-[color:var(--event-ink)]",
          align === "center" ? "mx-auto max-w-[12ch]" : "max-w-[12ch]"
        )}
      >
        {title}
      </RevealText>
      <Reveal as="p" className={cn(bodyFontClass, "mt-5 text-base leading-8 text-[color:var(--event-muted)] sm:text-lg")} delay={0.08} preset="text">
        {body}
      </Reveal>
    </div>
  );
}

function MarqueeStrip({ items }: { items: string[] }) {
  const reduceMotion = useReducedMotion();
  const repeated = [...items, ...items, ...items];

  return (
    <div className="overflow-hidden rounded-full border border-[color:var(--event-line)] bg-[rgba(255,255,255,0.05)] py-3 shadow-[inset_0_1px_0_rgba(255,255,255,0.05)]">
      <motion.div
        animate={reduceMotion ? undefined : { x: ["0%", "-33.333%"] }}
        className="flex w-max min-w-full gap-3 pr-3"
        transition={{ duration: 28, ease: "linear", repeat: Infinity }}
      >
        {repeated.map((item, index) => (
          <span
            className="inline-flex items-center gap-3 rounded-full border border-[color:var(--event-line)] bg-[rgba(255,255,255,0.05)] px-4 py-1.5 text-[11px] uppercase tracking-[0.24em] text-[color:var(--event-muted)]"
            key={`${item}-${index}`}
          >
            <span className="h-2 w-2 rounded-full bg-[color:var(--event-accent)]" />
            {item}
          </span>
        ))}
      </motion.div>
    </div>
  );
}

function TopBar({ demo }: { demo: PremiumEventLandingDemoDefinition }) {
  return (
    <div className="sticky top-0 z-40 px-3 pt-3 sm:px-6 sm:pt-5 lg:px-8">
      <div className={containerClass}>
        <div className="flex items-center justify-between gap-3 rounded-full border border-[color:var(--event-line)] bg-[rgba(23,13,18,0.72)] px-3 py-3 shadow-[0_18px_42px_rgba(9,3,5,0.3)] backdrop-blur-2xl sm:px-5">
          <div className="flex min-w-0 items-center gap-3">
            <Link
              className="inline-flex min-h-10 items-center gap-2 rounded-full px-3 text-sm text-[color:var(--event-muted)] transition duration-300 hover:bg-white/8 hover:text-[color:var(--event-ink)]"
              href={demo.backHref}
            >
              <ArrowLeft className="h-4 w-4" />
              Volver
            </Link>
            <div className="min-w-0">
              <p className="truncate text-[11px] uppercase tracking-[0.28em] text-[color:var(--event-muted)]">Event demo</p>
              <p className="truncate text-sm font-medium text-[color:var(--event-ink)]">{demo.model.name}</p>
            </div>
          </div>

          <nav className="hidden items-center gap-2 lg:flex">
            {demo.navigation.map((item, index) => (
              <Link
                className="rounded-full px-4 py-2 text-xs uppercase tracking-[0.22em] text-[color:var(--event-muted)] transition duration-300 hover:bg-white/8 hover:text-[color:var(--event-ink)]"
                href={item.href}
                key={`${item.href}-${item.label}-${index}`}
              >
                {item.label}
              </Link>
            ))}
          </nav>

          <EventButton
            className="min-h-10 px-4 text-xs sm:px-5 sm:text-sm"
            href={getSimilarRequestHrefFromQuoteHref(demo.quoteHref)}
            variant="secondary"
          >
            Contacto
          </EventButton>
        </div>
      </div>
    </div>
  );
}

function HeroStatCard({ label, value }: { label: string; value: string }) {
  return (
    <div className={cn(softPanelClass, "px-4 py-4 sm:px-5")}>
      <p className="text-[10px] uppercase tracking-[0.28em] text-[color:var(--event-muted)]">{label}</p>
      <p className={cn(displayFontClass, "mt-3 text-[1.95rem] leading-[0.92] tracking-[-0.05em] text-[color:var(--event-ink)]")}>{value}</p>
    </div>
  );
}

function CalloutCard({
  item,
  index
}: {
  item: PremiumEventLandingDemoDefinition["hero"]["callouts"][number];
  index: number;
}) {
  const reduceMotion = useReducedMotion();

  return (
    <motion.article
      animate={reduceMotion ? undefined : { y: [0, -8, 0] }}
      className={cn(softPanelClass, "h-full p-5 sm:p-6")}
      transition={{ duration: 7 + index, ease: "easeInOut", repeat: Infinity, delay: index * 0.5 }}
    >
      <p className="text-[10px] uppercase tracking-[0.28em] text-[color:var(--event-accent-strong)]">{item.label}</p>
      <h3 className={cn(displayFontClass, "mt-3 text-[1.8rem] leading-[0.94] tracking-[-0.045em] text-[color:var(--event-ink)]")}>{item.title}</h3>
      <p className={cn(bodyFontClass, "mt-3 text-sm leading-7 text-[color:var(--event-muted)]")}>{item.body}</p>
    </motion.article>
  );
}

function AgendaCard({ item }: { item: PremiumEventLandingDemoDefinition["agenda"]["items"][number] }) {
  return (
    <article className={cn(softPanelClass, "flex h-full flex-col gap-5 p-5 sm:p-6")}>
      <div className="flex items-center justify-between gap-3">
        <div className="inline-flex items-center gap-2 rounded-full border border-[color:var(--event-line-strong)] bg-white/6 px-3 py-1.5 text-[10px] uppercase tracking-[0.24em] text-[color:var(--event-accent-strong)]">
          <Clock3 className="h-3.5 w-3.5" />
          {item.time}
        </div>
        <span className="text-[10px] uppercase tracking-[0.24em] text-[color:var(--event-muted)]">{item.track}</span>
      </div>
      <div>
        <h3 className={cn(displayFontClass, "text-[1.9rem] leading-[0.96] tracking-[-0.04em] text-[color:var(--event-ink)]")}>{item.title}</h3>
        <p className={cn(bodyFontClass, "mt-3 text-sm leading-7 text-[color:var(--event-muted)]")}>{item.detail}</p>
      </div>
    </article>
  );
}

function MomentCard({ item }: { item: PremiumEventLandingDemoDefinition["moments"]["items"][number] }) {
  return (
    <article className={cn(panelClass, "h-full overflow-hidden")}>
      <div className="relative aspect-[1/1.12] overflow-hidden">
        <Image alt={item.title} className="object-cover" fill sizes="(min-width: 1024px) 28vw, 100vw" src={item.image} />
        <div className="absolute inset-0 bg-[linear-gradient(180deg,rgba(23,13,18,0.02),rgba(23,13,18,0.18)_34%,rgba(23,13,18,0.72)_100%)]" />
        <div className="absolute inset-x-5 bottom-5">
          <span className="inline-flex items-center rounded-full border border-white/14 bg-white/10 px-3 py-1.5 text-[10px] uppercase tracking-[0.24em] text-white/84">
            {item.label}
          </span>
        </div>
      </div>
      <div className="space-y-3 p-5 sm:p-6">
        <h3 className={cn(displayFontClass, "text-[2rem] leading-[0.96] tracking-[-0.04em] text-[color:var(--event-ink)]")}>{item.title}</h3>
        <p className={cn(bodyFontClass, "text-sm leading-7 text-[color:var(--event-muted)]")}>{item.body}</p>
        <div className="border-t border-[color:var(--event-line)] pt-4 text-[11px] uppercase tracking-[0.22em] text-[color:var(--event-accent-strong)]">
          {item.note}
        </div>
      </div>
    </article>
  );
}

function VenueFact({ label, value }: { label: string; value: string }) {
  return (
    <div className={cn(softPanelClass, "px-4 py-4 sm:px-5")}>
      <p className="text-[10px] uppercase tracking-[0.28em] text-[color:var(--event-muted)]">{label}</p>
      <p className={cn(displayFontClass, "mt-3 text-[1.65rem] leading-[0.96] tracking-[-0.04em] text-[color:var(--event-ink)]")}>{value}</p>
    </div>
  );
}

function FaqCard({ item }: { item: PremiumEventLandingDemoDefinition["faq"]["items"][number] }) {
  return (
    <article className={cn(softPanelClass, "h-full p-5 sm:p-6")}>
      <h3 className="text-sm font-medium uppercase tracking-[0.14em] text-[color:var(--event-ink)]">{item.question}</h3>
      <p className={cn(bodyFontClass, "mt-4 text-sm leading-7 text-[color:var(--event-muted)]")}>{item.answer}</p>
    </article>
  );
}

function EventRegistrationSubmitButton({ label }: { label: string }) {
  const { pending } = useFormStatus();

  return (
    <button
      className="inline-flex min-h-12 w-full items-center justify-center rounded-full bg-[linear-gradient(135deg,var(--event-accent),var(--event-accent-strong))] px-6 text-sm font-medium text-[color:var(--event-cta-ink)] shadow-[0_18px_40px_rgba(217,141,102,0.24)] transition duration-300 hover:-translate-y-0.5 disabled:cursor-not-allowed disabled:opacity-70"
      disabled={pending}
      type="submit"
    >
      {pending ? "Enviando..." : label}
    </button>
  );
}

export function PremiumEventLandingDemoPage({ demo = premiumEventLandingDemo }: PremiumEventLandingDemoPageProps) {
    const { locale: demoLocale } = useLocale();
const [state, formAction] = useActionState(submitEventRegistrationLeadAction, idleActionState);
  const fieldErrors = state.fieldErrors ?? {};

  return localizeDemoNode( (
    <main
      className={cn(bodyFontClass, "relative min-h-screen overflow-hidden bg-[color:var(--event-bg)] pb-24 text-[color:var(--event-ink)] sm:pb-0")}
      style={getThemeStyle(demo)}
    >
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_top,rgba(242,193,113,0.12),transparent_28%),radial-gradient(circle_at_15%_22%,rgba(109,41,66,0.26),transparent_22%),radial-gradient(circle_at_82%_18%,rgba(217,141,102,0.16),transparent_22%)]" />
      <div className="pointer-events-none absolute inset-0 opacity-25 [background-image:linear-gradient(to_right,rgba(255,255,255,0.035)_1px,transparent_1px),linear-gradient(to_bottom,rgba(255,255,255,0.03)_1px,transparent_1px)] [background-size:128px_128px]" />

      <TopBar demo={demo} />

      <section className="relative overflow-hidden pb-14 pt-10 sm:pb-16 sm:pt-12 lg:pb-24 lg:pt-16">
        <div className={containerClass}>
          <div className="grid gap-10 lg:grid-cols-[0.96fr_1.04fr] lg:items-start lg:gap-8 xl:gap-12">
            <div className="space-y-8 lg:pt-8">
              <Reveal preset="metric">
                <span className={pillClass}>{demo.hero.eyebrow}</span>
              </Reveal>
              <RevealText
                as="h1"
                className={cn(displayFontClass, "max-w-[11ch] text-[clamp(3.3rem,8vw,7rem)] leading-[0.86] tracking-[-0.065em] text-[color:var(--event-ink)]")}
                delay={0.04}
              >
                {demo.hero.title}
              </RevealText>
              <Reveal as="p" className="max-w-[36rem] text-lg leading-8 text-[color:var(--event-ink)] opacity-84 sm:text-[1.15rem]" delay={0.08} preset="text">
                {demo.hero.statement}
              </Reveal>
              <Reveal as="p" className="max-w-[38rem] text-base leading-8 text-[color:var(--event-muted)]" delay={0.12} preset="text">
                {demo.hero.description}
              </Reveal>

              <Reveal className={cn(softPanelClass, "p-4 sm:p-5")} delay={0.16} preset="card">
                <div className="flex flex-wrap items-center gap-3">
                  <span className="inline-flex items-center gap-2 rounded-full border border-[color:var(--event-line-strong)] bg-white/8 px-3 py-1.5 text-[11px] uppercase tracking-[0.22em] text-[color:var(--event-accent-strong)]">
                    <CalendarRange className="h-3.5 w-3.5" />
                    {demo.hero.dateLabel}
                  </span>
                  <span className="inline-flex items-center gap-2 rounded-full border border-[color:var(--event-line)] bg-white/6 px-3 py-1.5 text-[11px] uppercase tracking-[0.22em] text-[color:var(--event-muted)]">
                    <MapPin className="h-3.5 w-3.5" />
                    {demo.hero.location}
                  </span>
                  <span className="inline-flex items-center gap-2 rounded-full border border-[color:var(--event-line)] bg-white/6 px-3 py-1.5 text-[11px] uppercase tracking-[0.22em] text-[color:var(--event-muted)]">
                    <Users className="h-3.5 w-3.5" />
                    {demo.hero.attendance}
                  </span>
                </div>
              </Reveal>

              <RevealCta className="flex flex-col gap-3 sm:flex-row" delay={0.2}>
                <EventButton href="#registration">{demo.pageMeta.primaryCta}</EventButton>
                <EventButton href="#agenda" variant="secondary">
                  {demo.pageMeta.secondaryCta}
                </EventButton>
              </RevealCta>

              <div className="flex flex-wrap gap-2">
                {demo.hero.badges.map((badge) => (
                  <Reveal className="inline-flex" delay={0.22} key={badge} preset="metric">
                    <span className="rounded-full border border-[color:var(--event-line)] bg-white/6 px-3 py-1.5 text-[11px] uppercase tracking-[0.22em] text-[color:var(--event-muted)]">
                      {badge}
                    </span>
                  </Reveal>
                ))}
              </div>

              <AnimatedGrid className="grid gap-4 sm:grid-cols-3" delay={0.26} preset="metric">
                {demo.hero.stats.map((item) => (
                  <HeroStatCard key={item.label} label={item.label} value={item.value} />
                ))}
              </AnimatedGrid>
            </div>

            <div className="grid gap-5 lg:grid-cols-[1.18fr_0.82fr]">
              <RevealImage className={cn(panelClass, "overflow-hidden p-4 sm:p-5 lg:row-span-2")} delay={0.08}>
                <div className="relative overflow-hidden rounded-[28px] border border-white/10">
                  <div className="relative aspect-[0.95/1.12] sm:aspect-[1.12/1] lg:aspect-[0.88/1]">
                    <Image
                      alt={`${demo.pageMeta.businessName} hero`}
                      className="object-cover"
                      fill
                      priority
                      sizes="(max-width: 1024px) 100vw, 38vw"
                      src={demo.hero.image}
                    />
                  </div>
                  <div className="absolute inset-0 bg-[linear-gradient(180deg,rgba(23,13,18,0.02),rgba(23,13,18,0.16)_34%,rgba(23,13,18,0.72)_100%)]" />
                  <div className="absolute inset-x-4 bottom-4 sm:inset-x-5 sm:bottom-5">
                    <div className="rounded-[24px] border border-white/12 bg-[rgba(23,13,18,0.52)] p-4 shadow-[0_18px_54px_rgba(9,3,5,0.34)] backdrop-blur-2xl sm:p-5">
                      <div className="flex flex-wrap items-center gap-2">
                        <span className="inline-flex items-center gap-2 rounded-full border border-white/12 bg-white/10 px-3 py-1.5 text-[10px] uppercase tracking-[0.22em] text-white/78">
                          <Ticket className="h-3.5 w-3.5" />
                          Registration ready
                        </span>
                        <span className="inline-flex items-center gap-2 rounded-full border border-white/12 bg-white/10 px-3 py-1.5 text-[10px] uppercase tracking-[0.22em] text-white/68">
                          {demo.hero.dateLabel}
                        </span>
                      </div>
                      <p className="mt-4 max-w-[24rem] text-sm leading-7 text-white/78">
                        Atmosfera, agenda y CTA conviven en el mismo primer bloque para que el evento se entienda rapido y se sienta premium.
                      </p>
                    </div>
                  </div>
                </div>
              </RevealImage>

              <Reveal className="lg:col-start-2" delay={0.14} preset="card">
                <CalloutCard index={0} item={demo.hero.callouts[0]} />
              </Reveal>
              <Reveal className="lg:col-start-2" delay={0.2} preset="card">
                <CalloutCard index={1} item={demo.hero.callouts[1]} />
              </Reveal>
            </div>
          </div>

          <Reveal className="mt-8" delay={0.24} preset="metric">
            <MarqueeStrip items={demo.marquee} />
          </Reveal>
        </div>
      </section>

      <section className={sectionClass} id="story">
        <div className={containerClass}>
          <div className="grid gap-8 lg:grid-cols-[1.04fr_0.96fr] lg:items-center">
            <RevealImage>
              <div className={cn(panelClass, "overflow-hidden p-4 sm:p-5")}>
                <div className="relative overflow-hidden rounded-[28px] border border-white/10">
                  <div className="relative aspect-[0.96/1.08] sm:aspect-[1.1/1]">
                    <Image
                      alt={`${demo.pageMeta.businessName} story`}
                      className="object-cover"
                      fill
                      sizes="(max-width: 1024px) 100vw, 46vw"
                      src={demo.story.image}
                    />
                  </div>
                  <div className="absolute inset-0 bg-[linear-gradient(180deg,rgba(23,13,18,0.04),rgba(23,13,18,0.26)_42%,rgba(23,13,18,0.74)_100%)]" />
                </div>
              </div>
            </RevealImage>

            <div className="space-y-6">
              <SectionIntro eyebrow={demo.story.eyebrow} title={demo.story.title} body={demo.story.body} />
              <AnimatedGrid className="grid gap-3" delay={0.06} preset="card">
                {demo.story.points.map((point) => (
                  <div className={cn(softPanelClass, "flex items-start gap-3 px-4 py-4")} key={point}>
                    <span className="mt-0.5 inline-flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-[color:var(--event-accent-soft)] text-[color:var(--event-accent-strong)]">
                      <Check className="h-4 w-4" />
                    </span>
                    <p className="text-sm leading-7 text-[color:var(--event-muted)]">{point}</p>
                  </div>
                ))}
              </AnimatedGrid>
              <Reveal className={cn(panelClass, "p-6 sm:p-7")} delay={0.12} preset="card">
                <p className={cn(displayFontClass, "text-[1.95rem] leading-[1.04] tracking-[-0.04em] text-[color:var(--event-ink)]")}>“{demo.story.quote.body}”</p>
                <p className="mt-5 text-base font-medium text-[color:var(--event-ink)]">{demo.story.quote.name}</p>
                <p className="mt-1 text-sm text-[color:var(--event-muted)]">{demo.story.quote.role}</p>
              </Reveal>
            </div>
          </div>
        </div>
      </section>

      <section className={sectionClass} id="agenda">
        <div className={containerClass}>
          <SectionIntro align="center" eyebrow={demo.agenda.eyebrow} title={demo.agenda.title} body={demo.agenda.body} />
          <Reveal className="mt-8 flex justify-center" delay={0.08} preset="metric">
            <span className="inline-flex items-center gap-2 rounded-full border border-[color:var(--event-line-strong)] bg-white/8 px-4 py-2 text-[11px] uppercase tracking-[0.24em] text-[color:var(--event-accent-strong)]">
              <CalendarRange className="h-3.5 w-3.5" />
              {demo.agenda.dayLabel}
            </span>
          </Reveal>
          <AnimatedGrid className="mt-10 grid gap-5 md:grid-cols-2 xl:grid-cols-3" delay={0.12} preset="card">
            {demo.agenda.items.map((item) => (
              <AgendaCard item={item} key={`${item.time}-${item.title}`} />
            ))}
          </AnimatedGrid>
        </div>
      </section>

      <section className={sectionClass} id="moments">
        <div className={containerClass}>
          <SectionIntro eyebrow={demo.moments.eyebrow} title={demo.moments.title} body={demo.moments.body} />
          <AnimatedGrid className="mt-10 grid gap-5 lg:grid-cols-3" delay={0.08} preset="card">
            {demo.moments.items.map((item) => (
              <MomentCard item={item} key={item.title} />
            ))}
          </AnimatedGrid>
        </div>
      </section>

      <section className={sectionClass} id="venue">
        <div className={containerClass}>
          <div className="grid gap-8 lg:grid-cols-[1.02fr_0.98fr] lg:items-center">
            <RevealImage>
              <div className={cn(panelClass, "overflow-hidden p-4 sm:p-5")}>
                <div className="relative overflow-hidden rounded-[28px] border border-white/10">
                  <div className="relative aspect-[0.96/1.02] sm:aspect-[1.08/1]">
                    <Image
                      alt={`${demo.pageMeta.businessName} venue`}
                      className="object-cover"
                      fill
                      sizes="(max-width: 1024px) 100vw, 46vw"
                      src={demo.venue.image}
                    />
                  </div>
                  <div className="absolute inset-0 bg-[linear-gradient(180deg,rgba(23,13,18,0.04),rgba(23,13,18,0.18)_42%,rgba(23,13,18,0.72)_100%)]" />
                </div>
              </div>
            </RevealImage>

            <div className="space-y-6">
              <SectionIntro eyebrow={demo.venue.eyebrow} title={demo.venue.title} body={demo.venue.body} />
              <AnimatedGrid className="grid gap-4 sm:grid-cols-2" delay={0.08} preset="metric">
                {demo.venue.facts.map((item) => (
                  <VenueFact key={item.label} label={item.label} value={item.value} />
                ))}
              </AnimatedGrid>
              <AnimatedGrid className="grid gap-4" delay={0.14} preset="card">
                {demo.venue.details.map((item) => (
                  <div className={cn(softPanelClass, "p-5 sm:p-6")} key={item.title}>
                    <h3 className="text-sm font-medium uppercase tracking-[0.16em] text-[color:var(--event-ink)]">{item.title}</h3>
                    <p className={cn(bodyFontClass, "mt-3 text-sm leading-7 text-[color:var(--event-muted)]")}>{item.body}</p>
                  </div>
                ))}
              </AnimatedGrid>
            </div>
          </div>
        </div>
      </section>

      <section className={sectionClass} id="faq">
        <div className={containerClass}>
          <SectionIntro align="center" eyebrow={demo.faq.eyebrow} title={demo.faq.title} body={demo.faq.body} />
          <AnimatedGrid className="mt-10 grid gap-5 md:grid-cols-2" delay={0.08} preset="card">
            {demo.faq.items.map((item) => (
              <FaqCard item={item} key={item.question} />
            ))}
          </AnimatedGrid>
        </div>
      </section>

      <section className={sectionClass} id="registration">
        <div className={containerClass}>
          <Reveal preset="card">
            <div className={cn(panelClass, "overflow-hidden p-6 sm:p-8 lg:p-10")}>
              <div className="grid gap-8 lg:grid-cols-[0.96fr_1.04fr] lg:items-start">
                <div>
                  <span className={pillClass}>{demo.registration.eyebrow}</span>
                  <h2 className={cn(displayFontClass, "mt-5 max-w-[10ch] text-[clamp(3rem,5vw,5.2rem)] leading-[0.9] tracking-[-0.055em] text-[color:var(--event-ink)]")}>
                    {demo.registration.title}
                  </h2>
                  <p className="mt-5 max-w-[36rem] text-base leading-8 text-[color:var(--event-muted)] sm:text-lg">{demo.registration.body}</p>

                  <div className="mt-5 flex flex-wrap gap-2">
                    {demo.registration.chips.map((chip) => (
                      <span className="rounded-full border border-[color:var(--event-line)] bg-white/6 px-3 py-1.5 text-[11px] uppercase tracking-[0.22em] text-[color:var(--event-muted)]" key={chip}>
                        {chip}
                      </span>
                    ))}
                  </div>

                  <div className="mt-6 grid gap-4 sm:grid-cols-3">
                    {demo.registration.summary.map((item) => (
                      <VenueFact key={item.label} label={item.label} value={item.value} />
                    ))}
                  </div>

                  <div className="mt-6 grid gap-3">
                    {demo.registration.bullets.map((item) => (
                      <div className={cn(softPanelClass, "flex items-start gap-3 px-4 py-4")} key={item}>
                        <span className="mt-0.5 inline-flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-[color:var(--event-accent-soft)] text-[color:var(--event-accent-strong)]">
                          <Check className="h-4 w-4" />
                        </span>
                        <p className="text-sm leading-7 text-[color:var(--event-muted)]">{item}</p>
                      </div>
                    ))}
                  </div>
                </div>

                <div className={cn(softPanelClass, "p-5 sm:p-6 lg:p-7")}>
                  <div className="mb-4 rounded-[22px] border border-[color:var(--event-line)] bg-white/6 px-4 py-4 text-sm leading-7 text-[color:var(--event-muted)]">
                    <p className="text-[11px] uppercase tracking-[0.26em] text-[color:var(--event-accent-strong)]">Captación operativa</p>
                    <p className="mt-2">
                      Este bloque ya envía la solicitud real por email. Si más adelante el proyecto
                      necesita ticketing, lista de espera o CRM, la misma capa puede ampliarse sin
                      rehacer la landing.
                    </p>
                  </div>
                  <form action={formAction} className="grid gap-4">
                    <FormRuntimeMetadataFields source="demo-event-registration" />
                    <input autoComplete="off" className="hidden" name="website" tabIndex={-1} type="text" />
                    {demo.registration.fields.map((field) => (
                      <label className="grid gap-2" htmlFor={field.id} key={field.id}>
                        <span className="text-[11px] uppercase tracking-[0.26em] text-[color:var(--event-muted)]">{field.label}</span>
                        <input
                          aria-invalid={
                            field.id === "event-name"
                              ? Boolean(fieldErrors.name?.[0])
                              : field.id === "event-email"
                                ? Boolean(fieldErrors.email?.[0])
                                : Boolean(fieldErrors.company?.[0])
                          }
                          className="min-h-12 w-full rounded-full border border-[color:var(--event-line-strong)] bg-white/10 px-5 text-sm text-[color:var(--event-ink)] outline-none transition duration-300 placeholder:text-[color:var(--event-muted)] focus:border-[color:var(--event-accent-strong)]"
                          id={field.id}
                          name={
                            field.id === "event-name"
                              ? "name"
                              : field.id === "event-email"
                                ? "email"
                                : "company"
                          }
                          placeholder={field.placeholder}
                          required={field.id !== "event-company"}
                          type={field.type}
                        />
                        {field.id === "event-name" && fieldErrors.name?.[0] ? (
                          <span className="text-sm text-[#ffd1d1]">{fieldErrors.name[0]}</span>
                        ) : null}
                        {field.id === "event-email" && fieldErrors.email?.[0] ? (
                          <span className="text-sm text-[#ffd1d1]">{fieldErrors.email[0]}</span>
                        ) : null}
                        {field.id === "event-company" && fieldErrors.company?.[0] ? (
                          <span className="text-sm text-[#ffd1d1]">{fieldErrors.company[0]}</span>
                        ) : null}
                      </label>
                    ))}
                    <div className="rounded-[22px] border border-[color:var(--event-line)] bg-white/7 px-4 py-4 text-sm leading-7 text-[color:var(--event-muted)]">
                      <label className="flex items-start gap-3" htmlFor="event-privacy-consent">
                        <input
                          aria-invalid={Boolean(fieldErrors.privacyConsent?.[0])}
                          className="consent-checkbox mt-1"
                          id="event-privacy-consent"
                          name="privacyConsent"
                          required
                          type="checkbox"
                          value="accepted"
                        />
                        <span>
                          He leído y acepto la{" "}
                          <Link
                            className="text-[color:var(--event-accent-strong)] underline underline-offset-4"
                            href={legalRoutes.privacy}
                            rel="noopener noreferrer"
                            target="_blank"
                          >
                            Política de Privacidad
                          </Link>
                          .
                        </span>
                      </label>
                      <p className="mt-2 text-xs leading-6 text-[color:var(--event-muted)]">
                        Necesario para gestionar la solicitud y responderte sobre la invitación.
                      </p>
                      {fieldErrors.privacyConsent?.[0] ? (
                        <span className="mt-2 block text-sm text-[#ffd1d1]">
                          {fieldErrors.privacyConsent[0]}
                        </span>
                      ) : null}
                    </div>

                    <EventRegistrationSubmitButton label={demo.registration.ctaLabel} />
                  </form>
                  {state.status === "success" ? (
                    <div
                      aria-live="polite"
                      className="mt-4 rounded-[22px] border border-[color:var(--event-accent-strong)]/30 bg-[color:var(--event-accent-soft)]/55 px-4 py-4 text-sm leading-7 text-[color:var(--event-ink)]"
                      role="status"
                    >
                      <p className="text-[11px] uppercase tracking-[0.24em] text-[color:var(--event-accent-strong)]">Solicitud enviada</p>
                      <p className="mt-2">
                        {state.message}
                      </p>
                    </div>
                  ) : null}
                  {state.status === "error" && state.message ? (
                    <div
                      aria-live="polite"
                      className="mt-4 rounded-[22px] border border-[#d98d66]/35 bg-[#52202a]/55 px-4 py-4 text-sm leading-7 text-white/88"
                      role="status"
                    >
                      <p className="text-[11px] uppercase tracking-[0.24em] text-[color:var(--event-accent-strong)]">Error de envío</p>
                      <p className="mt-2">{state.message}</p>
                    </div>
                  ) : null}

                  <div className="mt-4 flex flex-col gap-3 sm:flex-row">
                    <EventButton className="sm:flex-1" href={demo.quoteHref} variant="secondary">
                      {demo.registration.secondaryCta}
                      <ArrowUpRight className="h-4 w-4" />
                    </EventButton>
                    <EventButton className="sm:flex-1" href="#agenda" variant="ghost">
                      Ver agenda
                    </EventButton>
                  </div>

                  <p className="mt-5 text-sm leading-7 text-[color:var(--event-muted)]">{demo.registration.note}</p>
                </div>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      <footer className="relative border-t border-[color:var(--event-line)] py-10 sm:py-12">
        <div className={containerClass}>
          <div className="grid gap-8 lg:grid-cols-[1fr_auto] lg:items-end">
            <div>
              <p className={cn(displayFontClass, "text-[2rem] leading-[0.95] tracking-[-0.05em] text-[color:var(--event-ink)]")}>{demo.pageMeta.businessName}</p>
              <p className="mt-4 max-w-3xl text-sm leading-7 text-[color:var(--event-muted)]">{demo.footer.tagline}</p>
            </div>

            <div className="flex flex-wrap gap-x-6 gap-y-3">
              {demo.footer.links.map((item, index) => (
                shouldUseDocumentNavigationHref(item.href) ? (
                  <a className="text-sm text-[color:var(--event-muted)] transition duration-300 hover:text-[color:var(--event-ink)]" href={item.href} key={`${item.href}-${item.label}-${index}`}>
                    {item.label}
                  </a>
                ) : (
                  <Link className="text-sm text-[color:var(--event-muted)] transition duration-300 hover:text-[color:var(--event-ink)]" href={item.href} key={`${item.href}-${item.label}-${index}`}>
                    {item.label}
                  </Link>
                )
              ))}
            </div>
          </div>
        </div>
      </footer>

      <div className="fixed inset-x-0 bottom-0 z-50 border-t border-[color:var(--event-line)] bg-[rgba(23,13,18,0.88)] px-4 py-3 backdrop-blur-2xl sm:hidden">
        <div className="mx-auto flex max-w-[36rem] items-center justify-between gap-3">
          <div className="min-w-0">
            <p className="truncate text-[10px] uppercase tracking-[0.24em] text-[color:var(--event-muted)]">{demo.hero.dateLabel}</p>
            <p className="truncate text-sm font-medium text-[color:var(--event-ink)]">{demo.pageMeta.primaryCta}</p>
          </div>
          <EventButton className="min-h-11 px-5 text-sm" href="#registration">
            Registrarse
          </EventButton>
        </div>
      </div>
      <CatalogDemoBridge backHref={demo.backHref} businessName={demo.pageMeta.businessName} quoteHref={demo.quoteHref} sector={demo.pageMeta.sector} />
    </main>
  ), { locale: demoLocale });
}
