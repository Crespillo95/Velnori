"use client";

import type { CSSProperties, ReactNode } from "react";
import Image from "next/image";
import Link from "next/link";
import { motion, useReducedMotion } from "framer-motion";
import { ArrowLeft, ArrowUpRight, Check, Clock3, Mail, MapPin, PhoneCall, Sparkles } from "lucide-react";

import { CatalogDemoBridge } from "@/components/demo/catalog-demo-bridge";
import { AnimatedGrid } from "@/components/motion/stagger";
import { Reveal, RevealCta, RevealImage, RevealText } from "@/components/motion/reveal";
import { premiumRestaurantDemo, type PremiumRestaurantDemoDefinition } from "@/lib/demo/premium-restaurant-demo";
import {
  getSimilarRequestHrefFromQuoteHref,
  shouldUseDocumentNavigationHref
} from "@/lib/marketing/similar-request";
import { cn } from "@/lib/utils";

type PremiumRestaurantDemoPageProps = {
  demo?: PremiumRestaurantDemoDefinition;
};

const containerClass = "mx-auto w-full max-w-[1600px] px-4 sm:px-6 lg:px-8";
const sectionClass = "relative py-16 sm:py-20 lg:py-28";
const displayFontClass = "[font-family:var(--restaurant-font-display)]";
const bodyFontClass = "[font-family:var(--restaurant-font-body)]";
const panelClass =
  "rounded-[32px] border border-[color:var(--restaurant-line)] bg-[color:var(--restaurant-panel)] shadow-[0_30px_110px_rgba(6,2,1,0.34)] backdrop-blur-2xl";
const softPanelClass =
  "rounded-[28px] border border-[color:var(--restaurant-line)] bg-[color:var(--restaurant-panel-soft)] shadow-[0_20px_70px_rgba(6,2,1,0.22)] backdrop-blur-2xl";
const pillClass =
  "inline-flex items-center gap-2 rounded-full border border-[color:var(--restaurant-line)] bg-white/7 px-4 py-2 text-[10px] font-medium uppercase tracking-[0.3em] text-[color:var(--restaurant-muted)]";

function getThemeStyle(demo: PremiumRestaurantDemoDefinition): CSSProperties {
  const palette = demo.palette;

  return {
    ["--restaurant-bg" as string]: palette.bg,
    ["--restaurant-bg-soft" as string]: palette.bgSoft,
    ["--restaurant-panel" as string]: palette.panel,
    ["--restaurant-panel-soft" as string]: palette.panelSoft,
    ["--restaurant-line" as string]: palette.line,
    ["--restaurant-line-strong" as string]: palette.lineStrong,
    ["--restaurant-ink" as string]: palette.ink,
    ["--restaurant-muted" as string]: palette.muted,
    ["--restaurant-accent" as string]: palette.accent,
    ["--restaurant-accent-strong" as string]: palette.accentStrong,
    ["--restaurant-accent-soft" as string]: palette.accentSoft,
    ["--restaurant-olive" as string]: palette.olive,
    ["--restaurant-saffron" as string]: palette.saffron,
    ["--restaurant-cocoa" as string]: palette.cocoa,
    ["--restaurant-cta-ink" as string]: palette.ctaInk,
    ["--restaurant-font-display" as string]:
      "\"Cormorant Garamond\", \"Iowan Old Style\", \"Palatino Linotype\", Georgia, serif",
    ["--restaurant-font-body" as string]: "\"Avenir Next\", \"Plus Jakarta Sans\", \"Segoe UI\", sans-serif"
  };
}

