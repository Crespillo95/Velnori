"use client";

import type { CSSProperties, ReactNode } from "react";
import { useActionState, useEffect, useRef } from "react";
import Image from "next/image";
import Link from "next/link";
import { motion, useReducedMotion, useScroll, useTransform } from "framer-motion";
import { ArrowLeft, ArrowUpRight, Check, Mail, MapPin, Phone, ShieldCheck } from "lucide-react";
import { useFormStatus } from "react-dom";

import { CatalogDemoBridge } from "@/components/demo/catalog-demo-bridge";
import { FormRuntimeMetadataFields } from "@/components/marketing/form-runtime-metadata-fields";
import { Reveal, RevealCta, RevealText } from "@/components/motion/reveal";
import { AnimatedGrid } from "@/components/motion/stagger";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { submitLawyerDemoLeadAction } from "@/lib/actions/forms";
import { idleActionState } from "@/lib/actions/shared";
import type { LawyerDemoDefinition } from "@/lib/demo/lawyer-demo";
import { premiumLawyerDemo } from "@/lib/demo/lawyer-demo";
import { legalRoutes } from "@/lib/legal/config";
import {
  getSimilarRequestHrefFromQuoteHref,
  shouldUseDocumentNavigationHref
} from "@/lib/marketing/similar-request";
import { cn } from "@/lib/utils";

type LawyerDemoPageProps = {
  demo?: LawyerDemoDefinition;
};

const containerClass = "mx-auto w-full max-w-[1560px] px-4 sm:px-6 lg:px-8";
const sectionClass = "relative scroll-mt-28 py-20 sm:py-24 lg:py-32";
const displayFontClass = "[font-family:var(--law-font-display)]";
const bodyFontClass = "[font-family:var(--law-font-body)]";
const panelClass =
  "rounded-[32px] border border-[color:var(--law-line)] bg-[linear-gradient(180deg,var(--law-panel),rgba(10,12,16,0.96))] shadow-[0_34px_120px_rgba(0,0,0,0.42)] backdrop-blur-2xl";
const softPanelClass =
  "rounded-[28px] border border-[color:var(--law-line)] bg-[linear-gradient(180deg,var(--law-panel-soft),rgba(12,15,20,0.84))] backdrop-blur-2xl";
const pillClass =
  "inline-flex items-center gap-2 rounded-full border border-[color:var(--law-line)] bg-white/[0.04] px-4 py-2 text-[10px] font-medium uppercase tracking-[0.3em] text-[color:var(--law-muted)] backdrop-blur-xl";

function getThemeStyle(demo: LawyerDemoDefinition): CSSProperties {
  const palette = demo.palette;

  return {
    ["--law-bg" as string]: palette.bg,
    ["--law-bg-soft" as string]: palette.bgSoft,
    ["--law-bg-elevated" as string]: palette.bgElevated,
    ["--law-panel" as string]: palette.panel,
    ["--law-panel-soft" as string]: palette.panelSoft,
    ["--law-line" as string]: palette.line,
    ["--law-line-strong" as string]: palette.lineStrong,
    ["--law-ink" as string]: palette.ink,
    ["--law-muted" as string]: palette.muted,
    ["--law-accent" as string]: palette.accent,
    ["--law-accent-strong" as string]: palette.accentStrong,
    ["--law-accent-soft" as string]: palette.accentSoft,
    ["--law-accent-glow" as string]: palette.accentGlow,
    ["--law-cta-ink" as string]: palette.ctaInk,
    ["--law-font-display" as string]: "\"Iowan Old Style\", \"Palatino Linotype\", \"Book Antiqua\", Georgia, serif",
    ["--law-font-body" as string]: "\"Avenir Next\", \"Plus Jakarta Sans\", \"Segoe UI\", sans-serif"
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
  variant?: "primary" | "secondary" | "ghost";
  className?: string;
}) {
  const isPrimary = variant === "primary";
  const classNames =
    variant === "primary"
      ? "text-[color:var(--law-cta-ink)] shadow-[0_22px_60px_var(--law-accent-glow)]"
      : variant === "secondary"
        ? "border border-[color:var(--law-line)] bg-white/[0.05] text-[color:var(--law-ink)] hover:bg-white/[0.08]"
        : "border border-transparent bg-transparent text-[color:var(--law-muted)] hover:bg-white/[0.06] hover:text-[color:var(--law-ink)]";

  const classes = cn(
    "inline-flex min-h-12 items-center justify-center gap-2 rounded-full px-6 text-sm font-medium tracking-[0.04em] transition duration-300 hover:-translate-y-0.5",
    classNames,
    className
  );
  const style = isPrimary
    ? {
        background: "linear-gradient(135deg, var(--law-accent), var(--law-accent-strong))"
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
          <ShieldCheck className="h-3.5 w-3.5 text-[color:var(--law-accent)]" />
          {eyebrow}
        </span>
      </Reveal>
      <RevealText
        as="h2"
        className={cn(
          displayFontClass,
          "text-[clamp(2.8rem,5vw,5.25rem)] leading-[0.9] tracking-[-0.055em] text-[color:var(--law-ink)]",
          align === "center" ? "mx-auto max-w-[12ch]" : "max-w-[12ch]"
        )}
      >
        {title}
      </RevealText>
      <Reveal as="p" className="text-base leading-8 text-[color:var(--law-muted)] sm:text-lg" delay={0.08} preset="text">
        {body}
      </Reveal>
    </div>
  );
}

