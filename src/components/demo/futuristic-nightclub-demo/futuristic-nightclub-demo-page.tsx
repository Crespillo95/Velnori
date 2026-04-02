"use client";

import type { CSSProperties, ReactNode } from "react";
import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import {
  ArrowLeft,
  ArrowUpRight,
  Check,
  ChevronRight,
  Clock3,
  Gem,
  MapPin,
  Menu,
  Music4,
  ShieldCheck,
  Sparkles,
  Star,
  Ticket,
  Users,
  X
} from "lucide-react";

import { CatalogDemoBridge } from "@/components/demo/catalog-demo-bridge";
import { AnimatedGrid } from "@/components/motion/stagger";
import { Reveal, RevealCta, RevealImage, RevealText } from "@/components/motion/reveal";
import { futuristicNightclubDemo, type FuturisticNightclubDemoDefinition } from "@/lib/demo/futuristic-nightclub-demo";
import { getSimilarRequestHrefFromQuoteHref, shouldUseDocumentNavigationHref } from "@/lib/marketing/similar-request";
import { cn } from "@/lib/utils";
import { useLocale } from "@/components/i18n/locale-provider";
import { localizeDemoNode } from "@/lib/i18n/demo-translations";

type FuturisticNightclubDemoPageProps = {
  demo?: FuturisticNightclubDemoDefinition;
};

const containerClass = "mx-auto w-full max-w-[1600px] px-4 sm:px-6 lg:px-8";
const sectionClass = "relative py-16 sm:py-20 lg:py-28";
const displayFontClass = "[font-family:\"Orbitron\",\"Eurostile\",\"Avenir Next\",sans-serif]";
const bodyFontClass = "[font-family:\"Sora\",\"Avenir Next\",\"Segoe UI\",sans-serif]";
const panelClass =
  "rounded-[34px] border border-[color:var(--club-line)] bg-[color:var(--club-panel)] shadow-[0_32px_120px_rgba(2,4,12,0.46)] backdrop-blur-2xl";
const softPanelClass =
  "rounded-[28px] border border-[color:var(--club-line)] bg-[color:var(--club-panel-soft)] shadow-[0_24px_70px_rgba(2,4,12,0.28)] backdrop-blur-2xl";
const pillClass =
  "inline-flex items-center gap-2 rounded-full border border-[color:var(--club-line)] bg-white/[0.06] px-4 py-2 text-[10px] font-medium uppercase tracking-[0.3em] text-[color:var(--club-muted)]";

function getThemeStyle(demo: FuturisticNightclubDemoDefinition): CSSProperties {
  const palette = demo.palette;

  return {
    ["--club-bg" as string]: palette.bg,
    ["--club-bg-soft" as string]: palette.bgSoft,
    ["--club-panel" as string]: palette.panel,
    ["--club-panel-soft" as string]: palette.panelSoft,
    ["--club-line" as string]: palette.line,
    ["--club-line-strong" as string]: palette.lineStrong,
    ["--club-ink" as string]: palette.ink,
    ["--club-muted" as string]: palette.muted,
    ["--club-accent" as string]: palette.accent,
    ["--club-accent-strong" as string]: palette.accentStrong,
    ["--club-accent-soft" as string]: palette.accentSoft,
    ["--club-cyan" as string]: palette.cyan,
    ["--club-violet" as string]: palette.violet,
    ["--club-rose" as string]: palette.rose,
    ["--club-cta-ink" as string]: palette.ctaInk
  };
}

function ClubButton({
  href,
  children,
  className,
  variant = "primary",
  onClick
}: {
  href: string;
  children: ReactNode;
  className?: string;
  variant?: "primary" | "secondary" | "ghost";
  onClick?: () => void;
}) {
  const classes =
    variant === "primary"
      ? "border-transparent bg-[linear-gradient(135deg,var(--club-accent),var(--club-accent-strong))] text-[color:var(--club-cta-ink)] shadow-[0_18px_44px_rgba(106,247,255,0.18)] hover:-translate-y-0.5 hover:brightness-105"
      : variant === "secondary"
        ? "border border-[color:var(--club-line-strong)] bg-white/[0.07] text-[color:var(--club-ink)] hover:-translate-y-0.5 hover:bg-white/[0.1]"
        : "border border-transparent bg-transparent text-[color:var(--club-muted)] hover:bg-white/[0.06] hover:text-[color:var(--club-ink)]";

  const classNames = cn(
    "inline-flex min-h-12 items-center justify-center gap-2 rounded-full px-6 text-sm font-medium uppercase tracking-[0.18em] transition duration-300",
    classes,
    className
  );

  if (shouldUseDocumentNavigationHref(href)) {
    return (
      <a className={classNames} href={href} onClick={onClick}>
        {children}
      </a>
    );
  }

  return (
    <Link className={classNames} href={href} onClick={onClick}>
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
          <Sparkles className="h-3.5 w-3.5 text-[color:var(--club-accent)]" />
          {eyebrow}
        </span>
      </Reveal>
      <RevealText
        as="h2"
        className={cn(
          displayFontClass,
          "mt-5 text-[clamp(2.4rem,4.8vw,5.2rem)] leading-[0.9] tracking-[-0.055em] text-[color:var(--club-ink)]",
          align === "center" ? "mx-auto max-w-[12ch]" : "max-w-[12ch]"
        )}
      >
        {title}
      </RevealText>
      <Reveal as="p" className={cn(bodyFontClass, "mt-5 text-base leading-8 text-[color:var(--club-muted)] sm:text-lg")} delay={0.08} preset="text">
        {body}
      </Reveal>
    </div>
  );
}