function RestaurantButton({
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
      ? "border-transparent bg-[linear-gradient(135deg,var(--restaurant-accent),var(--restaurant-accent-strong))] text-[color:var(--restaurant-cta-ink)] shadow-[0_18px_44px_rgba(207,125,76,0.28)] hover:-translate-y-0.5 hover:brightness-105"
      : variant === "secondary"
        ? "border border-[color:var(--restaurant-line-strong)] bg-white/8 text-[color:var(--restaurant-ink)] hover:-translate-y-0.5 hover:bg-white/12"
        : "border border-transparent bg-transparent text-[color:var(--restaurant-muted)] hover:bg-white/8 hover:text-[color:var(--restaurant-ink)]";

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
          <Sparkles className="h-3.5 w-3.5 text-[color:var(--restaurant-accent-strong)]" />
          {eyebrow}
        </span>
      </Reveal>
      <RevealText
        as="h2"
        className={cn(
          displayFontClass,
          "mt-5 text-[clamp(3rem,5vw,5.4rem)] leading-[0.9] tracking-[-0.055em] text-[color:var(--restaurant-ink)]",
          align === "center" ? "mx-auto max-w-[12ch]" : "max-w-[12ch]"
        )}
      >
        {title}
      </RevealText>
      <Reveal as="p" className={cn(bodyFontClass, "mt-5 text-base leading-8 text-[color:var(--restaurant-muted)] sm:text-lg")} delay={0.08} preset="text">
        {body}
      </Reveal>
    </div>
  );
}

function MarqueeStrip({ items }: { items: string[] }) {
  const reduceMotion = useReducedMotion();
  const repeated = [...items, ...items, ...items];

  return (
    <div className="overflow-hidden rounded-full border border-[color:var(--restaurant-line)] bg-[rgba(255,255,255,0.05)] py-3 shadow-[inset_0_1px_0_rgba(255,255,255,0.05)]">
      <motion.div
        animate={reduceMotion ? undefined : { x: ["0%", "-33.333%"] }}
        className="flex w-max min-w-full gap-3 pr-3"
        transition={{ duration: 28, ease: "linear", repeat: Infinity }}
      >
        {repeated.map((item, index) => (
          <span
            className="inline-flex items-center gap-3 rounded-full border border-[color:var(--restaurant-line)] bg-[rgba(255,255,255,0.05)] px-4 py-1.5 text-[11px] uppercase tracking-[0.24em] text-[color:var(--restaurant-muted)]"
            key={`${item}-${index}`}
          >
            <span className="h-2 w-2 rounded-full bg-[color:var(--restaurant-accent)]" />
            {item}
          </span>
        ))}
      </motion.div>
    </div>
  );
}

function TopBar({ demo }: { demo: PremiumRestaurantDemoDefinition }) {
  return (
    <div className="sticky top-0 z-40 px-3 pt-3 sm:px-6 sm:pt-5 lg:px-8">
      <div className={containerClass}>
        <div className="flex items-center justify-between gap-3 rounded-full border border-[color:var(--restaurant-line)] bg-[rgba(22,13,11,0.72)] px-3 py-3 shadow-[0_18px_42px_rgba(6,2,1,0.3)] backdrop-blur-2xl sm:px-5">
          <div className="flex min-w-0 items-center gap-3">
            <Link
              className="inline-flex min-h-10 items-center gap-2 rounded-full px-3 text-sm text-[color:var(--restaurant-muted)] transition duration-300 hover:bg-white/8 hover:text-[color:var(--restaurant-ink)]"
              href={demo.backHref}
            >
              <ArrowLeft className="h-4 w-4" />
              Volver
            </Link>
            <div className="min-w-0">
              <p className="truncate text-[11px] uppercase tracking-[0.28em] text-[color:var(--restaurant-muted)]">Restaurant demo</p>
              <p className="truncate text-sm font-medium text-[color:var(--restaurant-ink)]">{demo.model.name}</p>
            </div>
          </div>

          <nav className="hidden items-center gap-2 lg:flex">
            {demo.navigation.map((item) => (
              <Link
                className="rounded-full px-4 py-2 text-xs uppercase tracking-[0.22em] text-[color:var(--restaurant-muted)] transition duration-300 hover:bg-white/8 hover:text-[color:var(--restaurant-ink)]"
                href={item.href}
                key={item.href}
              >
                {item.label}
              </Link>
            ))}
          </nav>

          <RestaurantButton
            className="min-h-10 px-4 text-xs sm:px-5 sm:text-sm"
            href={getSimilarRequestHrefFromQuoteHref(demo.quoteHref)}
            variant="secondary"
          >
            Pedir algo similar
          </RestaurantButton>
        </div>
      </div>
    </div>
  );
}

