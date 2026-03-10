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
  Camera,
  Compass,
  MapPin,
  MessageCircle,
  Sparkles,
  Star
} from "lucide-react";

import { Reveal, RevealCta, RevealText } from "@/components/motion/reveal";
import { AnimatedGrid } from "@/components/motion/stagger";
import type { TravelPhotoDemoDefinition } from "@/lib/demo/travel-photo-demo";
import { cn } from "@/lib/utils";

type TravelPhotoDemoPageProps = {
  demo: TravelPhotoDemoDefinition;
};

const containerClass = "mx-auto w-full max-w-[1540px] px-4 sm:px-6 lg:px-8";
const sectionClass = "relative py-20 sm:py-24 lg:py-32";
const displayFontClass = "[font-family:var(--travel-font-display)]";
const bodyFontClass = "[font-family:var(--travel-font-body)]";
const pillClass =
  "inline-flex items-center gap-2 rounded-full border border-[color:var(--travel-line)] bg-white/[0.04] px-4 py-2 text-[10px] font-medium uppercase tracking-[0.3em] text-[color:var(--travel-muted)] backdrop-blur-xl";
const panelClass =
  "rounded-[30px] border border-[color:var(--travel-line)] bg-[linear-gradient(180deg,var(--travel-panel),rgba(7,11,16,0.92))] shadow-[0_34px_120px_rgba(0,0,0,0.42)] backdrop-blur-2xl";
