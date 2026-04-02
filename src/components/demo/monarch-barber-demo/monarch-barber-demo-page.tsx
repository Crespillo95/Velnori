"use client";

// Primary benchmark for frame composition, autoplay controls, and editorial pacing:
// https://v0.app/templates/dynamic-frame-layout-v1tIli3svjV

import { useEffect, useState, type CSSProperties, type ReactNode } from "react";
import Image from "next/image";
import Link from "next/link";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import {
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  CalendarDays,
  Clock3,
  MapPin,
  MessageCircle,
  PhoneCall,
  Scissors,
  Star
} from "lucide-react";

import { CatalogDemoBridge } from "@/components/demo/catalog-demo-bridge";
import { AnimatedGrid } from "@/components/motion/stagger";
import { Reveal, premiumEase } from "@/components/motion/reveal";
import type { MonarchBarberDemoDefinition } from "@/lib/demo/monarch-barber-demo";
import {
  getSimilarRequestHrefFromQuoteHref,
  shouldUseDocumentNavigationHref
} from "@/lib/marketing/similar-request";
import { cn } from "@/lib/utils";
import { useLocale } from "@/components/i18n/locale-provider";
import { localizeDemoNode } from "@/lib/i18n/demo-translations";

const shellClass = "mx-auto w-full max-w-[1580px] px-4 sm:px-6 lg:px-8";
const sectionClass = "relative py-18 sm:py-24 lg:py-28";
const displayFontClass = "[font-family:\"Iowan Old Style\",\"Palatino Linotype\",\"Book Antiqua\",serif]";
const bodyFontClass = "[font-family:\"Avenir Next\",\"Plus Jakarta Sans\",\"Segoe UI\",sans-serif]";

function getThemeStyle(): CSSProperties {
  return {
    "--monarch-bg": "#08090b",
    "--monarch-bg-soft": "#111317",
    "--monarch-panel": "rgba(13, 15, 19, 0.88)",
    "--monarch-panel-soft": "rgba(17, 20, 25, 0.74)",
    "--monarch-line": "rgba(214, 199, 175, 0.12)",
    "--monarch-line-strong": "rgba(214, 199, 175, 0.22)",
    "--monarch-ink": "#f3ede3",
    "--monarch-muted": "rgba(243, 237, 227, 0.68)",
    "--monarch-accent": "#c49058",
    "--monarch-accent-soft": "rgba(196, 144, 88, 0.15)",
    "--monarch-steel": "#9ea5b0",
    "--monarch-shadow": "0 34px 110px rgba(0, 0, 0, 0.34)"
  } as CSSProperties;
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
  return (
    <div
      className={cn(
        "rounded-[28px] border backdrop-blur-2xl",
        strong ? "border-[color:var(--monarch-line-strong)]" : "border-[color:var(--monarch-line)]",
        className
      )}
      style={{
        backgroundColor: strong ? "var(--monarch-panel)" : "var(--monarch-panel-soft)",
        backgroundImage: strong
          ? "linear-gradient(180deg, rgba(255,255,255,0.06), rgba(255,255,255,0.015)), linear-gradient(135deg, rgba(255,255,255,0.03), transparent 65%)"
          : "linear-gradient(180deg, rgba(255,255,255,0.045), rgba(255,255,255,0.015))",
        boxShadow: "var(--monarch-shadow)"
      }}
    >
      {children}
    </div>
  );
}

function ButtonLink({
  href,
  children,
  variant = "primary",
  external = false,
  className
}: {
  href: string;
  children: ReactNode;
  variant?: "primary" | "secondary" | "ghost";
  external?: boolean;
  className?: string;
}) {
  const classes = cn(
    "inline-flex min-h-12 items-center justify-center gap-2 rounded-full px-6 text-sm font-medium tracking-[0.04em] transition duration-300",
    variant === "primary" &&
      "bg-[linear-gradient(135deg,var(--monarch-accent),#8f5d34)] text-[#140e09] shadow-[0_18px_44px_rgba(0,0,0,0.28)] hover:-translate-y-0.5",
    variant === "secondary" &&
      "border border-[color:var(--monarch-line)] bg-white/[0.04] text-[color:var(--monarch-ink)] hover:-translate-y-0.5 hover:bg-white/[0.08]",
    variant === "ghost" && "text-[color:var(--monarch-muted)] hover:text-[color:var(--monarch-ink)]",
    className
  );

  if (external || href.startsWith("tel:") || href.startsWith("mailto:") || shouldUseDocumentNavigationHref(href)) {
    return (
      <a className={classes} href={href} rel={external ? "noreferrer" : undefined} target={external ? "_blank" : undefined}>
        {children}
      </a>
    );
  }

  return (
    <Link className={classes} href={href}>
      {children}
    </Link>
  );
}

function ToggleChip({
  active,
  label,
  onClick
}: {
  active: boolean;
  label: string;
  onClick: () => void;
}) {
  return (
    <button
      className="inline-flex items-center gap-3 rounded-full border border-[color:var(--monarch-line)] bg-white/[0.03] px-3.5 py-2 text-[10px] uppercase tracking-[0.28em] text-[color:var(--monarch-muted)] transition hover:border-[color:var(--monarch-line-strong)] hover:text-[color:var(--monarch-ink)]"
      onClick={onClick}
      type="button"
    >
      <span
        className={cn(
          "relative inline-flex h-5 w-9 items-center rounded-full border transition",
          active ? "border-transparent bg-white/18" : "border-[color:var(--monarch-line)] bg-transparent"
        )}
      >
        <span
          className={cn(
            "absolute h-3.5 w-3.5 rounded-full transition",
            active ? "left-[1.05rem] bg-[color:var(--monarch-ink)]" : "left-0.5 bg-white/70"
          )}
        />
      </span>
      {label}
    </button>
  );
}

