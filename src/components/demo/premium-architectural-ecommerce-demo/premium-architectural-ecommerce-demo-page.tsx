"use client";

import type { CSSProperties, ReactNode } from "react";
import Image from "next/image";
import Link from "next/link";
import { motion, useReducedMotion, useScroll, useTransform } from "framer-motion";
import {
  ArrowLeft,
  ArrowUpRight,
  Check,
  ChevronRight,
  ShieldCheck,
  Sparkles,
  SwatchBook
} from "lucide-react";

import { CatalogDemoBridge } from "@/components/demo/catalog-demo-bridge";
import { AnimatedGrid } from "@/components/motion/stagger";
import { Reveal, RevealCta, RevealText, premiumEase } from "@/components/motion/reveal";
import {
  premiumArchitecturalEcommerceDemo,
  type PremiumArchitecturalEcommerceDemoDefinition
} from "@/lib/demo/premium-architectural-ecommerce-demo";
import {
  getSimilarRequestHrefFromQuoteHref,
  shouldUseDocumentNavigationHref
} from "@/lib/marketing/similar-request";
import { cn } from "@/lib/utils";
import { useLocale } from "@/components/i18n/locale-provider";
import { localizeDemoNode } from "@/lib/i18n/demo-translations";

type PremiumArchitecturalEcommerceDemoPageProps = {
  demo?: PremiumArchitecturalEcommerceDemoDefinition;
};

const containerClass = "mx-auto w-full max-w-[1560px] px-4 sm:px-6 lg:px-8";
const sectionClass = "relative py-16 sm:py-20 lg:py-28";
const displayFontClass = "[font-family:var(--kova-font-display)]";
const bodyFontClass = "[font-family:var(--kova-font-body)]";
const softPanelClass =
  "rounded-[32px] border border-[color:var(--kova-line)] bg-[color:var(--kova-panel)] shadow-[0_30px_90px_rgba(21,17,14,0.08)] backdrop-blur-2xl";
const strongPanelClass =
  "rounded-[40px] border border-[color:var(--kova-line-strong)] bg-[linear-gradient(180deg,rgba(255,255,255,0.84),rgba(242,237,229,0.92))] shadow-[0_42px_120px_rgba(21,17,14,0.1)] backdrop-blur-2xl";
const darkPanelClass =
  "rounded-[38px] border border-white/10 bg-[linear-gradient(180deg,rgba(20,18,18,0.94),rgba(11,11,12,0.96))] text-[#f4efe8] shadow-[0_42px_120px_rgba(10,9,10,0.32)]";
const pillClass =
  "inline-flex items-center gap-2 rounded-full border border-[color:var(--kova-line)] bg-white/74 px-4 py-2 text-[10px] font-medium uppercase tracking-[0.3em] text-[color:var(--kova-muted)]";