function StatCard({ label, value }: { label: string; value: string }) {
  return (
    <div className={cn(softPanelClass, "px-4 py-4 sm:px-5")}>
      <p className="text-[10px] uppercase tracking-[0.28em] text-[color:var(--restaurant-muted)]">{label}</p>
      <p className={cn(displayFontClass, "mt-3 text-[2rem] leading-[0.92] tracking-[-0.05em] text-[color:var(--restaurant-ink)]")}>{value}</p>
    </div>
  );
}

function SignatureCard({ item }: { item: PremiumRestaurantDemoDefinition["signatures"]["items"][number] }) {
  return (
    <article className={cn(panelClass, "h-full overflow-hidden")}>
      <div className="relative aspect-[1/1.08] overflow-hidden">
        <Image alt={item.name} className="object-cover" fill sizes="(min-width: 1024px) 28vw, 100vw" src={item.image} />
        <div className="absolute inset-0 bg-[linear-gradient(180deg,rgba(22,13,11,0.04),rgba(22,13,11,0.2)_36%,rgba(22,13,11,0.74)_100%)]" />
        <div className="absolute inset-x-5 bottom-5">
          <div className="flex items-center justify-between gap-3">
            <span className="inline-flex items-center rounded-full border border-white/14 bg-white/10 px-3 py-1.5 text-[10px] uppercase tracking-[0.24em] text-white/84">
              {item.course}
            </span>
            <span className="text-sm font-medium uppercase tracking-[0.18em] text-white/84">{item.price}</span>
          </div>
        </div>
      </div>
      <div className="space-y-3 p-5 sm:p-6">
        <h3 className={cn(displayFontClass, "text-[2rem] leading-[0.96] tracking-[-0.04em] text-[color:var(--restaurant-ink)]")}>{item.name}</h3>
        <p className={cn(bodyFontClass, "text-sm leading-7 text-[color:var(--restaurant-muted)]")}>{item.description}</p>
        <div className="flex flex-wrap gap-2">
          {item.tags.map((tag) => (
            <span className="rounded-full border border-[color:var(--restaurant-line)] bg-white/6 px-3 py-1 text-[10px] uppercase tracking-[0.22em] text-[color:var(--restaurant-muted)]" key={tag}>
              {tag}
            </span>
          ))}
        </div>
        <div className="border-t border-[color:var(--restaurant-line)] pt-4 text-[11px] uppercase tracking-[0.22em] text-[color:var(--restaurant-accent-strong)]">
          {item.note}
        </div>
      </div>
    </article>
  );
}

function MenuCategoryCard({ item }: { item: PremiumRestaurantDemoDefinition["menu"]["categories"][number] }) {
  return (
    <article className={cn(softPanelClass, "h-full p-5 sm:p-6")}>
      <p className="text-[10px] uppercase tracking-[0.28em] text-[color:var(--restaurant-accent-strong)]">{item.eyebrow}</p>
      <h3 className={cn(displayFontClass, "mt-3 text-[2rem] leading-[0.96] tracking-[-0.04em] text-[color:var(--restaurant-ink)]")}>{item.title}</h3>
      <p className={cn(bodyFontClass, "mt-3 text-sm leading-7 text-[color:var(--restaurant-muted)]")}>{item.summary}</p>
      <div className="mt-6 grid gap-4 border-t border-[color:var(--restaurant-line)] pt-5">
        {item.items.map((entry) => (
          <div className="grid gap-2 border-b border-[color:var(--restaurant-line)] pb-4 last:border-b-0 last:pb-0" key={entry.name}>
            <div className="flex items-start justify-between gap-4">
              <p className="text-sm font-medium uppercase tracking-[0.12em] text-[color:var(--restaurant-ink)]">{entry.name}</p>
              <span className="shrink-0 text-sm font-medium text-[color:var(--restaurant-accent-strong)]">{entry.price}</span>
            </div>
            <p className="text-sm leading-7 text-[color:var(--restaurant-muted)]">{entry.detail}</p>
          </div>
        ))}
      </div>
    </article>
  );
}

