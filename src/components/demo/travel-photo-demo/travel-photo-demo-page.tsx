"use client";

import type { CSSProperties, ReactNode } from "react";
import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import {
  ArrowLeft,
  ArrowUpRight,
  CalendarDays,
  Camera,
  Compass,
  MapPin,
  MessageCircle,
  Sparkles,
  Star
} from "lucide-react";

import { CatalogDemoBridge } from "@/components/demo/catalog-demo-bridge";
import { Reveal, RevealCta, RevealText } from "@/components/motion/reveal";
import { AnimatedGrid } from "@/components/motion/stagger";
import type { TravelPhotoDemoDefinition } from "@/lib/demo/travel-photo-demo";
import { shouldUseDocumentNavigationHref } from "@/lib/marketing/similar-request";
import { cn } from "@/lib/utils";
import { useLocale } from "@/components/i18n/locale-provider";
import { localizeDemoNode } from "@/lib/i18n/demo-translations";

type TravelPhotoDemoPageProps = {
  demo: TravelPhotoDemoDefinition;
};

const containerClass = "mx-auto w-full max-w-[1560px] px-4 sm:px-6 lg:px-8";
const sectionClass = "relative py-18 sm:py-22 lg:py-28";
const displayFontClass = "[font-family:var(--travel-font-display)]";
const bodyFontClass = "[font-family:var(--travel-font-body)]";
const panelClass =
  "rounded-[32px] border border-[color:var(--travel-line)] bg-[linear-gradient(180deg,var(--travel-panel),rgba(7,11,15,0.94))] shadow-[0_34px_120px_rgba(0,0,0,0.42)] backdrop-blur-2xl";
const softPanelClass =
  "rounded-[28px] border border-[color:var(--travel-line)] bg-[linear-gradient(180deg,var(--travel-panel-soft),rgba(10,15,22,0.84))] shadow-[0_22px_72px_rgba(0,0,0,0.24)] backdrop-blur-2xl";
const pillClass =
  "inline-flex items-center gap-2 rounded-full border border-[color:var(--travel-line)] bg-white/[0.04] px-4 py-2 text-[10px] uppercase tracking-[0.3em] text-[color:var(--travel-muted)] backdrop-blur-xl";