function getThemeStyle(demo: PremiumArchitecturalEcommerceDemoDefinition): CSSProperties {
  const palette = demo.palette;

  return {
    ["--kova-bg" as string]: palette.bg,
    ["--kova-bg-soft" as string]: palette.bgSoft,
    ["--kova-bg-strong" as string]: palette.bgStrong,
    ["--kova-panel" as string]: palette.panel,
    ["--kova-panel-soft" as string]: palette.panelSoft,
    ["--kova-line" as string]: palette.line,
    ["--kova-line-strong" as string]: palette.lineStrong,
    ["--kova-ink" as string]: palette.ink,
    ["--kova-muted" as string]: palette.muted,
    ["--kova-accent" as string]: palette.accent,
    ["--kova-accent-soft" as string]: palette.accentSoft,
    ["--kova-accent-strong" as string]: palette.accentStrong,
    ["--kova-steel" as string]: palette.steel,
    ["--kova-sand" as string]: palette.sand,
    ["--kova-moss" as string]: palette.moss,
    ["--kova-cta-ink" as string]: palette.ctaInk,
    ["--kova-font-display" as string]: "\"Avenir Next Condensed\", \"Avenir Next\", \"Segoe UI\", sans-serif",
    ["--kova-font-body" as string]: "\"Avenir Next\", \"Plus Jakarta Sans\", \"Segoe UI\", sans-serif",
    colorScheme: "light"
  };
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
  const classes =
    variant === "primary"
      ? "border-transparent bg-[linear-gradient(135deg,var(--kova-accent-strong),var(--kova-accent))] text-[color:var(--kova-cta-ink)] shadow-[0_20px_46px_rgba(90,55,34,0.18)] hover:-translate-y-0.5 hover:brightness-[1.03]"
      : variant === "secondary"
        ? "border border-[color:var(--kova-line-strong)] bg-white/78 text-[color:var(--kova-ink)] hover:-translate-y-0.5 hover:bg-white"
        : "border border-transparent bg-transparent text-[color:var(--kova-muted)] hover:bg-white/72 hover:text-[color:var(--kova-ink)]";

  const classNames = cn(
    "inline-flex min-h-12 items-center justify-center gap-2 rounded-full px-6 text-sm font-medium tracking-[0.02em] transition duration-300",
    classes,
    className
  );

  if (href.startsWith("#")) {
    return (
      <a className={classNames} href={href}>
        {children}
      </a>
    );
  }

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

function Surface({
  children,
  className,
  strong = false
}: {
  children: ReactNode;
  className?: string;
  strong?: boolean;
}) {
  return <div className={cn(strong ? strongPanelClass : softPanelClass, className)}>{children}</div>;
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
    <div className={cn("max-w-3xl", align === "center" ? "mx-auto text-center" : "")}>
      <Reveal preset="metric">
        <span className={cn(pillClass, align === "center" ? "justify-center" : undefined)}>
          <Sparkles className="h-3.5 w-3.5 text-[color:var(--kova-accent-strong)]" />
          {eyebrow}
        </span>
      </Reveal>
      <RevealText
        as="h2"
        className={cn(
          displayFontClass,
          "mt-5 text-[clamp(2.9rem,5vw,5.2rem)] font-semibold leading-[0.9] tracking-[-0.06em] text-[color:var(--kova-ink)]",
          align === "center" ? "mx-auto max-w-[12ch]" : "max-w-[12ch]"
        )}
      >
        {title}
      </RevealText>
      <Reveal
        as="p"
        className="mt-5 text-base leading-8 text-[color:var(--kova-muted)] sm:text-lg"
        delay={0.08}
        preset="text"
      >
        {body}
      </Reveal>
    </div>
  );
}

function TopBar({ demo }: { demo: PremiumArchitecturalEcommerceDemoDefinition }) {
  return (
    <div className="sticky top-0 z-40 px-3 pt-3 sm:px-6 sm:pt-5 lg:px-8">
      <div className={containerClass}>
        <div className="flex items-center justify-between gap-3 rounded-full border border-[color:var(--kova-line)] bg-[rgba(250,247,242,0.8)] px-3 py-3 shadow-[0_18px_40px_rgba(28,24,20,0.06)] backdrop-blur-2xl sm:px-4">
          <Link
            className="inline-flex min-h-10 items-center gap-2 rounded-full px-3 text-sm text-[color:var(--kova-muted)] transition duration-300 hover:bg-white/80 hover:text-[color:var(--kova-ink)]"
            href={demo.backHref}
          >
            <ArrowLeft className="h-4 w-4" />
            Volver al catalogo
          </Link>

          <div className="hidden items-center gap-6 lg:flex">
            {demo.navigation.map((item, index) => (
              <a
                className="text-sm text-[color:var(--kova-muted)] transition duration-300 hover:text-[color:var(--kova-ink)]"
                href={item.href}
                key={`${item.href}-${item.label}-${index}`}
              >
                {item.label}
              </a>
            ))}
          </div>

          <DemoButton
            className="min-h-10 px-4 text-xs sm:px-5 sm:text-sm"
            href={getSimilarRequestHrefFromQuoteHref(demo.quoteHref)}
            variant="secondary"
          >
            Contacto
          </DemoButton>
        </div>
      </div>
    </div>
  );
}

