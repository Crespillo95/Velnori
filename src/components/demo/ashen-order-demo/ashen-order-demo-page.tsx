"use client";

import Link from "next/link";
import type { CSSProperties, ReactNode } from "react";
import { motion, useReducedMotion } from "framer-motion";
import { ArrowLeft, ArrowUpRight, Flame, Shield, Sparkles, Swords, Waypoints } from "lucide-react";

import { CatalogDemoBridge } from "@/components/demo/catalog-demo-bridge";
import { Reveal, RevealCta, RevealText } from "@/components/motion/reveal";
import { legalRoutes } from "@/lib/legal/config";
import { ashenOrderDemo, type AshenOrderDemoDefinition } from "@/lib/demo/ashen-order-demo";
import {
  getSimilarRequestHrefFromQuoteHref,
  shouldUseDocumentNavigationHref
} from "@/lib/marketing/similar-request";
import { cn } from "@/lib/utils";
import { useLocale } from "@/components/i18n/locale-provider";
import { localizeDemoNode } from "@/lib/i18n/demo-translations";

type AshenOrderDemoPageProps = {
  demo?: AshenOrderDemoDefinition;
};

const containerClass = "mx-auto w-full max-w-[1600px] px-4 sm:px-6 lg:px-8";
const displayFontClass = "[font-family:var(--ashen-font-display)]";
const bodyFontClass = "[font-family:var(--ashen-font-body)]";
const panelClass =
  "rounded-[30px] border border-[color:var(--ashen-line)] bg-[color:var(--ashen-panel)] shadow-[0_32px_120px_rgba(0,0,0,0.42)] backdrop-blur-2xl";
const softPanelClass =
  "rounded-[24px] border border-[color:var(--ashen-line)] bg-[color:var(--ashen-panel-soft)] shadow-[0_18px_70px_rgba(0,0,0,0.28)] backdrop-blur-xl";

function getThemeStyle(demo: AshenOrderDemoDefinition): CSSProperties {
  const palette = demo.palette;

  return {
    ["--ashen-bg" as string]: palette.bg,
    ["--ashen-bg-soft" as string]: palette.bgSoft,
    ["--ashen-panel" as string]: palette.panel,
    ["--ashen-panel-soft" as string]: palette.panelSoft,
    ["--ashen-line" as string]: palette.line,
    ["--ashen-line-strong" as string]: palette.lineStrong,
    ["--ashen-ink" as string]: palette.ink,
    ["--ashen-muted" as string]: palette.muted,
    ["--ashen-accent" as string]: palette.accent,
    ["--ashen-accent-strong" as string]: palette.accentStrong,
    ["--ashen-accent-soft" as string]: palette.accentSoft,
    ["--ashen-ember" as string]: palette.ember,
    ["--ashen-gold" as string]: palette.gold,
    ["--ashen-cta-ink" as string]: palette.ctaInk,
    ["--ashen-font-display" as string]:
      "\"Iowan Old Style\", Baskerville, \"Palatino Linotype\", \"Book Antiqua\", Georgia, serif",
    ["--ashen-font-body" as string]: "\"Avenir Next\", \"Segoe UI\", sans-serif"
  };
}