function SectionLead({
  eyebrow,
  title,
  description,
  align = "left"
}: {
  eyebrow: string;
  title: string;
  description: string;
  align?: "left" | "center";
}) {
  return (
    <Reveal className={cn("space-y-5", align === "center" ? "mx-auto max-w-3xl text-center" : "max-w-3xl")} preset="text">
      <p className="text-[11px] uppercase tracking-[0.34em] text-[color:var(--monarch-muted)]">{eyebrow}</p>
      <h2 className={cn(displayFontClass, "text-[clamp(2.8rem,5vw,5rem)] leading-[0.88] tracking-[-0.06em] text-[color:var(--monarch-ink)]")}>
        {title}
      </h2>
      <p className="text-base leading-8 text-[color:var(--monarch-muted)]">{description}</p>
    </Reveal>
  );
}

function AnimatedFrameImage({
  src,
  alt,
  frameKey,
  priority = false,
  className,
  sizes
}: {
  src: string;
  alt: string;
  frameKey: string;
  priority?: boolean;
  className?: string;
  sizes: string;
}) {
  return (
    <AnimatePresence initial={false} mode="wait">
      <motion.div
        animate={{ opacity: 1, scale: 1, filter: "blur(0px)" }}
        className={cn("absolute inset-0", className)}
        exit={{ opacity: 0, scale: 1.04, filter: "blur(10px)" }}
        initial={{ opacity: 0, scale: 0.98, filter: "blur(10px)" }}
        key={frameKey}
        transition={{ duration: 0.7, ease: premiumEase }}
      >
        <Image alt={alt} className="object-cover" fill priority={priority} sizes={sizes} src={src} />
      </motion.div>
    </AnimatePresence>
  );
}

function ShowcaseFrame({
  children,
  className,
  framed = true
}: {
  children: ReactNode;
  className?: string;
  framed?: boolean;
}) {
  return (
    <div
      className={cn(
        "relative overflow-hidden rounded-[22px] border bg-[color:var(--monarch-panel)]",
        framed ? "border-[color:var(--monarch-line-strong)]" : "border-transparent",
        className
      )}
      style={{ boxShadow: "0 20px 60px rgba(0, 0, 0, 0.28)" }}
    >
      {children}
    </div>
  );
}

function ServiceRow({
  item
}: {
  item: MonarchBarberDemoDefinition["services"]["items"][number];
}) {
  return (
    <div className="grid gap-4 border-t border-white/8 py-5 first:border-t-0 first:pt-0 last:pb-0 md:grid-cols-[minmax(0,1fr)_auto] md:items-start">
      <div>
        <p className="text-[10px] uppercase tracking-[0.28em] text-[color:var(--monarch-accent)]">{item.accent}</p>
        <h3 className="mt-2 text-2xl text-[color:var(--monarch-ink)]">{item.name}</h3>
        <p className="mt-3 max-w-[46ch] text-sm leading-7 text-[color:var(--monarch-muted)]">{item.description}</p>
      </div>
      <div className="text-left md:text-right">
        <p className="text-base font-semibold text-[color:var(--monarch-ink)]">{item.price}</p>
        <p className="mt-1 text-[10px] uppercase tracking-[0.28em] text-[color:var(--monarch-muted)]">{item.duration}</p>
      </div>
    </div>
  );
}

function TestimonialCard({
  item
}: {
  item: MonarchBarberDemoDefinition["testimonials"]["items"][number];
}) {
  return (
    <Surface className="h-full p-6 sm:p-7">
      <div className="flex items-center gap-1 text-[color:var(--monarch-accent)]">
        {Array.from({ length: 5 }).map((_, index) => (
          <Star className="h-4 w-4 fill-current" key={index} />
        ))}
      </div>
      <p className="mt-5 text-base leading-8 text-[color:var(--monarch-ink)]">{item.quote}</p>
      <div className="mt-6 border-t border-white/8 pt-5">
        <p className="text-sm font-semibold text-[color:var(--monarch-ink)]">{item.author}</p>
        <p className="mt-1 text-sm text-[color:var(--monarch-muted)]">{item.role}</p>
      </div>
    </Surface>
  );
}