function StatCard({ label, value }: { label: string; value: string }) {
  return (
    <Surface className="px-4 py-4 sm:px-5">
      <p className="text-[10px] uppercase tracking-[0.28em] text-[color:var(--kova-muted)]">{label}</p>
      <p className={cn(displayFontClass, "mt-3 text-[2.1rem] font-semibold leading-[0.92] tracking-[-0.05em] text-[color:var(--kova-ink)]")}>
        {value}
      </p>
    </Surface>
  );
}

function BentoCard({
  card
}: {
  card: PremiumArchitecturalEcommerceDemoDefinition["bento"]["cards"][number];
}) {
  const spanClass =
    card.span === "hero"
      ? "lg:col-span-7 lg:row-span-2"
      : card.span === "tall"
        ? "lg:col-span-5 lg:row-span-2"
        : card.span === "wide"
          ? "lg:col-span-8"
          : "lg:col-span-4";

  const toneClass =
    card.tone === "dark"
      ? darkPanelClass
      : card.tone === "warm"
        ? "rounded-[34px] border border-[color:var(--kova-line)] bg-[linear-gradient(180deg,rgba(245,235,226,0.92),rgba(236,225,213,0.88))] text-[color:var(--kova-ink)] shadow-[0_28px_80px_rgba(62,40,28,0.1)]"
        : strongPanelClass;

  return (
    <article className={cn("relative overflow-hidden", toneClass, spanClass)}>
      <div className="absolute inset-0">
        <Image
          alt={card.title}
          className="h-full w-full object-cover"
          fill
          sizes={card.span === "hero" ? "(min-width: 1024px) 56vw, 100vw" : "(min-width: 1024px) 34vw, 100vw"}
          src={card.image}
        />
        <div
          className={cn(
            "absolute inset-0",
            card.tone === "dark"
              ? "bg-[linear-gradient(180deg,rgba(8,8,10,0.16),rgba(8,8,10,0.8))]"
              : "bg-[linear-gradient(180deg,rgba(255,255,255,0.02),rgba(10,10,10,0.56))]"
          )}
        />
      </div>
      <div className="relative flex h-full min-h-[320px] flex-col justify-end p-6 sm:p-7">
        <span
          className={cn(
            "inline-flex w-fit items-center rounded-full px-3 py-2 text-[10px] font-medium uppercase tracking-[0.28em]",
            card.tone === "dark"
              ? "border border-white/12 bg-white/6 text-white/62"
              : "border border-white/40 bg-white/66 text-[color:var(--kova-muted)]"
          )}
        >
          {card.eyebrow}
        </span>
        <h3
          className={cn(
            displayFontClass,
            "mt-4 text-[clamp(2rem,3vw,3.6rem)] font-semibold leading-[0.9] tracking-[-0.05em]",
            card.tone === "dark" ? "text-white" : "text-white"
          )}
        >
          {card.title}
        </h3>
        <p className={cn("mt-4 max-w-[34rem] text-sm leading-7 sm:text-base", card.tone === "dark" ? "text-white/72" : "text-white/78")}>
          {card.body}
        </p>
        <div className="mt-5 flex items-center gap-3 text-sm font-medium text-white/84">
          <span>{card.metric}</span>
          <ChevronRight className="h-4 w-4" />
        </div>
      </div>
    </article>
  );
}

