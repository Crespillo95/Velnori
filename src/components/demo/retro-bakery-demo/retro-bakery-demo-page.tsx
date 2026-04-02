"use client";

import type { CSSProperties, ReactNode } from "react";
import Image from "next/image";
import Link from "next/link";
import { motion, useReducedMotion } from "framer-motion";
import {
  ArrowLeft,
  ArrowUpRight,
  CalendarRange,
  Clock3,
  Coffee,
  Gift,
  Instagram,
  Mail,
  MapPin,
  PhoneCall,
  Sparkles,
  Star
} from "lucide-react";

import { CatalogDemoBridge } from "@/components/demo/catalog-demo-bridge";
import { AnimatedGrid } from "@/components/motion/stagger";
import { Reveal, RevealCta, RevealImage, RevealText, premiumEase } from "@/components/motion/reveal";
import { retroBakeryDemo, type RetroBakeryDemoDefinition } from "@/lib/demo/retro-bakery-demo";
import {
  getSimilarRequestHrefFromQuoteHref,
  shouldUseDocumentNavigationHref
} from "@/lib/marketing/similar-request";
import { cn } from "@/lib/utils";
import { useLocale } from "@/components/i18n/locale-provider";
import { localizeDemoNode } from "@/lib/i18n/demo-translations";

type RetroBakeryDemoPageProps = {
  demo?: RetroBakeryDemoDefinition;
};

const containerClass = "mx-auto w-full max-w-[1620px] px-4 sm:px-6 lg:px-8";
const sectionClass = "relative py-16 sm:py-20 lg:py-28";
const displayFontClass = "[font-family:var(--bakery-font-display)]";
const bodyFontClass = "[font-family:var(--bakery-font-body)]";
const panelClass =
  "rounded-[32px] border border-[color:var(--bakery-line)] bg-[color:var(--bakery-panel)] shadow-[0_30px_110px_rgba(17,5,13,0.34)] backdrop-blur-2xl";
const softPanelClass =
  "rounded-[28px] border border-[color:var(--bakery-line)] bg-[color:var(--bakery-panel-soft)] backdrop-blur-2xl";
const pillClass =
  "inline-flex items-center gap-2 rounded-full border border-[color:var(--bakery-line)] bg-white/8 px-4 py-2 text-[10px] font-semibold uppercase tracking-[0.3em] text-[color:var(--bakery-muted)]";

function getThemeStyle(demo: RetroBakeryDemoDefinition): CSSProperties {
  const palette = demo.palette;

  return {
    ["--bakery-bg" as string]: palette.bg,
    ["--bakery-bg-soft" as string]: palette.bgSoft,
    ["--bakery-panel" as string]: palette.panel,
    ["--bakery-panel-soft" as string]: palette.panelSoft,
    ["--bakery-line" as string]: palette.line,
    ["--bakery-line-strong" as string]: palette.lineStrong,
    ["--bakery-ink" as string]: palette.ink,
    ["--bakery-muted" as string]: palette.muted,
    ["--bakery-accent" as string]: palette.accent,
    ["--bakery-accent-strong" as string]: palette.accentStrong,
    ["--bakery-accent-soft" as string]: palette.accentSoft,
    ["--bakery-plum" as string]: palette.plum,
    ["--bakery-berry" as string]: palette.berry,
    ["--bakery-pistachio" as string]: palette.pistachio,
    ["--bakery-cocoa" as string]: palette.cocoa,
    ["--bakery-cta-ink" as string]: palette.ctaInk,
    ["--bakery-font-display" as string]:
      "\"Cooper Black\", \"Avenir Next Condensed\", \"Arial Rounded MT Bold\", Georgia, serif",
    ["--bakery-font-body" as string]: "\"Avenir Next\", \"Plus Jakarta Sans\", \"Segoe UI\", sans-serif"
  };
}