function MarqueeStrip({ items }: { items: string[] }) {
  const reduceMotion = useReducedMotion();
  const repeated = [...items, ...items, ...items];

  return (
    <div className="overflow-hidden rounded-full border border-[color:var(--club-line)] bg-white/[0.04] py-3 shadow-[inset_0_1px_0_rgba(255,255,255,0.04)]">
      <motion.div
        animate={reduceMotion ? undefined : { x: ["0%", "-33.333%"] }}
        className="flex w-max min-w-full gap-3 pr-3"
        transition={{ duration: 28, ease: "linear", repeat: Infinity }}
      >
        {repeated.map((item, index) => (
          <span
            className="inline-flex items-center gap-3 rounded-full border border-[color:var(--club-line)] bg-white/[0.05] px-4 py-1.5 text-[11px] uppercase tracking-[0.24em] text-[color:var(--club-muted)]"
            key={`${item}-${index}`}
          >
            <span className="h-2 w-2 rounded-full bg-[linear-gradient(135deg,var(--club-accent),var(--club-accent-strong))]" />
            {item}
          </span>
        ))}
      </motion.div>
    </div>
  );
}

function TopBar({ demo }: { demo: FuturisticNightclubDemoDefinition }) {
  const [open, setOpen] = useState(false);

  return (
    <div className="sticky top-0 z-40 px-3 pt-3 sm:px-6 sm:pt-5 lg:px-8">
      <div className={containerClass}>
        <div className="overflow-hidden rounded-[30px] border border-[color:var(--club-line)] bg-[rgba(5,8,17,0.78)] shadow-[0_20px_60px_rgba(2,4,12,0.32)] backdrop-blur-2xl">
          <div className="flex items-center justify-between gap-3 px-3 py-3 sm:px-5">
            <div className="flex min-w-0 items-center gap-3">
              <Link
                className="inline-flex min-h-10 items-center gap-2 rounded-full px-3 text-sm text-[color:var(--club-muted)] transition duration-300 hover:bg-white/[0.06] hover:text-[color:var(--club-ink)]"
                href={demo.backHref}
              >
                <ArrowLeft className="h-4 w-4" />
                Volver
              </Link>
              <div className="min-w-0">
                <p className="truncate text-[11px] uppercase tracking-[0.28em] text-[color:var(--club-muted)]">Madrid / Hyperclub</p>
                <p className={cn(displayFontClass, "truncate text-sm text-[color:var(--club-ink)]")}>{demo.model.name}</p>
              </div>
            </div>

            <nav className="hidden items-center gap-1 lg:flex">
              {demo.navigation.map((item) => (
                <Link
                  className="rounded-full px-4 py-2 text-xs uppercase tracking-[0.22em] text-[color:var(--club-muted)] transition duration-300 hover:bg-white/[0.06] hover:text-[color:var(--club-ink)]"
                  href={item.href}
                  key={item.href}
                >
                  {item.label}
                </Link>
              ))}
            </nav>

            <div className="flex items-center gap-2">
              <ClubButton
                className="hidden min-h-10 px-4 text-xs sm:px-5 sm:text-sm lg:inline-flex"
                href={getSimilarRequestHrefFromQuoteHref(demo.quoteHref)}
                variant="ghost"
              >
                Contacto
              </ClubButton>
              <ClubButton
                className="hidden min-h-10 px-4 text-xs sm:px-5 sm:text-sm lg:inline-flex"
                href="#access"
                variant="secondary"
              >
                Guest list
              </ClubButton>
              <button
                aria-expanded={open}
                aria-label={open ? "Cerrar menú" : "Abrir menú"}
                className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-[color:var(--club-line)] bg-white/[0.04] text-[color:var(--club-ink)] transition duration-300 hover:bg-white/[0.08] lg:hidden"
                onClick={() => setOpen((value) => !value)}
                type="button"
              >
                {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
              </button>
            </div>
          </div>

          <AnimatePresence initial={false}>
            {open ? (
              <motion.div
                animate={{ height: "auto", opacity: 1 }}
                className="border-t border-[color:var(--club-line)] lg:hidden"
                exit={{ height: 0, opacity: 0 }}
                initial={{ height: 0, opacity: 0 }}
                transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
              >
                <div className="grid gap-2 px-3 py-4 sm:px-5">
                  {demo.navigation.map((item) => (
                    <Link
                      className="rounded-[18px] border border-transparent bg-white/[0.03] px-4 py-3 text-sm uppercase tracking-[0.2em] text-[color:var(--club-ink)] transition duration-300 hover:border-[color:var(--club-line-strong)]"
                      href={item.href}
                      key={item.href}
                      onClick={() => setOpen(false)}
                    >
                      {item.label}
                    </Link>
                  ))}
                  <ClubButton href="#access" onClick={() => setOpen(false)} variant="secondary">
                    Guest list
                  </ClubButton>
                  <ClubButton
                    href={getSimilarRequestHrefFromQuoteHref(demo.quoteHref)}
                    onClick={() => setOpen(false)}
                    variant="ghost"
                  >
                    Contacto
                  </ClubButton>
                </div>
              </motion.div>
            ) : null}
          </AnimatePresence>
        </div>
      </div>
    </div>
  );
}

function SignalCard({ item }: { item: FuturisticNightclubDemoDefinition["hero"]["signals"][number] }) {
  return (
    <div className={cn(softPanelClass, "px-4 py-4 sm:px-5")}>
      <p className="text-[10px] uppercase tracking-[0.28em] text-[color:var(--club-muted)]">{item.label}</p>
      <p className={cn(displayFontClass, "mt-3 text-[1.8rem] leading-[0.92] tracking-[-0.05em] text-[color:var(--club-ink)]")}>{item.value}</p>
    </div>
  );
}

function PulseCard({
  item,
  index
}: {
  item: FuturisticNightclubDemoDefinition["hero"]["pulseCards"][number];
  index: number;
}) {
  const reduceMotion = useReducedMotion();

  return (
    <motion.article
      animate={reduceMotion ? undefined : { y: [0, -8, 0] }}
      className={cn(softPanelClass, "h-full p-5 sm:p-6")}
      transition={{ duration: 7 + index, ease: "easeInOut", repeat: Infinity, delay: index * 0.45 }}
    >
      <p className="text-[10px] uppercase tracking-[0.28em] text-[color:var(--club-accent)]">{item.label}</p>
      <h3 className={cn(displayFontClass, "mt-3 text-[1.55rem] leading-[0.96] tracking-[-0.04em] text-[color:var(--club-ink)]")}>{item.title}</h3>
      <p className={cn(bodyFontClass, "mt-3 text-sm leading-7 text-[color:var(--club-muted)]")}>{item.body}</p>
    </motion.article>
  );
}

function EventCard({ item }: { item: FuturisticNightclubDemoDefinition["events"]["items"][number] }) {
  return (
    <article className={cn(panelClass, "h-full overflow-hidden")}>
      <div className="relative aspect-[1/1.08] overflow-hidden">
        <Image alt={item.title} className="object-cover" fill sizes="(min-width: 1024px) 30vw, 100vw" src={item.image} />
        <div className="absolute inset-0 bg-[linear-gradient(180deg,rgba(5,6,13,0.1),rgba(5,6,13,0.26)_45%,rgba(5,6,13,0.82)_100%)]" />
        <div className="absolute inset-x-5 top-5 flex items-center justify-between gap-3">
          <span className="rounded-full border border-white/16 bg-white/[0.09] px-3 py-1.5 text-[10px] uppercase tracking-[0.24em] text-white/84">
            {item.date}
          </span>
          <span className="rounded-full border border-white/16 bg-white/[0.09] px-3 py-1.5 text-[10px] uppercase tracking-[0.24em] text-white/72">
            {item.label}
          </span>
        </div>
      </div>
      <div className="space-y-4 p-5 sm:p-6">
        <div>
          <h3 className={cn(displayFontClass, "text-[2rem] leading-[0.96] tracking-[-0.04em] text-[color:var(--club-ink)]")}>{item.title}</h3>
          <p className={cn(bodyFontClass, "mt-3 text-sm leading-7 text-[color:var(--club-muted)]")}>{item.body}</p>
        </div>
        <div className="inline-flex items-center gap-2 rounded-full border border-[color:var(--club-line-strong)] bg-white/[0.05] px-3 py-1.5 text-[11px] uppercase tracking-[0.22em] text-[color:var(--club-accent)]">
          <Clock3 className="h-3.5 w-3.5" />
          {item.timing}
        </div>
        <div className="grid gap-2 border-t border-[color:var(--club-line)] pt-4">
          {item.highlights.map((highlight) => (
            <div className="flex items-start gap-3" key={highlight}>
              <span className="mt-1 inline-flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-[color:var(--club-accent-soft)] text-[color:var(--club-accent)]">
                <Check className="h-3.5 w-3.5" />
              </span>
              <p className="text-sm leading-7 text-[color:var(--club-muted)]">{highlight}</p>
            </div>
          ))}
        </div>
      </div>
    </article>
  );
}

function ResidentCard({ item }: { item: FuturisticNightclubDemoDefinition["residents"]["items"][number] }) {
  return (
    <article className={cn(softPanelClass, "h-full p-5 sm:p-6")}>
      <div className="flex items-start justify-between gap-4">
        <div>
          <p className="text-[10px] uppercase tracking-[0.28em] text-[color:var(--club-accent)]">{item.role}</p>
          <h3 className={cn(displayFontClass, "mt-3 text-[1.9rem] leading-[0.96] tracking-[-0.04em] text-[color:var(--club-ink)]")}>{item.stageName}</h3>
        </div>
        <div className="relative h-16 w-16 shrink-0 overflow-hidden rounded-full border border-[color:var(--club-line-strong)] bg-[linear-gradient(135deg,rgba(106,247,255,0.16),rgba(255,79,216,0.18))]">
          <div className="absolute inset-[18%] rounded-full border border-white/30" />
          <div className="absolute inset-[34%] rounded-full bg-[linear-gradient(135deg,var(--club-accent),var(--club-accent-strong))]" />
        </div>
      </div>
      <p className="mt-4 text-[11px] uppercase tracking-[0.24em] text-[color:var(--club-muted)]">{item.sonicProfile}</p>
      <p className={cn(bodyFontClass, "mt-4 text-sm leading-7 text-[color:var(--club-muted)]")}>{item.body}</p>
      <div className="mt-5 inline-flex items-center gap-2 rounded-full border border-[color:var(--club-line)] bg-white/[0.04] px-3 py-1.5 text-[11px] uppercase tracking-[0.22em] text-[color:var(--club-ink)]">
        <Music4 className="h-3.5 w-3.5 text-[color:var(--club-accent-strong)]" />
        {item.setTime}
      </div>
      <div className="mt-5 flex flex-wrap gap-2">
        {item.tags.map((tag) => (
          <span className="rounded-full border border-[color:var(--club-line)] bg-white/[0.04] px-3 py-1.5 text-[11px] uppercase tracking-[0.22em] text-[color:var(--club-muted)]" key={tag}>
            {tag}
          </span>
        ))}
      </div>
    </article>
  );
}

function VipTierCard({ item }: { item: FuturisticNightclubDemoDefinition["vip"]["tiers"][number] }) {
  return (
    <article className={cn(softPanelClass, "h-full p-5 sm:p-6")}>
      <p className="text-[10px] uppercase tracking-[0.28em] text-[color:var(--club-accent)]">{item.label}</p>
      <div className="mt-3 flex items-end justify-between gap-3">
        <h3 className={cn(displayFontClass, "text-[1.9rem] leading-[0.94] tracking-[-0.04em] text-[color:var(--club-ink)]")}>{item.title}</h3>
        <p className="text-sm uppercase tracking-[0.2em] text-[color:var(--club-ink)]">{item.price}</p>
      </div>
      <p className={cn(bodyFontClass, "mt-4 text-sm leading-7 text-[color:var(--club-muted)]")}>{item.body}</p>
      <div className="mt-5 grid gap-2">
        {item.perks.map((perk) => (
          <div className="flex items-start gap-3" key={perk}>
            <span className="mt-1 inline-flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-[color:var(--club-accent-soft)] text-[color:var(--club-accent)]">
              <Star className="h-3.5 w-3.5" />
            </span>
            <p className="text-sm leading-7 text-[color:var(--club-muted)]">{perk}</p>
          </div>
        ))}
      </div>
    </article>
  );
}

function GalleryCard({
  item,
  className
}: {
  item: FuturisticNightclubDemoDefinition["gallery"]["items"][number];
  className?: string;
}) {
  return (
    <article className={cn(panelClass, "relative overflow-hidden", className)}>
      <div className="relative h-full min-h-[18rem]">
        <Image alt={item.title} className="object-cover" fill sizes="(min-width: 1024px) 40vw, 100vw" src={item.image} />
        <div className="absolute inset-0 bg-[linear-gradient(180deg,rgba(5,6,13,0.08),rgba(5,6,13,0.24)_40%,rgba(5,6,13,0.82)_100%)]" />
        <div className="absolute inset-x-5 bottom-5 sm:inset-x-6 sm:bottom-6">
          <span className="inline-flex items-center rounded-full border border-white/16 bg-white/[0.09] px-3 py-1.5 text-[10px] uppercase tracking-[0.24em] text-white/78">
            {item.label}
          </span>
          <h3 className={cn(displayFontClass, "mt-4 max-w-[12ch] text-[clamp(2rem,3vw,3rem)] leading-[0.92] tracking-[-0.04em] text-white")}>{item.title}</h3>
          <p className="mt-3 max-w-[26rem] text-sm leading-7 text-white/72">{item.detail}</p>
          <p className="mt-4 text-[11px] uppercase tracking-[0.24em] text-[color:var(--club-accent)]">{item.tone}</p>
        </div>
      </div>
    </article>
  );
}

function PracticalCard({ item }: { item: FuturisticNightclubDemoDefinition["practical"]["cards"][number] }) {
  return (
    <article className={cn(softPanelClass, "h-full p-5 sm:p-6")}>
      <p className="text-[10px] uppercase tracking-[0.28em] text-[color:var(--club-accent)]">{item.label}</p>
      <h3 className={cn(displayFontClass, "mt-3 text-[1.8rem] leading-[0.96] tracking-[-0.04em] text-[color:var(--club-ink)]")}>{item.title}</h3>
      <p className={cn(bodyFontClass, "mt-4 text-sm leading-7 text-[color:var(--club-muted)]")}>{item.body}</p>
      <p className="mt-5 text-[11px] uppercase tracking-[0.22em] text-[color:var(--club-ink)]">{item.meta}</p>
    </article>
  );
}

export function FuturisticNightclubDemoPage({ demo = futuristicNightclubDemo }: FuturisticNightclubDemoPageProps) {
    const { locale: demoLocale } = useLocale();
return localizeDemoNode( (
    <main
      className={cn(bodyFontClass, "relative min-h-screen overflow-hidden bg-[color:var(--club-bg)] pb-24 text-[color:var(--club-ink)] sm:pb-0")}
      style={getThemeStyle(demo)}
    >
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_20%_12%,rgba(106,247,255,0.18),transparent_22%),radial-gradient(circle_at_82%_16%,rgba(255,79,216,0.18),transparent_20%),radial-gradient(circle_at_50%_0%,rgba(124,92,255,0.2),transparent_28%)]" />
      <div className="pointer-events-none absolute inset-0 opacity-20 [background-image:linear-gradient(to_right,rgba(255,255,255,0.04)_1px,transparent_1px),linear-gradient(to_bottom,rgba(255,255,255,0.03)_1px,transparent_1px)] [background-size:112px_112px]" />
      <div className="pointer-events-none absolute inset-x-0 top-[14rem] h-[28rem] bg-[radial-gradient(circle_at_center,rgba(106,247,255,0.1),transparent_60%)] blur-3xl" />

      <TopBar demo={demo} />

      <section className="relative overflow-hidden pb-14 pt-10 sm:pb-16 sm:pt-12 lg:pb-24 lg:pt-16">
        <div className={containerClass}>
          <div className="grid gap-10 lg:grid-cols-[0.92fr_1.08fr] lg:items-start lg:gap-8 xl:gap-12">
            <div className="space-y-8 lg:pt-8">
              <Reveal preset="metric">
                <span className={pillClass}>{demo.hero.eyebrow}</span>
              </Reveal>
              <RevealText
                as="h1"
                className={cn(displayFontClass, "max-w-[9.2ch] text-[clamp(3.2rem,7vw,7.4rem)] leading-[0.84] tracking-[-0.07em] text-[color:var(--club-ink)]")}
                delay={0.04}
              >
                {demo.hero.title}
              </RevealText>
              <Reveal as="p" className="max-w-[36rem] text-lg leading-8 text-[color:var(--club-ink)] opacity-88 sm:text-[1.12rem]" delay={0.08} preset="text">
                {demo.hero.statement}
              </Reveal>
              <Reveal as="p" className="max-w-[38rem] text-base leading-8 text-[color:var(--club-muted)]" delay={0.12} preset="text">
                {demo.hero.description}
              </Reveal>

              <Reveal className={cn(softPanelClass, "p-4 sm:p-5")} delay={0.16} preset="card">
                <div className="flex flex-wrap items-center gap-3">
                  <span className="inline-flex items-center gap-2 rounded-full border border-[color:var(--club-line-strong)] bg-white/[0.07] px-3 py-1.5 text-[11px] uppercase tracking-[0.22em] text-[color:var(--club-accent)]">
                    <MapPin className="h-3.5 w-3.5" />
                    {demo.hero.location}
                  </span>
                  <span className="inline-flex items-center gap-2 rounded-full border border-[color:var(--club-line)] bg-white/[0.05] px-3 py-1.5 text-[11px] uppercase tracking-[0.22em] text-[color:var(--club-muted)]">
                    <Users className="h-3.5 w-3.5" />
                    {demo.hero.attendance}
                  </span>
                  <div className="w-full rounded-[22px] border border-[color:var(--club-line)] bg-white/[0.05] px-4 py-3 text-sm leading-7 text-[color:var(--club-muted)]">
                    <p className="text-[10px] uppercase tracking-[0.24em] text-[color:var(--club-accent)]">Music direction</p>
                    <p className="mt-1 flex items-start gap-2">
                      <Music4 className="mt-1 h-4 w-4 shrink-0 text-[color:var(--club-accent-strong)]" />
                      <span>{demo.hero.musicLine}</span>
                    </p>
                  </div>
                </div>
              </Reveal>

              <RevealCta className="flex flex-col gap-3 sm:flex-row" delay={0.2}>
                <ClubButton href="#vip">{demo.pageMeta.primaryCta}</ClubButton>
                <ClubButton href="#sessions" variant="secondary">
                  {demo.pageMeta.secondaryCta}
                </ClubButton>
              </RevealCta>

              <div className="flex flex-wrap gap-2">
                {demo.hero.badges.map((badge) => (
                  <Reveal className="inline-flex" delay={0.22} key={badge} preset="metric">
                    <span className="rounded-full border border-[color:var(--club-line)] bg-white/[0.05] px-3 py-1.5 text-[11px] uppercase tracking-[0.22em] text-[color:var(--club-muted)]">
                      {badge}
                    </span>
                  </Reveal>
                ))}
              </div>

              <AnimatedGrid className="grid gap-4 sm:grid-cols-3" delay={0.26} preset="metric">
                {demo.hero.signals.map((item) => (
                  <SignalCard item={item} key={item.label} />
                ))}
              </AnimatedGrid>
            </div>

            <div className="grid gap-5 lg:grid-cols-[1.16fr_0.84fr]">
              <RevealImage className={cn(panelClass, "overflow-hidden p-4 sm:p-5 lg:row-span-2")} delay={0.08}>
                <div className="relative overflow-hidden rounded-[28px] border border-white/10">
                  <div className="relative aspect-[0.96/1.16] sm:aspect-[1.08/1] lg:aspect-[0.88/1]">
                    <Image
                      alt={`${demo.pageMeta.businessName} hero`}
                      className="object-cover"
                      fill
                      priority
                      sizes="(max-width: 1024px) 100vw, 40vw"
                      src={demo.hero.sceneImage}
                    />
                    <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_32%,rgba(106,247,255,0.18),transparent_24%),linear-gradient(180deg,rgba(5,6,13,0.08),rgba(5,6,13,0.22)_45%,rgba(5,6,13,0.82)_100%)]" />
                    <div className="pointer-events-none absolute inset-0 opacity-35 [background-image:linear-gradient(to_right,rgba(255,255,255,0.05)_1px,transparent_1px),linear-gradient(to_bottom,rgba(255,255,255,0.05)_1px,transparent_1px)] [background-size:90px_90px]" />
                    <div className="absolute left-1/2 top-[18%] h-[14rem] w-[14rem] -translate-x-1/2 rounded-full border border-[color:var(--club-line-strong)] shadow-[0_0_80px_rgba(106,247,255,0.16)] sm:h-[18rem] sm:w-[18rem]">
                      <div className="absolute inset-[18%] rounded-full border border-[color:var(--club-line)]" />
                      <div className="absolute inset-[36%] rounded-full bg-[linear-gradient(135deg,rgba(106,247,255,0.55),rgba(255,79,216,0.55))] blur-md" />
                    </div>
                    <div className="absolute left-4 top-4 max-w-[12rem] rounded-[24px] border border-white/12 bg-[rgba(8,12,22,0.66)] p-4 shadow-[0_18px_54px_rgba(2,4,12,0.34)] backdrop-blur-2xl sm:left-6 sm:top-6 sm:max-w-[13rem]">
                      <p className="text-[10px] uppercase tracking-[0.24em] text-[color:var(--club-accent)]">Live signal</p>
                      <p className={cn(displayFontClass, "mt-3 text-[1.35rem] leading-[0.94] tracking-[-0.04em] text-white")}>The room shifts with every drop and every room change.</p>
                    </div>
                    <div className="absolute bottom-5 right-4 max-w-[15rem] rounded-[24px] border border-white/12 bg-[rgba(8,12,22,0.66)] p-4 shadow-[0_18px_54px_rgba(2,4,12,0.34)] backdrop-blur-2xl sm:bottom-6 sm:right-6 sm:max-w-[16rem] sm:p-5">
                      <div className="flex flex-wrap gap-2">
                        <span className="rounded-full border border-white/12 bg-white/[0.08] px-3 py-1.5 text-[10px] uppercase tracking-[0.22em] text-white/78">
                          <Ticket className="mr-2 inline h-3.5 w-3.5" />
                          Guest list
                        </span>
                        <span className="rounded-full border border-white/12 bg-white/[0.08] px-3 py-1.5 text-[10px] uppercase tracking-[0.22em] text-white/68">
                          VIP open
                        </span>
                      </div>
                      <p className="mt-4 text-sm leading-7 text-white/76">
                        Priority entry, table service and curated capacity handled before you reach the door.
                      </p>
                    </div>
                  </div>
                </div>
              </RevealImage>

              {demo.hero.pulseCards.map((item, index) => (
                <Reveal
                  className={cn(index < 2 ? "lg:col-start-2" : "lg:col-span-2")}
                  delay={0.14 + index * 0.06}
                  key={item.label}
                  preset="card"
                >
                  <PulseCard index={index} item={item} />
                </Reveal>
              ))}
            </div>
          </div>

          <Reveal className="mt-8" delay={0.24} preset="metric">
            <MarqueeStrip items={demo.marquee} />
          </Reveal>
        </div>
      </section>

      <section className={sectionClass} id="experience">
        <div className={containerClass}>
          <div className="grid gap-8 lg:grid-cols-[1fr_1fr] lg:items-center">
            <div className="space-y-6">
              <SectionIntro eyebrow={demo.experience.eyebrow} title={demo.experience.title} body={demo.experience.body} />
              <AnimatedGrid className="grid gap-3" delay={0.06} preset="card">
                {demo.experience.points.map((point) => (
                  <div className={cn(softPanelClass, "flex items-start gap-3 px-4 py-4")} key={point}>
                    <span className="mt-0.5 inline-flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-[color:var(--club-accent-soft)] text-[color:var(--club-accent)]">
                      <Check className="h-4 w-4" />
                    </span>
                    <p className="text-sm leading-7 text-[color:var(--club-muted)]">{point}</p>
                  </div>
                ))}
              </AnimatedGrid>
              <Reveal className={cn(panelClass, "p-6 sm:p-7")} delay={0.12} preset="card">
                <p className={cn(displayFontClass, "text-[1.9rem] leading-[1] tracking-[-0.04em] text-[color:var(--club-ink)]")}>“{demo.experience.quote.body}”</p>
                <p className="mt-5 text-base font-medium text-[color:var(--club-ink)]">{demo.experience.quote.name}</p>
                <p className="mt-1 text-sm text-[color:var(--club-muted)]">{demo.experience.quote.role}</p>
              </Reveal>
            </div>

            <RevealImage>
              <div className={cn(panelClass, "overflow-hidden p-4 sm:p-5")}>
                <div className="relative overflow-hidden rounded-[28px] border border-white/10">
                  <div className="relative aspect-[0.95/1.04] sm:aspect-[1.12/1]">
                    <Image
                      alt={`${demo.pageMeta.businessName} experience`}
                      className="object-cover"
                      fill
                      sizes="(max-width: 1024px) 100vw, 46vw"
                      src={demo.experience.image}
                    />
                    <div className="absolute inset-0 bg-[linear-gradient(180deg,rgba(5,6,13,0.08),rgba(5,6,13,0.2)_42%,rgba(5,6,13,0.82)_100%)]" />
                    <div className="absolute inset-x-5 bottom-5 grid gap-3 sm:inset-x-6 sm:bottom-6">
                      <div className="rounded-[24px] border border-white/12 bg-[rgba(9,14,28,0.58)] px-4 py-4 backdrop-blur-2xl">
                        <p className="text-[10px] uppercase tracking-[0.26em] text-[color:var(--club-accent)]">Spatial design</p>
                        <p className="mt-3 max-w-[28rem] text-sm leading-7 text-white/76">
                          Tunnel light, low-end pressure and room choreography set the tone before the first peak arrives.
                        </p>
                      </div>
                      <div className="grid gap-3 sm:grid-cols-2">
                        <div className="rounded-[22px] border border-white/12 bg-[rgba(9,14,28,0.58)] px-4 py-4 backdrop-blur-2xl">
                          <p className="text-[10px] uppercase tracking-[0.24em] text-[color:var(--club-accent)]">Flow</p>
                          <p className="mt-2 text-sm leading-7 text-white/72">Arrival, first drink, room shift and late close organised without friction.</p>
                        </div>
                        <div className="rounded-[22px] border border-white/12 bg-[rgba(9,14,28,0.58)] px-4 py-4 backdrop-blur-2xl">
                          <p className="text-[10px] uppercase tracking-[0.24em] text-[color:var(--club-accent)]">Signal</p>
                          <p className="mt-2 text-sm leading-7 text-white/72">Light, texture and pacing tuned to keep the floor sharp after midnight.</p>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </RevealImage>
          </div>
        </div>
      </section>

      <section className={sectionClass} id="sessions">
        <div className={containerClass}>
          <SectionIntro align="center" eyebrow={demo.events.eyebrow} title={demo.events.title} body={demo.events.body} />
          <AnimatedGrid className="mt-10 grid gap-5 lg:grid-cols-3" delay={0.08} preset="card">
            {demo.events.items.map((item) => (
              <EventCard item={item} key={`${item.date}-${item.title}`} />
            ))}
          </AnimatedGrid>
        </div>
      </section>

      <section className={sectionClass} id="residents">
        <div className={containerClass}>
          <div className="grid gap-8 lg:grid-cols-[0.92fr_1.08fr] lg:items-start">
            <div className="space-y-6">
              <SectionIntro eyebrow={demo.residents.eyebrow} title={demo.residents.title} body={demo.residents.body} />
              <AnimatedGrid className="grid gap-4 sm:grid-cols-3 lg:grid-cols-1" delay={0.08} preset="metric">
                {demo.residents.stats.map((item) => (
                  <SignalCard item={{ label: item.label, value: item.value }} key={item.label} />
                ))}
              </AnimatedGrid>
            </div>
            <AnimatedGrid className="grid gap-5 lg:grid-cols-3" delay={0.1} preset="card">
              {demo.residents.items.map((item) => (
                <ResidentCard item={item} key={item.stageName} />
              ))}
            </AnimatedGrid>
          </div>
        </div>
      </section>

      <section className={sectionClass} id="vip">
        <div className={containerClass}>
          <Reveal preset="card">
            <div className={cn(panelClass, "overflow-hidden p-6 sm:p-8 lg:p-10")}>
              <div className="grid gap-8 lg:grid-cols-[0.96fr_1.04fr] lg:items-start">
                <div>
                  <span className={pillClass}>{demo.vip.eyebrow}</span>
                  <h2 className={cn(displayFontClass, "mt-5 max-w-[10ch] text-[clamp(3rem,5vw,5.1rem)] leading-[0.88] tracking-[-0.055em] text-[color:var(--club-ink)]")}>
                    {demo.vip.title}
                  </h2>
                  <p className="mt-5 max-w-[36rem] text-base leading-8 text-[color:var(--club-muted)] sm:text-lg">{demo.vip.body}</p>

                  <div className="mt-5 flex flex-wrap gap-2">
                    {demo.vip.chips.map((chip) => (
                      <span className="rounded-full border border-[color:var(--club-line)] bg-white/[0.05] px-3 py-1.5 text-[11px] uppercase tracking-[0.22em] text-[color:var(--club-muted)]" key={chip}>
                        {chip}
                      </span>
                    ))}
                  </div>

                  <div className="mt-8 overflow-hidden rounded-[28px] border border-[color:var(--club-line)]">
                    <div className="relative aspect-[1.1/1] sm:aspect-[1.4/1]">
                      <Image alt={`${demo.pageMeta.businessName} VIP`} className="object-cover" fill sizes="(max-width: 1024px) 100vw, 44vw" src={demo.vip.image} />
                      <div className="absolute inset-0 bg-[linear-gradient(180deg,rgba(5,6,13,0.06),rgba(5,6,13,0.2)_42%,rgba(5,6,13,0.82)_100%)]" />
                    </div>
                  </div>

                  <div className="mt-6 grid gap-3">
                    {demo.vip.servicePoints.map((item) => (
                      <div className={cn(softPanelClass, "flex items-start gap-3 px-4 py-4")} key={item}>
                        <span className="mt-0.5 inline-flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-[color:var(--club-accent-soft)] text-[color:var(--club-accent)]">
                          <Gem className="h-4 w-4" />
                        </span>
                        <p className="text-sm leading-7 text-[color:var(--club-muted)]">{item}</p>
                      </div>
                    ))}
                  </div>
                </div>

                <AnimatedGrid className="grid gap-5" delay={0.08} preset="card">
                  {demo.vip.tiers.map((item) => (
                    <VipTierCard item={item} key={item.title} />
                  ))}
                  <div className={cn(softPanelClass, "p-5 sm:p-6")}>
                    <p className="text-[10px] uppercase tracking-[0.28em] text-[color:var(--club-accent)]">Reservations</p>
                    <p className="mt-4 text-sm leading-8 text-[color:var(--club-muted)]">
                      Guest relations confirms table requests, bottle preferences and arrival timing before doors so the night starts clean.
                    </p>
                    <div className="mt-6 flex flex-col gap-3 sm:flex-row">
                      <ClubButton className="sm:flex-1" href="#access">
                        Reserve VIP
                        <ArrowUpRight className="h-4 w-4" />
                      </ClubButton>
                      <ClubButton className="sm:flex-1" href="#sessions" variant="secondary">
                        Next sessions
                      </ClubButton>
                    </div>
                  </div>
                </AnimatedGrid>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      <section className={sectionClass}>
        <div className={containerClass}>
          <SectionIntro align="center" eyebrow={demo.gallery.eyebrow} title={demo.gallery.title} body={demo.gallery.body} />
          <div className="mt-10 grid gap-5 lg:grid-cols-[1.05fr_0.95fr]">
            <RevealImage className="lg:row-span-2">
              <GalleryCard className="h-full min-h-[24rem]" item={demo.gallery.items[0]} />
            </RevealImage>
            <RevealImage>
              <GalleryCard className="min-h-[20rem]" item={demo.gallery.items[1]} />
            </RevealImage>
            <RevealImage>
              <GalleryCard className="min-h-[20rem]" item={demo.gallery.items[2]} />
            </RevealImage>
            <RevealImage className="lg:col-span-2">
              <GalleryCard className="min-h-[22rem]" item={demo.gallery.items[3]} />
            </RevealImage>
          </div>
        </div>
      </section>

      <section className={sectionClass} id="access">
        <div className={containerClass}>
          <div className="grid gap-8 lg:grid-cols-[0.88fr_1.12fr] lg:items-start">
            <div className="space-y-6">
              <SectionIntro eyebrow={demo.practical.eyebrow} title={demo.practical.title} body={demo.practical.body} />
              <div className={cn(panelClass, "overflow-hidden p-5 sm:p-6")}>
                <div className="relative min-h-[18rem] rounded-[24px] border border-[color:var(--club-line)] bg-[linear-gradient(180deg,rgba(9,14,28,0.88),rgba(7,10,18,0.88))] p-5">
                  <div className="pointer-events-none absolute inset-0 opacity-30 [background-image:linear-gradient(to_right,rgba(255,255,255,0.05)_1px,transparent_1px),linear-gradient(to_bottom,rgba(255,255,255,0.04)_1px,transparent_1px)] [background-size:44px_44px]" />
                  <div className="pointer-events-none absolute left-1/2 top-1/2 h-40 w-40 -translate-x-1/2 -translate-y-1/2 rounded-full border border-[color:var(--club-line-strong)]" />
                  <div className="pointer-events-none absolute left-1/2 top-1/2 h-24 w-24 -translate-x-1/2 -translate-y-1/2 rounded-full bg-[linear-gradient(135deg,rgba(106,247,255,0.4),rgba(255,79,216,0.38))] blur-xl" />
                  <div className="relative z-10 flex h-full flex-col justify-between">
                    <div className="flex flex-wrap gap-2">
                      <span className="rounded-full border border-[color:var(--club-line)] bg-white/[0.04] px-3 py-1.5 text-[11px] uppercase tracking-[0.22em] text-[color:var(--club-muted)]">
                        <MapPin className="mr-2 inline h-3.5 w-3.5 text-[color:var(--club-accent)]" />
                        Fast lane route
                      </span>
                      <span className="rounded-full border border-[color:var(--club-line)] bg-white/[0.04] px-3 py-1.5 text-[11px] uppercase tracking-[0.22em] text-[color:var(--club-muted)]">
                        <ShieldCheck className="mr-2 inline h-3.5 w-3.5 text-[color:var(--club-accent-strong)]" />
                        Hosted entry
                      </span>
                    </div>
                    <div>
                      <p className={cn(displayFontClass, "text-[2.1rem] leading-[0.94] tracking-[-0.04em] text-[color:var(--club-ink)]")}>Know the route before doors open.</p>
                      <p className="mt-3 max-w-[34rem] text-sm leading-7 text-[color:var(--club-muted)]">
                        Fast lane, hosted arrivals and access rules are laid out clearly so entry feels smooth instead of uncertain.
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            <div className="space-y-5">
              <AnimatedGrid className="grid gap-5 md:grid-cols-2" delay={0.08} preset="card">
                {demo.practical.cards.map((item) => (
                  <PracticalCard item={item} key={item.title} />
                ))}
              </AnimatedGrid>
              <Reveal className={cn(softPanelClass, "p-5 sm:p-6")} delay={0.12} preset="card">
                <p className="text-[10px] uppercase tracking-[0.28em] text-[color:var(--club-accent)]">Final notes</p>
                <div className="mt-4 grid gap-3">
                  {demo.practical.notes.map((item) => (
                    <div className="flex items-start gap-3" key={item}>
                      <span className="mt-1 inline-flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-[color:var(--club-accent-soft)] text-[color:var(--club-accent)]">
                        <ChevronRight className="h-3.5 w-3.5" />
                      </span>
                      <p className="text-sm leading-7 text-[color:var(--club-muted)]">{item}</p>
                    </div>
                  ))}
                </div>
              </Reveal>
            </div>
          </div>
        </div>
      </section>

      <section className={sectionClass}>
        <div className={containerClass}>
          <Reveal preset="card">
            <div className={cn(panelClass, "overflow-hidden px-6 py-8 sm:px-8 sm:py-10 lg:px-10")}>
              <div className="grid gap-8 lg:grid-cols-[1fr_auto] lg:items-end">
                <div>
                  <span className={pillClass}>{demo.finalCta.eyebrow}</span>
                  <h2 className={cn(displayFontClass, "mt-5 max-w-[11ch] text-[clamp(2.8rem,4.8vw,5rem)] leading-[0.9] tracking-[-0.055em] text-[color:var(--club-ink)]")}>
                    {demo.finalCta.title}
                  </h2>
                  <p className="mt-5 max-w-[40rem] text-base leading-8 text-[color:var(--club-muted)] sm:text-lg">{demo.finalCta.body}</p>
                  <div className="mt-6 flex flex-wrap gap-2">
                    {demo.finalCta.chips.map((chip) => (
                      <span className="rounded-full border border-[color:var(--club-line)] bg-white/[0.05] px-3 py-1.5 text-[11px] uppercase tracking-[0.22em] text-[color:var(--club-muted)]" key={chip}>
                        {chip}
                      </span>
                    ))}
                  </div>
                </div>
                <div className="grid gap-3 sm:min-w-[21rem]">
                  <ClubButton href="#access">
                    {demo.finalCta.primaryCta}
                    <ArrowUpRight className="h-4 w-4" />
                  </ClubButton>
                  <ClubButton href="#vip" variant="secondary">
                    {demo.finalCta.secondaryCta}
                  </ClubButton>
                  <ClubButton href="#access" variant="ghost">
                    {demo.finalCta.tertiaryCta}
                  </ClubButton>
                </div>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      <footer className="relative border-t border-[color:var(--club-line)] py-10 sm:py-12">
        <div className={containerClass}>
          <div className="grid gap-8 lg:grid-cols-[1fr_auto] lg:items-end">
            <div>
              <p className={cn(displayFontClass, "text-[2.1rem] leading-[0.92] tracking-[-0.05em] text-[color:var(--club-ink)]")}>{demo.pageMeta.businessName}</p>
              <p className="mt-4 max-w-3xl text-sm leading-7 text-[color:var(--club-muted)]">{demo.footer.tagline}</p>
            </div>

            <div className="flex flex-wrap gap-x-6 gap-y-3">
              {demo.footer.links.map((item) =>
                shouldUseDocumentNavigationHref(item.href) ? (
                  <a className="text-sm text-[color:var(--club-muted)] transition duration-300 hover:text-[color:var(--club-ink)]" href={item.href} key={item.href}>
                    {item.label}
                  </a>
                ) : (
                  <Link className="text-sm text-[color:var(--club-muted)] transition duration-300 hover:text-[color:var(--club-ink)]" href={item.href} key={item.href}>
                    {item.label}
                  </Link>
                )
              )}
            </div>
          </div>
        </div>
      </footer>

      <div className="fixed inset-x-0 bottom-0 z-50 border-t border-[color:var(--club-line)] bg-[rgba(5,8,17,0.88)] px-4 py-3 backdrop-blur-2xl sm:hidden">
          <div className="mx-auto flex max-w-[36rem] items-center justify-between gap-3">
            <div className="min-w-0">
            <p className="truncate text-[10px] uppercase tracking-[0.24em] text-[color:var(--club-muted)]">NOXA / tonight</p>
            <p className="truncate text-sm font-medium text-[color:var(--club-ink)]">Guest list and tables open</p>
            </div>
          <ClubButton className="min-h-11 px-5 text-sm" href="#vip">
            Guest list
          </ClubButton>
        </div>
      </div>

      <CatalogDemoBridge backHref={demo.backHref} businessName={demo.pageMeta.businessName} quoteHref={demo.quoteHref} sector={demo.pageMeta.sector} />
    </main>
  ), { locale: demoLocale });
}
