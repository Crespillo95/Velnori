"use client";

import type { CSSProperties, ReactNode } from "react";
import { useRef } from "react";
import Image from "next/image";
import Link from "next/link";
import { motion, useReducedMotion, useScroll, useTransform } from "framer-motion";
import {
  ArrowLeft,
  ArrowUpRight,
  CalendarDays,
  Check,
  HeartPulse,
  ShieldCheck,
  Sparkles
} from "lucide-react";

import { CatalogDemoBridge } from "@/components/demo/catalog-demo-bridge";
import { Reveal, RevealCta, RevealMetric, RevealText, premiumEase } from "@/components/motion/reveal";
import { AnimatedGrid } from "@/components/motion/stagger";
import { dentalClinicDemo, type DentalClinicDemoDefinition } from "@/lib/demo/dental-demo";
import {
  getSimilarRequestHrefFromQuoteHref,
  shouldUseDocumentNavigationHref
} from "@/lib/marketing/similar-request";
import { cn } from "@/lib/utils";

type DentalDemoPageProps = {
  demo?: DentalClinicDemoDefinition;
};

const containerClass = "mx-auto w-full max-w-[1620px] px-4 sm:px-6 lg:px-8";
const sectionClass = "relative py-20 sm:py-24 lg:py-32";
const displayFontClass = "[font-family:var(--dental-font-display)]";
const bodyFontClass = "[font-family:var(--dental-font-body)]";
const pillClass =
  "inline-flex items-center gap-2 rounded-full border border-[color:var(--dental-line)] bg-white/55 px-4 py-2 text-[10px] font-medium uppercase tracking-[0.28em] text-[color:var(--dental-muted)] backdrop-blur-xl";
const panelClass =
  "rounded-[34px] border border-[color:var(--dental-line)] bg-[linear-gradient(180deg,var(--dental-panel),rgba(255,255,255,0.86))] shadow-[0_32px_110px_rgba(18,34,43,0.14)] backdrop-blur-2xl";
const softPanelClass =
  "rounded-[28px] border border-[color:var(--dental-line)] bg-[linear-gradient(180deg,var(--dental-panel-soft),rgba(255,255,255,0.52))] shadow-[0_22px_80px_rgba(18,34,43,0.1)] backdrop-blur-2xl";

const serviceIcons = [Sparkles, ShieldCheck, HeartPulse] as const;

function getThemeStyle(demo: DentalClinicDemoDefinition): CSSProperties {
  const palette = demo.palette;

  return {
    colorScheme: "light",
    ["--dental-bg" as string]: palette.bg,
    ["--dental-bg-soft" as string]: palette.bgSoft,
    ["--dental-panel" as string]: palette.panel,
    ["--dental-panel-soft" as string]: palette.panelSoft,
    ["--dental-line" as string]: palette.line,
    ["--dental-ink" as string]: palette.ink,
    ["--dental-muted" as string]: palette.muted,
    ["--dental-accent" as string]: palette.accent,
    ["--dental-accent-strong" as string]: palette.accentStrong,
    ["--dental-accent-soft" as string]: palette.accentSoft,
    ["--dental-highlight" as string]: palette.highlight,
    ["--dental-glow" as string]: palette.glow,
    ["--dental-cta-ink" as string]: palette.ctaInk,
    ["--dental-font-display" as string]: "\"Iowan Old Style\", \"Palatino Linotype\", \"Book Antiqua\", Georgia, serif",
    ["--dental-font-body" as string]: "\"Avenir Next\", \"Plus Jakarta Sans\", \"Segoe UI\", sans-serif"
  };
}

function Surface({
  children,
  className,
  strong = false
}: {
  children: ReactNode;
  className?: string;
  strong?: boolean;
}) {
  return <div className={cn(strong ? panelClass : softPanelClass, className)}>{children}</div>;
}

function DemoButton({
  href,
  children,
  variant = "primary",
  className
}: {
  href: string;
  children: ReactNode;
  variant?: "primary" | "secondary";
  className?: string;
}) {
  const isPrimary = variant === "primary";

  const classes = cn(
    "inline-flex min-h-12 items-center justify-center gap-2 rounded-full px-6 text-sm font-medium tracking-[0.04em] transition duration-300 hover:-translate-y-0.5",
    isPrimary
      ? "text-[color:var(--dental-cta-ink)] shadow-[0_22px_60px_var(--dental-glow)]"
      : "border border-[color:var(--dental-line)] bg-white/50 text-[color:var(--dental-ink)] hover:bg-white/80",
    className
  );
  const style = isPrimary
    ? {
        background: "linear-gradient(135deg, var(--dental-accent-strong), var(--dental-accent))"
      }
    : undefined;

  if (shouldUseDocumentNavigationHref(href)) {
    return (
      <a className={classes} href={href} style={style}>
        {children}
      </a>
    );
  }

  return (
    <Link className={classes} href={href} style={style}>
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
    <div className={cn("space-y-5", align === "center" ? "mx-auto max-w-3xl text-center" : "max-w-3xl")}>
      <Reveal preset="metric">
        <span className={cn(pillClass, align === "center" ? "justify-center" : undefined)}>
          <Sparkles className="h-3.5 w-3.5 text-[color:var(--dental-accent-strong)]" />
          {eyebrow}
        </span>
      </Reveal>
      <RevealText
        as="h2"
        className={cn(
          displayFontClass,
          "text-[clamp(2.8rem,5vw,5.4rem)] leading-[0.9] tracking-[-0.05em] text-[color:var(--dental-ink)]",
          align === "center" ? "mx-auto max-w-[12ch]" : "max-w-[12ch]"
        )}
      >
        {title}
      </RevealText>
      <Reveal as="p" className="text-base leading-8 text-[color:var(--dental-muted)] sm:text-lg" delay={0.08} preset="text">
        {body}
      </Reveal>
    </div>
  );
}