function StatCard({ label, value }: { label: string; value: string }) {
  return (
    <Surface className="px-5 py-5 sm:px-6">
      <p className="text-[10px] uppercase tracking-[0.28em] text-[color:var(--law-muted)]">{label}</p>
      <p className={cn(displayFontClass, "mt-3 text-[2rem] leading-[0.92] tracking-[-0.05em] text-[color:var(--law-ink)]")}>
        {value}
      </p>
    </Surface>
  );
}

function PracticeAreaCard({
  item
}: {
  item: LawyerDemoDefinition["practiceAreas"]["items"][number];
}) {
  return (
    <motion.article className={cn(softPanelClass, "h-full p-6 sm:p-7")} transition={{ duration: 0.3 }} whileHover={{ y: -6 }}>
      <div className="flex items-start justify-between gap-4">
        <span className="text-[10px] uppercase tracking-[0.3em] text-[color:var(--law-accent)]">{item.label}</span>
        <span className="rounded-full border border-[color:var(--law-line)] bg-white/[0.04] px-3 py-1 text-[10px] uppercase tracking-[0.26em] text-[color:var(--law-muted)]">
          {item.note}
        </span>
      </div>
      <h3 className={cn(displayFontClass, "mt-8 text-[2rem] leading-[0.96] tracking-[-0.045em] text-[color:var(--law-ink)]")}>
        {item.title}
      </h3>
      <p className="mt-4 text-sm leading-7 text-[color:var(--law-muted)] sm:text-[15px]">{item.body}</p>
    </motion.article>
  );
}

function PillarCard({
  item
}: {
  item: LawyerDemoDefinition["approach"]["pillars"][number];
}) {
  return (
    <Surface className="p-5 sm:p-6">
      <h3 className="text-lg font-medium text-[color:var(--law-ink)]">{item.title}</h3>
      <p className="mt-3 text-sm leading-7 text-[color:var(--law-muted)]">{item.body}</p>
    </Surface>
  );
}

function HighlightCard({
  item
}: {
  item: LawyerDemoDefinition["highlights"]["items"][number];
}) {
  return (
    <motion.article className={cn(panelClass, "h-full p-6 sm:p-7")} transition={{ duration: 0.35 }} whileHover={{ y: -6 }}>
      <div className="flex flex-wrap items-center justify-between gap-3">
        <span className="rounded-full bg-[color:var(--law-accent-soft)] px-3 py-1 text-[10px] uppercase tracking-[0.28em] text-[color:var(--law-accent)]">
          {item.label}
        </span>
        <span className="text-[10px] uppercase tracking-[0.28em] text-[color:var(--law-muted)]">Representative matter</span>
      </div>
      <h3 className={cn(displayFontClass, "mt-8 text-[2.2rem] leading-[0.95] tracking-[-0.05em] text-[color:var(--law-ink)]")}>
        {item.title}
      </h3>
      <p className="mt-4 text-sm leading-7 text-[color:var(--law-muted)] sm:text-[15px]">{item.body}</p>
      <div className="mt-8 rounded-[22px] border border-[color:var(--law-line)] bg-white/[0.04] p-4">
        <p className="text-[10px] uppercase tracking-[0.28em] text-[color:var(--law-accent)]">How it is framed</p>
        <p className="mt-3 text-sm leading-7 text-[color:var(--law-ink)]">{item.outcome}</p>
      </div>
    </motion.article>
  );
}

