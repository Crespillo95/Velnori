"use client";

import type { CSSProperties, FormEvent, ReactNode } from "react";
import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { motion, useReducedMotion } from "framer-motion";
import {
  ArrowLeft,
  ArrowUpRight,
  BadgeCheck,
  Clock3,
  Mail,
  MapPin,
  PhoneCall,
  Scissors,
  Sparkles,
  Star
} from "lucide-react";

import { BarberHeroStage } from "@/components/demo/barber-demo/barber-hero-stage";
import { Reveal } from "@/components/motion/reveal";
import { AnimatedGrid } from "@/components/motion/stagger";
import type { BarberDemoDefinition, BarberThemePresetKey } from "@/lib/demo/barber-demo";
import {
  getSimilarRequestHrefFromQuoteHref,
  shouldUseDocumentNavigationHref
} from "@/lib/marketing/similar-request";
import { buildCanonicalDemoPath } from "@/lib/seo/demo-routes";
import { cn } from "@/lib/utils";
import { useLocale } from "@/components/i18n/locale-provider";
import { localizeDemoNode } from "@/lib/i18n/demo-translations";

const containerClass = "mx-auto w-full max-w-[1540px] px-4 sm:px-6 lg:px-8";
const sectionClass = "relative py-20 sm:py-24 lg:py-32";
const displayFontClass = "[font-family:var(--barber-font-display)]";
const bodyFontClass = "[font-family:var(--barber-font-body)]";
const pillClass =
  "inline-flex items-center gap-2 rounded-full border border-[color:var(--barber-line)] bg-white/[0.04] px-4 py-2 text-[10px] font-medium uppercase tracking-[0.3em] text-[color:var(--barber-muted)] backdrop-blur-xl";
const primaryButtonClass =
  "inline-flex min-h-12 items-center justify-center rounded-full px-6 text-sm font-semibold tracking-[0.04em] transition duration-300 hover:-translate-y-0.5";
const secondaryButtonClass =
  "inline-flex min-h-12 items-center justify-center rounded-full border border-[color:var(--barber-line)] bg-white/[0.04] px-6 text-sm font-medium tracking-[0.03em] text-[color:var(--barber-ink)] transition duration-300 hover:-translate-y-0.5 hover:bg-white/[0.08]";
const inputClass =
  "h-12 w-full rounded-[18px] border border-[color:var(--barber-line)] bg-white/[0.03] px-4 text-sm text-[color:var(--barber-ink)] outline-none transition focus:border-white/30 focus:bg-white/[0.05] focus:ring-2 focus:ring-white/10";

function formatEuro(value: number) {
  return new Intl.NumberFormat("es-ES", {
    style: "currency",
    currency: "EUR",
    maximumFractionDigits: 0
  }).format(value);
}

function splitHeadline(headline: string) {
  const words = headline.split(" ");
  const splitIndex = Math.ceil(words.length / 2);

  return [words.slice(0, splitIndex).join(" "), words.slice(splitIndex).join(" ")] as const;
}

function getThemeStyle(demo: BarberDemoDefinition): CSSProperties {
  const theme = demo.themePresets[demo.activeTheme].palette;

  return {
    "--barber-bg": theme.bg,
    "--barber-bg-soft": theme.bgSoft,
    "--barber-panel": theme.panel,
    "--barber-panel-soft": theme.panelSoft,
    "--barber-line": theme.line,
    "--barber-ink": theme.ink,
    "--barber-muted": theme.muted,
    "--barber-accent": theme.accent,
    "--barber-accent-strong": theme.accentStrong,
    "--barber-accent-soft": theme.accentSoft,
    "--barber-steel": theme.steel,
    "--barber-gold": theme.gold,
    "--barber-wood": theme.wood,
    "--barber-glow": theme.glow,
    "--barber-cta-ink": theme.ctaInk,
    "--barber-font-display": "\"Avenir Next Condensed\", \"Avenir Next\", \"Plus Jakarta Sans\", \"Segoe UI\", sans-serif",
    "--barber-font-body": "\"Avenir Next\", \"Plus Jakarta Sans\", \"Segoe UI\", sans-serif"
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
      className={cn("rounded-[28px] border border-[color:var(--barber-line)] backdrop-blur-2xl", className)}
      style={{
        backgroundImage: strong
          ? "linear-gradient(180deg, rgba(255,255,255,0.06), rgba(255,255,255,0.02)), linear-gradient(135deg, rgba(255,255,255,0.04), transparent 68%)"
          : "linear-gradient(180deg, rgba(255,255,255,0.05), rgba(255,255,255,0.02))",
        backgroundColor: strong ? "var(--barber-panel)" : "var(--barber-panel-soft)",
        boxShadow: strong ? "0 34px 120px rgba(0, 0, 0, 0.34)" : "0 24px 80px rgba(0, 0, 0, 0.26)"
      }}
    >
      {children}
    </div>
  );
}