function getThemeStyle(demo: TravelPhotoDemoDefinition): CSSProperties {
  const palette = demo.palette;

  return {
    ["--travel-bg" as string]: palette.bg,
    ["--travel-bg-soft" as string]: palette.bgSoft,
    ["--travel-panel" as string]: palette.panel,
    ["--travel-panel-soft" as string]: palette.panelSoft,
    ["--travel-line" as string]: palette.line,
    ["--travel-ink" as string]: palette.ink,
    ["--travel-muted" as string]: palette.muted,
    ["--travel-accent" as string]: palette.accent,
    ["--travel-accent-strong" as string]: palette.accentStrong,
    ["--travel-accent-soft" as string]: palette.accentSoft,
    ["--travel-sand" as string]: palette.sand,
    ["--travel-coral" as string]: palette.coral,
    ["--travel-midnight" as string]: palette.midnight,
    ["--travel-glow" as string]: palette.glow,
    ["--travel-cta-ink" as string]: palette.ctaInk,
    ["--travel-font-display" as string]: "\"Iowan Old Style\", \"Palatino Linotype\", \"Book Antiqua\", Georgia, serif",
    ["--travel-font-body" as string]: "\"Avenir Next\", \"Plus Jakarta Sans\", \"Segoe UI\", sans-serif"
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

  return (
    <Link
      className={cn(
        "inline-flex min-h-12 items-center justify-center gap-2 rounded-full px-6 text-sm font-medium tracking-[0.04em] transition duration-300 hover:-translate-y-0.5",
        isPrimary
          ? "text-[color:var(--travel-cta-ink)] shadow-[0_22px_60px_var(--travel-glow)]"
          : "border border-[color:var(--travel-line)] bg-white/[0.04] text-[color:var(--travel-ink)] hover:bg-white/[0.08]",
        className
      )}
      href={href}
      style={
        isPrimary
          ? {
              background: "linear-gradient(135deg, var(--travel-accent), var(--travel-accent-strong))"
            }
          : undefined
      }
    >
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
          <Sparkles className="h-3.5 w-3.5 text-[color:var(--travel-accent)]" />
          {eyebrow}
        </span>
      </Reveal>
      <RevealText
        as="h2"
        className={cn(
          displayFontClass,
          "text-[clamp(2.8rem,5vw,5.15rem)] leading-[0.9] tracking-[-0.055em] text-[color:var(--travel-ink)]",
          align === "center" ? "mx-auto max-w-[12ch]" : "max-w-[12ch]"
        )}
      >
        {title}
      </RevealText>
      <Reveal as="p" className="text-base leading-8 text-[color:var(--travel-muted)] sm:text-lg" delay={0.08} preset="text">
        {body}
      </Reveal>
    </div>
  );
}

function StatCard({
  label,
  value
}: {
  label: string;
  value: string;
}) {
  return (
    <Surface className="px-4 py-4 sm:px-5">
      <p className="text-[10px] uppercase tracking-[0.28em] text-[color:var(--travel-muted)]">{label}</p>
      <p className={cn(displayFontClass, "mt-3 text-[2.2rem] leading-[0.9] tracking-[-0.05em] text-[color:var(--travel-ink)]")}>
        {value}
      </p>
    </Surface>
  );
}

function HeroNoteCard({
  note
}: {
  note: TravelPhotoDemoDefinition["hero"]["notes"][number];
}) {
  return (
    <Surface className="p-5 sm:p-6">
      <p className="text-[10px] uppercase tracking-[0.28em] text-[color:var(--travel-accent)]">{note.label}</p>
      <h3 className="mt-3 text-lg leading-tight text-[color:var(--travel-ink)]">{note.title}</h3>
      <p className="mt-3 text-sm leading-7 text-[color:var(--travel-muted)]">{note.body}</p>
    </Surface>
  );
}

function GalleryCard({
  item,
  featured = false
}: {
  item: TravelPhotoDemoDefinition["gallery"]["items"][number];
  featured?: boolean;
}) {
  return (
    <motion.article className={cn(panelClass, "group relative overflow-hidden p-0")} transition={{ duration: 0.35 }} whileHover={{ y: -6 }}>
      <div className={cn("relative overflow-hidden", featured ? "min-h-[34rem] lg:min-h-[44rem]" : "min-h-[24rem] lg:min-h-[29rem]")}>
        <Image
          alt={item.title}
          className="object-cover transition duration-700 group-hover:scale-[1.04]"
          fill
          sizes={featured ? "(max-width: 1024px) 100vw, 52vw" : "(max-width: 1024px) 100vw, 32vw"}
          src={item.image}
        />
        <div className="absolute inset-0 bg-[linear-gradient(180deg,rgba(7,10,13,0.04),rgba(7,10,13,0.16)_28%,rgba(7,10,13,0.78)_82%,rgba(7,10,13,0.94)_100%)]" />
        <div className="absolute inset-x-0 top-0 flex items-center justify-between gap-3 p-5 sm:p-6">
          <span className="rounded-full border border-white/14 bg-white/10 px-3 py-1.5 text-[10px] uppercase tracking-[0.24em] text-white/74 backdrop-blur-xl">
            {item.mood}
          </span>
          <span className="rounded-full border border-white/10 bg-[rgba(7,10,13,0.3)] px-3 py-1.5 text-[10px] uppercase tracking-[0.24em] text-white/58 backdrop-blur-xl">
            {featured ? "Hero coverage" : "Coverage"}
          </span>
        </div>
        <div className="absolute inset-x-0 bottom-0 space-y-3 p-5 sm:p-6 lg:p-7">
          <p className="text-[10px] uppercase tracking-[0.28em] text-white/62">{item.location}</p>
          <h3 className={cn(displayFontClass, "max-w-[10ch] text-[clamp(2.2rem,4vw,3.9rem)] leading-[0.92] tracking-[-0.05em] text-white")}>
            {item.title}
          </h3>
        </div>
      </div>
    </motion.article>
  );
}

function HighlightCard({
  item
}: {
  item: TravelPhotoDemoDefinition["highlights"]["items"][number];
}) {
  return (
    <motion.article className={cn(panelClass, "group overflow-hidden p-0")} transition={{ duration: 0.35 }} whileHover={{ y: -6 }}>
      <div className="relative aspect-[0.96/1] overflow-hidden">
        <Image
          alt={item.title}
          className="object-cover transition duration-700 group-hover:scale-[1.04]"
          fill
          sizes="(max-width: 1024px) 100vw, 33vw"
          src={item.image}
        />
        <div className="absolute inset-0 bg-[linear-gradient(180deg,rgba(8,11,15,0.08),rgba(8,11,15,0.74)_80%,rgba(8,11,15,0.9)_100%)]" />
      </div>
      <div className="space-y-5 p-6 sm:p-7">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <span className="rounded-full bg-[color:var(--travel-accent-soft)] px-3 py-1 text-[10px] uppercase tracking-[0.28em] text-[color:var(--travel-accent)]">
            {item.eyebrow}
          </span>
          <span className="text-[10px] uppercase tracking-[0.28em] text-[color:var(--travel-muted)]">{item.metric}</span>
        </div>
        <h3 className="text-[1.45rem] leading-tight text-[color:var(--travel-ink)]">{item.title}</h3>
        <p className="text-sm leading-7 text-[color:var(--travel-muted)]">{item.body}</p>
      </div>
    </motion.article>
  );
}

function CollectionCard({
  item,
  featured = false
}: {
  item: TravelPhotoDemoDefinition["collections"]["items"][number];
  featured?: boolean;
}) {
  return (
    <motion.article className={cn(panelClass, "group overflow-hidden p-0")} transition={{ duration: 0.35 }} whileHover={{ y: -6 }}>
      <div className={cn("grid h-full", featured ? "lg:grid-cols-[1.05fr_0.95fr]" : undefined)}>
        <div className={cn("relative overflow-hidden", featured ? "min-h-[24rem] lg:min-h-[28rem]" : "min-h-[22rem]")}>
          <Image
            alt={item.title}
            className="object-cover transition duration-700 group-hover:scale-[1.04]"
            fill
            sizes={featured ? "(max-width: 1024px) 100vw, 54vw" : "(max-width: 1024px) 100vw, 33vw"}
            src={item.image}
          />
          <div className="absolute inset-0 bg-[linear-gradient(180deg,rgba(8,11,15,0.08),rgba(8,11,15,0.76)_86%,rgba(8,11,15,0.92)_100%)]" />
        </div>
        <div className="flex flex-col justify-between gap-6 p-6 sm:p-7 lg:p-8">
          <div className="space-y-4">
            <p className="text-[10px] uppercase tracking-[0.28em] text-[color:var(--travel-accent)]">{item.metric}</p>
            <h3 className={cn(displayFontClass, "text-[clamp(2rem,4vw,3.5rem)] leading-[0.92] tracking-[-0.05em] text-[color:var(--travel-ink)]")}>
              {item.title}
            </h3>
            <p className="max-w-[48ch] text-sm leading-7 text-[color:var(--travel-muted)]">{item.body}</p>
          </div>
          <div className="flex flex-wrap gap-2">
            {item.tags.map((tag) => (
              <span
                className="rounded-full border border-[color:var(--travel-line)] bg-white/[0.04] px-3 py-1.5 text-[10px] uppercase tracking-[0.22em] text-[color:var(--travel-muted)]"
                key={tag}
              >
                {tag}
              </span>
            ))}
          </div>
        </div>
      </div>
    </motion.article>
  );
}

function ReviewCard({
  item
}: {
  item: TravelPhotoDemoDefinition["reviews"]["items"][number];
}) {
  return (
    <motion.article className={cn(softPanelClass, "h-full p-6 sm:p-7")} transition={{ duration: 0.35 }} whileHover={{ y: -5 }}>
      <div className="flex h-full flex-col gap-6">
        <div className="flex items-center justify-between gap-3">
          <div className="flex items-center gap-3">
            <div className="relative h-12 w-12 overflow-hidden rounded-full border border-white/12">
              <Image alt={item.name} className="object-cover" fill sizes="48px" src={item.avatar} />
            </div>
            <div>
              <p className="text-sm font-medium text-[color:var(--travel-ink)]">{item.name}</p>
              <p className="text-xs uppercase tracking-[0.22em] text-[color:var(--travel-muted)]">{item.context}</p>
            </div>
          </div>
          <span className="rounded-full border border-[color:var(--travel-line)] bg-white/[0.04] px-3 py-1 text-[10px] uppercase tracking-[0.24em] text-[color:var(--travel-muted)]">
            Client voice
          </span>
        </div>
        <div className="flex gap-1 text-[color:var(--travel-accent)]">
          {Array.from({ length: 5 }, (_, index) => (
            <Star className="h-3.5 w-3.5 fill-current" key={index} />
          ))}
        </div>
        <p className={cn(displayFontClass, "text-[1.72rem] leading-[1.05] tracking-[-0.03em] text-[color:var(--travel-ink)]")}>
          "{item.quote}"
        </p>
        <p className="mt-auto text-sm leading-7 text-[color:var(--travel-muted)]">{item.role}</p>
      </div>
    </motion.article>
  );
}

function StoryStepCard({
  step
}: {
  step: TravelPhotoDemoDefinition["story"]["steps"][number];
}) {
  return (
    <motion.article className={cn(panelClass, "overflow-hidden p-0")} transition={{ duration: 0.35 }} whileHover={{ y: -5 }}>
      <div className="grid lg:grid-cols-[0.72fr_1fr]">
        <div className="relative min-h-[16rem] overflow-hidden lg:min-h-full">
          <Image alt={step.title} className="object-cover" fill sizes="(max-width: 1024px) 100vw, 30vw" src={step.image} />
          <div className="absolute inset-0 bg-[linear-gradient(180deg,rgba(8,10,14,0.08),rgba(8,10,14,0.74)_100%)]" />
        </div>
        <div className="space-y-4 p-6 sm:p-7 lg:p-8">
          <p className="text-[10px] uppercase tracking-[0.3em] text-[color:var(--travel-accent)]">{step.label}</p>
          <h3 className="text-[1.45rem] leading-tight text-[color:var(--travel-ink)]">{step.title}</h3>
          <p className="text-sm leading-7 text-[color:var(--travel-muted)]">{step.body}</p>
        </div>
      </div>
    </motion.article>
  );
}

export function TravelPhotoDemoPage({ demo }: TravelPhotoDemoPageProps) {
    const { locale: demoLocale } = useLocale();
return localizeDemoNode( (
    <main
      className={cn(
        bodyFontClass,
        "min-h-screen overflow-x-clip bg-[radial-gradient(circle_at_top,rgba(239,176,111,0.14),transparent_24%),radial-gradient(circle_at_84%_14%,rgba(48,74,104,0.22),transparent_20%),radial-gradient(circle_at_50%_100%,rgba(255,127,90,0.08),transparent_26%),linear-gradient(180deg,#070d12,#0d141d_40%,#070b11)] text-[color:var(--travel-ink)]"
      )}
      style={getThemeStyle(demo)}
    >
      <div className="relative">
        <div className="pointer-events-none absolute inset-0 bg-[linear-gradient(to_right,rgba(255,255,255,0.04)_1px,transparent_1px),linear-gradient(to_bottom,rgba(255,255,255,0.03)_1px,transparent_1px)] bg-[size:120px_120px] opacity-[0.08]" />
        <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_top,rgba(255,255,255,0.08),transparent_34%)] opacity-60" />

        <div className="absolute inset-x-0 top-0 z-40 px-4 pt-4 sm:px-6 lg:px-8">
          <div className="mx-auto flex max-w-[1560px] items-center justify-between gap-3 rounded-full border border-[color:var(--travel-line)] bg-[rgba(8,12,17,0.58)] px-4 py-3 backdrop-blur-2xl">
            <Link
              className="inline-flex items-center gap-2 text-[11px] uppercase tracking-[0.24em] text-[color:var(--travel-ink)] transition duration-300 hover:text-[color:var(--travel-accent)]"
              href={demo.backHref}
            >
              <ArrowLeft className="h-3.5 w-3.5" />
              Volver al sector
            </Link>

            <nav className="hidden items-center gap-6 lg:flex">
              {demo.navigation.map((item) => (
                <a
                  className="text-[11px] uppercase tracking-[0.24em] text-[color:var(--travel-muted)] transition duration-300 hover:text-[color:var(--travel-ink)]"
                  href={item.href}
                  key={item.href}
                >
                  {item.label}
                </a>
              ))}
            </nav>

            <DemoButton className="min-h-10 px-4 text-xs" href={demo.quoteHref}>
              Solicitar este enfoque
              <ArrowUpRight className="h-3.5 w-3.5" />
            </DemoButton>
          </div>
        </div>

        <section className="relative overflow-hidden px-4 pb-18 pt-28 sm:px-6 sm:pb-20 sm:pt-32 lg:px-8 lg:pb-24 lg:pt-36">
          <div className={containerClass}>
            <div className="grid gap-10 lg:grid-cols-12 lg:items-end xl:gap-12">
              <div className="space-y-8 lg:col-span-5">
                <Reveal preset="metric">
                  <span className={pillClass}>
                    <Camera className="h-3.5 w-3.5 text-[color:var(--travel-accent)]" />
                    {demo.hero.eyebrow}
                  </span>
                </Reveal>

                <div className="space-y-5">
                  <RevealText
                    as="h1"
                    className={cn(
                      displayFontClass,
                      "max-w-[11ch] text-[clamp(3.9rem,8vw,7.2rem)] leading-[0.87] tracking-[-0.06em] text-[color:var(--travel-ink)]"
                    )}
                  >
                    {demo.hero.title}
                  </RevealText>
                  <Reveal as="p" className="max-w-[36rem] text-xl leading-8 text-[color:var(--travel-sand)] sm:text-2xl" delay={0.04} preset="text">
                    {demo.hero.statement}
                  </Reveal>
                  <Reveal as="p" className="max-w-[36rem] text-base leading-8 text-[color:var(--travel-muted)] sm:text-lg" delay={0.08} preset="text">
                    {demo.hero.description}
                  </Reveal>
                </div>

                <Reveal className="flex flex-wrap gap-2.5" delay={0.12} preset="metric">
                  {demo.hero.badges.map((badge) => (
                    <span
                      className="rounded-full border border-[color:var(--travel-line)] bg-white/[0.04] px-3.5 py-1.5 text-[10px] uppercase tracking-[0.22em] text-[color:var(--travel-muted)]"
                      key={badge}
                    >
                      {badge}
                    </span>
                  ))}
                </Reveal>

                <Reveal className="flex flex-wrap gap-3" delay={0.16} preset="cta">
                  <DemoButton href="#showcase">
                    {demo.pageMeta.secondaryCta}
                    <ArrowUpRight className="h-3.5 w-3.5" />
                  </DemoButton>
                  <DemoButton href={demo.quoteHref} variant="secondary">
                    {demo.pageMeta.primaryCta}
                  </DemoButton>
                </Reveal>

                <AnimatedGrid className="grid gap-3 sm:grid-cols-3" delay={0.22} preset="metric">
                  {demo.hero.stats.map((stat) => (
                    <StatCard key={stat.label} label={stat.label} value={stat.value} />
                  ))}
                </AnimatedGrid>
              </div>

              <div className="grid gap-4 lg:col-span-7 lg:grid-cols-12 lg:gap-5">
                <Reveal className="lg:col-span-8" preset="image">
                  <GalleryCard featured item={demo.gallery.items[0]} />
                </Reveal>
                <div className="grid gap-4 lg:col-span-4 lg:grid-rows-[1fr_auto]">
                  <Reveal preset="image">
                    <GalleryCard item={demo.gallery.items[1]} />
                  </Reveal>
                  <Reveal preset="card">
                    <HeroNoteCard note={demo.hero.notes[0]} />
                  </Reveal>
                </div>
                <Reveal className="lg:col-span-4" preset="image">
                  <GalleryCard item={demo.gallery.items[2]} />
                </Reveal>
                <Reveal className="lg:col-span-4" preset="card">
                  <HeroNoteCard note={demo.hero.notes[1]} />
                </Reveal>
                <Reveal className="lg:col-span-4" preset="card">
                  <HeroNoteCard note={demo.hero.notes[2]} />
                </Reveal>
              </div>
            </div>

            <div className="mt-10 grid gap-4 lg:grid-cols-12">
              <Reveal className="lg:col-span-5" delay={0.08} preset="card">
                <Surface className="h-full p-6 sm:p-7" strong>
                  <div className="flex items-center gap-3">
                    <Compass className="h-4 w-4 text-[color:var(--travel-accent)]" />
                    <p className="text-[10px] uppercase tracking-[0.28em] text-[color:var(--travel-muted)]">Encaje comercial</p>
                  </div>
                  <p className="mt-4 text-sm leading-7 text-[color:var(--travel-muted)]">{demo.demoMeta.description}</p>
                  <div className="mt-5 flex flex-wrap gap-2">
                    {demo.demoMeta.adaptableTo.map((item) => (
                      <span
                        className="rounded-full border border-[color:var(--travel-line)] bg-white/[0.04] px-3 py-1.5 text-[10px] uppercase tracking-[0.22em] text-[color:var(--travel-muted)]"
                        key={item}
                      >
                        {item}
                      </span>
                    ))}
                  </div>
                </Surface>
              </Reveal>

              <Reveal className="lg:col-span-3" delay={0.14} preset="card">
                <Surface className="h-full p-6 sm:p-7">
                  <div className="flex items-center gap-3">
                    <CalendarDays className="h-4 w-4 text-[color:var(--travel-accent)]" />
                    <p className="text-[10px] uppercase tracking-[0.28em] text-[color:var(--travel-muted)]">Modulos</p>
                  </div>
                  <div className="mt-4 space-y-3">
                    {demo.demoMeta.modules.map((item) => (
                      <p className="text-sm leading-7 text-[color:var(--travel-ink)]" key={item}>
                        {item}
                      </p>
                    ))}
                  </div>
                </Surface>
              </Reveal>

              <Reveal className="lg:col-span-4" delay={0.2} preset="card">
                <Surface className="h-full p-6 sm:p-7">
                  <div className="flex items-center gap-3">
                    <MessageCircle className="h-4 w-4 text-[color:var(--travel-accent)]" />
                    <p className="text-[10px] uppercase tracking-[0.28em] text-[color:var(--travel-muted)]">Que esta vendiendo</p>
                  </div>
                  <p className="mt-4 text-sm leading-7 text-[color:var(--travel-muted)]">
                    Esta demo vende valor percibido, tipo de proyecto y solicitud cualificada. No intenta parecer una red social de fotos ni un blog de recuerdos.
                  </p>
                </Surface>
              </Reveal>
            </div>
          </div>
        </section>

        <section className={sectionClass} id="showcase">
          <div className={containerClass}>
            <div className="flex flex-col gap-8 lg:flex-row lg:items-end lg:justify-between">
              <SectionIntro eyebrow="Coberturas" title={demo.gallery.heading} body={demo.gallery.body} />
              <Reveal className="max-w-md" preset="metric">
                <Surface className="p-5 sm:p-6">
                  <div className="flex items-center gap-3">
                    <MapPin className="h-4 w-4 text-[color:var(--travel-accent)]" />
                    <p className="text-[10px] uppercase tracking-[0.28em] text-[color:var(--travel-muted)]">Lectura premium</p>
                  </div>
                  <p className="mt-4 text-sm leading-7 text-[color:var(--travel-muted)]">
                    La seleccion visual entra pronto, pero siempre con contexto, tono y tipologia de proyecto. Esa capa es la que evita que parezca una simple galeria.
                  </p>
                </Surface>
              </Reveal>
            </div>

            <div className="mt-10 grid gap-4 lg:grid-cols-12">
              <Reveal className="lg:col-span-7" preset="image">
                <GalleryCard featured item={demo.gallery.items[0]} />
              </Reveal>
              <Reveal className="lg:col-span-5" preset="image">
                <GalleryCard item={demo.gallery.items[3]} />
              </Reveal>
            </div>
          </div>
        </section>

        <section className={sectionClass} id="formats">
          <div className={containerClass}>
            <SectionIntro align="center" eyebrow="Formatos vendibles" title={demo.highlights.heading} body={demo.highlights.body} />

            <div className="mt-12 grid gap-5 lg:grid-cols-12">
              {demo.highlights.items.map((item, index) => (
                <Reveal
                  className={cn(index === 0 ? "lg:col-span-4" : index === 1 ? "lg:col-span-4" : "lg:col-span-4")}
                  delay={index * 0.05}
                  key={item.title}
                  preset="card"
                >
                  <HighlightCard item={item} />
                </Reveal>
              ))}
            </div>
          </div>
        </section>

        <section className={sectionClass}>
          <div className={containerClass}>
            <div className="grid gap-5 lg:grid-cols-12">
              <div className="lg:col-span-5">
                <SectionIntro eyebrow="Sistemas de pagina" title={demo.collections.heading} body={demo.collections.body} />
              </div>

              <div className="grid gap-5 lg:col-span-7">
                <Reveal className="h-full" preset="card">
                  <CollectionCard featured item={demo.collections.items[0]} />
                </Reveal>
                <div className="grid gap-5 lg:grid-cols-2">
                  <Reveal className="h-full" preset="card">
                    <CollectionCard item={demo.collections.items[1]} />
                  </Reveal>
                  <Reveal className="h-full" preset="card">
                    <CollectionCard item={demo.collections.items[2]} />
                  </Reveal>
                </div>
              </div>
            </div>
          </div>
        </section>

        <section className={sectionClass} id="proof">
          <div className={containerClass}>
            <div className="grid gap-8 lg:grid-cols-12 lg:gap-10">
              <div className="lg:col-span-4 lg:sticky lg:top-24 lg:self-start">
                <SectionIntro eyebrow="Prueba social" title={demo.reviews.heading} body={demo.reviews.body} />
                <Reveal className="mt-6" preset="metric">
                  <Surface className="p-5 sm:p-6">
                    <div className="flex items-center gap-3">
                      <Sparkles className="h-4 w-4 text-[color:var(--travel-accent)]" />
                      <p className="text-[10px] uppercase tracking-[0.28em] text-[color:var(--travel-muted)]">Por que suma</p>
                    </div>
                    <p className="mt-4 text-sm leading-7 text-[color:var(--travel-muted)]">
                      Este bloque refuerza confianza sin romper el tono. La prueba aparece como parte del mismo mundo visual que el resto de la demo.
                    </p>
                  </Surface>
                </Reveal>
              </div>

              <AnimatedGrid className="grid gap-5 lg:col-span-8 lg:grid-cols-3" delay={0.08} preset="card">
                {demo.reviews.items.map((item) => (
                  <ReviewCard item={item} key={item.name} />
                ))}
              </AnimatedGrid>
            </div>
          </div>
        </section>

        <section className={sectionClass} id="process">
          <div className={containerClass}>
            <div className="grid gap-8 lg:grid-cols-12 lg:gap-10">
              <div className="lg:col-span-4 lg:sticky lg:top-24 lg:self-start">
                <SectionIntro eyebrow={demo.story.eyebrow} title={demo.story.title} body={demo.story.body} />
                <Reveal className="mt-6" preset="metric">
                  <Surface className="p-5 sm:p-6">
                    <div className="flex items-center gap-3">
                      <MessageCircle className="h-4 w-4 text-[color:var(--travel-accent)]" />
                      <p className="text-[10px] uppercase tracking-[0.28em] text-[color:var(--travel-muted)]">Valor comercial</p>
                    </div>
                    <p className="mt-4 text-sm leading-7 text-[color:var(--travel-muted)]">
                      La historia no se limita a explicar la demo. Explica como convertir imagen, formatos y prueba en una consulta mas seria.
                    </p>
                  </Surface>
                </Reveal>
              </div>

              <div className="space-y-5 lg:col-span-8">
                {demo.story.steps.map((step, index) => (
                  <Reveal delay={index * 0.05} key={step.title} preset="card">
                    <StoryStepCard step={step} />
                  </Reveal>
                ))}
              </div>
            </div>
          </div>
        </section>

        <section className={cn(sectionClass, "pt-8")} id="inquiry">
          <div className={containerClass}>
            <RevealCta>
              <Surface className="overflow-hidden p-0" strong>
                <div className="grid gap-8 p-7 sm:p-8 lg:grid-cols-12 lg:gap-10 lg:p-12">
                  <div className="space-y-6 lg:col-span-7">
                    <span className={pillClass}>
                      <Sparkles className="h-3.5 w-3.5 text-[color:var(--travel-accent)]" />
                      Catalog closing CTA
                    </span>
                    <h2 className={cn(displayFontClass, "max-w-[11ch] text-[clamp(3rem,5vw,5.4rem)] leading-[0.9] tracking-[-0.05em] text-[color:var(--travel-ink)]")}>
                      {demo.finalCta.heading}
                    </h2>
                    <p className="max-w-[42rem] text-base leading-8 text-[color:var(--travel-muted)] sm:text-lg">
                      {demo.finalCta.body}
                    </p>
                    <div className="flex flex-wrap gap-3">
                      <DemoButton href={demo.quoteHref}>
                        {demo.pageMeta.primaryCta}
                        <ArrowUpRight className="h-3.5 w-3.5" />
                      </DemoButton>
                      <DemoButton href={demo.backHref} variant="secondary">
                        Volver al catalogo
                      </DemoButton>
                    </div>
                  </div>

                  <div className="space-y-5 lg:col-span-5">
                    <Surface className="p-6 sm:p-7">
                      <div className="flex items-center gap-3">
                        <Compass className="h-4 w-4 text-[color:var(--travel-accent)]" />
                        <p className="text-[10px] uppercase tracking-[0.28em] text-[color:var(--travel-muted)]">Ideal para</p>
                      </div>
                      <div className="mt-5 flex flex-wrap gap-2">
                        {demo.finalCta.chips.map((chip) => (
                          <span
                            className="rounded-full border border-[color:var(--travel-line)] bg-white/[0.04] px-3 py-1.5 text-[10px] uppercase tracking-[0.22em] text-[color:var(--travel-muted)]"
                            key={chip}
                          >
                            {chip}
                          </span>
                        ))}
                      </div>
                    </Surface>

                    <Surface className="p-6 sm:p-7">
                      <div className="flex items-center gap-3">
                        <Camera className="h-4 w-4 text-[color:var(--travel-accent)]" />
                        <p className="text-[10px] uppercase tracking-[0.28em] text-[color:var(--travel-muted)]">Nota comercial</p>
                      </div>
                      <p className="mt-4 text-sm leading-7 text-[color:var(--travel-muted)]">{demo.finalCta.note}</p>
                    </Surface>
                  </div>
                </div>
              </Surface>
            </RevealCta>
          </div>
        </section>

        <footer className="relative pb-10 pt-6 sm:pb-12">
          <div className={containerClass}>
            <div className="flex flex-col gap-4 rounded-[28px] border border-[color:var(--travel-line)] bg-[rgba(8,12,17,0.48)] px-5 py-5 backdrop-blur-2xl sm:flex-row sm:items-center sm:justify-between sm:px-6">
              <p className="text-sm leading-7 text-[color:var(--travel-muted)]">{demo.footer.tagline}</p>
              <div className="flex flex-wrap gap-4">
                {demo.footer.links.map((item) => (
                  shouldUseDocumentNavigationHref(item.href) ? (
                    <a
                      className="text-[11px] uppercase tracking-[0.24em] text-[color:var(--travel-ink)] transition duration-300 hover:text-[color:var(--travel-accent)]"
                      href={item.href}
                      key={item.href}
                    >
                      {item.label}
                    </a>
                  ) : (
                    <Link
                      className="text-[11px] uppercase tracking-[0.24em] text-[color:var(--travel-ink)] transition duration-300 hover:text-[color:var(--travel-accent)]"
                      href={item.href}
                      key={item.href}
                    >
                      {item.label}
                    </Link>
                  )
                ))}
              </div>
            </div>
          </div>
        </footer>
      </div>
      <CatalogDemoBridge backHref={demo.backHref} businessName={demo.pageMeta.businessName} quoteHref={demo.quoteHref} sector={demo.pageMeta.sector} />
    </main>
  ), { locale: demoLocale });
}