function PartnerCard({
  item
}: {
  item: LawyerDemoDefinition["team"]["partners"][number];
}) {
  return (
    <motion.article className={cn(softPanelClass, "h-full p-6 sm:p-7")} transition={{ duration: 0.35 }} whileHover={{ y: -6 }}>
      <div className="flex items-center gap-4">
        <div className="flex h-16 w-16 items-center justify-center rounded-full border border-[color:var(--law-line-strong)] bg-[radial-gradient(circle_at_50%_0%,rgba(255,255,255,0.12),transparent_64%),linear-gradient(180deg,rgba(255,255,255,0.06),rgba(255,255,255,0.02))]">
          <span className={cn(displayFontClass, "text-[1.45rem] tracking-[0.08em] text-[color:var(--law-accent-strong)]")}>{item.initials}</span>
        </div>
        <div>
          <h3 className={cn(displayFontClass, "text-[1.7rem] leading-none tracking-[-0.04em] text-[color:var(--law-ink)]")}>
            {item.name}
          </h3>
          <p className="mt-2 text-sm text-[color:var(--law-muted)]">{item.role}</p>
        </div>
      </div>
      <p className="mt-6 text-sm leading-7 text-[color:var(--law-muted)]">{item.body}</p>
      <div className="mt-6 flex flex-wrap gap-2">
        {item.specialties.map((specialty) => (
          <span
            className="rounded-full border border-[color:var(--law-line)] bg-white/[0.04] px-3 py-1.5 text-[11px] uppercase tracking-[0.22em] text-[color:var(--law-muted)]"
            key={specialty}
          >
            {specialty}
          </span>
        ))}
      </div>
    </motion.article>
  );
}

function TestimonialCard({
  item
}: {
  item: LawyerDemoDefinition["testimonials"]["items"][number];
}) {
  return (
    <motion.article className={cn(softPanelClass, "h-full p-6 sm:p-7")} transition={{ duration: 0.3 }} whileHover={{ y: -4 }}>
      <p className={cn(displayFontClass, "text-[1.95rem] leading-[1.06] tracking-[-0.04em] text-[color:var(--law-ink)]")}>
        “{item.quote}”
      </p>
      <div className="mt-8 border-t border-[color:var(--law-line)] pt-5">
        <p className="text-sm font-medium text-[color:var(--law-ink)]">{item.author}</p>
        <p className="mt-1 text-sm text-[color:var(--law-muted)]">{item.role}</p>
      </div>
    </motion.article>
  );
}

function LawyerDemoSubmitButton() {
  const { pending } = useFormStatus();

  return (
    <button
      className="inline-flex min-h-12 items-center justify-center gap-2 rounded-full px-6 text-sm font-medium tracking-[0.04em] text-[color:var(--law-cta-ink)] shadow-[0_22px_60px_var(--law-accent-glow)] transition duration-300 hover:-translate-y-0.5 disabled:cursor-not-allowed disabled:opacity-70"
      disabled={pending}
      style={{
        background: "linear-gradient(135deg, var(--law-accent), var(--law-accent-strong))"
      }}
      type="submit"
    >
      {pending ? "Enviando..." : "Continue to private briefing"}
      {!pending ? <ArrowUpRight className="h-4 w-4" /> : null}
    </button>
  );
}