function CollectionCard({
  item
}: {
  item: PremiumArchitecturalEcommerceDemoDefinition["collections"]["items"][number];
}) {
  return (
    <article className={cn(softPanelClass, "overflow-hidden p-3")}>
      <div className="relative overflow-hidden rounded-[28px] border border-black/5 bg-[color:var(--kova-bg-soft)] aspect-[1.08/1]">
        <Image
          alt={item.name}
          className="h-full w-full object-cover transition duration-500 hover:scale-[1.02]"
          fill
          sizes="(min-width: 1024px) 30vw, 100vw"
          src={item.image}
        />
      </div>
      <div className="px-2 pb-2 pt-5">
        <div className="flex items-start justify-between gap-4">
          <div>
            <p className="text-[10px] uppercase tracking-[0.28em] text-[color:var(--kova-muted)]">{item.category}</p>
            <h3 className={cn(displayFontClass, "mt-3 text-[2rem] font-semibold leading-[0.94] tracking-[-0.05em] text-[color:var(--kova-ink)]")}>
              {item.name}
            </h3>
          </div>
          <p className="text-sm font-medium text-[color:var(--kova-ink)]">{item.price}</p>
        </div>
        <p className="mt-4 text-sm leading-7 text-[color:var(--kova-muted)]">{item.body}</p>
        <div className="mt-5 flex flex-wrap gap-2">
          {item.tags.map((tag) => (
            <span
              className="rounded-full border border-[color:var(--kova-line)] bg-white/72 px-3 py-1.5 text-[10px] uppercase tracking-[0.22em] text-[color:var(--kova-muted)]"
              key={tag}
            >
              {tag}
            </span>
          ))}
        </div>
      </div>
    </article>
  );
}