function StatCard({ label, value }: { label: string; value: string }) {
  return (
    <Surface className="px-4 py-4 sm:px-5">
      <p className="text-[10px] uppercase tracking-[0.28em] text-[color:var(--dental-muted)]">{label}</p>
      <p className={cn(displayFontClass, "mt-3 text-[2.2rem] leading-[0.9] tracking-[-0.05em] text-[color:var(--dental-ink)]")}>
        {value}
      </p>
    </Surface>
  );
}

function AssuranceCard({
  card,
  className
}: {
  card: DentalClinicDemoDefinition["hero"]["assuranceCards"][number];
  className?: string;
}) {
  return (
    <Surface className={cn("p-5 sm:p-6", className)}>
      <p className="text-[10px] uppercase tracking-[0.28em] text-[color:var(--dental-accent-strong)]">{card.label}</p>
      <h3 className="mt-3 text-lg leading-tight text-[color:var(--dental-ink)]">{card.title}</h3>
      <p className="mt-3 text-sm leading-7 text-[color:var(--dental-muted)]">{card.body}</p>
    </Surface>
  );
}

function ServiceCard({
  item,
  index
}: {
  item: DentalClinicDemoDefinition["services"]["items"][number];
  index: number;
}) {
  const Icon = serviceIcons[index % serviceIcons.length];

  return (
    <motion.article className={cn(softPanelClass, "h-full p-6 sm:p-7")} transition={{ duration: 0.35, ease: premiumEase }} whileHover={{ y: -5 }}>
      <div className="flex h-full flex-col gap-5">
        <div className="flex items-start justify-between gap-4">
          <span className="rounded-full bg-[color:var(--dental-accent-soft)] px-3 py-1 text-[10px] uppercase tracking-[0.28em] text-[color:var(--dental-accent-strong)]">
            {item.eyebrow}
          </span>
          <span className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-[color:var(--dental-line)] bg-white/60 text-[color:var(--dental-accent-strong)]">
            <Icon className="h-5 w-5" />
          </span>
        </div>
        <h3 className="text-[1.45rem] leading-tight text-[color:var(--dental-ink)]">{item.title}</h3>
        <p className="text-sm leading-7 text-[color:var(--dental-muted)]">{item.body}</p>
        <div className="mt-auto border-t border-[color:var(--dental-line)] pt-4 text-sm leading-7 text-[color:var(--dental-muted)]">
          {item.detail}
        </div>
      </div>
    </motion.article>
  );
}

function TreatmentCard({
  item
}: {
  item: DentalClinicDemoDefinition["treatments"]["items"][number];
}) {
  return (
    <motion.article className={cn(softPanelClass, "h-full p-5 sm:p-6")} transition={{ duration: 0.35, ease: premiumEase }} whileHover={{ y: -4 }}>
      <div className="flex flex-col gap-4">
        <div className="flex items-center justify-between gap-3">
          <span className="text-[10px] uppercase tracking-[0.28em] text-[color:var(--dental-accent-strong)]">{item.duration}</span>
          <span className="rounded-full border border-[color:var(--dental-line)] bg-white/45 px-3 py-1 text-[10px] uppercase tracking-[0.22em] text-[color:var(--dental-muted)]">
            {item.note}
          </span>
        </div>
        <h3 className="text-[1.32rem] leading-tight text-[color:var(--dental-ink)]">{item.title}</h3>
        <p className="text-sm leading-7 text-[color:var(--dental-muted)]">{item.body}</p>
      </div>
    </motion.article>
  );
}

function TeamMemberCard({
  item
}: {
  item: DentalClinicDemoDefinition["team"]["members"][number];
}) {
  return (
    <motion.article className={cn(softPanelClass, "h-full p-5 sm:p-6")} transition={{ duration: 0.35, ease: premiumEase }} whileHover={{ y: -4 }}>
      <div className="flex h-full flex-col gap-5">
        <div className="flex items-start justify-between gap-4">
          <div className="inline-flex h-14 w-14 items-center justify-center rounded-full border border-[color:var(--dental-line)] bg-[linear-gradient(135deg,rgba(29,71,83,0.1),rgba(125,185,181,0.22))] text-lg font-semibold text-[color:var(--dental-accent-strong)]">
            {item.initials}
          </div>
          <span className="rounded-full bg-[color:var(--dental-accent-soft)] px-3 py-1 text-[10px] uppercase tracking-[0.28em] text-[color:var(--dental-accent-strong)]">
            {item.focus}
          </span>
        </div>
        <div>
          <h3 className="text-[1.24rem] leading-tight text-[color:var(--dental-ink)]">{item.name}</h3>
          <p className="mt-2 text-sm uppercase tracking-[0.22em] text-[color:var(--dental-muted)]">{item.role}</p>
        </div>
        <p className="text-sm leading-7 text-[color:var(--dental-muted)]">{item.bio}</p>
      </div>
    </motion.article>
  );
}