function GalleryCard({ item }: { item: PremiumRestaurantDemoDefinition["gallery"]["items"][number] }) {
  return (
    <article className={cn(panelClass, "overflow-hidden", item.span)}>
      <div className="relative aspect-[1.08/1] sm:aspect-[1.18/1]">
        <Image alt={item.title} className="object-cover" fill sizes="(min-width: 1024px) 48vw, 100vw" src={item.image} />
        <div className="absolute inset-0 bg-[linear-gradient(180deg,rgba(22,13,11,0.04),rgba(22,13,11,0.18)_34%,rgba(22,13,11,0.76)_100%)]" />
      </div>
      <div className="space-y-3 p-5 sm:p-6">
        <h3 className={cn(displayFontClass, "text-[2rem] leading-[0.96] tracking-[-0.04em] text-[color:var(--restaurant-ink)]")}>{item.title}</h3>
        <p className={cn(bodyFontClass, "text-sm leading-7 text-[color:var(--restaurant-muted)]")}>{item.caption}</p>
      </div>
    </article>
  );
}

export function PremiumRestaurantDemoPage({ demo = premiumRestaurantDemo }: PremiumRestaurantDemoPageProps) {
  return (
    <main
      className={cn(bodyFontClass, "relative min-h-screen overflow-hidden bg-[color:var(--restaurant-bg)] pb-24 text-[color:var(--restaurant-ink)] sm:pb-0")}
      style={getThemeStyle(demo)}
    >
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_top,rgba(239,187,104,0.1),transparent_28%),radial-gradient(circle_at_14%_18%,rgba(207,125,76,0.16),transparent_20%),radial-gradient(circle_at_84%_16%,rgba(113,117,84,0.18),transparent_20%)]" />
      <div className="pointer-events-none absolute inset-0 opacity-20 [background-image:linear-gradient(to_right,rgba(255,255,255,0.035)_1px,transparent_1px),linear-gradient(to_bottom,rgba(255,255,255,0.03)_1px,transparent_1px)] [background-size:128px_128px]" />

      <TopBar demo={demo} />

      <section className="relative overflow-hidden pb-14 pt-10 sm:pb-16 sm:pt-12 lg:pb-24 lg:pt-16">
        <div className={containerClass}>
          <div className="grid gap-10 lg:grid-cols-[0.98fr_1.02fr] lg:items-start lg:gap-8 xl:gap-12">
            <div className="space-y-8 lg:pt-8">
              <Reveal preset="metric">
                <span className={pillClass}>{demo.hero.eyebrow}</span>
              </Reveal>
              <RevealText
                as="h1"
                className={cn(displayFontClass, "max-w-[11ch] text-[clamp(3.4rem,8vw,7.2rem)] leading-[0.84] tracking-[-0.065em] text-[color:var(--restaurant-ink)]")}
                delay={0.04}
              >
                {demo.hero.title}
              </RevealText>
              <Reveal as="p" className="max-w-[36rem] text-lg leading-8 text-[color:var(--restaurant-ink)] opacity-84 sm:text-[1.15rem]" delay={0.08} preset="text">
                {demo.hero.statement}
              </Reveal>
              <Reveal as="p" className="max-w-[38rem] text-base leading-8 text-[color:var(--restaurant-muted)]" delay={0.12} preset="text">
                {demo.hero.description}
              </Reveal>

              <div className="flex flex-wrap gap-2">
                {demo.hero.badges.map((badge) => (
                  <Reveal className="inline-flex" delay={0.14} key={badge} preset="metric">
                    <span className="rounded-full border border-[color:var(--restaurant-line)] bg-white/6 px-3 py-1.5 text-[11px] uppercase tracking-[0.22em] text-[color:var(--restaurant-muted)]">
                      {badge}
                    </span>
                  </Reveal>
                ))}
              </div>

              <RevealCta className="flex flex-col gap-3 sm:flex-row" delay={0.18}>
                <RestaurantButton href="#booking">{demo.pageMeta.primaryCta}</RestaurantButton>
                <RestaurantButton href="#menu" variant="secondary">
                  {demo.pageMeta.secondaryCta}
                </RestaurantButton>
              </RevealCta>

              <AnimatedGrid className="grid gap-4 sm:grid-cols-3" delay={0.22} preset="metric">
                {demo.hero.stats.map((item) => (
                  <StatCard key={item.label} label={item.label} value={item.value} />
                ))}
              </AnimatedGrid>
            </div>

            <div className="grid gap-5 lg:grid-cols-[1.16fr_0.84fr]">
              <RevealImage className={cn(panelClass, "overflow-hidden p-4 sm:p-5 lg:row-span-2")} delay={0.08}>
                <div className="relative overflow-hidden rounded-[28px] border border-white/10">
                  <div className="relative aspect-[0.96/1.12] sm:aspect-[1.12/1] lg:aspect-[0.9/1]">
                    <Image alt={`${demo.pageMeta.businessName} hero`} className="object-cover" fill priority sizes="(max-width: 1024px) 100vw, 38vw" src={demo.hero.image} />
                  </div>
                  <div className="absolute inset-0 bg-[linear-gradient(180deg,rgba(22,13,11,0.04),rgba(22,13,11,0.2)_34%,rgba(22,13,11,0.78)_100%)]" />
                </div>
              </RevealImage>

              <Reveal className={cn(softPanelClass, "p-5 sm:p-6 lg:col-start-2")} delay={0.14} preset="card">
                <p className="text-[10px] uppercase tracking-[0.28em] text-[color:var(--restaurant-accent-strong)]">{demo.hero.bookingCard.label}</p>
                <h2 className={cn(displayFontClass, "mt-3 text-[2rem] leading-[0.94] tracking-[-0.045em] text-[color:var(--restaurant-ink)]")}>{demo.hero.bookingCard.title}</h2>
                <p className="mt-3 text-sm leading-7 text-[color:var(--restaurant-muted)]">{demo.hero.bookingCard.body}</p>
                <div className="mt-5 flex flex-wrap gap-2">
                  {demo.hero.bookingCard.notes.map((note) => (
                    <span className="rounded-full border border-[color:var(--restaurant-line)] bg-white/6 px-3 py-1.5 text-[10px] uppercase tracking-[0.22em] text-[color:var(--restaurant-muted)]" key={note}>
                      {note}
                    </span>
                  ))}
                </div>
              </Reveal>

              <RevealImage className="lg:col-start-2" delay={0.2}>
                <div className={cn(panelClass, "overflow-hidden p-3 sm:p-4")}>
                  <div className="relative overflow-hidden rounded-[24px] border border-white/10">
                    <div className="relative aspect-[0.94/1]">
                      <Image alt={`${demo.pageMeta.businessName} detail`} className="object-cover" fill sizes="(max-width: 1024px) 100vw, 18vw" src={demo.hero.secondaryImage} />
                    </div>
                    <div className="absolute inset-0 bg-[linear-gradient(180deg,rgba(22,13,11,0.04),rgba(22,13,11,0.26)_100%)]" />
                  </div>
                </div>
              </RevealImage>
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
                  <div className="relative aspect-[0.96/1.06] sm:aspect-[1.08/1]">
                    <Image alt={`${demo.pageMeta.businessName} story`} className="object-cover" fill sizes="(max-width: 1024px) 100vw, 46vw" src={demo.story.image} />
                  </div>
                  <div className="absolute inset-0 bg-[linear-gradient(180deg,rgba(22,13,11,0.04),rgba(22,13,11,0.22)_42%,rgba(22,13,11,0.74)_100%)]" />
                </div>
              </div>
            </RevealImage>

            <div className="space-y-6">
              <SectionIntro eyebrow={demo.story.eyebrow} title={demo.story.title} body={demo.story.body} />
              <AnimatedGrid className="grid gap-3" delay={0.06} preset="card">
                {demo.story.points.map((point) => (
                  <div className={cn(softPanelClass, "flex items-start gap-3 px-4 py-4")} key={point}>
                    <span className="mt-0.5 inline-flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-[color:var(--restaurant-accent-soft)] text-[color:var(--restaurant-accent-strong)]">
                      <Check className="h-4 w-4" />
                    </span>
                    <p className="text-sm leading-7 text-[color:var(--restaurant-muted)]">{point}</p>
                  </div>
                ))}
              </AnimatedGrid>
              <Reveal className={cn(panelClass, "p-6 sm:p-7")} delay={0.12} preset="card">
                <p className={cn(displayFontClass, "text-[2rem] leading-[1.02] tracking-[-0.04em] text-[color:var(--restaurant-ink)]")}>“{demo.story.quote.body}”</p>
                <p className="mt-5 text-base font-medium text-[color:var(--restaurant-ink)]">{demo.story.quote.name}</p>
                <p className="mt-1 text-sm text-[color:var(--restaurant-muted)]">{demo.story.quote.role}</p>
              </Reveal>
            </div>
          </div>
        </div>
      </section>

      <section className={sectionClass} id="signatures">
        <div className={containerClass}>
          <SectionIntro eyebrow="Signature menu" title={demo.signatures.heading} body={demo.signatures.body} />
          <AnimatedGrid className="mt-10 grid gap-5 lg:grid-cols-3" delay={0.08} preset="card">
            {demo.signatures.items.map((item) => (
              <SignatureCard item={item} key={item.name} />
            ))}
          </AnimatedGrid>
        </div>
      </section>

      <section className={sectionClass} id="menu">
        <div className={containerClass}>
          <SectionIntro align="center" eyebrow="Full menu preview" title={demo.menu.heading} body={demo.menu.body} />
          <AnimatedGrid className="mt-10 grid gap-5 lg:grid-cols-3" delay={0.1} preset="card">
            {demo.menu.categories.map((item) => (
              <MenuCategoryCard item={item} key={item.title} />
            ))}
          </AnimatedGrid>
        </div>
      </section>

      <section className={sectionClass} id="gallery">
        <div className={containerClass}>
          <SectionIntro eyebrow="Ambiance gallery" title={demo.gallery.heading} body={demo.gallery.body} />
          <AnimatedGrid className="mt-10 grid gap-5 lg:grid-cols-12" delay={0.08} preset="card">
            {demo.gallery.items.map((item) => (
              <GalleryCard item={item} key={item.title} />
            ))}
          </AnimatedGrid>
        </div>
      </section>

      <section className={sectionClass} id="booking">
        <div className={containerClass}>
          <Reveal preset="card">
            <div className={cn(panelClass, "overflow-hidden p-6 sm:p-8 lg:p-10")}>
              <div className="grid gap-8 lg:grid-cols-[0.98fr_1.02fr] lg:items-start">
                <div>
                  <span className={pillClass}>CTA de reserva</span>
                  <h2 className={cn(displayFontClass, "mt-5 max-w-[10ch] text-[clamp(3rem,5vw,5.3rem)] leading-[0.9] tracking-[-0.055em] text-[color:var(--restaurant-ink)]")}>
                    {demo.booking.heading}
                  </h2>
                  <p className="mt-5 max-w-[36rem] text-base leading-8 text-[color:var(--restaurant-muted)] sm:text-lg">{demo.booking.body}</p>

                  <div className="mt-5 flex flex-wrap gap-2">
                    {demo.booking.chips.map((chip) => (
                      <span className="rounded-full border border-[color:var(--restaurant-line)] bg-white/6 px-3 py-1.5 text-[11px] uppercase tracking-[0.22em] text-[color:var(--restaurant-muted)]" key={chip}>
                        {chip}
                      </span>
                    ))}
                  </div>

                  <div className="mt-6 grid gap-4 sm:grid-cols-3">
                    {demo.booking.summary.map((item) => (
                      <StatCard key={item.label} label={item.label} value={item.value} />
                    ))}
                  </div>
                </div>

                <div className="grid gap-4">
                  {demo.booking.bullets.map((item) => (
                    <div className={cn(softPanelClass, "flex items-start gap-3 px-4 py-4")} key={item}>
                      <span className="mt-0.5 inline-flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-[color:var(--restaurant-accent-soft)] text-[color:var(--restaurant-accent-strong)]">
                        <Check className="h-4 w-4" />
                      </span>
                      <p className="text-sm leading-7 text-[color:var(--restaurant-muted)]">{item}</p>
                    </div>
                  ))}

                  <div className={cn(softPanelClass, "p-5 sm:p-6")}>
                    <div className="flex flex-col gap-3 sm:flex-row">
                      <RestaurantButton className="sm:flex-1" href="#contact">
                        {demo.booking.ctaLabel}
                      </RestaurantButton>
                      <RestaurantButton className="sm:flex-1" href={demo.quoteHref} variant="secondary">
                        {demo.booking.secondaryCta}
                        <ArrowUpRight className="h-4 w-4" />
                      </RestaurantButton>
                    </div>
                    <p className="mt-4 text-sm leading-7 text-[color:var(--restaurant-muted)]">{demo.booking.note}</p>
                  </div>
                </div>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      <section className={sectionClass} id="contact">
        <div className={containerClass}>
          <div className="grid gap-8 lg:grid-cols-[0.94fr_1.06fr] lg:items-start">
            <div className="space-y-6">
              <SectionIntro eyebrow="Ubicacion y horarios" title={demo.contact.heading} body={demo.contact.body} />
              <div className={cn(panelClass, "grid gap-4 p-5 sm:p-6")}>
                <div className="flex items-start gap-3">
                  <span className="mt-1 inline-flex h-10 w-10 items-center justify-center rounded-full bg-[color:var(--restaurant-accent-soft)] text-[color:var(--restaurant-accent-strong)]">
                    <MapPin className="h-4 w-4" />
                  </span>
                  <div>
                    <p className="text-[10px] uppercase tracking-[0.26em] text-[color:var(--restaurant-muted)]">Address</p>
                    <p className="mt-2 text-sm leading-7 text-[color:var(--restaurant-ink)]">{demo.contact.address}</p>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <span className="mt-1 inline-flex h-10 w-10 items-center justify-center rounded-full bg-[color:var(--restaurant-accent-soft)] text-[color:var(--restaurant-accent-strong)]">
                    <PhoneCall className="h-4 w-4" />
                  </span>
                  <div>
                    <p className="text-[10px] uppercase tracking-[0.26em] text-[color:var(--restaurant-muted)]">Phone</p>
                    <p className="mt-2 text-sm leading-7 text-[color:var(--restaurant-ink)]">{demo.contact.phone}</p>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <span className="mt-1 inline-flex h-10 w-10 items-center justify-center rounded-full bg-[color:var(--restaurant-accent-soft)] text-[color:var(--restaurant-accent-strong)]">
                    <Mail className="h-4 w-4" />
                  </span>
                  <div>
                    <p className="text-[10px] uppercase tracking-[0.26em] text-[color:var(--restaurant-muted)]">Email</p>
                    <p className="mt-2 text-sm leading-7 text-[color:var(--restaurant-ink)]">{demo.contact.email}</p>
                  </div>
                </div>
              </div>
            </div>

            <div className="grid gap-5 lg:grid-cols-[0.92fr_1.08fr]">
              <div className={cn(softPanelClass, "p-5 sm:p-6")}>
                <div className="flex items-center gap-2">
                  <Clock3 className="h-4 w-4 text-[color:var(--restaurant-accent-strong)]" />
                  <p className="text-[10px] uppercase tracking-[0.26em] text-[color:var(--restaurant-muted)]">Opening hours</p>
                </div>
                <div className="mt-5 grid gap-4">
                  {demo.contact.hours.map((item) => (
                    <div className="flex items-start justify-between gap-4 border-b border-[color:var(--restaurant-line)] pb-4 last:border-b-0 last:pb-0" key={item.day}>
                      <p className="text-sm font-medium uppercase tracking-[0.12em] text-[color:var(--restaurant-ink)]">{item.day}</p>
                      <p className="text-sm leading-7 text-right text-[color:var(--restaurant-muted)]">{item.value}</p>
                    </div>
                  ))}
                </div>
              </div>

              <div className={cn(panelClass, "p-5 sm:p-6")}>
                <p className="text-[10px] uppercase tracking-[0.26em] text-[color:var(--restaurant-muted)]">Visit notes</p>
                <div className="mt-5 flex flex-wrap gap-2">
                  {demo.contact.badges.map((item) => (
                    <span className="rounded-full border border-[color:var(--restaurant-line)] bg-white/6 px-3 py-1.5 text-[10px] uppercase tracking-[0.22em] text-[color:var(--restaurant-muted)]" key={item}>
                      {item}
                    </span>
                  ))}
                </div>
                <div className="mt-6 flex flex-wrap gap-x-6 gap-y-3">
                  {demo.contact.social.map((item) => (
                    <Link className="text-sm text-[color:var(--restaurant-muted)] transition duration-300 hover:text-[color:var(--restaurant-ink)]" href={item.href} key={item.label}>
                      {item.label}
                    </Link>
                  ))}
                </div>
                <div className="mt-6">
                  <RestaurantButton href="#booking">Reservar mesa</RestaurantButton>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <footer className="relative border-t border-[color:var(--restaurant-line)] py-10 sm:py-12">
        <div className={containerClass}>
          <div className="grid gap-8 lg:grid-cols-[1fr_auto] lg:items-end">
            <div>
              <p className={cn(displayFontClass, "text-[2rem] leading-[0.95] tracking-[-0.05em] text-[color:var(--restaurant-ink)]")}>{demo.pageMeta.businessName}</p>
              <p className="mt-4 max-w-3xl text-sm leading-7 text-[color:var(--restaurant-muted)]">{demo.footer.tagline}</p>
            </div>

            <div className="flex flex-wrap gap-x-6 gap-y-3">
              {demo.footer.links.map((item) => (
                shouldUseDocumentNavigationHref(item.href) ? (
                  <a className="text-sm text-[color:var(--restaurant-muted)] transition duration-300 hover:text-[color:var(--restaurant-ink)]" href={item.href} key={item.href}>
                    {item.label}
                  </a>
                ) : (
                  <Link className="text-sm text-[color:var(--restaurant-muted)] transition duration-300 hover:text-[color:var(--restaurant-ink)]" href={item.href} key={item.href}>
                    {item.label}
                  </Link>
                )
              ))}
            </div>
          </div>
        </div>
      </footer>

      <div className="fixed inset-x-0 bottom-0 z-50 border-t border-[color:var(--restaurant-line)] bg-[rgba(22,13,11,0.9)] px-4 py-3 backdrop-blur-2xl sm:hidden">
        <div className="mx-auto flex max-w-[36rem] items-center justify-between gap-3">
          <div className="min-w-0">
            <p className="truncate text-[10px] uppercase tracking-[0.24em] text-[color:var(--restaurant-muted)]">Reserva recomendada</p>
            <p className="truncate text-sm font-medium text-[color:var(--restaurant-ink)]">{demo.pageMeta.primaryCta}</p>
          </div>
          <RestaurantButton className="min-h-11 px-5 text-sm" href="#booking">
            Reservar
          </RestaurantButton>
        </div>
      </div>
      <CatalogDemoBridge backHref={demo.backHref} businessName={demo.pageMeta.businessName} quoteHref={demo.quoteHref} sector={demo.pageMeta.sector} />
    </main>
  );
}