function BakeryButton({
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
      ? "border-transparent bg-[linear-gradient(135deg,var(--bakery-accent),var(--bakery-accent-strong))] text-[color:var(--bakery-cta-ink)] shadow-[0_18px_44px_rgba(255,139,101,0.28)] hover:-translate-y-0.5 hover:brightness-105"
      : variant === "secondary"
        ? "border border-[color:var(--bakery-line-strong)] bg-white/10 text-[color:var(--bakery-ink)] hover:-translate-y-0.5 hover:bg-white/14"
        : "border border-transparent bg-transparent text-[color:var(--bakery-muted)] hover:bg-white/8 hover:text-[color:var(--bakery-ink)]";

  const classNames = cn(
    "inline-flex min-h-12 items-center justify-center gap-2 rounded-full px-6 text-sm font-semibold tracking-[0.06em] transition duration-300",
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
    <div className={cn("max-w-3xl", align === "center" ? "mx-auto text-center" : "")}>
      <Reveal preset="metric">
        <div className={cn(pillClass, align === "center" ? "justify-center" : undefined)}>
          <Sparkles className="h-3.5 w-3.5 text-[color:var(--bakery-accent-strong)]" />
          {eyebrow}
        </div>
      </Reveal>
      <RevealText
        as="h2"
        className={cn(
          displayFontClass,
          "mt-5 text-[clamp(2.9rem,5vw,5.4rem)] leading-[0.88] tracking-[-0.055em] text-[color:var(--bakery-ink)]",
          align === "center" ? "mx-auto max-w-[11ch]" : "max-w-[11ch]"
        )}
      >
        {title}
      </RevealText>
      <Reveal as="p" className={cn(bodyFontClass, "mt-5 text-base leading-8 text-[color:var(--bakery-muted)] sm:text-lg")} delay={0.08} preset="text">
        {body}
      </Reveal>
    </div>
  );
}

function MarqueeStrip({
  items,
  reverse = false
}: {
  items: string[];
  reverse?: boolean;
}) {
  const reduceMotion = useReducedMotion();
  const repeated = [...items, ...items, ...items];

  return (
    <div className="overflow-hidden rounded-full border border-[color:var(--bakery-line)] bg-[rgba(255,255,255,0.06)] py-3 shadow-[inset_0_1px_0_rgba(255,255,255,0.06)]">
      <motion.div
        animate={
          reduceMotion
            ? undefined
            : {
                x: reverse ? ["-33.333%", "0%"] : ["0%", "-33.333%"]
              }
        }
        className="flex w-max min-w-full gap-3 pr-3"
        transition={{ duration: 30, ease: "linear", repeat: Infinity }}
      >
        {repeated.map((item, index) => (
          <div
            className="inline-flex items-center gap-3 rounded-full border border-[color:var(--bakery-line)] bg-[rgba(255,255,255,0.05)] px-4 py-1.5 text-[11px] font-semibold uppercase tracking-[0.24em] text-[color:var(--bakery-accent-soft)]"
            key={`${item}-${index}`}
          >
            <span className="h-2 w-2 rounded-full bg-[color:var(--bakery-accent)]" />
            {item}
          </div>
        ))}
      </motion.div>
    </div>
  );
}

function TopBar({ demo }: { demo: RetroBakeryDemoDefinition }) {
  return (
    <div className="sticky top-0 z-40 px-3 pt-3 sm:px-6 sm:pt-5 lg:px-8">
      <div className={containerClass}>
        <div className="flex items-center justify-between gap-3 rounded-full border border-[color:var(--bakery-line)] bg-[rgba(36,15,31,0.72)] px-3 py-3 shadow-[0_18px_42px_rgba(17,5,13,0.3)] backdrop-blur-2xl sm:px-5">
          <div className="flex min-w-0 items-center gap-3">
            <Link
              className="inline-flex min-h-10 items-center gap-2 rounded-full px-3 text-sm text-[color:var(--bakery-muted)] transition duration-300 hover:bg-white/8 hover:text-[color:var(--bakery-ink)]"
              href={demo.backHref}
            >
              <ArrowLeft className="h-4 w-4" />
              Volver al catalogo
            </Link>
            <div className="min-w-0">
              <p className="truncate text-[11px] uppercase tracking-[0.28em] text-[color:var(--bakery-muted)]">Pastry shop demo</p>
              <p className="truncate text-sm font-semibold text-[color:var(--bakery-ink)]">{demo.model.name}</p>
            </div>
          </div>

          <nav className="hidden items-center gap-2 lg:flex">
            {demo.navigation.map((item) => (
              <Link
                className="rounded-full px-4 py-2 text-xs uppercase tracking-[0.22em] text-[color:var(--bakery-muted)] transition duration-300 hover:bg-white/8 hover:text-[color:var(--bakery-ink)]"
                href={item.href}
                key={item.href}
              >
                {item.label}
              </Link>
            ))}
          </nav>

          <BakeryButton
            className="min-h-10 px-4 text-xs sm:px-5 sm:text-sm"
            href={getSimilarRequestHrefFromQuoteHref(demo.quoteHref)}
            variant="secondary"
          >
            Contacto
          </BakeryButton>
        </div>
      </div>
    </div>
  );
}

function FloatingCard({
  index,
  card
}: {
  index: number;
  card: RetroBakeryDemoDefinition["hero"]["floatingCards"][number];
}) {
  const reduceMotion = useReducedMotion();

  return (
    <motion.article
      animate={
        reduceMotion
          ? undefined
          : {
              y: [0, -10, 0],
              rotate: index % 2 === 0 ? [-1.4, 1.2, -1.4] : [1.2, -1.6, 1.2]
            }
      }
      className={cn(
        "absolute z-20 w-[13rem] overflow-hidden rounded-[24px] border border-[color:var(--bakery-line)] bg-[rgba(59,20,39,0.88)] p-2 shadow-[0_28px_90px_rgba(17,5,13,0.42)] backdrop-blur-2xl sm:w-[15rem]",
        card.position,
        card.mobile === false ? "hidden lg:block" : undefined
      )}
      transition={{ duration: 7 + index, ease: "easeInOut", repeat: Infinity, delay: card.delay }}
    >
      <div className="relative aspect-[1.05] overflow-hidden rounded-[18px]">
        <Image alt={card.title} className="object-cover" fill sizes="(min-width: 1024px) 15rem, 13rem" src={card.image} />
        <div className="absolute inset-0 bg-[linear-gradient(180deg,rgba(36,15,31,0.02),rgba(36,15,31,0.6))]" />
      </div>
      <div className="space-y-2 px-2 pb-2 pt-3">
        <div className="flex items-center justify-between gap-3">
          <p className="text-[10px] uppercase tracking-[0.24em] text-[color:var(--bakery-accent-strong)]">{card.badge}</p>
          <span className="text-sm font-semibold text-[color:var(--bakery-ink)]">{card.price}</span>
        </div>
        <div>
          <h3 className={cn(displayFontClass, "text-[1.45rem] leading-[0.92] tracking-[-0.045em] text-[color:var(--bakery-ink)]")}>
            {card.title}
          </h3>
          <p className={cn(bodyFontClass, "mt-1 text-xs leading-6 text-[color:var(--bakery-muted)]")}>{card.subtitle}</p>
        </div>
      </div>
    </motion.article>
  );
}

function BestSellerCard({
  item,
  index
}: {
  item: RetroBakeryDemoDefinition["bestSellers"]["items"][number];
  index: number;
}) {
  return (
    <motion.article
      className={cn(panelClass, "group h-full overflow-hidden")}
      transition={{ duration: 0.28, ease: premiumEase }}
      whileHover={{ y: -8, rotate: index % 2 === 0 ? -0.6 : 0.6 }}
    >
      <div className="relative aspect-[1.06] overflow-hidden">
        <Image alt={item.name} className="object-cover transition duration-500 group-hover:scale-[1.04]" fill sizes="(min-width: 1024px) 30vw, 100vw" src={item.image} />
        <div className="absolute inset-0 bg-[linear-gradient(180deg,rgba(17,5,13,0.04),rgba(17,5,13,0.6)_100%)]" />
        <div className="absolute left-4 top-4 flex items-center gap-2 rounded-full bg-[rgba(36,15,31,0.76)] px-3 py-2 text-[10px] font-semibold uppercase tracking-[0.22em] text-[color:var(--bakery-accent-soft)] backdrop-blur-xl">
          <span className="h-2 w-2 rounded-full bg-[color:var(--bakery-accent)]" />
          {item.badge}
        </div>
      </div>
      <div className="space-y-4 p-5 sm:p-6">
        <div className="flex flex-wrap items-start justify-between gap-3">
          <div>
            <p className="text-[10px] uppercase tracking-[0.24em] text-[color:var(--bakery-muted)]">{item.category}</p>
            <h3 className={cn(displayFontClass, "mt-2 text-[2rem] leading-[0.92] tracking-[-0.05em] text-[color:var(--bakery-ink)]")}>
              {item.name}
            </h3>
          </div>
          <div className="rounded-full border border-[color:var(--bakery-line)] bg-white/8 px-3 py-2 text-sm font-semibold text-[color:var(--bakery-ink)]">
            {item.price}
          </div>
        </div>
        <p className={cn(bodyFontClass, "text-sm leading-7 text-[color:var(--bakery-muted)]")}>{item.description}</p>
        <p className={cn(bodyFontClass, "text-sm font-medium text-[color:var(--bakery-accent-soft)]")}>{item.note}</p>
        <div className="flex flex-wrap gap-2">
          {item.tags.map((tag) => (
            <span
              className="rounded-full border border-[color:var(--bakery-line)] bg-white/6 px-3 py-1.5 text-[10px] font-semibold uppercase tracking-[0.22em] text-[color:var(--bakery-muted)]"
              key={tag}
            >
              {tag}
            </span>
          ))}
        </div>
      </div>
    </motion.article>
  );
}

function MenuCollectionCard({
  collection
}: {
  collection: RetroBakeryDemoDefinition["collections"]["items"][number];
}) {
  return (
    <Reveal className={cn(panelClass, "h-full p-6 sm:p-7")} preset="card">
      <div className="flex items-center justify-between gap-3">
        <div>
          <p className="text-[10px] uppercase tracking-[0.26em] text-[color:var(--bakery-muted)]">{collection.eyebrow}</p>
          <h3 className={cn(displayFontClass, "mt-3 text-[2rem] leading-[0.92] tracking-[-0.05em] text-[color:var(--bakery-ink)]")}>
            {collection.title}
          </h3>
        </div>
        <span className="h-4 w-4 rounded-full" style={{ backgroundColor: collection.accent }} />
      </div>
      <p className={cn(bodyFontClass, "mt-4 text-sm leading-7 text-[color:var(--bakery-muted)]")}>{collection.summary}</p>
      <div className="mt-6 space-y-3">
        {collection.items.map((entry) => (
          <div
            className="rounded-[22px] border border-[color:var(--bakery-line)] bg-white/6 px-4 py-4"
            key={`${collection.title}-${entry.name}`}
          >
            <div className="flex items-start justify-between gap-3">
              <div>
                <p className="text-sm font-semibold text-[color:var(--bakery-ink)]">{entry.name}</p>
                <p className={cn(bodyFontClass, "mt-1 text-sm leading-6 text-[color:var(--bakery-muted)]")}>{entry.detail}</p>
              </div>
              <span className="rounded-full bg-[rgba(255,255,255,0.08)] px-3 py-1 text-xs font-semibold text-[color:var(--bakery-accent-soft)]">
                {entry.price}
              </span>
            </div>
          </div>
        ))}
      </div>
    </Reveal>
  );
}

function StoryPoint({ point }: { point: string }) {
  return (
    <div className="flex items-start gap-3 rounded-[22px] border border-[color:var(--bakery-line)] bg-white/6 px-4 py-4">
      <div className="mt-1 flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-[rgba(255,196,90,0.18)] text-[color:var(--bakery-accent-strong)]">
        <Sparkles className="h-4 w-4" />
      </div>
      <p className={cn(bodyFontClass, "text-sm leading-7 text-[color:var(--bakery-muted)]")}>{point}</p>
    </div>
  );
}

function GalleryCard({ item, index }: { item: RetroBakeryDemoDefinition["gallery"]["items"][number]; index: number }) {
  return (
    <motion.article
      className={cn(panelClass, "group relative overflow-hidden p-3", item.span)}
      transition={{ duration: 0.28, ease: premiumEase }}
      whileHover={{ y: -8, rotate: index % 2 === 0 ? -0.4 : 0.4 }}
    >
      <div className="relative aspect-[0.95] overflow-hidden rounded-[24px]">
        <Image alt={item.title} className="object-cover transition duration-500 group-hover:scale-[1.04]" fill sizes="(min-width: 1024px) 30vw, 100vw" src={item.image} />
        <div className="absolute inset-0 bg-[linear-gradient(180deg,rgba(17,5,13,0.08),rgba(17,5,13,0.76)_100%)]" />
        <div className="absolute left-4 top-4 rounded-full bg-[rgba(36,15,31,0.72)] px-3 py-2 text-[10px] font-semibold uppercase tracking-[0.22em] text-[color:var(--bakery-accent-soft)] backdrop-blur-xl">
          {item.tag}
        </div>
        <div className="absolute inset-x-0 bottom-0 p-5 sm:p-6">
          <h3 className={cn(displayFontClass, "text-[1.8rem] leading-[0.92] tracking-[-0.05em] text-[color:var(--bakery-ink)]")}>{item.title}</h3>
          <p className={cn(bodyFontClass, "mt-2 max-w-[28rem] text-sm leading-6 text-[color:var(--bakery-accent-soft)]")}>{item.caption}</p>
        </div>
      </div>
    </motion.article>
  );
}

function CelebrationCard({
  offer
}: {
  offer: RetroBakeryDemoDefinition["celebrations"]["offers"][number];
}) {
  return (
    <Reveal className={cn(softPanelClass, "p-5 sm:p-6")} preset="card">
      <div className="flex items-start justify-between gap-4">
        <div>
          <h3 className={cn(displayFontClass, "text-[1.75rem] leading-[0.94] tracking-[-0.04em] text-[color:var(--bakery-ink)]")}>{offer.title}</h3>
          <p className={cn(bodyFontClass, "mt-3 text-sm leading-7 text-[color:var(--bakery-muted)]")}>{offer.summary}</p>
        </div>
        <div className="rounded-full border border-[color:var(--bakery-line)] bg-white/8 px-3 py-2 text-sm font-semibold text-[color:var(--bakery-accent-soft)]">
          {offer.priceFrom}
        </div>
      </div>
      <div className="mt-5 flex flex-wrap gap-2">
        {offer.points.map((point) => (
          <span
            className="rounded-full border border-[color:var(--bakery-line)] bg-white/6 px-3 py-1.5 text-[10px] font-semibold uppercase tracking-[0.22em] text-[color:var(--bakery-muted)]"
            key={`${offer.title}-${point}`}
          >
            {point}
          </span>
        ))}
      </div>
    </Reveal>
  );
}

function ReviewCard({ review }: { review: RetroBakeryDemoDefinition["reviews"]["items"][number] }) {
  return (
    <Reveal className={cn(panelClass, "h-full p-6 sm:p-7")} preset="card">
      <div className="flex items-center gap-1 text-[color:var(--bakery-accent-strong)]">
        {Array.from({ length: 5 }).map((_, index) => (
          <Star className="h-4 w-4 fill-current" key={index} />
        ))}
      </div>
      <p className={cn(bodyFontClass, "mt-5 text-base leading-8 text-[color:var(--bakery-ink)]")}>“{review.quote}”</p>
      <div className="mt-6 border-t border-[color:var(--bakery-line)] pt-4">
        <p className="text-sm font-semibold text-[color:var(--bakery-ink)]">{review.name}</p>
        <p className={cn(bodyFontClass, "mt-1 text-sm text-[color:var(--bakery-muted)]")}>{review.role}</p>
      </div>
    </Reveal>
  );
}

export function RetroBakeryDemoPage({ demo = retroBakeryDemo }: RetroBakeryDemoPageProps) {
    const { locale: demoLocale } = useLocale();
const reduceMotion = useReducedMotion();
  const themeStyle = getThemeStyle(demo);

  return localizeDemoNode( (
    <main
      className={cn(
        bodyFontClass,
        "relative min-h-screen overflow-x-clip bg-[var(--bakery-bg)] text-[color:var(--bakery-ink)] [background-image:radial-gradient(circle_at_14%_14%,rgba(255,139,101,0.22),transparent_22%),radial-gradient(circle_at_88%_16%,rgba(255,196,90,0.18),transparent_20%),radial-gradient(circle_at_50%_100%,rgba(212,86,126,0.18),transparent_32%),linear-gradient(180deg,#240f1f,#180914)]"
      )}
      style={themeStyle}
    >
      <div className="pointer-events-none absolute inset-0 bg-[linear-gradient(to_right,rgba(255,255,255,0.03)_1px,transparent_1px),linear-gradient(to_bottom,rgba(255,255,255,0.025)_1px,transparent_1px)] bg-[size:144px_144px] opacity-25" />
      <div
        className="pointer-events-none absolute inset-0 opacity-35"
        style={{
          backgroundImage:
            "url(\"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='180' height='180' fill='none'%3E%3Cg opacity='0.35'%3E%3Ccircle cx='18' cy='18' r='1' fill='%23ffe4cf'/%3E%3Ccircle cx='72' cy='48' r='1' fill='%23ffc45a'/%3E%3Ccircle cx='130' cy='102' r='1' fill='%23ff8b65'/%3E%3Ccircle cx='42' cy='136' r='1' fill='%23d4567e'/%3E%3Ccircle cx='154' cy='32' r='1' fill='%23ffe4cf'/%3E%3C/g%3E%3C/svg%3E\")"
        }}
      />

      <TopBar demo={demo} />

      <section className="relative px-4 pb-16 pt-6 sm:px-6 lg:px-8 lg:pb-24 lg:pt-10">
        <div className={containerClass}>
          <Reveal className="mb-6" preset="metric">
            <MarqueeStrip items={demo.marquee} />
          </Reveal>

          <div className="grid gap-10 lg:grid-cols-[minmax(0,0.88fr)_minmax(0,1.12fr)] lg:items-center xl:gap-16">
            <div className="relative z-10">
              <Reveal preset="metric">
                <div className={pillClass}>
                  <Sparkles className="h-3.5 w-3.5 text-[color:var(--bakery-accent-strong)]" />
                  {demo.hero.eyebrow}
                </div>
              </Reveal>

              <RevealText
                as="h1"
                className={cn(displayFontClass, "mt-6 max-w-[9.5ch] text-[clamp(3.6rem,9vw,7.3rem)] leading-[0.82] tracking-[-0.065em] text-[color:var(--bakery-ink)]")}
              >
                {demo.hero.title}
              </RevealText>

              <Reveal as="p" className="mt-6 max-w-2xl text-xl leading-8 text-[color:var(--bakery-accent-soft)] sm:text-2xl" delay={0.06} preset="text">
                {demo.hero.statement}
              </Reveal>

              <Reveal as="p" className="mt-5 max-w-2xl text-base leading-8 text-[color:var(--bakery-muted)] sm:text-lg" delay={0.1} preset="text">
                {demo.hero.description}
              </Reveal>

              <RevealCta className="mt-8 flex flex-col gap-3 sm:flex-row">
                <BakeryButton href="#best-sellers">
                  {demo.hero.primaryCta}
                  <ArrowUpRight className="h-4 w-4" />
                </BakeryButton>
                <BakeryButton href="#celebrations" variant="secondary">
                  {demo.hero.secondaryCta}
                </BakeryButton>
              </RevealCta>

              <Reveal className="mt-8 flex flex-wrap gap-2" delay={0.12} preset="metric">
                {demo.hero.badges.map((badge) => (
                  <span
                    className="rounded-full border border-[color:var(--bakery-line)] bg-white/6 px-4 py-2 text-[10px] font-semibold uppercase tracking-[0.24em] text-[color:var(--bakery-muted)]"
                    key={badge}
                  >
                    {badge}
                  </span>
                ))}
              </Reveal>

              <AnimatedGrid className="mt-10 grid gap-4 sm:grid-cols-3" preset="card" stagger={0.1}>
                {demo.hero.stats.map((stat) => (
                  <div className={cn(softPanelClass, "px-4 py-4 sm:px-5")} key={stat.label}>
                    <p className="text-[10px] uppercase tracking-[0.24em] text-[color:var(--bakery-muted)]">{stat.label}</p>
                    <p className={cn(displayFontClass, "mt-3 text-[2rem] leading-[0.92] tracking-[-0.05em] text-[color:var(--bakery-ink)]")}>{stat.value}</p>
                  </div>
                ))}
              </AnimatedGrid>
            </div>

            <RevealImage className="relative">
              <div className={cn(panelClass, "relative overflow-hidden px-4 pb-4 pt-4 sm:px-5 sm:pb-5 sm:pt-5")}>
                <div className="pointer-events-none absolute inset-x-0 top-0 h-32 bg-[radial-gradient(circle_at_top,rgba(255,255,255,0.12),transparent_70%)]" />
                <div className="relative aspect-[0.98] overflow-hidden rounded-[30px] border border-[color:var(--bakery-line)]">
                  <Image alt="Butter Bloom pastry display" className="object-cover" fill priority sizes="(min-width: 1024px) 52vw, 100vw" src={demo.hero.image} />
                  <div className="absolute inset-0 bg-[linear-gradient(180deg,rgba(17,5,13,0.08),rgba(17,5,13,0.66)_100%)]" />

                  <motion.div
                    animate={reduceMotion ? undefined : { rotate: [-3, 3, -3], y: [0, -5, 0] }}
                    className="absolute left-5 top-5 rounded-full border border-[rgba(255,233,215,0.25)] bg-[rgba(255,196,90,0.2)] px-4 py-2 text-[11px] font-semibold uppercase tracking-[0.22em] text-[color:var(--bakery-ink)] backdrop-blur-xl"
                    transition={{ duration: 7, ease: "easeInOut", repeat: Infinity }}
                  >
                    Fresh 07:30
                  </motion.div>

                  <motion.div
                    animate={reduceMotion ? undefined : { rotate: [2, -2, 2], y: [0, 6, 0] }}
                    className="absolute bottom-5 right-5 rounded-full border border-[rgba(255,233,215,0.25)] bg-[rgba(212,86,126,0.24)] px-4 py-2 text-[11px] font-semibold uppercase tracking-[0.22em] text-[color:var(--bakery-ink)] backdrop-blur-xl"
                    transition={{ duration: 8, ease: "easeInOut", repeat: Infinity }}
                  >
                    Cake orders open
                  </motion.div>
                </div>

                {demo.hero.floatingCards.map((card, index) => (
                  <FloatingCard card={card} index={index} key={card.title} />
                ))}
              </div>
            </RevealImage>
          </div>
        </div>
      </section>

      <section className="px-4 pb-10 sm:px-6 lg:px-8">
        <div className={containerClass}>
          <MarqueeStrip items={[...demo.marquee].reverse()} reverse />
        </div>
      </section>

      <section className={sectionClass} id="best-sellers">
        <div className={containerClass}>
          <SectionIntro align="center" body={demo.bestSellers.body} eyebrow="Best sellers" title={demo.bestSellers.heading} />
          <AnimatedGrid className="mt-12 grid gap-6 lg:grid-cols-3" preset="card" stagger={0.1}>
            {demo.bestSellers.items.map((item, index) => (
              <BestSellerCard index={index} item={item} key={item.name} />
            ))}
          </AnimatedGrid>
        </div>
      </section>

      <section className={sectionClass} id="collections">
        <div className={containerClass}>
          <div className="grid gap-8 lg:grid-cols-[minmax(0,0.75fr)_minmax(0,1.25fr)] lg:items-start">
            <div className="lg:sticky lg:top-28">
              <SectionIntro body={demo.collections.body} eyebrow={demo.collections.kicker} title={demo.collections.heading} />
              <Reveal className={cn(panelClass, "mt-8 p-6 sm:p-7")} preset="card">
                <div className="flex items-center gap-3">
                  <Coffee className="h-5 w-5 text-[color:var(--bakery-accent-strong)]" />
                  <p className="text-[11px] font-semibold uppercase tracking-[0.24em] text-[color:var(--bakery-accent-soft)]">Counter note</p>
                </div>
                <p className={cn(displayFontClass, "mt-4 text-[2.1rem] leading-[0.92] tracking-[-0.05em] text-[color:var(--bakery-ink)]")}>
                  {demo.collections.note}
                </p>
              </Reveal>
            </div>

            <div className="grid gap-6 md:grid-cols-2">
              {demo.collections.items.map((collection) => (
                <MenuCollectionCard collection={collection} key={collection.title} />
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className={sectionClass} id="story">
        <div className={containerClass}>
          <div className="grid gap-8 lg:grid-cols-[minmax(0,0.98fr)_minmax(0,1.02fr)] lg:items-center">
            <RevealImage className="relative">
              <div className={cn(panelClass, "overflow-hidden p-3 sm:p-4")}>
                <div className="relative aspect-[0.92] overflow-hidden rounded-[28px]">
                  <Image alt="Pastry brand story" className="object-cover" fill sizes="(min-width: 1024px) 46vw, 100vw" src={demo.story.image} />
                  <div className="absolute inset-0 bg-[linear-gradient(180deg,rgba(17,5,13,0.08),rgba(17,5,13,0.5)_100%)]" />
                  <div className="absolute left-5 top-5 rounded-full bg-[rgba(191,212,142,0.22)] px-4 py-2 text-[11px] font-semibold uppercase tracking-[0.22em] text-[color:var(--bakery-ink)] backdrop-blur-xl">
                    Daily bake team
                  </div>
                </div>
              </div>
            </RevealImage>

            <div>
              <SectionIntro body={demo.story.body} eyebrow={demo.story.eyebrow} title={demo.story.title} />
              <div className="mt-8 grid gap-4">
                {demo.story.points.map((point) => (
                  <StoryPoint key={point} point={point} />
                ))}
              </div>
              <Reveal className={cn(panelClass, "mt-8 p-6 sm:p-7")} preset="card">
                <p className={cn(displayFontClass, "text-[2rem] leading-[0.94] tracking-[-0.05em] text-[color:var(--bakery-ink)]")}>“{demo.story.quote.body}”</p>
                <div className="mt-6 border-t border-[color:var(--bakery-line)] pt-4">
                  <p className="text-sm font-semibold text-[color:var(--bakery-ink)]">{demo.story.quote.name}</p>
                  <p className={cn(bodyFontClass, "mt-1 text-sm text-[color:var(--bakery-muted)]")}>{demo.story.quote.role}</p>
                </div>
              </Reveal>
            </div>
          </div>
        </div>
      </section>

      <section className={sectionClass} id="gallery">
        <div className={containerClass}>
          <SectionIntro align="center" body={demo.gallery.body} eyebrow="Gallery / social" title={demo.gallery.heading} />
          <div className="mt-12 grid gap-6 md:grid-cols-12">
            {demo.gallery.items.map((item, index) => (
              <GalleryCard index={index} item={item} key={item.title} />
            ))}
          </div>
        </div>
      </section>

      <section className={sectionClass} id="celebrations">
        <div className={containerClass}>
          <div className={cn(panelClass, "overflow-hidden px-5 py-7 sm:px-7 sm:py-8 lg:px-10 lg:py-10")}>
            <div className="grid gap-8 lg:grid-cols-[minmax(0,0.84fr)_minmax(0,1.16fr)]">
              <div>
                <SectionIntro body={demo.celebrations.body} eyebrow="Special orders" title={demo.celebrations.heading} />
                <Reveal className="mt-6 flex flex-wrap gap-2" preset="metric">
                  {demo.celebrations.chips.map((chip) => (
                    <span
                      className="rounded-full border border-[color:var(--bakery-line)] bg-white/8 px-4 py-2 text-[10px] font-semibold uppercase tracking-[0.24em] text-[color:var(--bakery-muted)]"
                      key={chip}
                    >
                      {chip}
                    </span>
                  ))}
                </Reveal>
                <div className="mt-8 grid gap-4">
                  {demo.celebrations.process.map((step) => (
                    <Reveal className={cn(softPanelClass, "p-5")} key={step.title} preset="card">
                      <p className="text-sm font-semibold text-[color:var(--bakery-ink)]">{step.title}</p>
                      <p className={cn(bodyFontClass, "mt-2 text-sm leading-7 text-[color:var(--bakery-muted)]")}>{step.body}</p>
                    </Reveal>
                  ))}
                </div>
              </div>

              <div className="grid gap-5 xl:grid-cols-[minmax(0,1fr)_21rem]">
                <div className="grid gap-5">
                  {demo.celebrations.offers.map((offer) => (
                    <CelebrationCard key={offer.title} offer={offer} />
                  ))}
                </div>

                <Reveal className="rounded-[30px] border border-[color:var(--bakery-line-strong)] bg-[linear-gradient(180deg,rgba(255,139,101,0.22),rgba(64,24,43,0.9))] p-6 shadow-[0_28px_90px_rgba(17,5,13,0.34)]" preset="card">
                  <div className="flex items-center gap-3">
                    <Gift className="h-5 w-5 text-[color:var(--bakery-accent-strong)]" />
                    <p className="text-[11px] font-semibold uppercase tracking-[0.24em] text-[color:var(--bakery-accent-soft)]">
                      {demo.celebrations.cakePreview.label}
                    </p>
                  </div>
                  <h3 className={cn(displayFontClass, "mt-4 text-[2.2rem] leading-[0.92] tracking-[-0.05em] text-[color:var(--bakery-ink)]")}>
                    {demo.celebrations.cakePreview.title}
                  </h3>
                  <p className={cn(bodyFontClass, "mt-3 text-sm leading-7 text-[color:var(--bakery-ink)]")}>{demo.celebrations.cakePreview.detail}</p>
                  <div className="mt-5 space-y-3">
                    {demo.celebrations.cakePreview.specs.map((spec) => (
                      <div className="rounded-[20px] border border-[rgba(255,233,215,0.18)] bg-[rgba(255,255,255,0.06)] px-4 py-3 text-sm text-[color:var(--bakery-ink)]" key={spec}>
                        {spec}
                      </div>
                    ))}
                  </div>
                  <div className="mt-5 rounded-[22px] border border-[rgba(255,233,215,0.18)] bg-[rgba(36,15,31,0.34)] px-4 py-4">
                    <p className="text-[10px] uppercase tracking-[0.24em] text-[color:var(--bakery-accent-soft)]">Pickup window</p>
                    <p className="mt-2 text-sm font-semibold text-[color:var(--bakery-ink)]">{demo.celebrations.cakePreview.pickup}</p>
                  </div>
                  <BakeryButton className="mt-6 w-full" href={getSimilarRequestHrefFromQuoteHref(demo.quoteHref)}>
                    Contacto
                  </BakeryButton>
                </Reveal>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className={sectionClass}>
        <div className={containerClass}>
          <SectionIntro align="center" body={demo.reviews.body} eyebrow="Testimonials" title={demo.reviews.heading} />
          <div className="mt-12 grid gap-6 lg:grid-cols-3">
            {demo.reviews.items.map((review) => (
              <ReviewCard key={review.name} review={review} />
            ))}
          </div>
        </div>
      </section>

      <section className={sectionClass} id="visit">
        <div className={containerClass}>
          <div className="grid gap-8 lg:grid-cols-[minmax(0,0.84fr)_minmax(0,1.16fr)]">
            <div>
              <SectionIntro body={demo.contact.body} eyebrow="Visita / horarios" title={demo.contact.heading} />
              <Reveal className="mt-8 flex flex-wrap gap-2" preset="metric">
                {demo.contact.badges.map((badge) => (
                  <span
                    className="rounded-full border border-[color:var(--bakery-line)] bg-white/6 px-4 py-2 text-[10px] font-semibold uppercase tracking-[0.24em] text-[color:var(--bakery-muted)]"
                    key={badge}
                  >
                    {badge}
                  </span>
                ))}
              </Reveal>
            </div>

            <div className="grid gap-6 xl:grid-cols-[minmax(0,0.88fr)_minmax(0,1.12fr)]">
              <Reveal className={cn(panelClass, "p-6 sm:p-7")} preset="card">
                <div className="space-y-5">
                  <div className="flex items-start gap-3">
                    <MapPin className="mt-1 h-5 w-5 text-[color:var(--bakery-accent-strong)]" />
                    <div>
                      <p className="text-sm font-semibold text-[color:var(--bakery-ink)]">Address</p>
                      <p className={cn(bodyFontClass, "mt-1 text-sm leading-7 text-[color:var(--bakery-muted)]")}>{demo.contact.address}</p>
                    </div>
                  </div>
                  <div className="flex items-start gap-3">
                    <PhoneCall className="mt-1 h-5 w-5 text-[color:var(--bakery-accent-strong)]" />
                    <div>
                      <p className="text-sm font-semibold text-[color:var(--bakery-ink)]">Phone</p>
                      <a className="mt-1 block text-sm text-[color:var(--bakery-muted)] transition hover:text-[color:var(--bakery-ink)]" href={`tel:${demo.contact.phone}`}>
                        {demo.contact.phone}
                      </a>
                    </div>
                  </div>
                  <div className="flex items-start gap-3">
                    <Mail className="mt-1 h-5 w-5 text-[color:var(--bakery-accent-strong)]" />
                    <div>
                      <p className="text-sm font-semibold text-[color:var(--bakery-ink)]">Email</p>
                      <a className="mt-1 block text-sm text-[color:var(--bakery-muted)] transition hover:text-[color:var(--bakery-ink)]" href={`mailto:${demo.contact.email}`}>
                        {demo.contact.email}
                      </a>
                    </div>
                  </div>
                </div>
                <div className="mt-8 border-t border-[color:var(--bakery-line)] pt-6">
                  <p className="text-[11px] font-semibold uppercase tracking-[0.24em] text-[color:var(--bakery-accent-soft)]">Social</p>
                  <div className="mt-3 flex flex-col gap-3">
                    {demo.contact.social.map((item) => (
                      <a
                        className="inline-flex items-center gap-2 text-sm text-[color:var(--bakery-muted)] transition hover:text-[color:var(--bakery-ink)]"
                        href={item.href}
                        key={item.label}
                        rel="noreferrer"
                        target="_blank"
                      >
                        <Instagram className="h-4 w-4" />
                        {item.label}
                      </a>
                    ))}
                  </div>
                </div>
              </Reveal>

              <Reveal className={cn(panelClass, "overflow-hidden p-4 sm:p-5")} preset="card">
                <div className="rounded-[28px] border border-[color:var(--bakery-line)] bg-[linear-gradient(180deg,rgba(255,196,90,0.18),rgba(64,24,43,0.84))] p-6">
                  <div className="flex items-center justify-between gap-3">
                    <div>
                      <p className="text-[11px] font-semibold uppercase tracking-[0.24em] text-[color:var(--bakery-accent-soft)]">Shop hours</p>
                      <h3 className={cn(displayFontClass, "mt-3 text-[2.1rem] leading-[0.92] tracking-[-0.05em] text-[color:var(--bakery-ink)]")}>Come by for the morning drop.</h3>
                    </div>
                    <Clock3 className="h-6 w-6 shrink-0 text-[color:var(--bakery-accent-strong)]" />
                  </div>
                  <div className="mt-6 space-y-3">
                    {demo.contact.hours.map((entry) => (
                      <div className="flex items-center justify-between gap-4 rounded-[20px] border border-[rgba(255,233,215,0.16)] bg-[rgba(255,255,255,0.06)] px-4 py-3" key={entry.day}>
                        <span className="text-sm font-semibold text-[color:var(--bakery-ink)]">{entry.day}</span>
                        <span className="text-sm text-[color:var(--bakery-accent-soft)]">{entry.value}</span>
                      </div>
                    ))}
                  </div>
                  <div className="mt-6 rounded-[22px] border border-[rgba(255,233,215,0.16)] bg-[rgba(36,15,31,0.34)] px-4 py-4">
                    <div className="flex items-start gap-3">
                      <CalendarRange className="mt-1 h-5 w-5 text-[color:var(--bakery-accent-strong)]" />
                      <p className={cn(bodyFontClass, "text-sm leading-7 text-[color:var(--bakery-ink)]")}>{demo.contact.mapLabel}</p>
                    </div>
                  </div>
                </div>
              </Reveal>
            </div>
          </div>
        </div>
      </section>

      <footer className="px-4 pb-10 pt-6 sm:px-6 lg:px-8 lg:pb-14">
        <div className={containerClass}>
          <div className={cn(panelClass, "overflow-hidden px-5 py-7 sm:px-7 sm:py-8")}>
            <MarqueeStrip items={demo.marquee} />
            <div className="mt-8 grid gap-8 lg:grid-cols-[minmax(0,1fr)_auto] lg:items-end">
              <div>
                <p className="text-[11px] uppercase tracking-[0.28em] text-[color:var(--bakery-accent-soft)]">{demo.pageMeta.businessName}</p>
                <p className={cn(displayFontClass, "mt-4 max-w-[12ch] text-[clamp(2.6rem,4vw,4.6rem)] leading-[0.9] tracking-[-0.05em] text-[color:var(--bakery-ink)]")}>
                  Dessert-first branding with a stronger point of view.
                </p>
                <p className={cn(bodyFontClass, "mt-4 max-w-2xl text-sm leading-7 text-[color:var(--bakery-muted)]")}>{demo.footer.tagline}</p>
              </div>

              <div className="flex flex-col gap-2 lg:items-end">
                {demo.footer.links.map((link) => (
                  <Link
                    className="text-sm text-[color:var(--bakery-muted)] transition hover:text-[color:var(--bakery-ink)]"
                    href={link.href}
                    key={link.href}
                  >
                    {link.label}
                  </Link>
                ))}
              </div>
            </div>
          </div>
        </div>
      </footer>
      <CatalogDemoBridge backHref={demo.backHref} businessName={demo.pageMeta.businessName} quoteHref={demo.quoteHref} sector={demo.pageMeta.sector} />
    </main>
  ), { locale: demoLocale });
}