function TestimonialCard({
  item
}: {
  item: DentalClinicDemoDefinition["testimonials"]["items"][number];
}) {
  return (
    <motion.article className={cn(panelClass, "h-full p-6 sm:p-7")} transition={{ duration: 0.35, ease: premiumEase }} whileHover={{ y: -5 }}>
      <div className="flex h-full flex-col gap-5">
        <div className="flex items-center justify-between gap-3">
          <span className="rounded-full bg-[color:var(--dental-accent-soft)] px-3 py-1 text-[10px] uppercase tracking-[0.28em] text-[color:var(--dental-accent-strong)]">
            {item.label}
          </span>
          <span className="text-[10px] uppercase tracking-[0.28em] text-[color:var(--dental-muted)]">Demo copy</span>
        </div>
        <p className={cn(displayFontClass, "text-[2rem] leading-[0.96] tracking-[-0.04em] text-[color:var(--dental-ink)]")}>
          "{item.quote}"
        </p>
        <p className="mt-auto text-sm leading-7 text-[color:var(--dental-muted)]">{item.context}</p>
      </div>
    </motion.article>
  );
}

function JourneyCard({
  step
}: {
  step: DentalClinicDemoDefinition["journey"]["steps"][number];
}) {
  const stepIndex = step.label.split(" ").at(-1) ?? step.label;

  return (
    <motion.article className={cn(softPanelClass, "p-5 sm:p-6")} transition={{ duration: 0.35, ease: premiumEase }} whileHover={{ y: -4 }}>
      <div className="grid gap-4 sm:grid-cols-[auto_1fr] sm:items-start">
        <div className="inline-flex h-12 w-12 items-center justify-center rounded-full border border-[color:var(--dental-line)] bg-white/55 text-sm font-semibold text-[color:var(--dental-accent-strong)]">
          {stepIndex}
        </div>
        <div>
          <p className="text-[10px] uppercase tracking-[0.28em] text-[color:var(--dental-accent-strong)]">{step.label}</p>
          <h3 className="mt-3 text-[1.3rem] leading-tight text-[color:var(--dental-ink)]">{step.title}</h3>
          <p className="mt-3 text-sm leading-7 text-[color:var(--dental-muted)]">{step.body}</p>
          <p className="mt-4 text-[11px] uppercase tracking-[0.24em] text-[color:var(--dental-muted)]">{step.note}</p>
        </div>
      </div>
    </motion.article>
  );
}