export function LawyerDemoPage({ demo = premiumLawyerDemo }: LawyerDemoPageProps) {
  const reduceMotion = useReducedMotion();
  const heroRef = useRef<HTMLElement | null>(null);
  const draftRef = useRef<{
    company: string;
    email: string;
    name: string;
    objectives: string;
  } | null>(null);
  const [state, formAction] = useActionState(submitLawyerDemoLeadAction, idleActionState);
  const { scrollYProgress } = useScroll({
    target: heroRef,
    offset: ["start start", "end start"]
  });
  const heroImageY = useTransform(scrollYProgress, [0, 1], reduceMotion ? [0, 0] : [0, 28]);
  const heroGlowY = useTransform(scrollYProgress, [0, 1], reduceMotion ? [0, 0] : [0, -40]);
  const fieldErrors = state.fieldErrors ?? {};

  useEffect(() => {
    if (state.status !== "success" || !draftRef.current) {
      return;
    }

    try {
      window.sessionStorage.setItem(
        "velnori:lawyer-intake-draft",
        JSON.stringify({
          budgetRange: "A definir tras revisión inicial",
          company: draftRef.current.company,
          email: draftRef.current.email,
          name: draftRef.current.name,
          objectives: draftRef.current.objectives,
          projectType: "Asunto legal premium / despacho"
        })
      );
    } catch (error) {
      console.error("Unable to persist lawyer intake draft in session storage.", error);
    }

    window.location.assign(demo.quoteHref);
  }, [demo.quoteHref, state.status]);

  return (
    <main
      className={cn(
        bodyFontClass,
        "min-h-screen overflow-x-hidden bg-[color:var(--law-bg)] text-[color:var(--law-ink)] [scroll-behavior:smooth]",
        "bg-[radial-gradient(circle_at_top,rgba(198,167,126,0.14),transparent_24%),radial-gradient(circle_at_88%_12%,rgba(122,138,168,0.16),transparent_18%),linear-gradient(180deg,var(--law-bg),var(--law-bg-soft)_38%,var(--law-bg)_100%)]"
      )}
      style={getThemeStyle(demo)}
    >
      <div className="pointer-events-none fixed inset-x-0 top-0 z-40 px-4 pt-4 sm:px-6 lg:px-8">
        <div className="pointer-events-auto mx-auto flex max-w-[1560px] items-center justify-between gap-4 rounded-full border border-[color:var(--law-line)] bg-[rgba(10,12,16,0.64)] px-3 py-2.5 backdrop-blur-2xl sm:px-4">
          <Link
            className="inline-flex items-center gap-2 rounded-full px-3 py-2 text-[11px] uppercase tracking-[0.24em] text-[color:var(--law-ink)] transition hover:bg-white/[0.06]"
            href={demo.backHref}
          >
            <ArrowLeft className="h-3.5 w-3.5" />
            Volver al catalogo
          </Link>

          <nav className="hidden items-center gap-1 lg:flex">
            {demo.navigation.map((item) => (
              <Link
                className="rounded-full px-4 py-2 text-[11px] uppercase tracking-[0.24em] text-[color:var(--law-muted)] transition hover:bg-white/[0.05] hover:text-[color:var(--law-ink)]"
                href={item.href}
                key={item.href}
              >
                {item.label}
              </Link>
            ))}
          </nav>

          <DemoButton
            className="min-h-10 px-4 text-[11px] uppercase tracking-[0.24em]"
            href={getSimilarRequestHrefFromQuoteHref(demo.quoteHref)}
            variant="secondary"
          >
            Pedir algo similar
            <ArrowUpRight className="h-3.5 w-3.5" />
          </DemoButton>
        </div>
      </div>

      <section className="relative overflow-hidden pb-20 pt-28 sm:pb-24 sm:pt-32 lg:pb-28" id="top" ref={heroRef}>
        <motion.div
          className="pointer-events-none absolute inset-x-0 top-0 h-[42rem] bg-[radial-gradient(circle_at_18%_18%,rgba(198,167,126,0.16),transparent_28%),radial-gradient(circle_at_86%_12%,rgba(122,138,168,0.2),transparent_22%)]"
          style={{ y: heroGlowY }}
        />
        <div className={containerClass}>
          <div className="grid gap-10 lg:grid-cols-[minmax(0,0.95fr)_minmax(0,1.05fr)] lg:items-center lg:gap-12 xl:gap-16">
            <div className="relative z-10 space-y-8">
              <Reveal preset="metric">
                <span className={pillClass}>
                  <ShieldCheck className="h-3.5 w-3.5 text-[color:var(--law-accent)]" />
                  {demo.hero.eyebrow}
                </span>
              </Reveal>

              <div className="space-y-6">
                <RevealText
                  as="h1"
                  className={cn(
                    displayFontClass,
                    "max-w-[11ch] text-[clamp(3.6rem,7vw,7rem)] leading-[0.88] tracking-[-0.065em] text-[color:var(--law-ink)]"
                  )}
                >
                  {demo.hero.title}
                </RevealText>
                <Reveal as="p" className="max-w-[44rem] text-lg leading-8 text-[color:var(--law-ink)] sm:text-[1.2rem]" delay={0.08} preset="text">
                  {demo.hero.statement}
                </Reveal>
                <Reveal as="p" className="max-w-[42rem] text-base leading-8 text-[color:var(--law-muted)]" delay={0.12} preset="text">
                  {demo.hero.description}
                </Reveal>
              </div>

              <RevealCta className="flex flex-wrap gap-3" delay={0.16}>
                <DemoButton href="#consultation">
                  {demo.pageMeta.primaryCta}
                  <ArrowUpRight className="h-4 w-4" />
                </DemoButton>
                <DemoButton href="#practice-areas" variant="secondary">
                  {demo.pageMeta.secondaryCta}
                </DemoButton>
              </RevealCta>

              <Reveal className="flex flex-wrap gap-2" delay={0.2} preset="card">
                {demo.hero.badges.map((badge) => (
                  <span
                    className="rounded-full border border-[color:var(--law-line)] bg-white/[0.04] px-3.5 py-2 text-[10px] uppercase tracking-[0.28em] text-[color:var(--law-muted)]"
                    key={badge}
                  >
                    {badge}
                  </span>
                ))}
              </Reveal>

              <Reveal className="grid gap-3 md:grid-cols-3" delay={0.24} preset="card">
                {demo.hero.stats.map((item) => (
                  <StatCard key={item.label} label={item.label} value={item.value} />
                ))}
              </Reveal>
            </div>

            <Reveal className="relative" delay={0.12} preset="image">
              <motion.div className={cn(panelClass, "relative overflow-hidden p-4 sm:p-5")} style={{ y: heroImageY }}>
                <div className="relative overflow-hidden rounded-[28px]">
                  <div className="relative aspect-[0.96/1.1] sm:aspect-[1.05/1]">
                    <Image
                      alt={demo.pageMeta.businessName}
                      className="object-cover"
                      fill
                      priority
                      sizes="(max-width: 1024px) 100vw, 48vw"
                      src={demo.hero.image}
                    />
                    <div className="absolute inset-0 bg-[linear-gradient(180deg,rgba(7,9,12,0.12),rgba(7,9,12,0.44)_48%,rgba(6,8,11,0.9)_100%)]" />
                    <div className="absolute inset-x-0 top-0 h-32 bg-[linear-gradient(180deg,rgba(7,9,12,0.48),transparent)]" />
                  </div>
                </div>

                <div className="pointer-events-none absolute inset-x-6 top-6 flex flex-wrap items-center justify-between gap-3">
                  <span className="rounded-full border border-white/12 bg-[rgba(10,12,16,0.48)] px-3.5 py-2 text-[10px] uppercase tracking-[0.28em] text-white/74 backdrop-blur-xl">
                    {demo.pageMeta.businessName}
                  </span>
                  <span className="rounded-full border border-white/12 bg-[rgba(10,12,16,0.48)] px-3.5 py-2 text-[10px] uppercase tracking-[0.28em] text-white/74 backdrop-blur-xl">
                    {demo.pageMeta.styleVariant}
                  </span>
                </div>

                <div className="absolute inset-x-6 bottom-6 grid gap-3">
                  {demo.hero.spotlight.map((item, index) => (
                    <motion.div
                      className="rounded-[24px] border border-white/12 bg-[rgba(11,14,19,0.58)] p-5 backdrop-blur-xl"
                      key={item.title}
                      transition={{ duration: 0.3 }}
                      whileHover={{ y: -4 }}
                    >
                      <div className="flex items-start justify-between gap-4">
                        <div>
                          <p className="text-[10px] uppercase tracking-[0.28em] text-[color:var(--law-accent-strong)]">{item.label}</p>
                          <h3 className="mt-3 max-w-[22rem] text-lg leading-7 text-white">{item.title}</h3>
                        </div>
                        <span className="text-[10px] uppercase tracking-[0.28em] text-white/42">0{index + 1}</span>
                      </div>
                      <p className="mt-3 max-w-[30rem] text-sm leading-7 text-white/72">{item.body}</p>
                    </motion.div>
                  ))}
                </div>
              </motion.div>
            </Reveal>
          </div>
        </div>
      </section>

      <section className={sectionClass} id="practice-areas">
        <div className={containerClass}>
          <SectionIntro
            align="center"
            body={demo.practiceAreas.body}
            eyebrow={demo.practiceAreas.eyebrow}
            title={demo.practiceAreas.heading}
          />

          <AnimatedGrid className="mt-12 grid gap-5 md:grid-cols-2 xl:grid-cols-3" delay={0.08} preset="card" stagger={0.06}>
            {demo.practiceAreas.items.map((item) => (
              <PracticeAreaCard item={item} key={item.title} />
            ))}
          </AnimatedGrid>
        </div>
      </section>

      <section className={sectionClass} id="approach">
        <div className={containerClass}>
          <div className="grid gap-8 xl:grid-cols-[minmax(0,0.95fr)_minmax(0,1.05fr)] xl:items-start xl:gap-12">
            <div className="space-y-8">
              <SectionIntro body={demo.approach.body} eyebrow={demo.approach.eyebrow} title={demo.approach.heading} />
              <AnimatedGrid className="grid gap-4 sm:grid-cols-2" delay={0.08} preset="card">
                {demo.approach.pillars.map((item) => (
                  <PillarCard item={item} key={item.title} />
                ))}
              </AnimatedGrid>
            </div>

            <Reveal className={cn(panelClass, "overflow-hidden p-0")} delay={0.12} preset="image">
              <div className="relative aspect-[16/10]">
                <Image
                  alt="Aureline Counsel office atmosphere"
                  className="object-cover"
                  fill
                  sizes="(max-width: 1280px) 100vw, 48vw"
                  src={demo.approach.image}
                />
                <div className="absolute inset-0 bg-[linear-gradient(180deg,rgba(6,8,10,0.08),rgba(6,8,10,0.4)_46%,rgba(6,8,10,0.86)_100%)]" />
              </div>
              <div className="space-y-6 p-6 sm:p-8">
                <div>
                  <p className="text-[10px] uppercase tracking-[0.3em] text-[color:var(--law-accent)]">How the experience reads</p>
                  <h3 className={cn(displayFontClass, "mt-4 text-[2.5rem] leading-[0.94] tracking-[-0.05em] text-[color:var(--law-ink)]")}>
                    Quiet authority, structured like an editorial private-client brief.
                  </h3>
                </div>
                <div className="grid gap-4">
                  {demo.approach.process.map((item, index) => (
                    <div className="rounded-[24px] border border-[color:var(--law-line)] bg-white/[0.03] p-5" key={item.title}>
                      <div className="flex items-start gap-4">
                        <span className="pt-0.5 text-[10px] uppercase tracking-[0.3em] text-[color:var(--law-accent)]">0{index + 1}</span>
                        <div>
                          <h4 className="text-lg text-[color:var(--law-ink)]">{item.title}</h4>
                          <p className="mt-2 text-sm leading-7 text-[color:var(--law-muted)]">{item.body}</p>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      <section className={sectionClass} id="experience">
        <div className={containerClass}>
          <div className="flex flex-col gap-8 lg:flex-row lg:items-end lg:justify-between">
            <SectionIntro body={demo.highlights.body} eyebrow={demo.highlights.eyebrow} title={demo.highlights.heading} />
            <Reveal className="max-w-lg rounded-[24px] border border-[color:var(--law-line)] bg-white/[0.04] px-5 py-4 text-sm leading-7 text-[color:var(--law-muted)]" delay={0.08} preset="card">
              {demo.highlights.disclaimer}
            </Reveal>
          </div>

          <AnimatedGrid className="mt-12 grid gap-5 xl:grid-cols-3" delay={0.1} preset="card">
            {demo.highlights.items.map((item) => (
              <HighlightCard item={item} key={item.title} />
            ))}
          </AnimatedGrid>
        </div>
      </section>

      <section className={sectionClass} id="team">
        <div className={containerClass}>
          <SectionIntro align="center" body={demo.team.body} eyebrow={demo.team.eyebrow} title={demo.team.heading} />

          <AnimatedGrid className="mt-12 grid gap-5 xl:grid-cols-3" delay={0.08} preset="card">
            {demo.team.partners.map((item) => (
              <PartnerCard item={item} key={item.name} />
            ))}
          </AnimatedGrid>
        </div>
      </section>

      <section className={sectionClass}>
        <div className={containerClass}>
          <div className="grid gap-8 xl:grid-cols-[minmax(0,0.92fr)_minmax(0,1.08fr)] xl:items-start xl:gap-12">
            <div className="space-y-8">
              <SectionIntro body={demo.testimonials.body} eyebrow={demo.testimonials.eyebrow} title={demo.testimonials.heading} />
              <Reveal className={cn(panelClass, "p-6 sm:p-7")} delay={0.08} preset="card">
                <p className="text-[10px] uppercase tracking-[0.3em] text-[color:var(--law-accent)]">Trust markers</p>
                <div className="mt-5 flex flex-wrap gap-2">
                  {demo.testimonials.trustMarks.map((item) => (
                    <span
                      className="rounded-full border border-[color:var(--law-line)] bg-white/[0.04] px-3 py-1.5 text-[11px] uppercase tracking-[0.22em] text-[color:var(--law-muted)]"
                      key={item}
                    >
                      {item}
                    </span>
                  ))}
                </div>
              </Reveal>
            </div>

            <AnimatedGrid className="grid gap-5 lg:grid-cols-3" delay={0.12} preset="card">
              {demo.testimonials.items.map((item) => (
                <TestimonialCard item={item} key={`${item.author}-${item.role}`} />
              ))}
            </AnimatedGrid>
          </div>
        </div>
      </section>

      <section className={sectionClass} id="consultation">
        <div className={containerClass}>
          <div className="grid gap-8 xl:grid-cols-[minmax(0,0.95fr)_minmax(0,1.05fr)] xl:items-start xl:gap-12">
            <div className="space-y-8">
              <SectionIntro body={demo.consultation.body} eyebrow={demo.consultation.eyebrow} title={demo.consultation.heading} />
              <Reveal className={cn(panelClass, "p-6 sm:p-8")} delay={0.08} preset="card">
                <div className="grid gap-4 sm:grid-cols-2">
                  {demo.consultation.bullets.map((item) => (
                    <div className="flex gap-3 rounded-[22px] border border-[color:var(--law-line)] bg-white/[0.03] p-4" key={item}>
                      <Check className="mt-0.5 h-4 w-4 shrink-0 text-[color:var(--law-accent)]" />
                      <p className="text-sm leading-7 text-[color:var(--law-muted)]">{item}</p>
                    </div>
                  ))}
                </div>
                <p className="mt-6 text-sm leading-7 text-[color:var(--law-muted)]">{demo.consultation.note}</p>
              </Reveal>
            </div>

            <Reveal className={cn(panelClass, "p-6 sm:p-8")} delay={0.12} preset="card">
              <div className="grid gap-8 lg:grid-cols-[minmax(0,0.95fr)_minmax(0,0.8fr)]">
                <form
                  action={formAction}
                  className="grid gap-4"
                  onSubmitCapture={(event) => {
                    const formData = new FormData(event.currentTarget);
                    draftRef.current = {
                      company: String(formData.get("company") ?? ""),
                      email: String(formData.get("email") ?? ""),
                      name: String(formData.get("name") ?? ""),
                      objectives: String(formData.get("brief") ?? "")
                    };
                  }}
                >
                  <FormRuntimeMetadataFields source="demo-lawyer-consultation" />
                  <input autoComplete="off" className="hidden" name="website" tabIndex={-1} type="text" />
                  <div className="grid gap-4 sm:grid-cols-2">
                    <label className="grid gap-2 text-sm text-[color:var(--law-muted)]">
                      Name
                      <Input
                        className="min-h-12 rounded-[18px] border-[color:var(--law-line)] bg-white/[0.04] text-[color:var(--law-ink)] placeholder:text-[color:var(--law-muted)] focus-visible:ring-[color:var(--law-accent)]"
                        name="name"
                        placeholder="Your name"
                        required
                        type="text"
                      />
                      {fieldErrors.name?.[0] ? (
                        <span className="text-sm text-[#f3b4b4]">{fieldErrors.name[0]}</span>
                      ) : null}
                    </label>
                    <label className="grid gap-2 text-sm text-[color:var(--law-muted)]">
                      Work email
                      <Input
                        className="min-h-12 rounded-[18px] border-[color:var(--law-line)] bg-white/[0.04] text-[color:var(--law-ink)] placeholder:text-[color:var(--law-muted)] focus-visible:ring-[color:var(--law-accent)]"
                        name="email"
                        placeholder="name@company.com"
                        required
                        type="email"
                      />
                      {fieldErrors.email?.[0] ? (
                        <span className="text-sm text-[#f3b4b4]">{fieldErrors.email[0]}</span>
                      ) : null}
                    </label>
                  </div>
                  <label className="grid gap-2 text-sm text-[color:var(--law-muted)]">
                    Company / family office
                    <Input
                      className="min-h-12 rounded-[18px] border-[color:var(--law-line)] bg-white/[0.04] text-[color:var(--law-ink)] placeholder:text-[color:var(--law-muted)] focus-visible:ring-[color:var(--law-accent)]"
                      name="company"
                      placeholder="Optional"
                      type="text"
                    />
                    {fieldErrors.company?.[0] ? (
                      <span className="text-sm text-[#f3b4b4]">{fieldErrors.company[0]}</span>
                    ) : null}
                  </label>
                  <label className="grid gap-2 text-sm text-[color:var(--law-muted)]">
                    Matter summary
                    <Textarea
                      className="min-h-[11rem] rounded-[22px] border-[color:var(--law-line)] bg-white/[0.04] text-[color:var(--law-ink)] placeholder:text-[color:var(--law-muted)] focus-visible:ring-[color:var(--law-accent)]"
                      name="brief"
                      placeholder="Briefly describe the matter, timing, and any immediate priorities."
                      required
                    />
                    {fieldErrors.brief?.[0] ? (
                      <span className="text-sm text-[#f3b4b4]">{fieldErrors.brief[0]}</span>
                    ) : null}
                  </label>
                  <div className="rounded-[22px] border border-[color:var(--law-line)] bg-white/[0.04] px-4 py-4 text-sm leading-7 text-[color:var(--law-muted)]">
                    <label className="flex items-start gap-3" htmlFor="lawyer-privacy-consent">
                      <input
                        aria-invalid={Boolean(fieldErrors.privacyConsent?.[0])}
                        className="consent-checkbox mt-1"
                        id="lawyer-privacy-consent"
                        name="privacyConsent"
                        required
                        type="checkbox"
                        value="accepted"
                      />
                      <span>
                        He leído y acepto la{" "}
                        <Link
                          className="text-[color:var(--law-accent)] underline underline-offset-4"
                          href={legalRoutes.privacy}
                          rel="noopener noreferrer"
                          target="_blank"
                        >
                          Política de Privacidad
                        </Link>
                        .
                      </span>
                    </label>
                    <p className="mt-2 text-xs leading-6 text-[color:var(--law-muted)]">
                      Necesario para tratar el resumen enviado y responderte con el siguiente paso.
                    </p>
                    {fieldErrors.privacyConsent?.[0] ? (
                      <span className="mt-2 block text-sm text-[#f3b4b4]">
                        {fieldErrors.privacyConsent[0]}
                      </span>
                    ) : null}
                  </div>
                  <LawyerDemoSubmitButton />
                  {state.status === "error" && state.message ? (
                    <p className="rounded-[18px] border border-[#b45d5d]/35 bg-[#3f151a]/40 px-4 py-3 text-sm leading-7 text-[#f3dede]">
                      {state.message}
                    </p>
                  ) : null}
                  {state.status === "success" ? (
                    <p className="rounded-[18px] border border-[color:var(--law-accent)]/25 bg-[color:var(--law-accent-soft)]/20 px-4 py-3 text-sm leading-7 text-[color:var(--law-ink)]">
                      {state.message}
                    </p>
                  ) : null}
                  <p className="text-sm leading-7 text-[color:var(--law-muted)]">
                    This handoff keeps your summary inside this browser session and never places
                    names, email or matter notes in the address bar.
                  </p>
                </form>

                <div className="space-y-4">
                  {demo.consultation.details.map((item) => {
                    const Icon = item.label === "Email" ? Mail : item.label === "Phone" ? Phone : MapPin;

                    return (
                      <Surface className="p-5" key={item.label}>
                        <div className="flex gap-3">
                          <Icon className="mt-0.5 h-4 w-4 shrink-0 text-[color:var(--law-accent)]" />
                          <div>
                            <p className="text-[10px] uppercase tracking-[0.28em] text-[color:var(--law-muted)]">{item.label}</p>
                            {item.href ? (
                              <Link className="mt-3 block text-sm leading-7 text-[color:var(--law-ink)] hover:text-[color:var(--law-accent-strong)]" href={item.href}>
                                {item.value}
                              </Link>
                            ) : (
                              <p className="mt-3 text-sm leading-7 text-[color:var(--law-ink)]">{item.value}</p>
                            )}
                          </div>
                        </div>
                      </Surface>
                    );
                  })}
                </div>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      <footer className="border-t border-[color:var(--law-line)] py-8 sm:py-10">
        <div className={containerClass}>
          <div className="grid gap-8 lg:grid-cols-[minmax(0,0.95fr)_minmax(0,1.05fr)] lg:items-end">
            <div>
              <p className="text-[10px] uppercase tracking-[0.3em] text-[color:var(--law-accent)]">{demo.pageMeta.businessName}</p>
              <p className={cn(displayFontClass, "mt-4 max-w-[20ch] text-[2.2rem] leading-[0.96] tracking-[-0.05em] text-[color:var(--law-ink)]")}>
                {demo.footer.tagline}
              </p>
              <p className="mt-4 text-sm leading-7 text-[color:var(--law-muted)]">{demo.footer.address}</p>
            </div>

            <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-[1fr_auto]">
              <div className="flex flex-wrap gap-x-5 gap-y-3">
                {demo.footer.links.map((item) => (
                  <Link
                    className="text-sm text-[color:var(--law-muted)] transition hover:text-[color:var(--law-ink)]"
                    href={item.href}
                    key={item.href}
                  >
                    {item.label}
                  </Link>
                ))}
              </div>

              <div className="space-y-2 text-sm text-[color:var(--law-muted)] sm:text-right">
                <Link className="block transition hover:text-[color:var(--law-ink)]" href={`mailto:${demo.footer.email}`}>
                  {demo.footer.email}
                </Link>
                <Link className="block transition hover:text-[color:var(--law-ink)]" href={`tel:${demo.footer.phone.replace(/\s+/g, "")}`}>
                  {demo.footer.phone}
                </Link>
              </div>
            </div>
          </div>
        </div>
      </footer>
      <CatalogDemoBridge backHref={demo.backHref} businessName={demo.pageMeta.businessName} quoteHref={demo.quoteHref} sector={demo.pageMeta.sector} />
    </main>
  );
}