function AshenButton({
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
      ? "border-transparent bg-[linear-gradient(135deg,var(--ashen-accent),var(--ashen-accent-strong))] text-[color:var(--ashen-cta-ink)] shadow-[0_18px_44px_rgba(219,152,53,0.24)] hover:-translate-y-0.5 hover:brightness-105"
      : variant === "secondary"
        ? "border border-[color:var(--ashen-line-strong)] bg-white/[0.06] text-[color:var(--ashen-ink)] hover:-translate-y-0.5 hover:bg-white/[0.09]"
        : "border border-[color:var(--ashen-line)] bg-transparent text-[color:var(--ashen-muted)] hover:border-[color:var(--ashen-line-strong)] hover:bg-white/[0.05] hover:text-[color:var(--ashen-ink)]";

  const classNames = cn(
    "inline-flex min-h-12 items-center justify-center gap-2 rounded-full px-6 text-sm uppercase tracking-[0.18em] transition duration-300",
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

function TopBar({ demo }: { demo: AshenOrderDemoDefinition }) {
  return (
    <div className="sticky top-0 z-40 px-3 pt-3 sm:px-6 sm:pt-5 lg:px-8">
      <div className={containerClass}>
        <div className="flex items-center justify-between gap-3 rounded-full border border-[color:var(--ashen-line)] bg-[rgba(5,5,5,0.78)] px-3 py-3 shadow-[0_18px_50px_rgba(0,0,0,0.44)] backdrop-blur-2xl sm:px-5">
          <div className="flex min-w-0 items-center gap-3">
            <Link
              className="inline-flex min-h-10 items-center gap-2 rounded-full px-3 text-sm text-[color:var(--ashen-muted)] transition duration-300 hover:bg-white/[0.05] hover:text-[color:var(--ashen-ink)]"
              href={demo.backHref}
            >
              <ArrowLeft className="h-4 w-4" />
              Volver
            </Link>
            <div className="min-w-0">
              <p className="truncate text-[11px] uppercase tracking-[0.3em] text-[color:var(--ashen-muted)]">Immersive demo</p>
              <p className={cn(displayFontClass, "truncate text-lg text-[color:var(--ashen-ink)]")}>{demo.topBar.brand}</p>
            </div>
          </div>

          <nav className="hidden items-center gap-2 xl:flex">
            {demo.topBar.primaryNav.map((item) => (
              <Link
                className="rounded-full border border-[color:var(--ashen-line)] bg-white/[0.03] px-4 py-2 text-[11px] uppercase tracking-[0.22em] text-[color:var(--ashen-ink)]/76 transition duration-300 hover:border-[color:var(--ashen-line-strong)] hover:bg-white/[0.08]"
                href={item.href}
                key={item.href}
              >
                {item.label}
              </Link>
            ))}
          </nav>

          <div className="hidden items-center gap-2 md:flex">
            {demo.topBar.utility.map((item, index) => (
              <span
                className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-[color:var(--ashen-line)] bg-white/[0.03] text-[color:var(--ashen-accent)]"
                key={`${item}-${index}`}
              >
                {index === 0 ? <Sparkles className="h-4 w-4" /> : <Shield className="h-4 w-4" />}
              </span>
            ))}
            <AshenButton className="min-h-10 px-4 text-[11px]" href={getSimilarRequestHrefFromQuoteHref(demo.quoteHref)} variant="primary">
              Contacto
            </AshenButton>
          </div>
        </div>
      </div>
    </div>
  );
}

function RailNav({ demo }: { demo: AshenOrderDemoDefinition }) {
  return (
    <div className="pointer-events-none fixed right-6 top-1/2 z-30 hidden -translate-y-1/2 xl:block">
      <div className="pointer-events-auto flex flex-col items-center gap-3 rounded-full border border-[color:var(--ashen-line)] bg-[rgba(5,5,5,0.66)] px-3 py-4 backdrop-blur-xl">
        {demo.navigation.map((item, index) => (
          <a className="group flex flex-col items-center gap-2" href={item.href} key={item.href}>
            <span
              className={cn(
                "h-2.5 w-2.5 rounded-full border border-[color:var(--ashen-line-strong)] transition duration-300",
                index === 0 ? "bg-[color:var(--ashen-accent)]" : "bg-white/25 group-hover:bg-[color:var(--ashen-accent)]"
              )}
            />
          </a>
        ))}
      </div>
    </div>
  );
}

function Emblem() {
  const reduceMotion = useReducedMotion();

  return (
    <motion.div
      animate={reduceMotion ? undefined : { y: [0, -8, 0], rotate: [0, 0.5, 0] }}
      className="mx-auto w-full max-w-[250px] sm:max-w-[310px]"
      transition={{ duration: 10, ease: "easeInOut", repeat: Infinity }}
    >
      <svg className="h-auto w-full drop-shadow-[0_24px_60px_rgba(0,0,0,0.46)]" fill="none" viewBox="0 0 320 420" xmlns="http://www.w3.org/2000/svg">
        <path d="M160 28L246 58V219C246 295 212 360 160 401C108 360 74 295 74 219V58L160 28Z" fill="#0B0908" stroke="#E0A637" strokeWidth="6" />
        <path d="M160 55L218 76V217C218 274 193 323 160 355C127 323 102 274 102 217V76L160 55Z" fill="url(#ashen-crest)" stroke="rgba(243,236,221,0.35)" strokeWidth="4" />
        <path d="M133 96H187V252L160 290L133 252V96Z" fill="#160F0A" />
        <path d="M146 98H174V253L160 270L146 253V98Z" fill="#9C6820" />
        <path d="M110 147L83 174L87 210L110 184V147Z" fill="#2C1B10" />
        <path d="M210 147L237 174L233 210L210 184V147Z" fill="#2C1B10" />
        <path d="M160 10C194 10 226 24 250 48L232 73C212 50 187 38 160 38C133 38 108 50 88 73L70 48C94 24 126 10 160 10Z" fill="rgba(244,236,221,0.24)" />
        <path d="M121 47L142 10H194L212 35L180 55L157 35L121 47Z" fill="#E9DED0" />
        <path d="M160 0C169 19 191 31 224 41C191 46 169 58 160 76C151 58 129 46 96 41C129 31 151 19 160 0Z" fill="#E0A637" />
        <circle cx="160" cy="41" fill="#F4ECDE" r="8" />
        <defs>
          <linearGradient id="ashen-crest" gradientUnits="userSpaceOnUse" x1="160" x2="160" y1="55" y2="355">
            <stop stopColor="#FFF4E2" />
            <stop offset="0.35" stopColor="#CA8E31" />
            <stop offset="0.7" stopColor="#6A4315" />
            <stop offset="1" stopColor="#E9D7AF" />
          </linearGradient>
        </defs>
      </svg>
    </motion.div>
  );
}

function HeroMosaicCard({
  card,
  index
}: {
  card: AshenOrderDemoDefinition["hero"]["mosaic"][number];
  index: number;
}) {
  const reduceMotion = useReducedMotion();
  const gradient =
    card.palette === "gold"
      ? "from-[#4d2d11] via-[#1d160f] to-[#080706]"
      : card.palette === "ember"
        ? "from-[#3b1f12] via-[#17110d] to-[#050505]"
        : "from-[#221810] via-[#110e0b] to-[#040404]";

  return (
    <motion.div
      animate={reduceMotion ? undefined : { y: [0, index % 2 === 0 ? -6 : 6, 0] }}
      className={cn(
        "relative aspect-[0.84] overflow-hidden rounded-[26px] border border-[color:var(--ashen-line)] bg-gradient-to-b",
        gradient
      )}
      transition={{ duration: 8 + index, ease: "easeInOut", repeat: Infinity }}
    >
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_18%,rgba(242,205,137,0.22),transparent_20%),radial-gradient(circle_at_52%_72%,rgba(255,255,255,0.06),transparent_24%),linear-gradient(180deg,rgba(0,0,0,0.06),rgba(0,0,0,0.54))]" />
      <div className="absolute left-1/2 top-[20%] h-[48%] w-[58%] -translate-x-1/2 rounded-[999px_999px_28px_28px] bg-[linear-gradient(180deg,rgba(255,246,231,0.12),rgba(70,43,18,0.14)_38%,rgba(0,0,0,0.56))] blur-[1px]" />
      <div className="absolute left-1/2 top-[32%] h-[18%] w-[44%] -translate-x-1/2 rounded-full bg-[radial-gradient(circle,rgba(240,198,123,0.16),transparent_72%)]" />
      <div className="absolute inset-x-0 bottom-0 p-4">
        <p className="text-[10px] uppercase tracking-[0.28em] text-[color:var(--ashen-accent)]">{card.label}</p>
        <p className={cn(displayFontClass, "mt-2 text-[1.2rem] leading-none tracking-[-0.04em] text-[color:var(--ashen-ink)]")}>{card.title}</p>
      </div>
    </motion.div>
  );
}

function SectionIntro({
  eyebrow,
  title,
  body,
  center = false
}: {
  eyebrow: string;
  title: string;
  body: string;
  center?: boolean;
}) {
  return (
    <div className={cn("max-w-3xl", center && "mx-auto text-center")}>
      <Reveal preset="metric">
        <span
          className={cn(
            "inline-flex items-center gap-2 rounded-full border border-[color:var(--ashen-line)] bg-white/[0.03] px-4 py-2 text-[10px] uppercase tracking-[0.3em] text-[color:var(--ashen-muted)]",
            center && "justify-center"
          )}
        >
          <Sparkles className="h-3.5 w-3.5 text-[color:var(--ashen-accent)]" />
          {eyebrow}
        </span>
      </Reveal>
      <RevealText
        as="h2"
        className={cn(
          displayFontClass,
          "mt-5 text-[clamp(2.7rem,5vw,5.2rem)] leading-[0.9] tracking-[-0.06em] text-[color:var(--ashen-ink)]",
          center ? "mx-auto max-w-[13ch]" : "max-w-[13ch]"
        )}
      >
        {title}
      </RevealText>
      <Reveal as="p" className={cn(bodyFontClass, "mt-5 text-base leading-8 text-[color:var(--ashen-muted)] sm:text-lg")} delay={0.08} preset="text">
        {body}
      </Reveal>
    </div>
  );
}

function PillarCard({ item }: { item: AshenOrderDemoDefinition["pillars"]["items"][number] }) {
  return (
    <article className={cn(softPanelClass, "h-full p-6 sm:p-7")}>
      <p className="text-[10px] uppercase tracking-[0.28em] text-[color:var(--ashen-accent)]">{item.signal}</p>
      <h3 className={cn(displayFontClass, "mt-4 text-[2rem] leading-[0.95] tracking-[-0.05em] text-[color:var(--ashen-ink)]")}>{item.title}</h3>
      <p className={cn(bodyFontClass, "mt-4 text-sm leading-7 text-[color:var(--ashen-muted)]")}>{item.body}</p>
    </article>
  );
}

function ShowcaseCard({ item }: { item: AshenOrderDemoDefinition["showcase"]["cards"][number] }) {
  return (
    <article className={cn(panelClass, "h-full p-6 sm:p-7")}>
      <p className="text-[10px] uppercase tracking-[0.28em] text-[color:var(--ashen-accent)]">{item.label}</p>
      <h3 className={cn(displayFontClass, "mt-4 text-[2.2rem] leading-[0.94] tracking-[-0.05em] text-[color:var(--ashen-ink)]")}>{item.title}</h3>
      <p className={cn(bodyFontClass, "mt-4 text-sm leading-7 text-[color:var(--ashen-muted)]")}>{item.body}</p>
      <div className="mt-6 border-t border-[color:var(--ashen-line)] pt-4 text-[11px] uppercase tracking-[0.22em] text-[color:var(--ashen-accent-strong)]">
        {item.note}
      </div>
    </article>
  );
}

function HouseCard({ item }: { item: AshenOrderDemoDefinition["houses"]["items"][number] }) {
  return (
    <article className={cn(softPanelClass, "h-full p-6 sm:p-7")}>
      <div className="flex items-start justify-between gap-4">
        <div>
          <p className="text-[10px] uppercase tracking-[0.28em] text-[color:var(--ashen-accent)]">{item.role}</p>
          <h3 className={cn(displayFontClass, "mt-3 text-[2rem] leading-[0.95] tracking-[-0.05em] text-[color:var(--ashen-ink)]")}>{item.name}</h3>
        </div>
        <div className={cn(displayFontClass, "rounded-full border border-[color:var(--ashen-line-strong)] bg-white/[0.04] px-3 py-2 text-xl text-[color:var(--ashen-accent)]")}>
          {item.sigil}
        </div>
      </div>
      <p className={cn(bodyFontClass, "mt-4 text-sm leading-7 text-[color:var(--ashen-muted)]")}>{item.body}</p>
    </article>
  );
}

export function AshenOrderDemoPage({ demo = ashenOrderDemo }: AshenOrderDemoPageProps) {
    const { locale: demoLocale } = useLocale();
return localizeDemoNode( (
    <main
      className={cn(
        bodyFontClass,
        "relative min-h-screen overflow-x-hidden bg-[color:var(--ashen-bg)] text-[color:var(--ashen-ink)] [background-image:radial-gradient(circle_at_18%_6%,rgba(219,152,53,0.14),transparent_20%),radial-gradient(circle_at_84%_16%,rgba(255,255,255,0.04),transparent_18%),linear-gradient(180deg,#050505,#0b0908_44%,#040404)]"
      )}
      style={getThemeStyle(demo)}
    >
      <div className="pointer-events-none absolute inset-0 overflow-hidden">
        <div className="absolute left-[-10rem] top-[-5rem] h-[26rem] w-[26rem] rounded-full bg-[radial-gradient(circle,rgba(219,152,53,0.22),transparent_64%)] blur-3xl" />
        <div className="absolute right-[-12rem] top-[18rem] h-[28rem] w-[28rem] rounded-full bg-[radial-gradient(circle,rgba(89,52,20,0.24),transparent_62%)] blur-3xl" />
      </div>

      <TopBar demo={demo} />
      <RailNav demo={demo} />

      <section className="relative pt-10 sm:pt-14 lg:pt-20" id="top">
        <div className={containerClass}>
          <div className={cn(panelClass, "relative overflow-hidden px-4 py-6 sm:px-6 sm:py-8 lg:px-10 lg:py-10")}>
            <div className="absolute inset-0 bg-[linear-gradient(180deg,rgba(255,255,255,0.03),rgba(0,0,0,0.12)_28%,rgba(0,0,0,0.22)_100%)]" />
            <div className="absolute inset-0">
              <div className="grid h-full grid-cols-3 gap-3 opacity-90 sm:grid-cols-4 lg:grid-cols-5">
                {demo.hero.mosaic.map((card, index) => (
                  <HeroMosaicCard card={card} index={index} key={`${card.label}-${index}`} />
                ))}
              </div>
              <div className="absolute inset-0 bg-[linear-gradient(180deg,rgba(5,5,5,0.18),rgba(5,5,5,0.24)_22%,rgba(5,5,5,0.82)_100%)]" />
              <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_34%,rgba(0,0,0,0),rgba(0,0,0,0.12)_20%,rgba(0,0,0,0.62)_72%)]" />
            </div>

            <div className="relative">
              <div className="flex flex-wrap items-center justify-between gap-4">
                <Reveal className="text-[11px] uppercase tracking-[0.34em] text-[color:var(--ashen-accent)]" preset="metric">
                  {demo.hero.eyebrow}
                </Reveal>
                <div className="hidden items-center gap-3 md:flex">
                  {demo.hero.badges.map((badge) => (
                    <span
                      className="rounded-full border border-[color:var(--ashen-line)] bg-[rgba(5,5,5,0.44)] px-3 py-2 text-[10px] uppercase tracking-[0.24em] text-[color:var(--ashen-muted)]"
                      key={badge}
                    >
                      {badge}
                    </span>
                  ))}
                </div>
              </div>

              <div className="mx-auto mt-10 max-w-[980px] text-center sm:mt-14">
                <Reveal preset="scale">
                  <Emblem />
                </Reveal>
                <Reveal className={cn(displayFontClass, "mt-4 text-[clamp(2.4rem,4vw,3.3rem)] uppercase tracking-[0.34em] text-[color:var(--ashen-ink)]")} preset="metric">
                  {demo.hero.titleTop}
                </Reveal>
                <RevealText
                  as="h1"
                  className={cn(
                    displayFontClass,
                    "mt-2 text-[clamp(3.9rem,11vw,8.8rem)] leading-[0.84] tracking-[-0.06em]"
                  )}
                >
                  <span className="text-[color:var(--ashen-ink)]">ASHEN </span>
                  <span className="text-[color:var(--ashen-accent)]">ORDER</span>
                </RevealText>
                <Reveal as="p" className="mx-auto mt-6 max-w-[40rem] text-lg leading-8 text-white/86 sm:text-xl" preset="text">
                  {demo.hero.statement}
                </Reveal>
                <Reveal as="p" className="mx-auto mt-4 max-w-[44rem] text-sm leading-8 text-[color:var(--ashen-muted)] sm:text-base" delay={0.06} preset="text">
                  {demo.hero.description}
                </Reveal>
                <RevealCta className="mt-8 flex flex-col justify-center gap-3 sm:flex-row">
                  <AshenButton href={demo.similarHref}>
                    {demo.hero.primaryCta}
                    <ArrowUpRight className="h-4 w-4" />
                  </AshenButton>
                  <AshenButton href="#houses" variant="secondary">
                    {demo.hero.secondaryCta}
                  </AshenButton>
                </RevealCta>
              </div>

              <Reveal className="mt-10 lg:mt-14" preset="card">
                <div className="grid gap-4 rounded-[26px] border border-[color:var(--ashen-line)] bg-[rgba(9,8,7,0.74)] px-4 py-4 backdrop-blur-xl lg:grid-cols-[1.2fr_0.8fr] lg:items-center lg:px-6">
                  <div>
                    <p className={cn(displayFontClass, "text-[1.3rem] uppercase tracking-[0.18em] text-[color:var(--ashen-accent)]")}>{demo.hero.notice}</p>
                    <p className="mt-2 max-w-[48rem] text-sm leading-7 text-[color:var(--ashen-muted)]">{demo.hero.noticeBody}</p>
                  </div>
                  <div className="flex flex-col gap-3 sm:flex-row sm:justify-end">
                    <AshenButton href={demo.quoteHref} variant="ghost">
                      Request deck
                    </AshenButton>
                    <AshenButton href="#manifesto" variant="primary">
                      Read the charter
                    </AshenButton>
                  </div>
                </div>
              </Reveal>
            </div>
          </div>
        </div>
      </section>

      <section className="pt-16 sm:pt-20 lg:pt-28" id="manifesto">
        <div className={containerClass}>
          <div className="grid gap-6 xl:grid-cols-[0.92fr_1.08fr] xl:items-end">
            <SectionIntro eyebrow={demo.manifesto.eyebrow} title={demo.manifesto.title} body={demo.manifesto.body} />
            <Reveal className={cn(panelClass, "p-6 sm:p-8")} preset="card">
              <p className={cn(displayFontClass, "text-[1.85rem] leading-[1.02] tracking-[-0.04em] text-[color:var(--ashen-ink)] sm:text-[2.35rem]")}>{demo.manifesto.oath}</p>
              <div className="mt-8 grid gap-4 md:grid-cols-3">
                {demo.manifesto.metrics.map((metric) => (
                  <div className={cn(softPanelClass, "p-4")} key={metric.label}>
                    <p className={cn(displayFontClass, "text-[2.4rem] leading-none tracking-[-0.05em] text-[color:var(--ashen-accent)]")}>{metric.value}</p>
                    <p className="mt-3 text-sm leading-7 text-[color:var(--ashen-muted)]">{metric.label}</p>
                  </div>
                ))}
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      <section className="pt-16 sm:pt-20 lg:pt-28" id="pillars">
        <div className={containerClass}>
          <SectionIntro center eyebrow={demo.pillars.eyebrow} title={demo.pillars.title} body={demo.pillars.body} />
          <div className="mt-8 grid gap-4 lg:grid-cols-3">
            {demo.pillars.items.map((item, index) => (
              <Reveal delay={index * 0.06} key={item.title} preset="card">
                <PillarCard item={item} />
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="pt-16 sm:pt-20 lg:pt-28" id="world">
        <div className={containerClass}>
          <div className="grid gap-8 xl:grid-cols-[0.88fr_1.12fr]">
            <SectionIntro eyebrow={demo.showcase.eyebrow} title={demo.showcase.title} body={demo.showcase.body} />
            <Reveal className={cn(panelClass, "p-6 sm:p-8")} preset="image">
              <div className="grid gap-4 md:grid-cols-3">
                <div className={cn(softPanelClass, "p-5")}>
                  <div className="flex items-center gap-3 text-[color:var(--ashen-accent)]">
                    <Waypoints className="h-4 w-4" />
                    <span className="text-[10px] uppercase tracking-[0.28em]">Pathing</span>
                  </div>
                  <p className={cn(displayFontClass, "mt-4 text-[1.7rem] leading-[0.98] tracking-[-0.05em]")}>Hero, doctrine, houses, summons.</p>
                  <p className="mt-3 text-sm leading-7 text-[color:var(--ashen-muted)]">
                    The blocks echo a narrative arc rather than a generic conversion template.
                  </p>
                </div>
                <div className={cn(softPanelClass, "p-5")}>
                  <div className="flex items-center gap-3 text-[color:var(--ashen-accent)]">
                    <Swords className="h-4 w-4" />
                    <span className="text-[10px] uppercase tracking-[0.28em]">Tension</span>
                  </div>
                  <p className={cn(displayFontClass, "mt-4 text-[1.7rem] leading-[0.98] tracking-[-0.05em]")}>Dark contrast with precise gold restraint.</p>
                  <p className="mt-3 text-sm leading-7 text-[color:var(--ashen-muted)]">
                    Enough spectacle to feel premium, enough control to stay readable and commercial.
                  </p>
                </div>
                <div className={cn(softPanelClass, "p-5")}>
                  <div className="flex items-center gap-3 text-[color:var(--ashen-accent)]">
                    <Flame className="h-4 w-4" />
                    <span className="text-[10px] uppercase tracking-[0.28em]">Conversion</span>
                  </div>
                  <p className={cn(displayFontClass, "mt-4 text-[1.7rem] leading-[0.98] tracking-[-0.05em]")}>CTAs framed as invitations and access rituals.</p>
                  <p className="mt-3 text-sm leading-7 text-[color:var(--ashen-muted)]">
                    The user always knows the next move without being pushed out of the atmosphere.
                  </p>
                </div>
              </div>
            </Reveal>
          </div>

          <div className="mt-8 grid gap-4 xl:grid-cols-[1.04fr_0.96fr]">
            <div className="grid gap-4">
              {demo.showcase.cards.map((item, index) => (
                <Reveal delay={index * 0.05} key={item.title} preset="card">
                  <ShowcaseCard item={item} />
                </Reveal>
              ))}
            </div>
            <Reveal className={cn(panelClass, "h-full p-6 sm:p-8")} preset="card">
              <p className="text-[10px] uppercase tracking-[0.28em] text-[color:var(--ashen-accent)]">Season architecture</p>
              <div className="mt-5 space-y-4">
                {demo.showcase.timeline.map((item, index) => (
                  <div className="grid grid-cols-[auto_1fr] gap-4" key={item.title}>
                    <div className="flex flex-col items-center">
                      <span className="flex h-9 w-9 items-center justify-center rounded-full border border-[color:var(--ashen-line-strong)] bg-white/[0.05] text-[11px] uppercase tracking-[0.2em] text-[color:var(--ashen-accent)]">
                        {index + 1}
                      </span>
                      {index < demo.showcase.timeline.length - 1 ? (
                        <span className="mt-2 h-full w-px bg-[linear-gradient(180deg,var(--ashen-line-strong),transparent)]" />
                      ) : null}
                    </div>
                    <div className={cn(softPanelClass, "p-5")}>
                      <h3 className={cn(displayFontClass, "text-[1.6rem] leading-[0.98] tracking-[-0.05em] text-[color:var(--ashen-ink)]")}>{item.title}</h3>
                      <p className="mt-3 text-sm leading-7 text-[color:var(--ashen-muted)]">{item.body}</p>
                    </div>
                  </div>
                ))}
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      <section className="pt-16 sm:pt-20 lg:pt-28" id="houses">
        <div className={containerClass}>
          <SectionIntro center eyebrow={demo.houses.eyebrow} title={demo.houses.title} body={demo.houses.body} />
          <div className="mt-8 grid gap-4 md:grid-cols-2">
            {demo.houses.items.map((item, index) => (
              <Reveal delay={index * 0.05} key={item.name} preset="card">
                <HouseCard item={item} />
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="pb-16 pt-16 sm:pb-20 sm:pt-20 lg:pb-24 lg:pt-28" id="join">
        <div className={containerClass}>
          <Reveal className={cn(panelClass, "relative overflow-hidden p-6 sm:p-8 lg:p-10")} preset="cta">
            <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_right,rgba(219,152,53,0.18),transparent_24%),radial-gradient(circle_at_bottom_left,rgba(89,52,20,0.18),transparent_22%)]" />
            <div className="relative grid gap-8 lg:grid-cols-[1.08fr_0.92fr] lg:items-end">
              <div>
                <p className="text-[10px] uppercase tracking-[0.28em] text-[color:var(--ashen-accent)]">Final summons</p>
                <h2 className={cn(displayFontClass, "mt-5 max-w-[12ch] text-[clamp(2.8rem,5vw,5rem)] leading-[0.88] tracking-[-0.06em] text-[color:var(--ashen-ink)]")}>
                  {demo.cta.title}
                </h2>
                <p className="mt-5 max-w-[42rem] text-base leading-8 text-[color:var(--ashen-muted)]">{demo.cta.body}</p>
                <div className="mt-6 flex flex-wrap gap-2.5">
                  {demo.cta.chips.map((chip) => (
                    <span
                      className="rounded-full border border-[color:var(--ashen-line)] bg-white/[0.05] px-4 py-2 text-[11px] uppercase tracking-[0.22em] text-[color:var(--ashen-muted)]"
                      key={chip}
                    >
                      {chip}
                    </span>
                  ))}
                </div>
              </div>
              <div className={cn(softPanelClass, "p-5 sm:p-6")}>
                <p className="text-[10px] uppercase tracking-[0.28em] text-[color:var(--ashen-accent)]">Recommended next step</p>
                <p className="mt-4 text-sm leading-8 text-[color:var(--ashen-muted)]">
                  This reference is built to sell an atmosphere-heavy concept with real commercial structure. If that direction fits, the next move is to ask for a version adapted to your offer.
                </p>
                <div className="mt-6 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
                  <AshenButton href={demo.similarHref}>{demo.cta.primary}</AshenButton>
                  <AshenButton href={demo.backHref} variant="secondary">
                    {demo.cta.secondary}
                  </AshenButton>
                </div>
                <div className="mt-6 border-t border-[color:var(--ashen-line)] pt-4 text-sm leading-7 text-[color:var(--ashen-muted)]">
                  CTA visibility remains high on mobile and desktop without breaking the visual fiction of the page.
                </div>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      <footer className="border-t border-[color:var(--ashen-line)] bg-[rgba(3,3,3,0.7)] py-10 sm:py-12">
        <div className={containerClass}>
          <div className="grid gap-10 lg:grid-cols-[1.16fr_0.84fr]">
            <div>
              <p className={cn(displayFontClass, "text-[2rem] tracking-[0.08em] text-[color:var(--ashen-ink)]")}>The Ashen Order</p>
              <p className="mt-4 max-w-[42rem] text-sm leading-8 text-[color:var(--ashen-muted)]">{demo.footer.tagline}</p>
            </div>
            <div className="grid gap-8 sm:grid-cols-3">
              <div>
                <p className="text-[10px] uppercase tracking-[0.28em] text-[color:var(--ashen-accent)]">Explore</p>
                <div className="mt-4 flex flex-col gap-3">
                  {demo.footer.links.map((link) => (
                    <Link className="text-sm text-[color:var(--ashen-muted)] transition hover:text-[color:var(--ashen-ink)]" href={link.href} key={link.label}>
                      {link.label}
                    </Link>
                  ))}
                </div>
              </div>
              <div>
                <p className="text-[10px] uppercase tracking-[0.28em] text-[color:var(--ashen-accent)]">Legal</p>
                <div className="mt-4 flex flex-col gap-3">
                  <Link className="text-sm text-[color:var(--ashen-muted)] transition hover:text-[color:var(--ashen-ink)]" href={legalRoutes.privacy}>
                    Privacy
                  </Link>
                  <Link className="text-sm text-[color:var(--ashen-muted)] transition hover:text-[color:var(--ashen-ink)]" href={legalRoutes.cookies}>
                    Cookies
                  </Link>
                  <Link className="text-sm text-[color:var(--ashen-muted)] transition hover:text-[color:var(--ashen-ink)]" href={legalRoutes.legalNotice}>
                    Legal notice
                  </Link>
                </div>
              </div>
              <div>
                <p className="text-[10px] uppercase tracking-[0.28em] text-[color:var(--ashen-accent)]">Contact</p>
                <div className="mt-4 flex flex-col gap-3">
                  {demo.footer.utility.map((link) => (
                    <Link className="text-sm text-[color:var(--ashen-muted)] transition hover:text-[color:var(--ashen-ink)]" href={link.href} key={link.label}>
                      {link.label}
                    </Link>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </footer>

      <CatalogDemoBridge
        backHref={demo.backHref}
        businessName={demo.pageMeta.businessName}
        quoteHref={demo.quoteHref}
        sector={demo.pageMeta.sector}
      />
    </main>
  ), { locale: demoLocale });
}