export function MonarchBarberDemoPage({ demo }: { demo: MonarchBarberDemoDefinition }) {
    const { locale: demoLocale } = useLocale();
const reduceMotion = useReducedMotion();
  const themeStyle = getThemeStyle();
  const [activeIndex, setActiveIndex] = useState(0);
  const [showFrames, setShowFrames] = useState(true);
  const [autoplay, setAutoplay] = useState(true);
  const activeItem = demo.showcase[activeIndex];
  const nextItem = demo.showcase[(activeIndex + 1) % demo.showcase.length];
  const thirdItem = demo.showcase[(activeIndex + 2) % demo.showcase.length];
  const previousItem = demo.showcase[(activeIndex + demo.showcase.length - 1) % demo.showcase.length];

  useEffect(() => {
    if (reduceMotion || !autoplay) {
      return;
    }

    const intervalId = window.setInterval(() => {
      setActiveIndex((current) => (current + 1) % demo.showcase.length);
    }, 4200);

    return () => window.clearInterval(intervalId);
  }, [autoplay, demo.showcase.length, reduceMotion]);

  return localizeDemoNode( (
    <main
      className={cn("relative min-h-screen overflow-x-clip bg-[color:var(--monarch-bg)] text-[color:var(--monarch-ink)]", bodyFontClass)}
      id="top"
      style={themeStyle}
    >
      <div
        className="pointer-events-none absolute inset-0"
        style={{
          backgroundImage: [
            "radial-gradient(circle at 14% 10%, rgba(196,144,88,0.14), transparent 24%)",
            "radial-gradient(circle at 80% 8%, rgba(255,255,255,0.06), transparent 18%)",
            "radial-gradient(circle at 62% 72%, rgba(196,144,88,0.09), transparent 20%)",
            "linear-gradient(to right, rgba(255,255,255,0.03) 1px, transparent 1px)",
            "linear-gradient(to bottom, rgba(255,255,255,0.02) 1px, transparent 1px)"
          ].join(", "),
          backgroundSize: "auto, auto, auto, 120px 120px, 120px 120px"
        }}
      />

      <motion.div
        animate={reduceMotion ? undefined : { opacity: [0.34, 0.58, 0.36] }}
        className="pointer-events-none absolute inset-0"
        style={{
          backgroundImage:
            "radial-gradient(circle at 50% 12%, rgba(255,255,255,0.05), transparent 24%), radial-gradient(circle at 40% 56%, rgba(255,255,255,0.04), transparent 34%)"
        }}
        transition={reduceMotion ? undefined : { duration: 14, repeat: Number.POSITIVE_INFINITY, ease: "easeInOut" }}
      />

      <header className="sticky top-0 z-50 px-4 py-4 sm:px-6 lg:px-8">
        <div className="mx-auto flex max-w-[1760px] items-center justify-between gap-3 rounded-full border border-[color:var(--monarch-line)] bg-black/34 px-4 py-3 shadow-[0_20px_50px_rgba(0,0,0,0.28)] backdrop-blur-2xl sm:px-5">
          <div className="flex min-w-0 items-center gap-3">
            <Link
              className="inline-flex items-center gap-2 rounded-full border border-[color:var(--monarch-line)] bg-white/[0.03] px-4 py-2 text-xs uppercase tracking-[0.24em] text-[color:var(--monarch-muted)] transition hover:text-[color:var(--monarch-ink)]"
              href={demo.backHref}
            >
              <ArrowLeft className="h-3.5 w-3.5" />
              Volver al catalogo
            </Link>
            <div className="min-w-0">
              <p className="truncate text-[11px] uppercase tracking-[0.28em] text-[color:var(--monarch-muted)]">Dynamic frame barber demo</p>
              <p className="truncate text-sm font-semibold text-[color:var(--monarch-ink)]">{demo.model.name}</p>
            </div>
          </div>

          <nav className="hidden items-center gap-1 lg:flex">
            {demo.navigation.map((item) => (
              <Link
                className="rounded-full px-4 py-2 text-xs uppercase tracking-[0.24em] text-[color:var(--monarch-muted)] transition hover:bg-white/[0.05] hover:text-[color:var(--monarch-ink)]"
                href={item.href}
                key={item.href}
              >
                {item.label}
              </Link>
            ))}
          </nav>

          <div className="flex items-center gap-2">
            <ButtonLink className="hidden md:inline-flex" href={demo.contact.whatsappHref} variant="secondary" external>
              WhatsApp
            </ButtonLink>
            <ButtonLink href="#booking">{demo.pageMeta.primaryCta}</ButtonLink>
          </div>
        </div>
      </header>

      <section className="relative px-4 pb-16 pt-6 sm:px-6 lg:px-8 lg:pb-24 lg:pt-10" id="showcase">
        <div className="mx-auto grid max-w-[1760px] gap-10 lg:grid-cols-[minmax(0,0.78fr)_minmax(0,1.22fr)] xl:gap-16">
          <div className="relative z-10 max-w-[620px]">
            <Reveal className="inline-flex items-center gap-2 rounded-full border border-[color:var(--monarch-line)] bg-white/[0.04] px-4 py-2 text-[10px] uppercase tracking-[0.32em] text-[color:var(--monarch-muted)]" preset="metric">
              <Scissors className="h-3.5 w-3.5 text-[color:var(--monarch-accent)]" />
              {demo.hero.eyebrow}
            </Reveal>

            <Reveal
              as="h1"
              className={cn(displayFontClass, "mt-8 max-w-[9ch] text-[clamp(4.1rem,8vw,7.7rem)] leading-[0.86] tracking-[-0.075em] italic")}
              delay={0.05}
              preset="text"
            >
              Frame the cut. Pace the room. Make booking feel inevitable.
            </Reveal>

            <Reveal as="p" className="mt-7 max-w-2xl text-xl leading-8 text-[color:var(--monarch-accent)] sm:text-2xl" delay={0.1} preset="text">
              {demo.hero.description}
            </Reveal>

            <Reveal as="p" className="mt-5 max-w-2xl text-base leading-8 text-[color:var(--monarch-muted)] sm:text-lg" delay={0.14} preset="text">
              {demo.hero.supportingCopy}
            </Reveal>

            <Reveal className="mt-8 flex flex-wrap gap-3" delay={0.18} preset="cta">
              <ButtonLink href="#booking">{demo.pageMeta.primaryCta}</ButtonLink>
              <ButtonLink href="#cuts" variant="secondary">
                {demo.pageMeta.secondaryCta}
              </ButtonLink>
            </Reveal>

            <Reveal className="mt-8 flex flex-wrap gap-2.5" delay={0.22} preset="card">
              {demo.hero.badges.map((item) => (
                <span
                  className="rounded-full border border-[color:var(--monarch-line)] bg-white/[0.04] px-4 py-2 text-[10px] uppercase tracking-[0.28em] text-[color:var(--monarch-muted)]"
                  key={item}
                >
                  {item}
                </span>
              ))}
            </Reveal>

            <Reveal className="mt-10 grid gap-4 sm:grid-cols-3" delay={0.26} preset="card">
              {demo.hero.stats.map((stat) => (
                <Surface className="p-5" key={stat.label}>
                  <p className="text-[10px] uppercase tracking-[0.28em] text-[color:var(--monarch-muted)]">{stat.label}</p>
                  <p className={cn(displayFontClass, "mt-3 text-4xl leading-[0.92] tracking-[-0.05em] text-[color:var(--monarch-ink)]")}>
                    {stat.value}
                  </p>
                </Surface>
              ))}
            </Reveal>
          </div>

          <Reveal className="relative" preset="image">
            <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
              <div className="flex flex-wrap gap-2.5">
                <ToggleChip active={showFrames} label="Show Frames" onClick={() => setShowFrames((value) => !value)} />
                <ToggleChip active={autoplay} label="Autoplay All" onClick={() => setAutoplay((value) => !value)} />
              </div>
              <div className="flex items-center gap-3 rounded-full border border-[color:var(--monarch-line)] bg-white/[0.03] px-4 py-2 text-[10px] uppercase tracking-[0.28em] text-[color:var(--monarch-muted)]">
                <span>{activeItem.label}</span>
                <span className="h-1.5 w-1.5 rounded-full bg-[color:var(--monarch-accent)]" />
                <span>{demo.model.visualStyle}</span>
              </div>
            </div>

            <div
              className={cn(
                "grid gap-3",
                "grid-cols-2 md:grid-cols-6",
                "auto-rows-[140px] sm:auto-rows-[150px] lg:auto-rows-[160px]"
              )}
            >
              <ShowcaseFrame className="col-span-2 md:col-span-2 md:row-span-2" framed={showFrames}>
                <AnimatedFrameImage
                  alt={activeItem.shortLabel}
                  frameKey={`${activeItem.id}-portrait`}
                  priority
                  sizes="(max-width: 768px) 100vw, 32vw"
                  src={activeItem.portraitImage}
                />
                <div className="absolute inset-0 bg-[linear-gradient(180deg,rgba(8,9,12,0.08),rgba(8,9,12,0.68))]" />
                <div className="absolute inset-x-0 bottom-0 p-5">
                  <p className="text-[10px] uppercase tracking-[0.3em] text-white/64">{activeItem.shortLabel}</p>
                  <p className="mt-2 text-lg font-medium text-white">{activeItem.focus}</p>
                </div>
              </ShowcaseFrame>

              <ShowcaseFrame className="col-span-2 md:col-span-2 md:row-span-2 p-5 sm:p-6" framed={showFrames}>
                <div className="absolute inset-0 bg-[radial-gradient(circle_at_42%_38%,rgba(196,144,88,0.26),transparent_24%),radial-gradient(circle_at_54%_54%,rgba(123,92,168,0.16),transparent_16%)]" />
                <div className="relative z-10 flex h-full flex-col">
                  <p className="text-[10px] uppercase tracking-[0.3em] text-[color:var(--monarch-muted)]">MONARCH FRAME</p>
                  <h2 className={cn(displayFontClass, "mt-2 max-w-[8ch] text-[clamp(2.8rem,5vw,4.6rem)] leading-[0.86] tracking-[-0.065em] text-[color:var(--monarch-ink)]")}>
                    Dynamic Barber Editorial
                  </h2>
                  <div className="mt-5 space-y-1.5">
                    {demo.showcase.map((item, index) => {
                      const selected = index === activeIndex;

                      return (
                        <button
                          className={cn(
                            "flex w-full items-center justify-between gap-4 border-t border-white/8 py-2 text-left transition",
                            selected ? "text-[color:var(--monarch-ink)]" : "text-[color:var(--monarch-muted)] hover:text-[color:var(--monarch-ink)]"
                          )}
                          key={item.id}
                          onClick={() => setActiveIndex(index)}
                          type="button"
                        >
                          <span className="text-xs uppercase tracking-[0.3em]">{String(index + 1).padStart(2, "0")}</span>
                          <span className="flex-1 text-sm">{item.shortLabel}</span>
                          {selected ? <span className="h-1.5 w-1.5 rounded-full bg-[color:var(--monarch-accent)]" /> : null}
                        </button>
                      );
                    })}
                  </div>
                </div>
              </ShowcaseFrame>

              <ShowcaseFrame className="col-span-2 md:col-span-2 md:row-span-2" framed={showFrames}>
                <AnimatedFrameImage
                  alt={activeItem.atmosphere}
                  frameKey={`${activeItem.id}-interior`}
                  sizes="(max-width: 768px) 100vw, 32vw"
                  src={activeItem.interiorImage}
                />
                <div className="absolute inset-0 bg-[linear-gradient(180deg,rgba(8,9,12,0.1),rgba(8,9,12,0.72))]" />
                <div className="absolute inset-x-0 bottom-0 p-5">
                  <p className="text-[10px] uppercase tracking-[0.3em] text-white/60">Studio atmosphere</p>
                  <p className="mt-2 max-w-[22ch] text-base leading-6 text-white/88">{activeItem.atmosphere}</p>
                </div>
              </ShowcaseFrame>

              <ShowcaseFrame className="col-span-2 md:col-span-2 p-5" framed={showFrames}>
                <p className="text-[10px] uppercase tracking-[0.28em] text-[color:var(--monarch-muted)]">Cut profile</p>
                <p className={cn(displayFontClass, "mt-3 text-[1.9rem] leading-[0.92] tracking-[-0.05em] text-[color:var(--monarch-ink)]")}>
                  {activeItem.title}
                </p>
                <p className="mt-3 text-sm leading-7 text-[color:var(--monarch-muted)]">{activeItem.description}</p>
              </ShowcaseFrame>

              <ShowcaseFrame className="col-span-2 md:col-span-2" framed={showFrames}>
                <AnimatedFrameImage
                  alt={activeItem.focus}
                  frameKey={`${activeItem.id}-detail`}
                  sizes="(max-width: 768px) 100vw, 32vw"
                  src={activeItem.detailImage}
                />
                <div className="absolute inset-0 bg-[linear-gradient(180deg,rgba(8,9,12,0.12),rgba(8,9,12,0.68))]" />
                <div className="absolute inset-x-0 bottom-0 p-5">
                  <p className="text-[10px] uppercase tracking-[0.28em] text-white/62">Detail frame</p>
                  <p className="mt-2 text-sm leading-6 text-white/84">{activeItem.paletteNote}</p>
                </div>
              </ShowcaseFrame>

              <ShowcaseFrame className="col-span-2 md:col-span-2 p-5" framed={showFrames}>
                <p className="text-[10px] uppercase tracking-[0.28em] text-[color:var(--monarch-muted)]">Service notes</p>
                <div className="mt-4 space-y-3">
                  {activeItem.metrics.map((metric) => (
                    <div className="flex items-center justify-between gap-4 border-t border-white/8 pt-3 first:border-t-0 first:pt-0" key={metric.label}>
                      <span className="text-[11px] uppercase tracking-[0.24em] text-[color:var(--monarch-muted)]">{metric.label}</span>
                      <span className="text-sm text-[color:var(--monarch-ink)]">{metric.value}</span>
                    </div>
                  ))}
                </div>
              </ShowcaseFrame>

              <ShowcaseFrame className="col-span-2 md:col-span-2 md:row-span-2" framed={showFrames}>
                <AnimatedFrameImage
                  alt={activeItem.shortLabel}
                  frameKey={`${activeItem.id}-gallery-main`}
                  sizes="(max-width: 768px) 100vw, 32vw"
                  src={activeItem.galleryImages[0]}
                />
                <div className="absolute inset-0 bg-[linear-gradient(180deg,rgba(8,9,12,0.06),rgba(8,9,12,0.6))]" />
                <div className="absolute inset-x-0 bottom-0 flex flex-wrap gap-2 p-5">
                  {activeItem.chips.map((chip) => (
                    <span className="rounded-full border border-white/14 bg-black/26 px-3 py-1.5 text-[10px] uppercase tracking-[0.24em] text-white/84" key={chip}>
                      {chip}
                    </span>
                  ))}
                </div>
              </ShowcaseFrame>

              <ShowcaseFrame className="col-span-2 md:col-span-2 md:row-span-2 p-4" framed={showFrames}>
                <div className="grid h-full grid-cols-2 gap-3">
                  {[activeItem.portraitImage, nextItem.portraitImage, previousItem.detailImage, thirdItem.interiorImage].map((image, index) => (
                    <div className="relative overflow-hidden rounded-[16px] border border-white/8" key={`${image}-${index}`}>
                      <AnimatedFrameImage alt={`Frame tile ${index + 1}`} frameKey={`${activeItem.id}-tile-${index}`} sizes="(max-width: 768px) 50vw, 16vw" src={image} />
                      <div className="absolute inset-0 bg-[linear-gradient(180deg,rgba(8,9,12,0.06),rgba(8,9,12,0.42))]" />
                    </div>
                  ))}
                </div>
              </ShowcaseFrame>

              <ShowcaseFrame className="col-span-2 md:col-span-2 md:row-span-2 p-5 sm:p-6" framed={showFrames}>
                <p className="text-[10px] uppercase tracking-[0.28em] text-[color:var(--monarch-muted)]">Reserva destacada</p>
                <div className="mt-5 space-y-4">
                  <p className={cn(displayFontClass, "text-[clamp(2.5rem,4vw,4rem)] leading-[0.9] tracking-[-0.06em] text-[color:var(--monarch-ink)]")}>
                    1200
                  </p>
                  <p className="text-sm leading-7 text-[color:var(--monarch-muted)]">
                    Premium grooming credits for four sessions with one consistent room language and one consistent booking path.
                  </p>
                  <div className="rounded-[22px] border border-white/10 bg-white/[0.05] px-4 py-4">
                    <p className="text-[11px] uppercase tracking-[0.24em] text-[color:var(--monarch-muted)]">Current look</p>
                    <p className="mt-2 text-lg text-[color:var(--monarch-ink)]">{activeItem.shortLabel}</p>
                    <p className="mt-2 text-sm leading-6 text-[color:var(--monarch-muted)]">{activeItem.focus}</p>
                  </div>
                </div>
                <div className="mt-6 flex flex-wrap gap-3">
                  <ButtonLink href="#booking">Reservar ahora</ButtonLink>
                  <ButtonLink href="#services" variant="secondary">
                    Services
                  </ButtonLink>
                </div>
              </ShowcaseFrame>
            </div>

            <div className="mt-4 flex items-center justify-between gap-3">
              <p className="text-xs uppercase tracking-[0.28em] text-[color:var(--monarch-muted)]">
                Inspired by the reference’s framed layout rhythm, adapted for haircut, beard, and studio visuals.
              </p>
              <div className="flex items-center gap-2">
                <button
                  aria-label="Previous look"
                  className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-[color:var(--monarch-line)] bg-white/[0.03] text-[color:var(--monarch-ink)] transition hover:bg-white/[0.08]"
                  onClick={() => setActiveIndex((current) => (current + demo.showcase.length - 1) % demo.showcase.length)}
                  type="button"
                >
                  <ArrowLeft className="h-4 w-4" />
                </button>
                <button
                  aria-label="Next look"
                  className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-[color:var(--monarch-line)] bg-white/[0.03] text-[color:var(--monarch-ink)] transition hover:bg-white/[0.08]"
                  onClick={() => setActiveIndex((current) => (current + 1) % demo.showcase.length)}
                  type="button"
                >
                  <ArrowRight className="h-4 w-4" />
                </button>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      <section className={sectionClass} id="cuts">
        <div className={shellClass}>
          <SectionLead eyebrow={demo.signatureCuts.eyebrow} title={demo.signatureCuts.title} description={demo.signatureCuts.description} />

          <div className="mt-12 grid gap-6 lg:grid-cols-[minmax(0,1.02fr)_minmax(0,0.98fr)]">
            <Reveal preset="image">
              <Surface className="overflow-hidden p-0" strong>
                <div className="relative min-h-[480px] sm:min-h-[620px]">
                  <AnimatedFrameImage
                    alt={activeItem.shortLabel}
                    frameKey={`${activeItem.id}-signature`}
                    priority
                    sizes="(max-width: 1024px) 100vw, 44vw"
                    src={activeItem.portraitImage}
                  />
                  <div className="absolute inset-0 bg-[linear-gradient(180deg,rgba(8,9,12,0.08),rgba(8,9,12,0.76))]" />
                  <div className="absolute inset-x-0 bottom-0 p-6 sm:p-8">
                    <p className="text-[10px] uppercase tracking-[0.3em] text-white/60">{activeItem.label}</p>
                    <h3 className={cn(displayFontClass, "mt-3 max-w-[10ch] text-[clamp(2.4rem,4vw,4.2rem)] leading-[0.9] tracking-[-0.055em] text-white")}>
                      {activeItem.title}
                    </h3>
                    <p className="mt-4 max-w-[44ch] text-sm leading-7 text-white/78">{activeItem.description}</p>
                  </div>
                </div>
              </Surface>
            </Reveal>

            <div className="space-y-6">
              <Reveal preset="card">
                <Surface className="p-6 sm:p-7">
                  <p className="text-[10px] uppercase tracking-[0.28em] text-[color:var(--monarch-muted)]">Current look notes</p>
                  <p className="mt-4 text-base leading-8 text-[color:var(--monarch-muted)]">{activeItem.focus}</p>
                  <div className="mt-6 flex flex-wrap gap-2">
                    {activeItem.chips.map((chip) => (
                      <span
                        className="rounded-full border border-[color:var(--monarch-line)] bg-white/[0.04] px-3 py-1.5 text-[10px] uppercase tracking-[0.24em] text-[color:var(--monarch-muted)]"
                        key={chip}
                      >
                        {chip}
                      </span>
                    ))}
                  </div>
                  <div className="mt-8 grid gap-4 sm:grid-cols-3">
                    {activeItem.metrics.map((metric) => (
                      <div className="rounded-[22px] border border-white/8 bg-white/[0.03] p-4" key={metric.label}>
                        <p className="text-[10px] uppercase tracking-[0.24em] text-[color:var(--monarch-muted)]">{metric.label}</p>
                        <p className="mt-2 text-sm text-[color:var(--monarch-ink)]">{metric.value}</p>
                      </div>
                    ))}
                  </div>
                </Surface>
              </Reveal>

              <AnimatedGrid className="grid gap-4 sm:grid-cols-2" preset="card">
                {demo.showcase.map((item, index) => {
                  const selected = index === activeIndex;

                  return (
                    <motion.button
                      className={cn(
                        "rounded-[24px] border p-5 text-left transition duration-300",
                        selected
                          ? "border-[color:var(--monarch-line-strong)] bg-white/[0.08]"
                          : "border-[color:var(--monarch-line)] bg-white/[0.03] hover:border-[color:var(--monarch-line-strong)] hover:bg-white/[0.05]"
                      )}
                      key={item.id}
                      onClick={() => setActiveIndex(index)}
                      type="button"
                      whileHover={{ y: -4 }}
                    >
                      <p className="text-[10px] uppercase tracking-[0.28em] text-[color:var(--monarch-accent)]">{item.label}</p>
                      <h3 className="mt-3 text-2xl text-[color:var(--monarch-ink)]">{item.shortLabel}</h3>
                      <p className="mt-3 text-sm leading-7 text-[color:var(--monarch-muted)]">{item.description}</p>
                    </motion.button>
                  );
                })}
              </AnimatedGrid>
            </div>
          </div>
        </div>
      </section>

      <section className={sectionClass} id="atmosphere">
        <div className={shellClass}>
          <div className="grid gap-10 lg:grid-cols-[minmax(0,0.92fr)_minmax(0,1.08fr)] lg:items-start">
            <SectionLead eyebrow={demo.atmosphere.eyebrow} title={demo.atmosphere.title} description={demo.atmosphere.description} />

            <Reveal preset="image">
              <Surface className="overflow-hidden p-0" strong>
                <div className="relative min-h-[360px] sm:min-h-[460px]">
                  <AnimatedFrameImage
                    alt={activeItem.atmosphere}
                    frameKey={`${activeItem.id}-atmosphere-feature`}
                    sizes="(max-width: 1024px) 100vw, 52vw"
                    src={activeItem.interiorImage}
                  />
                  <div className="absolute inset-0 bg-[linear-gradient(180deg,rgba(8,9,12,0.1),rgba(8,9,12,0.74))]" />
                  <div className="absolute inset-x-0 bottom-0 p-6 sm:p-8">
                    <p className="text-[10px] uppercase tracking-[0.28em] text-white/62">Active atmosphere</p>
                    <p className="mt-3 max-w-[24ch] text-2xl leading-8 text-white">{activeItem.atmosphere}</p>
                    <p className="mt-3 max-w-[42ch] text-sm leading-7 text-white/76">{activeItem.paletteNote}</p>
                  </div>
                </div>
              </Surface>
            </Reveal>
          </div>

          <AnimatedGrid className="mt-8 grid gap-4 lg:grid-cols-3" preset="card">
            {demo.atmosphere.cards.map((card) => (
              <Surface className="overflow-hidden p-0" key={card.title}>
                <div className="relative min-h-[280px]">
                  <Image alt={card.title} className="object-cover" fill sizes="(max-width: 1024px) 100vw, 30vw" src={card.image} />
                  <div className="absolute inset-0 bg-[linear-gradient(180deg,rgba(8,9,12,0.12),rgba(8,9,12,0.76))]" />
                  <div className="absolute inset-x-0 bottom-0 p-6">
                    <h3 className="text-2xl text-white">{card.title}</h3>
                    <p className="mt-3 text-sm leading-7 text-white/76">{card.body}</p>
                  </div>
                </div>
              </Surface>
            ))}
          </AnimatedGrid>
        </div>
      </section>

      <section className={sectionClass} id="services">
        <div className={shellClass}>
          <SectionLead eyebrow={demo.services.eyebrow} title={demo.services.title} description={demo.services.description} />

          <div className="mt-12 grid gap-6 lg:grid-cols-[minmax(0,0.9fr)_minmax(0,1.1fr)]">
            <Reveal preset="card">
              <Surface className="h-full p-6 sm:p-8" strong>
                <p className="text-[10px] uppercase tracking-[0.28em] text-[color:var(--monarch-accent)]">{demo.services.featured.accent}</p>
                <h3 className={cn(displayFontClass, "mt-4 max-w-[10ch] text-[clamp(2.8rem,4vw,4.2rem)] leading-[0.9] tracking-[-0.06em] text-[color:var(--monarch-ink)]")}>
                  {demo.services.featured.name}
                </h3>
                <p className="mt-5 max-w-[46ch] text-base leading-8 text-[color:var(--monarch-muted)]">{demo.services.featured.description}</p>
                <div className="mt-8 flex flex-wrap items-end gap-6">
                  <div>
                    <p className="text-[10px] uppercase tracking-[0.28em] text-[color:var(--monarch-muted)]">Pricing</p>
                    <p className="mt-2 text-3xl font-semibold text-[color:var(--monarch-ink)]">{demo.services.featured.price}</p>
                  </div>
                  <div>
                    <p className="text-[10px] uppercase tracking-[0.28em] text-[color:var(--monarch-muted)]">Duration</p>
                    <p className="mt-2 text-3xl font-semibold text-[color:var(--monarch-ink)]">{demo.services.featured.duration}</p>
                  </div>
                </div>
                <div className="mt-8 flex flex-wrap gap-3">
                  <ButtonLink href="#booking">Reservar el pack</ButtonLink>
                  <ButtonLink href={demo.contact.whatsappHref} variant="secondary" external>
                    WhatsApp
                  </ButtonLink>
                </div>
              </Surface>
            </Reveal>

            <Reveal preset="card">
              <Surface className="p-6 sm:p-8">
                {demo.services.items.map((item) => (
                  <ServiceRow item={item} key={item.name} />
                ))}
              </Surface>
            </Reveal>
          </div>
        </div>
      </section>

      <section className={sectionClass}>
        <div className={shellClass}>
          <div className="grid gap-6 lg:grid-cols-[minmax(0,0.9fr)_minmax(0,1.1fr)]">
            <SectionLead eyebrow={demo.about.eyebrow} title={demo.about.title} description={demo.about.narrative} />

            <Reveal preset="card">
              <Surface className="p-6 sm:p-8">
                <p className="text-base leading-8 text-[color:var(--monarch-muted)]">{demo.about.detail}</p>
                <div className="mt-8 grid gap-4 sm:grid-cols-3">
                  {demo.about.pillars.map((pillar) => (
                    <div className="rounded-[24px] border border-white/8 bg-white/[0.03] p-5" key={pillar.title}>
                      <h3 className="text-xl text-[color:var(--monarch-ink)]">{pillar.title}</h3>
                      <p className="mt-3 text-sm leading-7 text-[color:var(--monarch-muted)]">{pillar.body}</p>
                    </div>
                  ))}
                </div>
                <div className="mt-8 rounded-[28px] border border-[color:var(--monarch-line)] bg-[color:var(--monarch-accent-soft)] p-6">
                  <p className={cn(displayFontClass, "text-[2rem] leading-[1.02] tracking-[-0.05em] text-[color:var(--monarch-ink)]")}>
                    “{demo.about.quote}”
                  </p>
                  <p className="mt-4 text-[11px] uppercase tracking-[0.28em] text-[color:var(--monarch-muted)]">{demo.about.quoteAuthor}</p>
                </div>
              </Surface>
            </Reveal>
          </div>
        </div>
      </section>

      <section className={sectionClass} id="booking">
        <div className={shellClass}>
          <div className="grid gap-6 lg:grid-cols-[minmax(0,0.82fr)_minmax(0,1.18fr)]">
            <SectionLead eyebrow={demo.booking.eyebrow} title={demo.booking.title} description={demo.booking.description} />

            <Reveal preset="card">
              <Surface className="p-6 sm:p-8" strong>
                <div className="flex flex-wrap gap-2.5">
                  {demo.booking.chips.map((chip) => (
                    <span
                      className="rounded-full border border-[color:var(--monarch-line)] bg-white/[0.04] px-4 py-2 text-[10px] uppercase tracking-[0.28em] text-[color:var(--monarch-muted)]"
                      key={chip}
                    >
                      {chip}
                    </span>
                  ))}
                </div>

                <div className="mt-8 grid gap-4 md:grid-cols-2">
                  {demo.booking.options.map((option) => (
                    <div className="rounded-[24px] border border-white/8 bg-white/[0.03] p-5" key={option.label}>
                      <p className="text-[10px] uppercase tracking-[0.28em] text-[color:var(--monarch-muted)]">{option.label}</p>
                      <div className="mt-4 flex flex-wrap gap-2">
                        {option.values.map((value) => (
                          <span
                            className="rounded-full border border-white/8 bg-white/[0.05] px-3.5 py-2 text-sm text-[color:var(--monarch-ink)]"
                            key={value}
                          >
                            {value}
                          </span>
                        ))}
                      </div>
                    </div>
                  ))}
                </div>

                <div className="mt-8 flex flex-wrap gap-3">
                  <ButtonLink href={getSimilarRequestHrefFromQuoteHref(demo.quoteHref)}>Contacto</ButtonLink>
                  <ButtonLink href={demo.contact.phoneHref} variant="secondary">
                    <PhoneCall className="h-4 w-4" />
                    Call the studio
                  </ButtonLink>
                </div>
              </Surface>
            </Reveal>
          </div>
        </div>
      </section>

      <section className={sectionClass}>
        <div className={shellClass}>
          <SectionLead eyebrow={demo.testimonials.eyebrow} title={demo.testimonials.title} description={demo.testimonials.description} align="center" />

          <Reveal className="mt-8 flex flex-wrap justify-center gap-2.5" preset="card">
            {demo.testimonials.stats.map((stat) => (
              <span
                className="rounded-full border border-[color:var(--monarch-line)] bg-white/[0.04] px-4 py-2 text-[10px] uppercase tracking-[0.28em] text-[color:var(--monarch-muted)]"
                key={stat}
              >
                {stat}
              </span>
            ))}
          </Reveal>

          <AnimatedGrid className="mt-10 grid gap-4 lg:grid-cols-3" preset="card">
            {demo.testimonials.items.map((item) => (
              <TestimonialCard item={item} key={item.author} />
            ))}
          </AnimatedGrid>
        </div>
      </section>

      <section className={cn(sectionClass, "pb-24")} id="contact">
        <div className={shellClass}>
          <div className="grid gap-6 lg:grid-cols-[minmax(0,0.84fr)_minmax(0,1.16fr)]">
            <SectionLead eyebrow={demo.contact.eyebrow} title={demo.contact.title} description={demo.contact.description} />

            <Reveal preset="card">
              <Surface className="p-6 sm:p-8" strong>
                <div className="grid gap-6 lg:grid-cols-[minmax(0,0.92fr)_minmax(0,1.08fr)]">
                  <div>
                    <div className="flex flex-wrap gap-3">
                      <ButtonLink href={demo.contact.whatsappHref} external>
                        <MessageCircle className="h-4 w-4" />
                        WhatsApp
                      </ButtonLink>
                      <ButtonLink href={demo.contact.phoneHref} variant="secondary">
                        <PhoneCall className="h-4 w-4" />
                        {demo.contact.phone}
                      </ButtonLink>
                    </div>

                    <div className="mt-8 space-y-5">
                      <div>
                        <p className="text-[10px] uppercase tracking-[0.28em] text-[color:var(--monarch-muted)]">Address</p>
                        <p className="mt-2 text-lg text-[color:var(--monarch-ink)]">{demo.contact.address}</p>
                        <p className="mt-2 text-sm text-[color:var(--monarch-muted)]">{demo.contact.locationLabel}</p>
                      </div>
                      <div>
                        <p className="text-[10px] uppercase tracking-[0.28em] text-[color:var(--monarch-muted)]">Email</p>
                        <p className="mt-2 text-lg text-[color:var(--monarch-ink)]">{demo.contact.email}</p>
                      </div>
                      <div className="rounded-[24px] border border-white/8 bg-white/[0.03] p-5">
                        <div className="flex items-center gap-2 text-[color:var(--monarch-accent)]">
                          <MapPin className="h-4 w-4" />
                          <span className="text-[10px] uppercase tracking-[0.28em] text-[color:var(--monarch-muted)]">Local feel</span>
                        </div>
                        <p className="mt-3 text-sm leading-7 text-[color:var(--monarch-muted)]">
                          Phone-first contact and WhatsApp support keep the business credible on mobile, while the address and schedule provide the local trust signals needed for a premium appointment-led studio.
                        </p>
                      </div>
                    </div>
                  </div>

                  <div className="space-y-4">
                    <div className="rounded-[24px] border border-white/8 bg-white/[0.03] p-5">
                      <div className="flex items-center gap-2 text-[color:var(--monarch-accent)]">
                        <Clock3 className="h-4 w-4" />
                        <span className="text-[10px] uppercase tracking-[0.28em] text-[color:var(--monarch-muted)]">Opening hours</span>
                      </div>
                      <div className="mt-4 space-y-3">
                        {demo.contact.hours.map((item) => (
                          <div className="flex items-center justify-between gap-4 border-t border-white/8 pt-3 first:border-t-0 first:pt-0" key={item.day}>
                            <span className="text-sm text-[color:var(--monarch-muted)]">{item.day}</span>
                            <span className="text-sm text-[color:var(--monarch-ink)]">{item.value}</span>
                          </div>
                        ))}
                      </div>
                    </div>

                    {demo.contact.notes.map((note) => (
                      <div className="rounded-[24px] border border-white/8 bg-white/[0.03] p-5" key={note.title}>
                        <p className="text-[10px] uppercase tracking-[0.28em] text-[color:var(--monarch-accent)]">{note.title}</p>
                        <p className="mt-3 text-sm leading-7 text-[color:var(--monarch-muted)]">{note.body}</p>
                      </div>
                    ))}
                  </div>
                </div>
              </Surface>
            </Reveal>
          </div>
        </div>
      </section>

      <footer className="border-t border-white/8 px-4 py-8 sm:px-6 lg:px-8">
        <div className="mx-auto flex max-w-[1760px] flex-col gap-6 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <p className={cn(displayFontClass, "text-[2rem] italic tracking-[-0.05em] text-[color:var(--monarch-ink)]")}>{demo.pageMeta.businessName}</p>
            <p className="mt-2 max-w-2xl text-sm leading-7 text-[color:var(--monarch-muted)]">{demo.footer.tagline}</p>
          </div>

          <div className="flex flex-wrap items-center gap-4">
            {demo.footer.links.map((link) => (
              <Link
                className="text-[11px] uppercase tracking-[0.28em] text-[color:var(--monarch-muted)] transition hover:text-[color:var(--monarch-ink)]"
                href={link.href}
                key={link.href}
              >
                {link.label}
              </Link>
            ))}
            <ButtonLink href="#booking" variant="secondary" className="min-h-11 px-5">
              <CalendarDays className="h-4 w-4" />
              Reservar ahora
            </ButtonLink>
          </div>
        </div>
      </footer>
      <CatalogDemoBridge backHref={demo.backHref} businessName={demo.pageMeta.businessName} quoteHref={demo.quoteHref} sector={demo.pageMeta.sector} />
    </main>
  ), { locale: demoLocale });
}