const softPanelClass =
  "rounded-[26px] border border-[color:var(--travel-line)] bg-[linear-gradient(180deg,var(--travel-panel-soft),rgba(11,16,23,0.76))] backdrop-blur-2xl";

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
  return (
    <div
      className={cn(strong ? panelClass : softPanelClass, className)}
      style={{
        boxShadow: strong ? "0 34px 120px rgba(0, 0, 0, 0.42)" : "0 24px 80px rgba(0, 0, 0, 0.24)"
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
          "text-[clamp(2.8rem,5vw,5.2rem)] leading-[0.9] tracking-[-0.05em] text-[color:var(--travel-ink)]",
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

function StatCard({ label, value }: { label: string; value: string }) {
  return (
    <Surface className="px-4 py-4 sm:px-5">
      <p className="text-[10px] uppercase tracking-[0.28em] text-[color:var(--travel-muted)]">{label}</p>
      <p className={cn(displayFontClass, "mt-3 text-[2.15rem] leading-[0.9] tracking-[-0.05em] text-[color:var(--travel-ink)]")}>
        {value}
      </p>
    </Surface>
  );
}

function HeroNoteCard({
  note,
  className
}: {
  note: TravelPhotoDemoDefinition["hero"]["notes"][number];
  className?: string;
}) {
  return (
    <Surface className={cn("p-5 sm:p-6", className)}>
      <p className="text-[10px] uppercase tracking-[0.28em] text-[color:var(--travel-accent)]">{note.label}</p>
      <h3 className="mt-3 text-lg font-medium text-[color:var(--travel-ink)]">{note.title}</h3>
      <p className="mt-3 text-sm leading-7 text-[color:var(--travel-muted)]">{note.body}</p>
    </Surface>
  );
}

function GalleryCard({
  item,
  index
}: {
  item: TravelPhotoDemoDefinition["gallery"]["items"][number];
  index: number;
}) {
  const heights = ["min-h-[34rem]", "min-h-[34rem]", "min-h-[27rem]", "min-h-[27rem]"];

  return (
    <motion.article
      className={cn(panelClass, "group relative overflow-hidden p-0", heights[index] ?? "min-h-[30rem]")}
      transition={{ duration: 0.35 }}
      whileHover={{ y: -6 }}
    >
      <div className="absolute inset-0">
        <Image
          alt={item.title}
          className="object-cover transition duration-700 group-hover:scale-[1.04]"
          fill
          sizes={
            index < 2 ? "(max-width: 1024px) 100vw, 48vw" : "(max-width: 1024px) 100vw, 36vw"
          }
          src={item.image}
        />
        <div className="absolute inset-0 bg-[linear-gradient(180deg,rgba(6,8,12,0.02),rgba(6,8,12,0.14)_28%,rgba(5,8,12,0.72)_82%,rgba(5,7,10,0.94)_100%)]" />
      </div>
      <div className="relative flex h-full flex-col justify-between p-5 sm:p-6 lg:p-7">
        <div className="flex items-start justify-between gap-4">
          <span className="inline-flex rounded-full border border-white/14 bg-white/8 px-3 py-1.5 text-[10px] uppercase tracking-[0.28em] text-white/76 backdrop-blur-xl">
            {item.mood}
          </span>
          <span className="rounded-full border border-white/12 bg-[rgba(8,10,14,0.34)] px-3 py-1.5 text-[10px] uppercase tracking-[0.24em] text-white/62 backdrop-blur-xl">
            Featured
          </span>
        </div>
        <div className="space-y-3">
          <p className="text-sm uppercase tracking-[0.2em] text-white/62">{item.location}</p>
          <h3 className={cn(displayFontClass, "max-w-[10ch] text-[clamp(2.3rem,4vw,3.7rem)] leading-[0.92] tracking-[-0.05em] text-white")}>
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
      <div className="relative aspect-[1.02/1] overflow-hidden">
        <Image
          alt={item.title}
          className="object-cover transition duration-700 group-hover:scale-[1.04]"
          fill
          sizes="(max-width: 1024px) 100vw, 33vw"
          src={item.image}
        />
        <div className="absolute inset-0 bg-[linear-gradient(180deg,rgba(9,12,16,0.08),rgba(9,12,16,0.68)_74%,rgba(9,12,16,0.86)_100%)]" />
      </div>
      <div className="space-y-5 p-6 sm:p-7">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <span className="rounded-full bg-[color:var(--travel-accent-soft)] px-3 py-1 text-[10px] uppercase tracking-[0.28em] text-[color:var(--travel-accent)]">
            {item.eyebrow}
          </span>
          <span className="text-[10px] uppercase tracking-[0.28em] text-[color:var(--travel-muted)]">{item.metric}</span>
        </div>
        <h3 className="text-[1.38rem] leading-tight text-[color:var(--travel-ink)]">{item.title}</h3>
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
        <div className={cn("relative overflow-hidden", featured ? "min-h-[24rem] lg:min-h-[26rem]" : "min-h-[24rem]")}>
          <Image
            alt={item.title}
            className="object-cover transition duration-700 group-hover:scale-[1.04]"
            fill
            sizes={featured ? "(max-width: 1024px) 100vw, 54vw" : "(max-width: 1024px) 100vw, 33vw"}
            src={item.image}
          />
          <div className="absolute inset-0 bg-[linear-gradient(180deg,rgba(8,11,15,0.08),rgba(8,11,15,0.74)_84%,rgba(8,11,15,0.9)_100%)]" />
        </div>
        <div className="flex flex-col justify-between gap-6 p-6 sm:p-7 lg:p-8">
          <div className="space-y-4">
            <p className="text-[10px] uppercase tracking-[0.28em] text-[color:var(--travel-accent)]">{item.metric}</p>
            <h3 className={cn(displayFontClass, "text-[clamp(2rem,4vw,3.6rem)] leading-[0.92] tracking-[-0.048em] text-[color:var(--travel-ink)]")}>
              {item.title}
            </h3>
            <p className="max-w-[46ch] text-sm leading-7 text-[color:var(--travel-muted)]">{item.body}</p>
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
            Demo review
          </span>
        </div>
        <div className="flex gap-1 text-[color:var(--travel-accent)]">
          {Array.from({ length: 5 }, (_, index) => (
            <Star className="h-3.5 w-3.5 fill-current" key={index} />
          ))}
        </div>
        <p className={cn(displayFontClass, "text-[1.7rem] leading-[1.05] tracking-[-0.03em] text-[color:var(--travel-ink)]")}>
          "{item.quote}"
        </p>
        <p className="mt-auto text-sm leading-7 text-[color:var(--travel-muted)]">
          {item.role}
        </p>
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
          <div className="absolute inset-0 bg-[linear-gradient(180deg,rgba(8,10,14,0.1),rgba(8,10,14,0.68)_100%)]" />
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
  const reduceMotion = useReducedMotion();
  const heroRef = useRef<HTMLElement | null>(null);
  const { scrollYProgress } = useScroll({
    target: heroRef,
    offset: ["start start", "end start"]
  });
  const mainY = useTransform(scrollYProgress, [0, 1], [0, reduceMotion ? 0 : 72]);
  const sideY = useTransform(scrollYProgress, [0, 1], [0, reduceMotion ? 0 : -56]);
  const noteY = useTransform(scrollYProgress, [0, 1], [0, reduceMotion ? 0 : 34]);

  return (
    <main
      className={cn(
        bodyFontClass,
        "min-h-screen overflow-hidden bg-[radial-gradient(circle_at_top,rgba(239,176,111,0.14),transparent_24%),radial-gradient(circle_at_86%_12%,rgba(51,78,113,0.24),transparent_18%),radial-gradient(circle_at_50%_100%,rgba(255,127,90,0.08),transparent_26%),linear-gradient(180deg,#080d12,#0c1219_38%,#070b11)] text-[color:var(--travel-ink)]"
      )}
      style={getThemeStyle(demo)}
    >
      <div className="relative isolate">
        <div className="pointer-events-none absolute inset-0 bg-[linear-gradient(to_right,rgba(255,255,255,0.04)_1px,transparent_1px),linear-gradient(to_bottom,rgba(255,255,255,0.03)_1px,transparent_1px)] bg-[size:120px_120px] opacity-[0.08]" />
        <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_top,rgba(255,255,255,0.08),transparent_32%)] opacity-60" />

        <div className="absolute inset-x-0 top-0 z-40 px-4 pt-4 sm:px-6 lg:px-8">
          <div className="mx-auto flex max-w-[1540px] items-center justify-between gap-3 rounded-full border border-[color:var(--travel-line)] bg-[rgba(9,13,18,0.54)] px-4 py-3 backdrop-blur-2xl">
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
              Solicitar estilo
              <ArrowUpRight className="h-3.5 w-3.5" />
            </DemoButton>
          </div>
        </div>

        <section className="relative overflow-hidden pt-28 sm:pt-32 lg:min-h-[100svh] lg:pt-36" ref={heroRef}>
          <div className={containerClass}>
            <div className="grid gap-12 lg:grid-cols-12 lg:items-center lg:gap-8 xl:gap-12">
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
                      "max-w-[11ch] text-[clamp(4rem,9vw,7.6rem)] leading-[0.88] tracking-[-0.055em] text-[color:var(--travel-ink)]"
                    )}
                  >
                    {demo.hero.title}
                  </RevealText>
                  <Reveal as="p" className="max-w-[34rem] text-xl leading-8 text-[color:var(--travel-sand)] sm:text-2xl" delay={0.04} preset="text">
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
                  <DemoButton href="#galeria">
                    Explorar colecciones
                    <ArrowUpRight className="h-3.5 w-3.5" />
                  </DemoButton>
                  <DemoButton href={demo.quoteHref} variant="secondary">
                    Pedir una web similar
                  </DemoButton>
                </Reveal>

                <AnimatedGrid className="grid gap-3 sm:grid-cols-3" delay={0.22} preset="metric">
                  {demo.hero.stats.map((stat) => (
                    <StatCard key={stat.label} label={stat.label} value={stat.value} />
                  ))}
                </AnimatedGrid>
              </div>

              <div className="relative lg:col-span-7">
                <motion.div className="relative min-h-[36rem] sm:min-h-[42rem] lg:min-h-[46rem]" style={{ y: mainY }}>
                  <motion.div className="absolute inset-x-[10%] top-0 z-10">
                    <div className={cn(panelClass, "relative overflow-hidden p-0")}>
                      <div className="relative aspect-[0.92/1.12] overflow-hidden">
                        <Image
                          alt="Travel hero composition"
                          className="object-cover"
                          fill
                          priority
                          sizes="(max-width: 1024px) 100vw, 44vw"
                          src={demo.hero.primaryImage}
                        />
                        <div className="absolute inset-0 bg-[linear-gradient(180deg,rgba(7,9,12,0.08),rgba(7,9,12,0.16)_28%,rgba(7,9,12,0.78)_84%,rgba(7,9,12,0.92)_100%)]" />
                      </div>
                    </div>
                  </motion.div>

                  <div className="pointer-events-none absolute inset-x-[10%] top-0 z-40">
                    <div className="relative aspect-[0.92/1.12]">
                      <div className="absolute inset-x-0 bottom-0 space-y-4 p-6 sm:p-7 lg:p-8">
                        <p className="text-[10px] uppercase tracking-[0.3em] text-white/68">Immersive hero</p>
                        <div className="grid gap-4 md:grid-cols-[1fr_auto] md:items-end">
                          <div>
                            <h2 className={cn(displayFontClass, "max-w-[9ch] text-[clamp(2.6rem,4.8vw,4.6rem)] leading-[0.92] tracking-[-0.05em] text-white")}>
                              Real photos. Living atmospheres.
                            </h2>
                            <p className="mt-3 max-w-[34rem] text-sm leading-7 text-white/72">
                              Imagen dominante, profundidad oscura y una lectura editorial que reemplaza producto por experiencia.
                            </p>
                          </div>
                          <div className="inline-flex items-center gap-2 rounded-full border border-white/14 bg-white/10 px-4 py-2 text-[10px] uppercase tracking-[0.24em] text-white/72 backdrop-blur-xl">
                            <Sparkles className="h-3.5 w-3.5 text-[color:var(--travel-accent)]" />
                            Premium catalog demo
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>

                  <motion.div className="absolute right-0 top-[8%] z-20 w-[34%] min-w-[11rem] max-w-[18rem]" style={{ y: sideY }}>
                    <div className={cn(panelClass, "overflow-hidden p-0")}>
                      <div className="relative aspect-[0.84/1] overflow-hidden">
                        <Image
                          alt="Event detail"
                          className="object-cover"
                          fill
                          sizes="(max-width: 1024px) 40vw, 18vw"
                          src={demo.hero.secondaryImage}
                        />
                        <div className="absolute inset-0 bg-[linear-gradient(180deg,rgba(8,11,15,0.08),rgba(8,11,15,0.74)_100%)]" />
                        <div className="absolute inset-x-0 bottom-0 space-y-2 p-4">
                          <p className="text-[10px] uppercase tracking-[0.24em] text-white/64">Event frame</p>
                          <p className="text-sm text-white/86">Warm crowd light</p>
                        </div>
                      </div>
                    </div>
                  </motion.div>

                  <motion.div className="absolute left-0 bottom-[8%] z-20 w-[36%] min-w-[12rem] max-w-[20rem]" style={{ y: noteY }}>
                    <div className={cn(panelClass, "overflow-hidden p-0")}>
                      <div className="relative aspect-[0.95/1.1] overflow-hidden">
                        <Image
                          alt="Memory detail"
                          className="object-cover"
                          fill
                          sizes="(max-width: 1024px) 42vw, 19vw"
                          src={demo.hero.tertiaryImage}
                        />
                        <div className="absolute inset-0 bg-[linear-gradient(180deg,rgba(8,11,15,0.1),rgba(8,11,15,0.82)_100%)]" />
                        <div className="absolute inset-x-0 bottom-0 space-y-2 p-4">
                          <p className="text-[10px] uppercase tracking-[0.24em] text-white/64">Memory layer</p>
                          <p className="text-sm text-white/84">Notes, details and reactions</p>
                        </div>
                      </div>
                    </div>
                  </motion.div>

                  <Reveal className="absolute bottom-0 right-[6%] z-30 hidden w-[46%] max-w-[20rem] xl:block" delay={0.28} preset="card">
                    <HeroNoteCard note={demo.hero.notes[0]} />
                  </Reveal>
                </motion.div>
              </div>
            </div>

            <div className="mt-10 grid gap-4 lg:grid-cols-12">
              <Reveal className="lg:col-span-5" delay={0.1} preset="card">
                <Surface className="p-6 sm:p-7" strong>
                  <div className="space-y-5">
                    <div className="flex items-center gap-3">
                      <Compass className="h-4 w-4 text-[color:var(--travel-accent)]" />
                      <p className="text-[10px] uppercase tracking-[0.28em] text-[color:var(--travel-muted)]">Adaptable to</p>
                    </div>
                    <p className="text-sm leading-7 text-[color:var(--travel-muted)]">{demo.demoMeta.description}</p>
                    <div className="flex flex-wrap gap-2">
                      {demo.demoMeta.adaptableTo.map((item) => (
                        <span
                          className="rounded-full border border-[color:var(--travel-line)] bg-white/[0.04] px-3 py-1.5 text-[10px] uppercase tracking-[0.22em] text-[color:var(--travel-muted)]"
                          key={item}
                        >
                          {item}
                        </span>
                      ))}
                    </div>
                  </div>
                </Surface>
              </Reveal>

              <Reveal className="lg:col-span-3" delay={0.16} preset="card">
                <Surface className="p-6 sm:p-7">
                  <div className="space-y-4">
                    <div className="flex items-center gap-3">
                      <CalendarDays className="h-4 w-4 text-[color:var(--travel-accent)]" />
                      <p className="text-[10px] uppercase tracking-[0.28em] text-[color:var(--travel-muted)]">Modules</p>
                    </div>
                    {demo.demoMeta.modules.slice(0, 3).map((item) => (
                      <p className="text-sm leading-7 text-[color:var(--travel-ink)]" key={item}>
                        {item}
                      </p>
                    ))}
                  </div>
                </Surface>
              </Reveal>

              <Reveal className="lg:col-span-4" delay={0.22} preset="card">
                <HeroNoteCard note={demo.hero.notes[1]} />
              </Reveal>
            </div>
          </div>
        </section>

        <section className={sectionClass} id="galeria">
          <div className={containerClass}>
            <div className="flex flex-col gap-8 lg:flex-row lg:items-end lg:justify-between">
              <SectionIntro eyebrow="Immersive hero to gallery" title={demo.gallery.heading} body={demo.gallery.body} />
              <Reveal className="max-w-md" preset="metric">
                <Surface className="p-5 sm:p-6">
                  <div className="flex items-center gap-3">
                    <MapPin className="h-4 w-4 text-[color:var(--travel-accent)]" />
                    <p className="text-[10px] uppercase tracking-[0.28em] text-[color:var(--travel-muted)]">Why it works</p>
                  </div>
                  <p className="mt-4 text-sm leading-7 text-[color:var(--travel-muted)]">
                    La galeria entra pronto, pero con suficiente direccion para que el usuario siga leyendo en vez de percibir solo un mosaico.
                  </p>
                </Surface>
              </Reveal>
            </div>

            <div className="mt-10 grid gap-4 lg:grid-cols-12">
              {demo.gallery.items.map((item, index) => (
                <Reveal className={item.span} delay={index * 0.05} key={item.title} preset="image">
                  <GalleryCard item={item} index={index} />
                </Reveal>
              ))}
            </div>
          </div>
        </section>

        <section className={sectionClass} id="experiencias">
          <div className={containerClass}>
            <SectionIntro align="center" eyebrow="Experiences and event blocks" title={demo.highlights.heading} body={demo.highlights.body} />

            <div className="mt-12 grid gap-5 lg:grid-cols-12">
              {demo.highlights.items.map((item, index) => (
                <Reveal
                  className={cn(index === 0 ? "lg:col-span-5" : index === 1 ? "lg:col-span-3" : "lg:col-span-4")}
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
                <SectionIntro eyebrow="Destinations and collections" title={demo.collections.heading} body={demo.collections.body} />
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

        <section className={sectionClass} id="resenas">
          <div className={containerClass}>
            <SectionIntro align="center" eyebrow="Comments and reviews" title={demo.reviews.heading} body={demo.reviews.body} />

            <AnimatedGrid className="mt-12 grid gap-5 lg:grid-cols-3" delay={0.08} preset="card">
              {demo.reviews.items.map((item) => (
                <ReviewCard item={item} key={item.name} />
              ))}
            </AnimatedGrid>
          </div>
        </section>

        <section className={sectionClass}>
          <div className={containerClass}>
            <div className="grid gap-8 lg:grid-cols-12 lg:gap-10">
              <div className="lg:col-span-4 lg:sticky lg:top-24 lg:self-start">
                <SectionIntro eyebrow={demo.story.eyebrow} title={demo.story.title} body={demo.story.body} />
                <Reveal className="mt-6" preset="metric">
                  <Surface className="p-5 sm:p-6">
                    <div className="flex items-center gap-3">
                      <MessageCircle className="h-4 w-4 text-[color:var(--travel-accent)]" />
                      <p className="text-[10px] uppercase tracking-[0.28em] text-[color:var(--travel-muted)]">Narrative value</p>
                    </div>
                    <p className="mt-4 text-sm leading-7 text-[color:var(--travel-muted)]">
                      Esta parte convierte la demo en una pieza comercial: explica la estructura sin caer en demasiado texto.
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

        <section className={cn(sectionClass, "pt-8")} id="cierre">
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
                    <p className="max-w-[40rem] text-base leading-8 text-[color:var(--travel-muted)] sm:text-lg">
                      {demo.finalCta.body}
                    </p>
                    <div className="flex flex-wrap gap-3">
                      <DemoButton href={demo.quoteHref}>
                        Solicitar una web similar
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
                        <p className="text-[10px] uppercase tracking-[0.28em] text-[color:var(--travel-muted)]">Ideal for</p>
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
                        <p className="text-[10px] uppercase tracking-[0.28em] text-[color:var(--travel-muted)]">Commercial note</p>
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
            <div className="flex flex-col gap-4 rounded-[28px] border border-[color:var(--travel-line)] bg-[rgba(9,13,18,0.48)] px-5 py-5 backdrop-blur-2xl sm:flex-row sm:items-center sm:justify-between sm:px-6">
              <p className="text-sm leading-7 text-[color:var(--travel-muted)]">{demo.footer.tagline}</p>
              <div className="flex flex-wrap gap-4">
                {demo.footer.links.map((item) => (
                  <Link
                    className="text-[11px] uppercase tracking-[0.24em] text-[color:var(--travel-ink)] transition duration-300 hover:text-[color:var(--travel-accent)]"
                    href={item.href}
                    key={item.href}
                  >
                    {item.label}
                  </Link>
                ))}
              </div>
            </div>
          </div>
        </footer>
      </div>
    </main>
  );
}