function DemoButton({
  href,
  children,
  variant = "primary",
  className,
  external = false,
  style
}: {
  href: string;
  children: ReactNode;
  variant?: "primary" | "secondary";
  className?: string;
  external?: boolean;
  style?: CSSProperties;
}) {
  const classes = cn(variant === "primary" ? primaryButtonClass : secondaryButtonClass, className);

  if (external || shouldUseDocumentNavigationHref(href)) {
    return (
      <a
        className={classes}
        href={href}
        rel={external ? "noreferrer" : undefined}
        style={style}
        target={external ? "_blank" : undefined}
      >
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
  description,
  align = "left"
}: {
  eyebrow: string;
  title: string;
  description: string;
  align?: "left" | "center";
}) {
  return (
    <Reveal className={cn("space-y-5", align === "center" ? "mx-auto max-w-3xl text-center" : "max-w-2xl")} preset="text">
      <span className={pillClass}>{eyebrow}</span>
      <h2 className={cn(displayFontClass, "text-[clamp(2.5rem,5vw,4.9rem)] leading-[0.9] tracking-[-0.055em] text-[color:var(--barber-ink)]")}>
        {title}
      </h2>
      <p className="max-w-[64ch] text-base leading-8 text-[color:var(--barber-muted)]">{description}</p>
    </Reveal>
  );
}

function DemoReadinessCard({
  title,
  body,
  items
}: {
  title: string;
  body: string;
  items: readonly string[];
}) {
  return (
    <Surface className="h-full p-6 sm:p-7">
      <div className="space-y-5">
        <div>
          <p className="text-[10px] uppercase tracking-[0.28em] text-[color:var(--barber-muted)]">{title}</p>
          <p className="mt-3 text-sm leading-7 text-[color:var(--barber-muted)]">{body}</p>
        </div>
        <div className="flex flex-wrap gap-2">
          {items.map((item) => (
            <span
              className="rounded-full border border-white/10 bg-white/[0.04] px-3 py-1.5 text-[10px] uppercase tracking-[0.22em] text-[color:var(--barber-muted)]"
              key={item}
            >
              {item}
            </span>
          ))}
        </div>
      </div>
    </Surface>
  );
}

function ServiceCategoryCard({
  category
}: {
  category: BarberDemoDefinition["services"]["categories"][number];
}) {
  return (
    <Surface className="group h-full p-6 sm:p-7">
      <div className="flex h-full flex-col gap-6">
        <div className="space-y-3">
          <span className="inline-flex rounded-full bg-[color:var(--barber-accent-soft)] px-3 py-1 text-[10px] uppercase tracking-[0.28em] text-[color:var(--barber-accent)]">
            {category.label}
          </span>
          <p className="text-sm leading-7 text-[color:var(--barber-muted)]">{category.description}</p>
        </div>
        <div className="space-y-4">
          {category.items.map((item) => (
            <div
              className="rounded-[22px] border border-white/8 bg-white/[0.03] p-4 transition duration-300 group-hover:border-white/12 group-hover:bg-white/[0.05]"
              key={item.name}
            >
              <div className="flex items-start justify-between gap-3">
                <div>
                  <h3 className="text-base font-medium text-[color:var(--barber-ink)]">{item.name}</h3>
                  <p className="mt-2 text-sm leading-7 text-[color:var(--barber-muted)]">{item.description}</p>
                </div>
                <div className="text-right">
                  <p className="text-sm font-medium text-[color:var(--barber-ink)]">{formatEuro(item.priceFrom)}</p>
                  <p className="mt-1 text-xs uppercase tracking-[0.2em] text-[color:var(--barber-muted)]">
                    {item.durationMinutes} min
                  </p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </Surface>
  );
}

function LookbookCard({
  item,
  featured = false
}: {
  item: BarberDemoDefinition["lookbook"]["items"][number];
  featured?: boolean;
}) {
  return (
    <Surface className="group overflow-hidden p-0" strong>
      <div className={cn("relative overflow-hidden", featured ? "min-h-[520px]" : "min-h-[320px]")}>
        <Image
          alt={item.title}
          className="object-cover transition duration-700 group-hover:scale-[1.04]"
          fill
          sizes={featured ? "(max-width: 1024px) 100vw, 45vw" : "(max-width: 1024px) 100vw, 24vw"}
          src={item.image}
        />
        <div className="absolute inset-0 bg-[linear-gradient(180deg,rgba(8,8,8,0.08),rgba(8,8,8,0.78))]" />
        <div className="absolute inset-x-0 bottom-0 space-y-3 p-6 sm:p-8">
          <p className="text-[10px] uppercase tracking-[0.3em] text-white/62">{item.focus}</p>
          <h3 className={cn(displayFontClass, featured ? "max-w-[10ch] text-4xl" : "text-2xl")}>{item.title}</h3>
          <p className="max-w-[46ch] text-sm leading-7 text-white/74">{item.result}</p>
          <p className="max-w-[46ch] text-sm leading-7 text-white/58">{item.caption}</p>
        </div>
      </div>
    </Surface>
  );
}

function BarberCard({
  barber
}: {
  barber: BarberDemoDefinition["team"]["items"][number];
}) {
  return (
    <Surface className="overflow-hidden p-0" strong>
      <div className="relative aspect-[0.92] overflow-hidden">
        <Image alt={barber.name} className="object-cover" fill sizes="(max-width: 1024px) 100vw, 28vw" src={barber.image} />
        <div className="absolute inset-0 bg-[linear-gradient(180deg,rgba(8,8,8,0.08),rgba(8,8,8,0.7))]" />
      </div>
      <div className="space-y-4 p-6">
        <div>
          <p className="text-[10px] uppercase tracking-[0.3em] text-[color:var(--barber-muted)]">{barber.role}</p>
          <h3 className={cn(displayFontClass, "mt-2 text-3xl leading-[0.95] tracking-[-0.04em] text-[color:var(--barber-ink)]")}>
            {barber.name}
          </h3>
        </div>
        <p className="text-sm leading-7 text-[color:var(--barber-muted)]">{barber.bio}</p>
        <div className="flex flex-wrap gap-2">
          {barber.specialties.map((specialty) => (
            <span
              className="rounded-full border border-white/10 bg-white/[0.04] px-3 py-1.5 text-[10px] uppercase tracking-[0.22em] text-[color:var(--barber-muted)]"
              key={specialty}
            >
              {specialty}
            </span>
          ))}
        </div>
      </div>
    </Surface>
  );
}

function ProductStoryCard({
  story
}: {
  story: BarberDemoDefinition["products"]["items"][number];
}) {
  return (
    <Surface className="h-full p-6 sm:p-7">
      <div className="space-y-4">
        <div className="flex items-center gap-3">
          <div className="h-10 w-10 rounded-[14px] bg-[color:var(--barber-accent-soft)]" />
          <p className="text-[10px] uppercase tracking-[0.3em] text-[color:var(--barber-muted)]">{story.eyebrow}</p>
        </div>
        <h3 className="text-2xl font-medium text-[color:var(--barber-ink)]">{story.title}</h3>
        <p className="text-sm leading-7 text-[color:var(--barber-muted)]">{story.body}</p>
        <div className="rounded-[22px] border border-white/8 bg-white/[0.04] p-4 text-sm leading-7 text-[color:var(--barber-ink)]">
          {story.benefit}
        </div>
      </div>
    </Surface>
  );
}

function ThemePresetCard({
  demo,
  presetKey,
  active
}: {
  demo: BarberDemoDefinition;
  presetKey: BarberThemePresetKey;
  active: boolean;
}) {
  const preset = demo.themePresets[presetKey];

  return (
    <Link
      aria-current={active ? "page" : undefined}
      className={cn(
        "block rounded-[24px] border p-5 transition duration-300 hover:-translate-y-1",
        active
          ? "border-transparent"
          : "border-[color:var(--barber-line)] bg-white/[0.03]"
      )}
      href={`${buildCanonicalDemoPath(demo.slug, {
        categorySlug: demo.categorySlug,
        sector: demo.pageMeta.sector
      })}?theme=${presetKey}`}
      scroll={false}
      style={
        active
          ? {
              backgroundImage: "linear-gradient(135deg, var(--barber-accent), var(--barber-accent-strong))",
              color: "var(--barber-cta-ink)",
              boxShadow: "0 22px 58px rgba(0, 0, 0, 0.24)"
            }
          : undefined
      }
    >
      <p className="text-[10px] uppercase tracking-[0.28em]">{preset.label}</p>
      <p className={cn(displayFontClass, "mt-3 text-2xl leading-[0.94] tracking-[-0.04em]")}>{preset.useCase}</p>
      <p className="mt-3 text-sm leading-7">{preset.note}</p>
    </Link>
  );
}

export function BarberDemoPage({ demo }: { demo: BarberDemoDefinition }) {
    const { locale: demoLocale } = useLocale();
const reduceMotion = useReducedMotion();
  const [bookingPreviewSubmitted, setBookingPreviewSubmitted] = useState(false);
  const themeStyle = getThemeStyle(demo);
  const [heroLead, heroAccent] = splitHeadline(demo.hero.title);
  const [featuredLook, ...supportingLooks] = demo.lookbook.items;
  const activeTheme = demo.themePresets[demo.activeTheme];
  const themeKeys = Object.keys(demo.themePresets) as BarberThemePresetKey[];

  function handleBookingPreviewSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setBookingPreviewSubmitted(true);
  }

  return localizeDemoNode( (
    <main
      className={cn(
        "relative min-h-screen overflow-x-clip bg-[color:var(--barber-bg)] text-[color:var(--barber-ink)]",
        bodyFontClass
      )}
      style={themeStyle}
    >
      <div
        className="pointer-events-none absolute inset-0"
        style={{
          backgroundImage: [
            "linear-gradient(180deg, rgba(255,255,255,0.03), transparent 18%)",
            "radial-gradient(circle at 16% 14%, var(--barber-glow), transparent 24%)",
            "radial-gradient(circle at 86% 12%, rgba(255,255,255,0.05), transparent 20%)",
            "radial-gradient(circle at 72% 78%, var(--barber-accent-soft), transparent 18%)",
            "linear-gradient(to right, rgba(255,255,255,0.03) 1px, transparent 1px)",
            "linear-gradient(to bottom, rgba(255,255,255,0.025) 1px, transparent 1px)"
          ].join(", "),
          backgroundSize: "auto, auto, auto, auto, 140px 140px, 140px 140px"
        }}
      />

      <motion.div
        animate={reduceMotion ? undefined : { opacity: [0.45, 0.7, 0.48], scale: [1, 1.03, 1] }}
        className="pointer-events-none absolute inset-0"
        style={{
          backgroundImage: [
            "radial-gradient(circle at 50% 10%, rgba(255,255,255,0.06), transparent 28%)",
            "radial-gradient(circle at 50% 55%, rgba(255,255,255,0.03), transparent 40%)"
          ].join(", "),
          mixBlendMode: "screen"
        }}
        transition={reduceMotion ? undefined : { duration: 16, repeat: Number.POSITIVE_INFINITY, ease: "easeInOut" }}
      />

      <header className="sticky top-0 z-50 px-4 py-4 sm:px-6 lg:px-8">
        <div className="mx-auto flex max-w-[1780px] items-center justify-between gap-3 rounded-full border border-[color:var(--barber-line)] bg-black/24 px-4 py-3 shadow-[0_20px_50px_rgba(0,0,0,0.28)] backdrop-blur-2xl sm:px-5">
          <div className="flex min-w-0 items-center gap-3">
            <Link className={pillClass} href={demo.backHref}>
              <ArrowLeft className="h-3.5 w-3.5" />
              Volver
            </Link>
            <div className="min-w-0">
              <p className="truncate text-[11px] uppercase tracking-[0.28em] text-[color:var(--barber-muted)]">Demo barbería</p>
              <p className="truncate text-sm font-semibold text-[color:var(--barber-ink)]">{demo.model.name}</p>
            </div>
          </div>

          <nav className="hidden items-center gap-2 lg:flex">
            {demo.navigation.map((item) => (
              <Link
                className="rounded-full px-4 py-2 text-xs uppercase tracking-[0.24em] text-[color:var(--barber-muted)] transition hover:bg-white/6 hover:text-[color:var(--barber-ink)]"
                href={item.href}
                key={item.href}
              >
                {item.label}
              </Link>
            ))}
          </nav>

          <div className="flex items-center gap-2">
            <DemoButton
              className="hidden md:inline-flex"
              href={getSimilarRequestHrefFromQuoteHref(demo.quoteHref)}
              variant="secondary"
            >
              Contacto
            </DemoButton>
            <DemoButton href="#booking">Reservar ahora</DemoButton>
          </div>
        </div>
      </header>

      <section className="relative px-4 pb-16 pt-8 sm:px-6 lg:px-8 lg:pb-24 lg:pt-10">
        <div className="mx-auto grid max-w-[1780px] gap-10 lg:grid-cols-[minmax(0,0.9fr)_minmax(0,1.1fr)] lg:items-center xl:gap-16">
          <div className="relative z-10 max-w-[700px]">
            <Reveal preset="metric">
              <div className={pillClass}>
                <Scissors className="h-3.5 w-3.5 text-[color:var(--barber-accent)]" />
                {demo.hero.eyebrow}
              </div>
            </Reveal>

            <Reveal
              as="h1"
              className={cn(
                displayFontClass,
                "mt-6 max-w-[10ch] text-[clamp(3.3rem,9vw,7rem)] leading-[0.84] tracking-[-0.065em] text-[color:var(--barber-ink)]"
              )}
              delay={0.04}
              preset="text"
            >
              {heroLead} <span className="text-[color:var(--barber-accent)]">{heroAccent}</span>
            </Reveal>

            <Reveal as="p" className="mt-6 max-w-2xl text-xl leading-8 text-[color:var(--barber-gold)] sm:text-2xl" delay={0.08} preset="text">
              {demo.hero.statement}
            </Reveal>

            <Reveal as="p" className="mt-5 max-w-2xl text-base leading-8 text-[color:var(--barber-muted)] sm:text-lg" delay={0.12} preset="text">
              {demo.hero.description}
            </Reveal>

            <Reveal className="mt-8 flex flex-wrap gap-3" delay={0.16} preset="cta">
              <DemoButton
                className="shadow-[0_22px_58px_rgba(0,0,0,0.3)]"
                href="#booking"
                style={
                  {
                    backgroundImage: "linear-gradient(135deg, var(--barber-accent), var(--barber-accent-strong))",
                    color: "var(--barber-cta-ink)"
                  } as CSSProperties
                }
              >
                {demo.pageMeta.secondaryCta}
              </DemoButton>
              <DemoButton href="#services" variant="secondary">
                {demo.pageMeta.primaryCta}
              </DemoButton>
            </Reveal>

            <Reveal className="mt-8 flex flex-wrap gap-2.5" delay={0.2} preset="card">
              {demo.hero.badges.map((badge) => (
                <span className={pillClass} key={badge}>
                  {badge}
                </span>
              ))}
            </Reveal>

            <AnimatedGrid className="mt-10 grid gap-4 sm:grid-cols-3" preset="metric" stagger={0.1}>
              {demo.hero.stats.map((stat) => (
                <Surface className="p-5" key={stat.label}>
                  <p className="text-[11px] uppercase tracking-[0.26em] text-[color:var(--barber-muted)]">{stat.label}</p>
                  <p className={cn(displayFontClass, "mt-3 text-3xl leading-[0.92] tracking-[-0.04em] text-[color:var(--barber-ink)]")}>
                    {stat.value}
                  </p>
                </Surface>
              ))}
            </AnimatedGrid>
          </div>

          <Reveal className="relative" delay={0.1} preset="image">
            <BarberHeroStage demo={demo} />
          </Reveal>
        </div>
      </section>

      <section className="border-t border-white/6 py-12 sm:py-14">
        <div className={containerClass}>
          <div className="mb-8 flex flex-col gap-5 lg:flex-row lg:items-end lg:justify-between">
            <Reveal className="max-w-3xl space-y-4" preset="text">
              <span className={pillClass}>Demo readiness</span>
              <h2 className={cn(displayFontClass, "text-[clamp(2.1rem,4vw,3.8rem)] leading-[0.92] tracking-[-0.05em]")}>
                {demo.demoMeta.title}
              </h2>
              <p className="text-base leading-8 text-[color:var(--barber-muted)]">{demo.demoMeta.description}</p>
            </Reveal>

            <Surface className="max-w-md p-5">
              <div className="flex items-start gap-4">
                <Sparkles className="mt-1 h-5 w-5 text-[color:var(--barber-accent)]" />
                <p className="text-sm leading-7 text-[color:var(--barber-muted)]">
                  {demo.demoDescription}
                </p>
              </div>
            </Surface>
          </div>

          <AnimatedGrid className="grid gap-5 lg:grid-cols-3" preset="card" stagger={0.08}>
            <DemoReadinessCard body={demo.demoMeta.description} items={demo.demoMeta.adaptableTo} title="Adaptable to" />
            <DemoReadinessCard
              body="La estructura ya separa navegación, contenidos, servicios, equipo y CTAs para poder reutilizarla en varias marcas del mismo nicho."
              items={demo.model.features}
              title="Commercial signals"
            />
            <DemoReadinessCard
              body="Preparado para conectar más adelante con datos reales, formularios, disponibilidad y automatizaciones de seguimiento."
              items={demo.demoMeta.integrations}
              title="Future integrations"
            />
          </AnimatedGrid>
        </div>
      </section>

      <section className={sectionClass} id="experience">
        <div className={containerClass}>
          <div className="grid gap-10 lg:grid-cols-[0.92fr_1.08fr] lg:items-start">
            <SectionIntro eyebrow="Signature experience" title={demo.experience.heading} description={demo.experience.body} />

            <AnimatedGrid className="grid gap-5 sm:grid-cols-2" preset="card" stagger={0.08}>
              {demo.experience.cards.map((card) => (
                <Surface className="h-full p-6 sm:p-7" key={card.title}>
                  <div className="space-y-4">
                    <span className="inline-flex rounded-full bg-[color:var(--barber-accent-soft)] px-3 py-1 text-[10px] uppercase tracking-[0.28em] text-[color:var(--barber-accent)]">
                      {card.kicker}
                    </span>
                    <h3 className="text-2xl font-medium text-[color:var(--barber-ink)]">{card.title}</h3>
                    <p className="text-sm leading-7 text-[color:var(--barber-muted)]">{card.body}</p>
                  </div>
                </Surface>
              ))}
            </AnimatedGrid>
          </div>
        </div>
      </section>

      <section className={sectionClass} id="services">
        <div className={containerClass}>
          <div className="mb-12 flex flex-col gap-8 lg:flex-row lg:items-end lg:justify-between">
            <SectionIntro eyebrow="Services" title={demo.services.heading} description={demo.services.body} />
            <div className="flex flex-wrap gap-3">
              {demo.services.categories.map((category) => (
                <span className={pillClass} key={category.id}>
                  {category.label}
                </span>
              ))}
            </div>
          </div>

          <AnimatedGrid className="grid gap-5 xl:grid-cols-2" preset="card" stagger={0.08}>
            {demo.services.categories.map((category) => (
              <ServiceCategoryCard category={category} key={category.id} />
            ))}
          </AnimatedGrid>
        </div>
      </section>

      <section className={sectionClass} id="lookbook">
        <div className={containerClass}>
          <div className="mb-12 flex flex-col gap-8 lg:flex-row lg:items-end lg:justify-between">
            <SectionIntro eyebrow="Lookbook / cuts and style" title={demo.lookbook.heading} description={demo.lookbook.body} />
            <Surface className="max-w-md p-5">
              <div className="flex items-start gap-4">
                <Star className="mt-1 h-5 w-5 fill-current text-[color:var(--barber-accent)]" />
                <p className="text-sm leading-7 text-[color:var(--barber-muted)]">
                  Editorial, pero comercial: cada resultado explica estilo, técnica y nivel percibido.
                </p>
              </div>
            </Surface>
          </div>

          <div className="grid gap-5 lg:grid-cols-[1.08fr_0.92fr]">
            <Reveal preset="image">
              <LookbookCard featured item={featuredLook} />
            </Reveal>
            <AnimatedGrid className="grid gap-5 md:grid-cols-2 lg:grid-cols-1" preset="image" stagger={0.08}>
              {supportingLooks.map((item) => (
                <LookbookCard item={item} key={item.title} />
              ))}
            </AnimatedGrid>
          </div>
        </div>
      </section>

      <section className={sectionClass} id="team">
        <div className={containerClass}>
          <div className="mb-12 flex flex-col gap-8 lg:flex-row lg:items-end lg:justify-between">
            <SectionIntro eyebrow="Barbers / team" title={demo.team.heading} description={demo.team.body} />
            <Surface className="max-w-sm p-5">
              <div className="flex items-start gap-4">
                <BadgeCheck className="mt-1 h-5 w-5 text-[color:var(--barber-accent)]" />
                <p className="text-sm leading-7 text-[color:var(--barber-muted)]">
                  Especialidades claras, bios cortas y tono de confianza. Sin sensación corporativa.
                </p>
              </div>
            </Surface>
          </div>

          <AnimatedGrid className="grid gap-5 lg:grid-cols-3" preset="image" stagger={0.08}>
            {demo.team.items.map((barber) => (
              <BarberCard barber={barber} key={barber.name} />
            ))}
          </AnimatedGrid>
        </div>
      </section>

      <section className={sectionClass}>
        <div className={containerClass}>
          <div className="grid gap-5 lg:grid-cols-[0.94fr_1.06fr]">
            <Reveal preset="image">
              <Surface className="relative min-h-[540px] overflow-hidden p-0" strong>
                <Image
                  alt="Premium barber products and grooming station"
                  className="object-cover"
                  fill
                  sizes="(max-width: 1024px) 100vw, 40vw"
                  src="https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?auto=format&fit=crop&w=1200&q=80"
                />
                <div className="absolute inset-0 bg-[linear-gradient(180deg,rgba(8,8,8,0.08),rgba(8,8,8,0.82))]" />
                <div className="absolute inset-x-0 bottom-0 space-y-4 p-8">
                  <span className={pillClass}>Products and grooming</span>
                  <h2 className={cn(displayFontClass, "max-w-[9ch] text-[clamp(2.4rem,4vw,4.8rem)] leading-[0.92] tracking-[-0.05em]")}>
                    {demo.products.heading}
                  </h2>
                  <p className="max-w-[48ch] text-sm leading-7 text-white/72">{demo.products.body}</p>
                </div>
              </Surface>
            </Reveal>

            <AnimatedGrid className="grid gap-5 md:grid-cols-3" preset="card" stagger={0.08}>
              {demo.products.items.map((story) => (
                <ProductStoryCard key={story.title} story={story} />
              ))}
            </AnimatedGrid>
          </div>
        </div>
      </section>

      <section className={sectionClass}>
        <div className={containerClass}>
          <div className="mb-12 flex flex-col gap-8 lg:flex-row lg:items-end lg:justify-between">
            <SectionIntro eyebrow="Testimonials" title={demo.testimonials.heading} description={demo.testimonials.body} />
            <DemoButton href="#booking" variant="secondary">
              Empezar reserva
            </DemoButton>
          </div>

          <AnimatedGrid className="grid gap-5 lg:grid-cols-3" preset="card" stagger={0.09}>
            {demo.testimonials.items.map((testimonial) => (
              <Surface className="h-full p-6 sm:p-7" key={testimonial.author}>
                <div className="flex h-full flex-col justify-between gap-8">
                  <div className="space-y-5">
                    <div className="flex items-center gap-1 text-[color:var(--barber-accent)]">
                      {Array.from({ length: 5 }).map((_, index) => (
                        <Star className="h-4 w-4 fill-current" key={index} />
                      ))}
                    </div>
                    <p className={cn(displayFontClass, "text-2xl leading-[1.08] tracking-[-0.03em] text-[color:var(--barber-ink)]")}>
                      "{testimonial.quote}"
                    </p>
                  </div>
                  <div className="space-y-1">
                    <p className="text-sm font-medium text-[color:var(--barber-ink)]">{testimonial.author}</p>
                    <p className="text-sm text-[color:var(--barber-muted)]">
                      {testimonial.role} · {testimonial.service}
                    </p>
                  </div>
                </div>
              </Surface>
            ))}
          </AnimatedGrid>
        </div>
      </section>

      <section className={sectionClass} id="booking">
        <div className={containerClass}>
          <Surface className="overflow-hidden p-0" strong>
            <div className="grid gap-0 lg:grid-cols-[0.92fr_1.08fr]">
              <div className="relative overflow-hidden border-b border-[color:var(--barber-line)] px-6 py-10 sm:px-8 lg:border-b-0 lg:border-r lg:py-12 xl:px-10">
                <div
                  className="pointer-events-none absolute inset-0"
                  style={{
                    backgroundImage: [
                      "radial-gradient(circle at 20% 18%, var(--barber-glow), transparent 28%)",
                      "linear-gradient(180deg, rgba(255,255,255,0.05), transparent 26%)"
                    ].join(", ")
                  }}
                />
                <div className="relative space-y-6">
                  <span className={pillClass}>Booking CTA</span>
                  <h2 className={cn(displayFontClass, "max-w-[10ch] text-[clamp(2.4rem,4vw,4.8rem)] leading-[0.92] tracking-[-0.05em]")}>
                    {demo.booking.heading}
                  </h2>
                  <p className="max-w-[46ch] text-base leading-8 text-[color:var(--barber-muted)]">{demo.booking.body}</p>

                  <div className="space-y-4">
                    {demo.booking.chips.map((item) => (
                      <div className="flex items-center gap-3" key={item}>
                        <BadgeCheck className="h-5 w-5 text-[color:var(--barber-accent)]" />
                        <span className="text-sm text-[color:var(--barber-muted)]">{item}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>

              <div className="px-6 py-10 sm:px-8 lg:py-12 xl:px-10">
                <div className="mb-4 rounded-[22px] border border-[color:var(--barber-line)] bg-white/[0.03] px-4 py-4 text-sm leading-7 text-[color:var(--barber-muted)]">
                  <p className="text-[11px] uppercase tracking-[0.24em] text-[color:var(--barber-accent)]">Demo interactiva</p>
                  <p className="mt-2">
                    Esta reserva es una vista de catálogo. No confirma citas reales desde la demo:
                    al continuar validas el flujo y después puedes pedir una versión conectada a tu negocio.
                  </p>
                </div>
                <form className="grid gap-4 md:grid-cols-2" onSubmit={handleBookingPreviewSubmit}>
                  <label className="space-y-2 text-sm text-[color:var(--barber-muted)]">
                    <span>Servicio</span>
                    <select className={inputClass} defaultValue={demo.booking.preview.services[0]} name="service">
                      {demo.booking.preview.services.map((service) => (
                        <option className="bg-[#161413]" key={service} value={service}>
                          {service}
                        </option>
                      ))}
                    </select>
                  </label>

                  <label className="space-y-2 text-sm text-[color:var(--barber-muted)]">
                    <span>Fecha</span>
                    <select className={inputClass} defaultValue={demo.booking.preview.dates[0]} name="date">
                      {demo.booking.preview.dates.map((date) => (
                        <option className="bg-[#161413]" key={date} value={date}>
                          {date}
                        </option>
                      ))}
                    </select>
                  </label>

                  <label className="space-y-2 text-sm text-[color:var(--barber-muted)]">
                    <span>Hora</span>
                    <select className={inputClass} defaultValue={demo.booking.preview.times[0]} name="time">
                      {demo.booking.preview.times.map((time) => (
                        <option className="bg-[#161413]" key={time} value={time}>
                          {time}
                        </option>
                      ))}
                    </select>
                  </label>

                  <label className="space-y-2 text-sm text-[color:var(--barber-muted)]">
                    <span>Barbero</span>
                    <select className={inputClass} defaultValue={demo.booking.preview.barbers[0]} name="barber">
                      {demo.booking.preview.barbers.map((barber) => (
                        <option className="bg-[#161413]" key={barber} value={barber}>
                          {barber}
                        </option>
                      ))}
                    </select>
                  </label>

                  <label className="space-y-2 text-sm text-[color:var(--barber-muted)] md:col-span-2">
                    <span>Notas</span>
                    <textarea
                      className={cn(inputClass, "min-h-[132px] resize-none py-3")}
                      name="notes"
                      placeholder="Tipo de corte, referencias, barba, disponibilidad o preferencias de producto."
                    />
                  </label>

                  <div className="md:col-span-2 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
                    <p className="text-sm leading-7 text-[color:var(--barber-muted)]">
                      Luego puede conectarse a confirmación por email, SMS, calendario y CRM.
                    </p>
                    <button
                      className={primaryButtonClass}
                      style={{
                        backgroundImage: "linear-gradient(135deg, var(--barber-accent), var(--barber-accent-strong))",
                        color: "var(--barber-cta-ink)",
                        boxShadow: "0 22px 48px rgba(0, 0, 0, 0.28)"
                      }}
                      type="submit"
                    >
                      Continuar a reserva
                    </button>
                  </div>
                </form>
                {bookingPreviewSubmitted ? (
                  <div
                    aria-live="polite"
                    className="mt-4 rounded-[22px] border border-[color:var(--barber-accent)]/30 bg-[color:var(--barber-accent)]/10 px-4 py-4 text-sm leading-7 text-[color:var(--barber-ink)]"
                    role="status"
                  >
                    <p className="text-[11px] uppercase tracking-[0.24em] text-[color:var(--barber-accent)]">Reserva de demo completada</p>
                    <p className="mt-2">
                      La demo no bloquea huecos reales. Si te interesa una experiencia de reserva
                      como esta, pide una versión conectada a tu agenda y confirmación real.
                    </p>
                  </div>
                ) : null}
              </div>
            </div>
          </Surface>
        </div>
      </section>

      <section className={sectionClass} id="contact">
        <div className={containerClass}>
          <div className="mb-12 flex flex-col gap-8 lg:flex-row lg:items-end lg:justify-between">
            <SectionIntro eyebrow="Contact / location" title={demo.contact.heading} description={demo.contact.body} />
            <div className="flex flex-wrap gap-3">
              <DemoButton href={`tel:${demo.contact.phone.replace(/\s+/g, "")}`} variant="secondary">
                Llamar
              </DemoButton>
              <DemoButton href={`mailto:${demo.contact.email}`} variant="secondary">
                Escribir
              </DemoButton>
            </div>
          </div>

          <div className="grid gap-5 lg:grid-cols-[0.88fr_1.12fr]">
            <div className="grid gap-5">
              <Surface className="p-6 sm:p-7">
                <div className="space-y-5">
                  <div className="flex items-start gap-4">
                    <MapPin className="mt-1 h-5 w-5 text-[color:var(--barber-accent)]" />
                    <div>
                      <p className="text-[10px] uppercase tracking-[0.3em] text-[color:var(--barber-muted)]">Address</p>
                      <p className="mt-2 text-base leading-7 text-[color:var(--barber-ink)]">{demo.contact.address}</p>
                    </div>
                  </div>

                  <div className="flex items-start gap-4">
                    <PhoneCall className="mt-1 h-5 w-5 text-[color:var(--barber-accent)]" />
                    <div>
                      <p className="text-[10px] uppercase tracking-[0.3em] text-[color:var(--barber-muted)]">Phone</p>
                      <Link className="mt-2 block text-base text-[color:var(--barber-ink)]" href={`tel:${demo.contact.phone.replace(/\s+/g, "")}`}>
                        {demo.contact.phone}
                      </Link>
                    </div>
                  </div>

                  <div className="flex items-start gap-4">
                    <Mail className="mt-1 h-5 w-5 text-[color:var(--barber-accent)]" />
                    <div>
                      <p className="text-[10px] uppercase tracking-[0.3em] text-[color:var(--barber-muted)]">Email</p>
                      <Link className="mt-2 block text-base text-[color:var(--barber-ink)]" href={`mailto:${demo.contact.email}`}>
                        {demo.contact.email}
                      </Link>
                    </div>
                  </div>
                </div>
              </Surface>

              <Surface className="p-6 sm:p-7">
                <div className="space-y-5">
                  <div className="flex items-center gap-3">
                    <Clock3 className="h-5 w-5 text-[color:var(--barber-accent)]" />
                    <p className="text-[10px] uppercase tracking-[0.3em] text-[color:var(--barber-muted)]">Opening hours</p>
                  </div>
                  <div className="space-y-3">
                    {demo.contact.hours.map((entry) => (
                      <div className="flex items-center justify-between gap-3 border-b border-white/6 pb-3 text-sm" key={entry.day}>
                        <span className="text-[color:var(--barber-ink)]">{entry.day}</span>
                        <span className="text-[color:var(--barber-muted)]">{entry.value}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </Surface>
            </div>

            <Surface className="overflow-hidden p-0" strong>
              <div className="relative min-h-[560px] md:min-h-[420px]">
                <div
                  className="absolute inset-0"
                  style={{
                    backgroundColor: "var(--barber-bg-soft)",
                    backgroundImage: [
                      "linear-gradient(to right, rgba(255,255,255,0.06) 1px, transparent 1px)",
                      "linear-gradient(to bottom, rgba(255,255,255,0.06) 1px, transparent 1px)",
                      "radial-gradient(circle at 34% 28%, var(--barber-glow), transparent 18%)",
                      "radial-gradient(circle at 70% 58%, rgba(255,255,255,0.08), transparent 22%)"
                    ].join(", "),
                    backgroundSize: "78px 78px, 78px 78px, auto, auto"
                  }}
                />
                <div className="absolute inset-6 rounded-[24px] border border-[color:var(--barber-line)]" />
                <div className="absolute left-[48%] top-[48%] flex -translate-x-1/2 -translate-y-1/2 items-center gap-3 rounded-full border border-white/12 bg-black/20 px-4 py-3 backdrop-blur-xl">
                  <MapPin className="h-4 w-4 text-[color:var(--barber-accent)]" />
                  <span className="text-sm text-[color:var(--barber-ink)]">{demo.contact.mapLabel}</span>
                </div>
                <div className="absolute bottom-6 left-6 right-6 grid gap-4 md:grid-cols-3">
                  {demo.contact.notes.map((note) => (
                    <div className="rounded-[22px] border border-[color:var(--barber-line)] bg-white/[0.03] backdrop-blur-xl" key={note.title}>
                      <div className="p-4">
                        <p className="text-[10px] uppercase tracking-[0.28em] text-[color:var(--barber-muted)]">{note.title}</p>
                        <p className="mt-2 text-sm leading-7 text-[color:var(--barber-ink)]">{note.body}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </Surface>
          </div>
        </div>
      </section>

      <section className="relative pb-14">
        <div className={containerClass}>
          <Surface className="p-6 sm:p-7">
            <div className="mb-6 flex flex-col gap-4 lg:flex-row lg:items-end lg:justify-between">
              <div className="max-w-2xl space-y-3">
                <p className="text-[10px] uppercase tracking-[0.3em] text-[color:var(--barber-muted)]">Direcciones de marca</p>
                <h3 className={cn(displayFontClass, "text-3xl tracking-[-0.04em] text-[color:var(--barber-ink)]")}>
                  Un mismo demo, cinco direcciones de marca listas para barberías distintas.
                </h3>
                <p className="text-sm leading-7 text-[color:var(--barber-muted)]">
                  El preset activo es <span className="text-[color:var(--barber-ink)]">{activeTheme.label}</span>. Cambia color, atmósfera y señal comercial sin rehacer la página.
                </p>
              </div>
              <div className="rounded-full border border-[color:var(--barber-line)] bg-white/[0.04] px-4 py-2 text-[10px] uppercase tracking-[0.28em] text-[color:var(--barber-muted)]">
                {activeTheme.useCase}
              </div>
            </div>

            <div className="grid gap-4 lg:grid-cols-5">
              {themeKeys.map((presetKey) => (
                <ThemePresetCard active={presetKey === demo.activeTheme} demo={demo} key={presetKey} presetKey={presetKey} />
              ))}
            </div>
          </Surface>
        </div>
      </section>

      <footer className="border-t border-white/6 py-8">
        <div className={containerClass}>
          <div className="flex flex-col gap-5 lg:flex-row lg:items-center lg:justify-between">
            <div>
              <p className={cn(displayFontClass, "text-2xl tracking-[-0.04em] text-[color:var(--barber-ink)]")}>{demo.pageMeta.businessName}</p>
              <p className="mt-2 text-sm text-[color:var(--barber-muted)]">{demo.footer.tagline}</p>
            </div>

            <div className="flex flex-wrap gap-3">
              {demo.footer.links.map((link) => (
                <DemoButton href={link.href} key={link.href} variant="secondary">
                  {link.label}
                </DemoButton>
              ))}
              <DemoButton
                href="#booking"
                style={
                  {
                    backgroundImage: "linear-gradient(135deg, var(--barber-accent), var(--barber-accent-strong))",
                    color: "var(--barber-cta-ink)"
                  } as CSSProperties
                }
              >
                Reservar ahora
                <ArrowUpRight className="ml-2 h-4 w-4" />
              </DemoButton>
            </div>
          </div>
        </div>
      </footer>
    </main>
  ), { locale: demoLocale });
}