export function DentalDemoPage({ demo = dentalClinicDemo }: DentalDemoPageProps) {
  const reduceMotion = useReducedMotion();
  const heroRef = useRef<HTMLElement | null>(null);
  const { scrollYProgress } = useScroll({
    target: heroRef,
    offset: ["start start", "end start"]
  });

  const heroImageY = useTransform(scrollYProgress, [0, 1], reduceMotion ? [0, 0] : [0, 72]);
  const heroImageScale = useTransform(scrollYProgress, [0, 1], reduceMotion ? [1, 1] : [1, 1.06]);
  const floatingCardY = useTransform(scrollYProgress, [0, 1], reduceMotion ? [0, 0] : [0, -38]);

  return (
    <main
      className={cn("relative isolate overflow-hidden bg-[color:var(--dental-bg)] text-[color:var(--dental-ink)]", bodyFontClass)}
      style={getThemeStyle(demo)}
    >
      <div className="absolute inset-0">
        <div className="absolute inset-0 bg-[linear-gradient(180deg,#f6f3ed_0%,#edf2f2_38%,#f2eee8_100%)]" />
        <div className="absolute left-[-10%] top-[-4%] h-[32rem] w-[32rem] rounded-full bg-[radial-gradient(circle,rgba(125,185,181,0.22),transparent_68%)] blur-3xl" />
        <div className="absolute right-[-8%] top-[12%] h-[28rem] w-[28rem] rounded-full bg-[radial-gradient(circle,rgba(198,161,127,0.18),transparent_70%)] blur-3xl" />
        <div className="absolute left-[18%] top-[44%] h-[26rem] w-[26rem] rounded-full bg-[radial-gradient(circle,rgba(29,71,83,0.08),transparent_72%)] blur-3xl" />
        <div className="absolute inset-0 opacity-40 [background-image:linear-gradient(rgba(16,32,43,0.05)_1px,transparent_1px),linear-gradient(90deg,rgba(16,32,43,0.05)_1px,transparent_1px)] [background-size:140px_140px]" />
      </div>

      <div className="pointer-events-none absolute inset-x-0 top-0 z-30 px-4 pt-4 sm:px-6 lg:px-8">
        <div className="pointer-events-auto mx-auto flex max-w-[1600px] items-start justify-between gap-3">
          <Link
            className="inline-flex items-center gap-2 rounded-full border border-[color:var(--dental-line)] bg-white/60 px-4 py-2.5 text-[11px] uppercase tracking-[0.24em] text-[color:var(--dental-ink)] backdrop-blur-2xl transition duration-300 hover:-translate-y-0.5"
            href={demo.backHref}
          >
            <ArrowLeft className="h-3.5 w-3.5" />
            Volver al catalogo
          </Link>

          <div className="flex items-center gap-3">
            <div className="hidden items-center gap-2 rounded-full border border-[color:var(--dental-line)] bg-white/52 px-2 py-2 backdrop-blur-2xl xl:flex">
              {demo.navigation.map((item) => (
                <Link
                  className="rounded-full px-3 py-1.5 text-[11px] uppercase tracking-[0.22em] text-[color:var(--dental-muted)] transition duration-300 hover:bg-white/70 hover:text-[color:var(--dental-ink)]"
                  href={item.href}
                  key={item.label}
                >
                  {item.label}
                </Link>
              ))}
            </div>
            <Link
              className="inline-flex items-center gap-2 rounded-full border border-[color:var(--dental-line)] bg-white/60 px-4 py-2.5 text-[11px] uppercase tracking-[0.24em] text-[color:var(--dental-ink)] backdrop-blur-2xl transition duration-300 hover:-translate-y-0.5"
              href={getSimilarRequestHrefFromQuoteHref(demo.quoteHref)}
            >
              Pedir algo similar
              <ArrowUpRight className="h-3.5 w-3.5" />
            </Link>
          </div>
        </div>
      </div>

      <section className="relative overflow-hidden pb-16 pt-28 sm:pt-32 lg:pb-20 lg:pt-36" ref={heroRef}>
        <div className={containerClass}>
          <div className="grid gap-12 xl:grid-cols-[minmax(0,0.92fr)_minmax(0,1.08fr)] xl:items-center xl:gap-10">
            <div className="relative z-[1]">
              <RevealMetric>
                <span className={pillClass}>{demo.hero.eyebrow}</span>
              </RevealMetric>
              <RevealText
                as="h1"
                className={cn(
                  displayFontClass,
                  "mt-6 max-w-[12ch] text-[clamp(3.2rem,7vw,6.8rem)] leading-[0.88] tracking-[-0.058em] text-[color:var(--dental-ink)]"
                )}
                delay={0.04}
              >
                {demo.hero.title}
              </RevealText>
              <Reveal as="p" className="mt-6 max-w-[54rem] text-lg leading-8 text-[color:var(--dental-ink)]/82 sm:text-[1.16rem]" delay={0.1} preset="text">
                {demo.hero.statement}
              </Reveal>
              <Reveal as="p" className="mt-5 max-w-[46rem] text-base leading-8 text-[color:var(--dental-muted)]" delay={0.14} preset="text">
                {demo.hero.description}
              </Reveal>

              <Reveal className="mt-7 flex flex-wrap gap-2.5" delay={0.18} preset="card">
                {demo.hero.badges.map((badge) => (
                  <span
                    className="rounded-full border border-[color:var(--dental-line)] bg-white/52 px-3.5 py-2 text-[10px] uppercase tracking-[0.24em] text-[color:var(--dental-muted)]"
                    key={badge}
                  >
                    {badge}
                  </span>
                ))}
              </Reveal>

              <RevealCta className="mt-8 flex flex-wrap gap-3" delay={0.22}>
                <DemoButton href={demo.quoteHref}>
                  {demo.pageMeta.primaryCta}
                  <ArrowUpRight className="h-4 w-4" />
                </DemoButton>
                <DemoButton href="#treatments" variant="secondary">
                  {demo.pageMeta.secondaryCta}
                </DemoButton>
              </RevealCta>

              <AnimatedGrid className="mt-10 grid gap-4 sm:grid-cols-3" delay={0.26} preset="metric" stagger={0.07}>
                {demo.hero.stats.map((stat) => (
                  <StatCard key={stat.label} label={stat.label} value={stat.value} />
                ))}
              </AnimatedGrid>
            </div>

            <Reveal className="relative z-[1]" delay={0.08} preset="image">
              <Surface className="p-4 sm:p-5 lg:p-6" strong>
                <div className="grid gap-5 lg:grid-cols-[minmax(0,1.02fr)_minmax(0,0.98fr)]">
                  <motion.div
                    className="relative min-h-[30rem] overflow-hidden rounded-[30px] sm:min-h-[34rem]"
                    style={{ y: heroImageY, scale: heroImageScale }}
                  >
                    <Image
                      alt={demo.pageMeta.businessName}
                      className="object-cover"
                      fill
                      priority
                      sizes="(max-width: 1024px) 100vw, 42vw"
                      src={demo.hero.primaryImage}
                    />
                    <div className="absolute inset-0 bg-[linear-gradient(180deg,rgba(16,28,34,0.1),rgba(16,28,34,0.2)_24%,rgba(16,28,34,0.58)_74%,rgba(16,28,34,0.86)_100%)]" />
                    <div className="absolute inset-x-5 top-5 flex items-start justify-between gap-3">
                      <span className="rounded-full border border-white/20 bg-[rgba(255,255,255,0.16)] px-3 py-1.5 text-[10px] uppercase tracking-[0.28em] text-white backdrop-blur-xl">
                        {demo.pageMeta.styleVariant}
                      </span>
                      <span className="rounded-full border border-white/20 bg-[rgba(255,255,255,0.14)] px-3 py-1.5 text-[10px] uppercase tracking-[0.28em] text-white/78 backdrop-blur-xl">
                        Dental showcase
                      </span>
                    </div>
                    <div className="absolute inset-x-5 bottom-5">
                      <div className="rounded-[24px] border border-white/16 bg-[rgba(15,25,30,0.36)] p-5 text-white backdrop-blur-2xl">
                        <p className="text-[10px] uppercase tracking-[0.28em] text-white/60">Clinic positioning</p>
                        <p className={cn(displayFontClass, "mt-3 text-[2.4rem] leading-[0.92] tracking-[-0.05em] text-white")}>
                          {demo.pageMeta.businessName}
                        </p>
                        <p className="mt-3 max-w-[32rem] text-sm leading-7 text-white/72">{demo.pageMeta.tagline}</p>
                      </div>
                    </div>
                  </motion.div>

                  <div className="grid gap-5">
                    <motion.div style={{ y: floatingCardY }}>
                      <Surface className="overflow-hidden p-0">
                        <div className="grid gap-4 sm:grid-cols-[1fr_1.02fr] lg:grid-cols-1">
                          <div className="relative min-h-[13rem] overflow-hidden sm:min-h-[15rem] lg:min-h-[17rem]">
                            <Image
                              alt="Clinic environment"
                              className="object-cover"
                              fill
                              sizes="(max-width: 1024px) 100vw, 28vw"
                              src={demo.hero.secondaryImage}
                            />
                            <div className="absolute inset-0 bg-[linear-gradient(180deg,rgba(16,28,34,0.06),rgba(16,28,34,0.42)_100%)]" />
                          </div>
                          <div className="flex flex-col justify-between gap-4 p-5 sm:p-6">
                            <div>
                              <p className="text-[10px] uppercase tracking-[0.28em] text-[color:var(--dental-accent-strong)]">Arrival experience</p>
                              <h2 className={cn(displayFontClass, "mt-3 text-[2rem] leading-[0.92] tracking-[-0.045em] text-[color:var(--dental-ink)]")}>
                                Calm reception, guided arrival, private rhythm.
                              </h2>
                            </div>
                            <p className="text-sm leading-7 text-[color:var(--dental-muted)]">
                              The visual language moves away from cold medical templates and toward luxury service positioning.
                            </p>
                          </div>
                        </div>
                      </Surface>
                    </motion.div>

                    <div className="grid gap-4">
                      {demo.hero.assuranceCards.map((card) => (
                        <AssuranceCard card={card} key={card.title} />
                      ))}
                    </div>
                  </div>
                </div>
              </Surface>
            </Reveal>
          </div>

          <Reveal className="mt-8" delay={0.22} preset="card">
            <Surface className="p-6 sm:p-7 lg:p-8">
              <div className="grid gap-8 xl:grid-cols-[minmax(0,0.94fr)_minmax(0,1.06fr)] xl:items-start">
                <div className="max-w-3xl">
                  <p className="text-[10px] uppercase tracking-[0.28em] text-[color:var(--dental-accent-strong)]">{demo.demoMeta.title}</p>
                  <p className="mt-4 text-base leading-8 text-[color:var(--dental-muted)]">{demo.demoMeta.description}</p>
                </div>

                <div className="grid gap-4 sm:grid-cols-2">
                  <div className={cn(softPanelClass, "p-5 sm:p-6")}>
                    <p className="text-[10px] uppercase tracking-[0.28em] text-[color:var(--dental-muted)]">Adaptable a</p>
                    <div className="mt-4 flex flex-wrap gap-2">
                      {demo.demoMeta.adaptableTo.map((item) => (
                        <span
                          className="rounded-full border border-[color:var(--dental-line)] bg-white/55 px-3 py-1.5 text-[10px] uppercase tracking-[0.22em] text-[color:var(--dental-muted)]"
                          key={item}
                        >
                          {item}
                        </span>
                      ))}
                    </div>
                  </div>

                  <div className={cn(softPanelClass, "p-5 sm:p-6")}>
                    <p className="text-[10px] uppercase tracking-[0.28em] text-[color:var(--dental-muted)]">Included modules</p>
                    <div className="mt-4 space-y-3">
                      {demo.demoMeta.modules.map((item) => (
                        <div className="flex items-center gap-3 text-sm text-[color:var(--dental-ink)]" key={item}>
                          <span className="inline-flex h-7 w-7 items-center justify-center rounded-full bg-[color:var(--dental-accent-soft)] text-[color:var(--dental-accent-strong)]">
                            <Check className="h-3.5 w-3.5" />
                          </span>
                          {item}
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            </Surface>
          </Reveal>
        </div>
      </section>

      <section className={sectionClass} id="clinic">
        <div className={containerClass}>
          <div className="grid gap-10 xl:grid-cols-[minmax(0,0.84fr)_minmax(0,1.16fr)] xl:items-start">
            <SectionIntro eyebrow={demo.signature.eyebrow} title={demo.signature.title} body={demo.signature.body} />

            <Reveal preset="image">
              <Surface className="overflow-hidden p-0" strong>
                <div className="grid gap-0 lg:grid-cols-[minmax(0,0.92fr)_minmax(0,1.08fr)]">
                  <div className="relative min-h-[22rem] lg:min-h-[34rem]">
                    <Image
                      alt={demo.signature.feature.title}
                      className="object-cover"
                      fill
                      sizes="(max-width: 1024px) 100vw, 42vw"
                      src={demo.signature.feature.image}
                    />
                    <div className="absolute inset-0 bg-[linear-gradient(180deg,rgba(16,28,34,0.08),rgba(16,28,34,0.72)_100%)]" />
                  </div>
                  <div className="flex flex-col justify-between gap-6 p-6 sm:p-7 lg:p-8 xl:p-10">
                    <div>
                      <p className="text-[10px] uppercase tracking-[0.28em] text-[color:var(--dental-accent-strong)]">{demo.signature.feature.eyebrow}</p>
                      <h3 className={cn(displayFontClass, "mt-4 max-w-[10ch] text-[clamp(2.35rem,4vw,4rem)] leading-[0.9] tracking-[-0.05em] text-[color:var(--dental-ink)]")}>
                        {demo.signature.feature.title}
                      </h3>
                      <p className="mt-5 max-w-[38rem] text-sm leading-7 text-[color:var(--dental-muted)]">{demo.signature.feature.body}</p>
                    </div>

                    <div className="grid gap-3 sm:grid-cols-2">
                      {demo.signature.points.map((point) => (
                        <div className="rounded-[20px] border border-[color:var(--dental-line)] bg-white/50 px-4 py-4 text-sm leading-7 text-[color:var(--dental-ink)]" key={point}>
                          {point}
                        </div>
                      ))}
                    </div>

                    <div>
                      <div className="flex flex-wrap gap-2">
                        {demo.signature.feature.tags.map((tag) => (
                          <span
                            className="rounded-full border border-[color:var(--dental-line)] bg-white/55 px-3 py-1.5 text-[10px] uppercase tracking-[0.22em] text-[color:var(--dental-muted)]"
                            key={tag}
                          >
                            {tag}
                          </span>
                        ))}
                      </div>
                      <p className="mt-4 text-sm leading-7 text-[color:var(--dental-muted)]">{demo.signature.feature.note}</p>
                    </div>
                  </div>
                </div>
              </Surface>
            </Reveal>
          </div>
        </div>
      </section>

      <section className={sectionClass} id="services">
        <div className={containerClass}>
          <SectionIntro align="center" eyebrow="Service cards" title={demo.services.heading} body={demo.services.body} />
          <AnimatedGrid className="mt-12 grid gap-5 lg:grid-cols-3" delay={0.08} preset="card" stagger={0.08}>
            {demo.services.items.map((item, index) => (
              <ServiceCard item={item} index={index} key={item.title} />
            ))}
          </AnimatedGrid>
        </div>
      </section>

      <section className={sectionClass} id="treatments">
        <div className={containerClass}>
          <SectionIntro eyebrow="Treatment architecture" title={demo.treatments.heading} body={demo.treatments.body} />
          <div className="mt-12 grid gap-6 xl:grid-cols-12">
            <Reveal className="xl:col-span-7" preset="image">
              <Surface className="overflow-hidden p-0" strong>
                <div className="grid gap-0 lg:grid-cols-[minmax(0,1.08fr)_minmax(0,0.92fr)]">
                  <div className="relative min-h-[24rem] lg:min-h-[32rem]">
                    <Image
                      alt={demo.treatments.lead.title}
                      className="object-cover"
                      fill
                      sizes="(max-width: 1024px) 100vw, 44vw"
                      src={demo.treatments.lead.image}
                    />
                    <div className="absolute inset-0 bg-[linear-gradient(180deg,rgba(16,28,34,0.04),rgba(16,28,34,0.54)_100%)]" />
                  </div>
                  <div className="flex flex-col justify-between gap-6 p-6 sm:p-7 lg:p-8">
                    <div>
                      <p className="text-[10px] uppercase tracking-[0.28em] text-[color:var(--dental-accent-strong)]">Lead treatment block</p>
                      <h3 className={cn(displayFontClass, "mt-4 max-w-[10ch] text-[clamp(2.3rem,4vw,4rem)] leading-[0.9] tracking-[-0.05em] text-[color:var(--dental-ink)]")}>
                        {demo.treatments.lead.title}
                      </h3>
                      <p className="mt-4 text-sm leading-7 text-[color:var(--dental-muted)]">{demo.treatments.lead.body}</p>
                    </div>

                    <div className="grid gap-3">
                      {demo.treatments.lead.bullets.map((bullet) => (
                        <div className="flex items-start gap-3 rounded-[18px] border border-[color:var(--dental-line)] bg-white/48 px-4 py-3 text-sm leading-7 text-[color:var(--dental-ink)]" key={bullet}>
                          <span className="mt-1 inline-flex h-6 w-6 items-center justify-center rounded-full bg-[color:var(--dental-accent-soft)] text-[color:var(--dental-accent-strong)]">
                            <Check className="h-3.5 w-3.5" />
                          </span>
                          <span>{bullet}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              </Surface>
            </Reveal>

            <AnimatedGrid className="grid gap-5 xl:col-span-5" delay={0.1} preset="card" stagger={0.08}>
              {demo.treatments.items.map((item) => (
                <TreatmentCard item={item} key={item.title} />
              ))}
            </AnimatedGrid>
          </div>
        </div>
      </section>

      <section className={sectionClass} id="team">
        <div className={containerClass}>
          <SectionIntro eyebrow="Clinical leadership" title={demo.team.heading} body={demo.team.body} />
          <div className="mt-12 grid gap-6 xl:grid-cols-12">
            <Reveal className="xl:col-span-7" preset="image">
              <Surface className="overflow-hidden p-0" strong>
                <div className="grid gap-0 lg:grid-cols-[minmax(0,0.88fr)_minmax(0,1.12fr)]">
                  <div className="relative min-h-[24rem] lg:min-h-[30rem]">
                    <Image
                      alt={demo.team.director.name}
                      className="object-cover"
                      fill
                      sizes="(max-width: 1024px) 100vw, 40vw"
                      src={demo.team.director.image}
                    />
                    <div className="absolute inset-0 bg-[linear-gradient(180deg,rgba(16,28,34,0.04),rgba(16,28,34,0.38)_55%,rgba(16,28,34,0.74)_100%)]" />
                  </div>
                  <div className="flex flex-col justify-between gap-6 p-6 sm:p-7 lg:p-8 xl:p-10">
                    <div>
                      <p className="text-[10px] uppercase tracking-[0.28em] text-[color:var(--dental-accent-strong)]">{demo.team.director.role}</p>
                      <h3 className={cn(displayFontClass, "mt-4 text-[clamp(2.4rem,4vw,4.2rem)] leading-[0.9] tracking-[-0.05em] text-[color:var(--dental-ink)]")}>
                        {demo.team.director.name}
                      </h3>
                      <p className="mt-5 max-w-[36rem] text-sm leading-7 text-[color:var(--dental-muted)]">{demo.team.director.bio}</p>
                    </div>

                    <div className="flex flex-wrap gap-2.5">
                      {demo.team.director.credentials.map((credential) => (
                        <span
                          className="rounded-full border border-[color:var(--dental-line)] bg-white/55 px-3 py-1.5 text-[10px] uppercase tracking-[0.22em] text-[color:var(--dental-muted)]"
                          key={credential}
                        >
                          {credential}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
              </Surface>
            </Reveal>

            <AnimatedGrid className="grid gap-5 xl:col-span-5" delay={0.08} preset="card" stagger={0.08}>
              {demo.team.members.map((member) => (
                <TeamMemberCard item={member} key={member.name} />
              ))}
            </AnimatedGrid>
          </div>
        </div>
      </section>

      <section className={sectionClass}>
        <div className={containerClass}>
          <Reveal preset="card">
            <Surface className="p-6 sm:p-7 lg:p-8 xl:p-10" strong>
              <div className="grid gap-10 xl:grid-cols-[minmax(0,0.86fr)_minmax(0,1.14fr)] xl:items-end">
                <div className="max-w-3xl">
                  <SectionIntro eyebrow="Patient-story treatment" title={demo.testimonials.heading} body={demo.testimonials.body} />
                  <div className={cn(softPanelClass, "mt-6 p-5 sm:p-6")}>
                    <p className="text-sm leading-7 text-[color:var(--dental-muted)]">{demo.testimonials.disclaimer}</p>
                  </div>
                </div>
                <div className="grid gap-5 lg:grid-cols-3">
                  {demo.testimonials.items.map((item) => (
                    <TestimonialCard item={item} key={item.label} />
                  ))}
                </div>
              </div>
            </Surface>
          </Reveal>
        </div>
      </section>

      <section className={sectionClass} id="appointments">
        <div className={containerClass}>
          <div className="grid gap-6 xl:grid-cols-12">
            <div className="space-y-6 xl:col-span-7">
              <SectionIntro eyebrow="Consultation flow" title={demo.journey.heading} body={demo.journey.body} />
              <AnimatedGrid className="grid gap-5" delay={0.08} preset="card" stagger={0.08}>
                {demo.journey.steps.map((step) => (
                  <JourneyCard key={step.title} step={step} />
                ))}
              </AnimatedGrid>
            </div>

            <Reveal className="xl:col-span-5 xl:pt-[5.35rem]" preset="card">
              <div className="xl:sticky xl:top-28">
                <Surface className="p-6 sm:p-7 lg:p-8" strong>
                  <div className="flex items-center justify-between gap-3">
                    <span className={pillClass}>
                      <CalendarDays className="h-3.5 w-3.5 text-[color:var(--dental-accent-strong)]" />
                      Appointment CTA
                    </span>
                    <span className="rounded-full bg-[color:var(--dental-accent-soft)] px-3 py-1 text-[10px] uppercase tracking-[0.28em] text-[color:var(--dental-accent-strong)]">
                      High-end consult
                    </span>
                  </div>

                  <h3 className={cn(displayFontClass, "mt-6 max-w-[10ch] text-[clamp(2.35rem,4vw,4.2rem)] leading-[0.9] tracking-[-0.05em] text-[color:var(--dental-ink)]")}>
                    {demo.appointment.heading}
                  </h3>
                  <p className="mt-5 text-sm leading-7 text-[color:var(--dental-muted)]">{demo.appointment.body}</p>

                  <div className="mt-8 grid gap-3">
                    {demo.appointment.benefits.map((benefit) => (
                      <div className="flex items-start gap-3 rounded-[18px] border border-[color:var(--dental-line)] bg-white/50 px-4 py-3 text-sm text-[color:var(--dental-ink)]" key={benefit}>
                        <span className="mt-0.5 inline-flex h-6 w-6 items-center justify-center rounded-full bg-[color:var(--dental-accent-soft)] text-[color:var(--dental-accent-strong)]">
                          <Check className="h-3.5 w-3.5" />
                        </span>
                        <span className="leading-7">{benefit}</span>
                      </div>
                    ))}
                  </div>

                  <div className="mt-8 grid gap-3 sm:grid-cols-2">
                    {demo.appointment.slots.map((slot) => (
                      <div className={cn(softPanelClass, "p-4 sm:p-5")} key={slot.label}>
                        <p className="text-[10px] uppercase tracking-[0.28em] text-[color:var(--dental-muted)]">{slot.label}</p>
                        <p className="mt-3 text-sm leading-7 text-[color:var(--dental-ink)]">{slot.value}</p>
                      </div>
                    ))}
                  </div>

                  <div className="mt-8 flex flex-wrap gap-2">
                    {demo.appointment.chips.map((chip) => (
                      <span
                        className="rounded-full border border-[color:var(--dental-line)] bg-white/55 px-3 py-1.5 text-[10px] uppercase tracking-[0.22em] text-[color:var(--dental-muted)]"
                        key={chip}
                      >
                        {chip}
                      </span>
                    ))}
                  </div>

                  <div className="mt-8 flex flex-wrap gap-3">
                    <DemoButton href={demo.quoteHref}>
                      {demo.pageMeta.primaryCta}
                      <ArrowUpRight className="h-4 w-4" />
                    </DemoButton>
                    <DemoButton href="/book" variant="secondary">
                      Solicitar llamada estrategica
                    </DemoButton>
                  </div>

                  <p className="mt-6 text-sm leading-7 text-[color:var(--dental-muted)]">{demo.appointment.note}</p>
                </Surface>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      <section className="relative pb-14 pt-6 sm:pb-16 lg:pb-20">
        <div className={containerClass}>
          <RevealCta>
            <Surface className="p-6 sm:p-7 lg:p-8 xl:p-10" strong>
              <div className="grid gap-8 xl:grid-cols-[minmax(0,0.98fr)_minmax(0,1.02fr)] xl:items-center">
                <div>
                  <p className="text-[10px] uppercase tracking-[0.28em] text-[color:var(--dental-accent-strong)]">Catalog-ready closing block</p>
                  <h2 className={cn(displayFontClass, "mt-4 max-w-[11ch] text-[clamp(2.6rem,4.6vw,5rem)] leading-[0.9] tracking-[-0.05em] text-[color:var(--dental-ink)]")}>
                    Premium dental positioning, ready to sell as a commercial concept.
                  </h2>
                  <p className="mt-5 max-w-[44rem] text-base leading-8 text-[color:var(--dental-muted)]">{demo.footer.tagline}</p>
                </div>

                <div className="space-y-5">
                  <div className="flex flex-wrap gap-2">
                    {demo.footer.links.map((item) => (
                      shouldUseDocumentNavigationHref(item.href) ? (
                        <a
                          className="rounded-full border border-[color:var(--dental-line)] bg-white/55 px-3.5 py-2 text-[10px] uppercase tracking-[0.22em] text-[color:var(--dental-muted)] transition duration-300 hover:bg-white/80 hover:text-[color:var(--dental-ink)]"
                          href={item.href}
                          key={item.label}
                        >
                          {item.label}
                        </a>
                      ) : (
                        <Link
                          className="rounded-full border border-[color:var(--dental-line)] bg-white/55 px-3.5 py-2 text-[10px] uppercase tracking-[0.22em] text-[color:var(--dental-muted)] transition duration-300 hover:bg-white/80 hover:text-[color:var(--dental-ink)]"
                          href={item.href}
                          key={item.label}
                        >
                          {item.label}
                        </Link>
                      )
                    ))}
                  </div>

                  <div className="flex flex-wrap gap-3">
                    <DemoButton href={getSimilarRequestHrefFromQuoteHref(demo.quoteHref)}>
                      Pedir algo similar
                      <ArrowUpRight className="h-4 w-4" />
                    </DemoButton>
                    <DemoButton href={demo.backHref} variant="secondary">
                      Volver al catalogo
                    </DemoButton>
                  </div>
                </div>
              </div>
            </Surface>
          </RevealCta>
        </div>
      </section>
      <CatalogDemoBridge backHref={demo.backHref} businessName={demo.pageMeta.businessName} quoteHref={demo.quoteHref} sector={demo.pageMeta.sector} />
    </main>
  );
}