export function PremiumArchitecturalEcommerceDemoPage({
  demo = premiumArchitecturalEcommerceDemo
}: PremiumArchitecturalEcommerceDemoPageProps) {
    const { locale: demoLocale } = useLocale();
const reduceMotion = useReducedMotion();
  const { scrollYProgress } = useScroll();
  const heroWordY = useTransform(scrollYProgress, [0, 0.18], [0, reduceMotion ? 0 : 34]);
  const heroImageY = useTransform(scrollYProgress, [0, 0.18], [0, reduceMotion ? 0 : 18]);

  return localizeDemoNode( (
    <main
      className={cn(
        bodyFontClass,
        "relative overflow-hidden bg-[color:var(--kova-bg)] text-[color:var(--kova-ink)]"
      )}
      style={getThemeStyle(demo)}
    >
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_top,rgba(255,255,255,0.68),transparent_34%),radial-gradient(circle_at_85%_18%,rgba(145,90,56,0.1),transparent_26%),linear-gradient(180deg,rgba(255,255,255,0.22),transparent_18%),linear-gradient(180deg,var(--kova-bg),var(--kova-bg-soft)_38%,var(--kova-bg)_100%)]" />
      <div className="relative">
        <TopBar demo={demo} />

        <section className="relative px-3 pb-10 pt-6 sm:px-6 lg:px-8">
          <div className={containerClass}>
            <div className={cn(strongPanelClass, "relative overflow-hidden px-5 pb-7 pt-7 sm:px-8 sm:pb-9 sm:pt-8 lg:px-10 lg:pb-10 lg:pt-10")}>
              <div className="pointer-events-none absolute inset-x-0 top-14 flex justify-center overflow-hidden">
                <motion.div
                  className={cn(
                    displayFontClass,
                    "select-none text-[clamp(6rem,22vw,20rem)] font-semibold leading-none tracking-[-0.095em] text-black/[0.07]"
                  )}
                  style={{ y: heroWordY }}
                >
                  {demo.hero.wordmark}
                </motion.div>
              </div>

              <div className="relative mx-auto max-w-[1240px]">
                <Reveal preset="metric">
                  <span className={pillClass}>
                    <Sparkles className="h-3.5 w-3.5 text-[color:var(--kova-accent-strong)]" />
                    {demo.hero.eyebrow}
                  </span>
                </Reveal>

                <motion.div className="mt-10" style={{ y: heroImageY }}>
                  <Reveal preset="image">
                    <div className="relative overflow-hidden rounded-[36px] border border-black/6 bg-[color:var(--kova-bg-soft)] shadow-[0_38px_120px_rgba(23,18,14,0.12)]">
                      <div className="absolute left-6 top-6 z-10 flex flex-wrap gap-2 sm:left-8 sm:top-8">
                        {demo.hero.badges.slice(0, 2).map((badge) => (
                          <span
                            className="rounded-full border border-white/22 bg-black/40 px-3 py-2 text-[10px] uppercase tracking-[0.26em] text-white/82 backdrop-blur-md"
                            key={badge}
                          >
                            {badge}
                          </span>
                        ))}
                      </div>
                      <div className="relative aspect-[1.5/1] w-full">
                        <Image
                          alt={`${demo.pageMeta.businessName} hero scene`}
                          className="h-full w-full object-cover"
                          fill
                          priority
                          sizes="(min-width: 1280px) 76vw, 100vw"
                          src={demo.hero.sceneImage}
                        />
                      </div>
                      <div className="absolute bottom-0 left-0 right-0 bg-[linear-gradient(180deg,transparent,rgba(6,6,8,0.72))] px-6 pb-6 pt-16 sm:px-8 sm:pb-8">
                        <p className="max-w-[18ch] text-[clamp(1.6rem,2.4vw,2.9rem)] font-medium leading-[1.02] tracking-[-0.04em] text-white">
                          {demo.hero.statement}
                        </p>
                      </div>
                    </div>
                  </Reveal>
                </motion.div>

                <div className="mt-8 grid gap-6 lg:grid-cols-[1.06fr_0.94fr] lg:gap-7">
                  <div>
                    <RevealText
                      as="h1"
                      className={cn(
                        displayFontClass,
                        "max-w-[11ch] text-[clamp(3.4rem,5.2vw,6.8rem)] font-semibold leading-[0.9] tracking-[-0.07em] text-[color:var(--kova-ink)]"
                      )}
                    >
                      {demo.hero.title}
                    </RevealText>
                    <Reveal
                      as="p"
                      className="mt-5 max-w-[48rem] text-base leading-8 text-[color:var(--kova-muted)] sm:text-lg"
                      delay={0.08}
                      preset="text"
                    >
                      {demo.hero.description}
                    </Reveal>
                    <RevealCta className="mt-7 flex flex-wrap gap-3">
                      <DemoButton href={getSimilarRequestHrefFromQuoteHref(demo.quoteHref)}>
                        Contacto
                        <ArrowUpRight className="h-4 w-4" />
                      </DemoButton>
                      <DemoButton href="#collection" variant="secondary">
                        {demo.pageMeta.secondaryCta}
                      </DemoButton>
                    </RevealCta>
                    <div className="mt-8 flex flex-wrap gap-2">
                      {demo.hero.badges.map((badge) => (
                        <Reveal key={badge} preset="metric">
                          <span className="rounded-full border border-[color:var(--kova-line)] bg-white/68 px-4 py-2 text-[10px] uppercase tracking-[0.24em] text-[color:var(--kova-muted)]">
                            {badge}
                          </span>
                        </Reveal>
                      ))}
                    </div>
                  </div>

                  <div className="grid gap-4">
                    <div className="grid gap-4 sm:grid-cols-3 lg:grid-cols-3">
                      {demo.hero.stats.map((stat) => (
                        <Reveal key={`${stat.label}-${stat.value}`} preset="metric">
                          <StatCard label={stat.label} value={stat.value} />
                        </Reveal>
                      ))}
                    </div>

                    <Reveal preset="card">
                      <div className={cn(softPanelClass, "p-5 sm:p-6")}>
                        <div className="flex items-center gap-2 text-[10px] uppercase tracking-[0.28em] text-[color:var(--kova-muted)]">
                          <ShieldCheck className="h-3.5 w-3.5 text-[color:var(--kova-accent-strong)]" />
                          Collection spotlight
                        </div>
                        <div className="mt-5 space-y-4">
                          {demo.hero.spotlight.map((item) => (
                            <div
                              className="flex items-center justify-between gap-4 border-b border-[color:var(--kova-line)] pb-4 last:border-b-0 last:pb-0"
                              key={`${item.label}-${item.value}`}
                            >
                              <span className="text-sm text-[color:var(--kova-muted)]">{item.label}</span>
                              <span className="text-sm font-medium text-[color:var(--kova-ink)]">{item.value}</span>
                            </div>
                          ))}
                        </div>
                      </div>
                    </Reveal>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        <section className={sectionClass} id="system">
          <div className={containerClass}>
            <SectionIntro eyebrow="Bento system" title={demo.bento.heading} body={demo.bento.body} />
            <AnimatedGrid className="mt-10 grid gap-4 lg:auto-rows-[260px] lg:grid-cols-12" preset="card">
              {demo.bento.cards.map((card) => (
                <BentoCard card={card} key={card.id} />
              ))}
            </AnimatedGrid>
          </div>
        </section>

        <section className={sectionClass} id="collection">
          <div className={containerClass}>
            <SectionIntro eyebrow="Featured collection" title={demo.collections.heading} body={demo.collections.body} />
            <AnimatedGrid className="mt-10 grid gap-4 lg:grid-cols-3" preset="card">
              {demo.collections.items.map((item) => (
                <CollectionCard item={item} key={`${item.name}-${item.category}`} />
              ))}
            </AnimatedGrid>
          </div>
        </section>

        <section className={sectionClass} id="product">
          <div className={containerClass}>
            <div className="grid gap-6 lg:grid-cols-[1.05fr_0.95fr] lg:gap-8">
              <Reveal preset="image">
                <div className={cn(darkPanelClass, "relative overflow-hidden p-3 sm:p-4")}>
                  <div className="relative aspect-[1.05/1] overflow-hidden rounded-[30px] border border-white/8">
                    <Image
                      alt={demo.productDetail.title}
                      className="h-full w-full object-cover"
                      fill
                      sizes="(min-width: 1024px) 52vw, 100vw"
                      src={demo.productDetail.image}
                    />
                  </div>
                </div>
              </Reveal>

              <Reveal preset="card">
                <div className={cn(strongPanelClass, "h-full p-6 sm:p-8")}>
                  <span className={pillClass}>{demo.productDetail.eyebrow}</span>
                  <h2
                    className={cn(
                      displayFontClass,
                      "mt-5 max-w-[10ch] text-[clamp(2.8rem,4vw,4.9rem)] font-semibold leading-[0.9] tracking-[-0.06em] text-[color:var(--kova-ink)]"
                    )}
                  >
                    {demo.productDetail.title}
                  </h2>
                  <p className="mt-5 max-w-[40rem] text-base leading-8 text-[color:var(--kova-muted)] sm:text-lg">
                    {demo.productDetail.body}
                  </p>

                  <div className="mt-8 flex flex-wrap items-end gap-4 border-b border-[color:var(--kova-line)] pb-6">
                    <div>
                      <p className="text-[10px] uppercase tracking-[0.26em] text-[color:var(--kova-muted)]">Starting price</p>
                      <p className={cn(displayFontClass, "mt-2 text-[2.8rem] font-semibold leading-none tracking-[-0.05em] text-[color:var(--kova-ink)]")}>
                        {demo.productDetail.price}
                      </p>
                    </div>
                    <div className="rounded-full border border-[color:var(--kova-line)] bg-white/76 px-4 py-2 text-sm text-[color:var(--kova-muted)]">
                      {demo.productDetail.availability}
                    </div>
                  </div>

                  <div className="mt-6 grid gap-3 sm:grid-cols-2">
                    {demo.productDetail.specs.map((spec) => (
                      <div className={cn(softPanelClass, "px-4 py-4")} key={`${spec.label}-${spec.value}`}>
                        <p className="text-[10px] uppercase tracking-[0.24em] text-[color:var(--kova-muted)]">{spec.label}</p>
                        <p className="mt-3 text-sm font-medium text-[color:var(--kova-ink)]">{spec.value}</p>
                      </div>
                    ))}
                  </div>

                  <div className="mt-7">
                    <div className="flex items-center gap-2 text-[10px] uppercase tracking-[0.28em] text-[color:var(--kova-muted)]">
                      <SwatchBook className="h-3.5 w-3.5 text-[color:var(--kova-accent-strong)]" />
                      Finish selection
                    </div>
                    <div className="mt-4 flex flex-wrap gap-2">
                      {demo.productDetail.finishes.map((finish) => (
                        <span
                          className="rounded-full border border-[color:var(--kova-line)] bg-white/80 px-4 py-2 text-sm text-[color:var(--kova-ink)]"
                          key={finish}
                        >
                          {finish}
                        </span>
                      ))}
                    </div>
                  </div>

                  <div className="mt-7">
                    <p className="text-[10px] uppercase tracking-[0.28em] text-[color:var(--kova-muted)]">Included</p>
                    <div className="mt-4 grid gap-3 sm:grid-cols-2">
                      {demo.productDetail.inclusions.map((item) => (
                        <div className="flex items-center gap-3 text-sm text-[color:var(--kova-ink)]" key={item}>
                          <Check className="h-4 w-4 text-[color:var(--kova-accent-strong)]" />
                          <span>{item}</span>
                        </div>
                      ))}
                    </div>
                  </div>

                  <RevealCta className="mt-8 flex flex-wrap gap-3">
                    <DemoButton href={getSimilarRequestHrefFromQuoteHref(demo.quoteHref)}>
                      Contacto
                      <ArrowUpRight className="h-4 w-4" />
                    </DemoButton>
                    <DemoButton href="#philosophy" variant="secondary">
                      Explore the brand story
                    </DemoButton>
                  </RevealCta>
                </div>
              </Reveal>
            </div>
          </div>
        </section>

        <section className={sectionClass} id="philosophy">
          <div className={containerClass}>
            <div className="grid gap-6 lg:grid-cols-[0.92fr_1.08fr] lg:gap-8">
              <div>
                <SectionIntro
                  eyebrow={demo.philosophy.eyebrow}
                  title={demo.philosophy.title}
                  body={demo.philosophy.body}
                />
                <AnimatedGrid className="mt-8 grid gap-4" preset="card">
                  {demo.philosophy.points.map((point) => (
                    <Surface className="p-5 sm:p-6" key={point.title}>
                      <h3 className={cn(displayFontClass, "text-[1.65rem] font-semibold leading-[0.96] tracking-[-0.04em] text-[color:var(--kova-ink)]")}>
                        {point.title}
                      </h3>
                      <p className="mt-4 text-sm leading-7 text-[color:var(--kova-muted)] sm:text-base">{point.body}</p>
                    </Surface>
                  ))}
                </AnimatedGrid>
              </div>

              <div className="grid gap-4">
                <Reveal preset="image">
                  <div className={cn(softPanelClass, "overflow-hidden p-3")}>
                    <div className="relative aspect-[1.1/1] overflow-hidden rounded-[30px] border border-black/5 bg-[color:var(--kova-bg-soft)]">
                      <Image
                        alt="KOVA material study"
                        className="h-full w-full object-cover"
                        fill
                        sizes="(min-width: 1024px) 48vw, 100vw"
                        src={demo.philosophy.image}
                      />
                    </div>
                  </div>
                </Reveal>

                <Reveal preset="card">
                  <div className={cn(darkPanelClass, "p-6 sm:p-8")}>
                    <p className="text-[10px] uppercase tracking-[0.28em] text-white/46">Founder note</p>
                    <p className={cn(displayFontClass, "mt-5 text-[2rem] font-semibold leading-[0.96] tracking-[-0.04em] text-white")}>
                      “{demo.philosophy.quote.body}”
                    </p>
                    <div className="mt-6 border-t border-white/10 pt-5 text-sm text-white/66">
                      <p className="font-medium text-white">{demo.philosophy.quote.name}</p>
                      <p>{demo.philosophy.quote.role}</p>
                    </div>
                  </div>
                </Reveal>
              </div>
            </div>
          </div>
        </section>

        <section className={cn(sectionClass, "pb-10")} id="cta">
          <div className={containerClass}>
            <Reveal preset="cta">
              <div className={cn(strongPanelClass, "overflow-hidden px-6 py-8 sm:px-8 sm:py-10 lg:px-10")}>
                <div className="grid gap-8 lg:grid-cols-[1.08fr_0.92fr] lg:items-end">
                  <div>
                    <span className={pillClass}>{demo.cta.eyebrow}</span>
                    <h2
                      className={cn(
                        displayFontClass,
                        "mt-5 max-w-[12ch] text-[clamp(2.8rem,4.6vw,5rem)] font-semibold leading-[0.9] tracking-[-0.06em] text-[color:var(--kova-ink)]"
                      )}
                    >
                      {demo.cta.title}
                    </h2>
                    <p className="mt-5 max-w-[48rem] text-base leading-8 text-[color:var(--kova-muted)] sm:text-lg">
                      {demo.cta.body}
                    </p>
                  </div>

                  <div>
                    <div className="flex flex-wrap gap-2">
                      {demo.cta.chips.map((chip) => (
                        <span
                          className="rounded-full border border-[color:var(--kova-line)] bg-white/78 px-4 py-2 text-[10px] uppercase tracking-[0.24em] text-[color:var(--kova-muted)]"
                          key={chip}
                        >
                          {chip}
                        </span>
                      ))}
                    </div>
                    <div className="mt-6 flex flex-wrap gap-3">
                      <DemoButton href={getSimilarRequestHrefFromQuoteHref(demo.quoteHref)}>
                        Contacto
                        <ArrowUpRight className="h-4 w-4" />
                      </DemoButton>
                      <DemoButton href="/book" variant="secondary">
                        Reservar llamada
                      </DemoButton>
                    </div>
                  </div>
                </div>
              </div>
            </Reveal>
          </div>
        </section>

        <footer className="px-4 pb-12 sm:px-6 lg:px-8 lg:pb-16">
          <div className={containerClass}>
            <div className="grid gap-8 border-t border-[color:var(--kova-line)] pt-8 lg:grid-cols-[1.1fr_0.9fr]">
              <div>
                <p className={cn(displayFontClass, "text-[3rem] font-semibold leading-none tracking-[-0.08em] text-[color:var(--kova-ink)]")}>
                  {demo.pageMeta.businessName}
                </p>
                <p className="mt-4 max-w-[46rem] text-sm leading-7 text-[color:var(--kova-muted)] sm:text-base">
                  {demo.footer.tagline}
                </p>
              </div>

              <div className="grid gap-3 sm:grid-cols-2">
                {demo.footer.links.map((link) => (
                  <Link
                    className="group inline-flex items-center justify-between rounded-[24px] border border-[color:var(--kova-line)] bg-white/58 px-4 py-4 text-sm text-[color:var(--kova-ink)] transition duration-300 hover:bg-white"
                    href={link.href}
                    key={`${link.label}-${link.href}`}
                  >
                    <span>{link.label}</span>
                    <ArrowUpRight className="h-4 w-4 text-[color:var(--kova-muted)] transition duration-300 group-hover:text-[color:var(--kova-ink)]" />
                  </Link>
                ))}
              </div>
            </div>
          </div>
        </footer>

        <CatalogDemoBridge
          businessName={demo.pageMeta.businessName}
          className="pt-0"
          quoteHref={demo.quoteHref}
          sector={demo.pageMeta.sector}
        />
      </div>
    </main>
  ), { locale: demoLocale });
}
