"use client";

import type { CSSProperties, ReactNode } from "react";
import { useRef } from "react";
import Image from "next/image";
import Link from "next/link";
import { motion, useReducedMotion, useScroll, useTransform } from "framer-motion";
import {
  Activity,
  ArrowLeft,
  ArrowUpRight,
  CalendarDays,
  Check,
  Clock3,
  Dumbbell,
  Flame,
  HeartPulse,
  Medal,
  MessageCircle,
  Salad,
  Scale,
  ShieldCheck,
  Sparkles,
  Star,
  TrendingUp,
  Users,
  Zap
} from "lucide-react";

import { CatalogDemoBridge } from "@/components/demo/catalog-demo-bridge";
import { Reveal, RevealCta, RevealText } from "@/components/motion/reveal";
import { AnimatedGrid } from "@/components/motion/stagger";
import type { GymFitnessDemoDefinition } from "@/lib/demo/gym-fitness-demo";
import {
  getSimilarRequestHrefFromQuoteHref,
  shouldUseDocumentNavigationHref
} from "@/lib/marketing/similar-request";
import { cn } from "@/lib/utils";

type GymFitnessDemoPageProps = {
  demo: GymFitnessDemoDefinition;
};

const containerClass = "mx-auto w-full max-w-[1560px] px-4 sm:px-6 lg:px-8";
const sectionClass = "relative py-20 sm:py-24 lg:py-32";
const displayFontClass = "[font-family:var(--gym-font-display)]";
const bodyFontClass = "[font-family:var(--gym-font-body)]";
const pillClass =
  "inline-flex items-center gap-2 rounded-full border border-[color:var(--gym-line)] bg-white/[0.04] px-4 py-2 text-[10px] font-medium uppercase tracking-[0.3em] text-[color:var(--gym-muted)] backdrop-blur-xl";
const panelClass =
  "rounded-[30px] border border-[color:var(--gym-line)] bg-[linear-gradient(180deg,var(--gym-panel),rgba(5,8,11,0.94))] shadow-[0_34px_120px_rgba(0,0,0,0.4)] backdrop-blur-2xl";
const softPanelClass =
  "rounded-[26px] border border-[color:var(--gym-line)] bg-[linear-gradient(180deg,var(--gym-panel-soft),rgba(9,13,18,0.72))] backdrop-blur-2xl";

const programIconMap = {
  dumbbell: Dumbbell,
  zap: Zap,
  scale: Scale,
  shield: ShieldCheck,
  heart: HeartPulse,
  salad: Salad
} as const;

function getThemeStyle(demo: GymFitnessDemoDefinition): CSSProperties {
  const palette = demo.palette;

  return {
    ["--gym-bg" as string]: palette.bg,
    ["--gym-bg-soft" as string]: palette.bgSoft,
    ["--gym-panel" as string]: palette.panel,
    ["--gym-panel-soft" as string]: palette.panelSoft,
    ["--gym-line" as string]: palette.line,
    ["--gym-ink" as string]: palette.ink,
    ["--gym-muted" as string]: palette.muted,
    ["--gym-accent" as string]: palette.accent,
    ["--gym-accent-strong" as string]: palette.accentStrong,
    ["--gym-accent-soft" as string]: palette.accentSoft,
    ["--gym-accent-contrast" as string]: palette.accentContrast,
    ["--gym-steel" as string]: palette.steel,
    ["--gym-ember" as string]: palette.ember,
    ["--gym-glow" as string]: palette.glow,
    ["--gym-cta-ink" as string]: palette.ctaInk,
    ["--gym-font-display" as string]: "\"Arial Narrow\", \"Avenir Next Condensed\", \"Franklin Gothic Medium\", sans-serif",
    ["--gym-font-body" as string]: "\"Avenir Next\", \"Plus Jakarta Sans\", \"Segoe UI\", sans-serif"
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
        boxShadow: strong ? "0 34px 120px rgba(0, 0, 0, 0.4)" : "0 24px 80px rgba(0, 0, 0, 0.26)"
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
  const primary = variant === "primary";

  const classNames = cn(
    "inline-flex min-h-12 items-center justify-center gap-2 rounded-full px-6 text-sm font-medium tracking-[0.05em] transition duration-300 hover:-translate-y-0.5",
    primary
      ? "border border-white/20 text-[color:var(--gym-cta-ink)] shadow-[0_22px_60px_var(--gym-glow)]"
      : "border border-[color:var(--gym-line)] bg-white/[0.04] text-[color:var(--gym-ink)] hover:bg-white/[0.08]",
    className
  );
  const style = primary
    ? {
        background:
          "linear-gradient(135deg, color-mix(in srgb, var(--gym-accent) 92%, white), color-mix(in srgb, var(--gym-accent-strong) 82%, white))"
      }
    : undefined;

  if (shouldUseDocumentNavigationHref(href)) {
    return (
      <a className={classNames} href={href} style={style}>
        {children}
      </a>
    );
  }

  return (
    <Link className={classNames} href={href} style={style}>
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
          <Sparkles className="h-3.5 w-3.5 text-[color:var(--gym-accent)]" />
          {eyebrow}
        </span>
      </Reveal>
      <RevealText
        as="h2"
        className={cn(
          displayFontClass,
          "text-[clamp(2.85rem,5vw,5.3rem)] leading-[0.88] tracking-[-0.06em] text-[color:var(--gym-ink)]",
          align === "center" ? "mx-auto max-w-[12ch]" : "max-w-[11ch]"
        )}
      >
        {title}
      </RevealText>
      <Reveal as="p" className="text-base leading-8 text-[color:var(--gym-muted)] sm:text-lg" delay={0.08} preset="text">
        {body}
      </Reveal>
    </div>
  );
}

function HeroNoteCard({
  note
}: {
  note: GymFitnessDemoDefinition["hero"]["notes"][number];
}) {
  return (
    <Surface className="p-5 sm:p-6">
      <p className="text-[10px] uppercase tracking-[0.28em] text-[color:var(--gym-accent)]">{note.label}</p>
      <h3 className="mt-3 text-lg font-medium text-[color:var(--gym-ink)]">{note.title}</h3>
      <p className="mt-3 text-sm leading-7 text-[color:var(--gym-muted)]">{note.body}</p>
    </Surface>
  );
}

function MetricCard({
  item
}: {
  item: GymFitnessDemoDefinition["metrics"][number];
}) {
  return (
    <Surface className="h-full px-5 py-5 sm:px-6">
      <p className="text-[10px] uppercase tracking-[0.28em] text-[color:var(--gym-muted)]">{item.label}</p>
      <p className={cn(displayFontClass, "mt-3 text-[2.3rem] leading-[0.88] tracking-[-0.06em] text-[color:var(--gym-ink)]")}>
        {item.value}
      </p>
      <p className="mt-3 text-sm leading-7 text-[color:var(--gym-muted)]">{item.detail}</p>
    </Surface>
  );
}

function ProgramCard({
  item
}: {
  item: GymFitnessDemoDefinition["programs"]["items"][number];
}) {
  const Icon = programIconMap[item.icon];

  return (
    <motion.article className={cn(panelClass, "group h-full p-6 sm:p-7")} transition={{ duration: 0.35 }} whileHover={{ y: -6 }}>
      <div className="flex h-full flex-col gap-6">
        <div className="flex items-start justify-between gap-4">
          <span className="inline-flex h-12 w-12 items-center justify-center rounded-2xl border border-[color:var(--gym-line)] bg-[color:var(--gym-accent-soft)]">
            <Icon className="h-5 w-5 text-[color:var(--gym-accent)]" />
          </span>
          <span className="rounded-full border border-[color:var(--gym-line)] bg-white/[0.04] px-3 py-1 text-[10px] uppercase tracking-[0.24em] text-[color:var(--gym-muted)]">
            {item.meta}
          </span>
        </div>
        <div>
          <h3 className="text-[1.4rem] leading-tight text-[color:var(--gym-ink)]">{item.name}</h3>
          <p className="mt-4 text-sm leading-7 text-[color:var(--gym-muted)]">{item.detail}</p>
        </div>
      </div>
    </motion.article>
  );
}

function RhythmCard({
  item
}: {
  item: GymFitnessDemoDefinition["rhythm"]["steps"][number];
}) {
  return (
    <Surface className="h-full p-6 sm:p-7">
      <p className="text-[10px] uppercase tracking-[0.28em] text-[color:var(--gym-accent)]">{item.label}</p>
      <h3 className="mt-4 text-[1.25rem] leading-tight text-[color:var(--gym-ink)]">{item.title}</h3>
      <p className="mt-4 text-sm leading-7 text-[color:var(--gym-muted)]">{item.body}</p>
      <div className="mt-6 inline-flex rounded-full border border-[color:var(--gym-line)] bg-white/[0.04] px-3 py-1.5 text-[10px] uppercase tracking-[0.24em] text-[color:var(--gym-muted)]">
        {item.metric}
      </div>
    </Surface>
  );
}

function ScheduleDayCard({
  day
}: {
  day: GymFitnessDemoDefinition["schedule"]["days"][number];
}) {
  return (
    <Surface className="h-full p-5 sm:p-6">
      <div className="flex items-start justify-between gap-4">
        <div>
          <p className="text-[10px] uppercase tracking-[0.28em] text-[color:var(--gym-muted)]">{day.label}</p>
          <h3 className="mt-3 text-[1.3rem] leading-tight text-[color:var(--gym-ink)]">{day.focus}</h3>
        </div>
        <span className="rounded-full bg-[color:var(--gym-accent-soft)] px-3 py-1 text-[10px] uppercase tracking-[0.24em] text-[color:var(--gym-accent)]">
          {day.energy}
        </span>
      </div>
      <div className="mt-6 space-y-3">
        {day.slots.map((slot) => (
          <div className="rounded-[22px] border border-[color:var(--gym-line)] bg-white/[0.03] p-4" key={`${day.label}-${slot.time}-${slot.className}`}>
            <div className="flex items-start justify-between gap-4">
              <div>
                <p className="text-[11px] uppercase tracking-[0.24em] text-[color:var(--gym-muted)]">{slot.time}</p>
                <h4 className="mt-2 text-base font-medium text-[color:var(--gym-ink)]">{slot.className}</h4>
              </div>
              <span className="rounded-full border border-[color:var(--gym-line)] px-3 py-1 text-[10px] uppercase tracking-[0.2em] text-[color:var(--gym-muted)]">
                {slot.focus}
              </span>
            </div>
            <p className="mt-3 text-sm text-[color:var(--gym-muted)]">Coach {slot.coach}</p>
          </div>
        ))}
      </div>
    </Surface>
  );
}

function ConciergeCard({
  concierge
}: {
  concierge: GymFitnessDemoDefinition["schedule"]["concierge"];
}) {
  return (
    <Surface className="h-full p-6 sm:p-7" strong>
      <div className="flex items-center gap-3">
        <span className="inline-flex h-12 w-12 items-center justify-center rounded-2xl border border-[color:var(--gym-line)] bg-white/[0.08]">
          <MessageCircle className="h-5 w-5 text-[color:var(--gym-accent)]" />
        </span>
        <div>
          <p className="text-[10px] uppercase tracking-[0.28em] text-[color:var(--gym-muted)]">Inquiry widget</p>
          <h3 className="mt-1 text-[1.35rem] text-[color:var(--gym-ink)]">{concierge.title}</h3>
        </div>
      </div>
      <p className="mt-5 text-sm leading-7 text-[color:var(--gym-muted)]">{concierge.body}</p>
      <div className="mt-6 space-y-3">
        {concierge.messages.map((message, index) => (
          <div
            className={cn(
              "max-w-[88%] rounded-[22px] border px-4 py-3 text-sm leading-7",
              message.from === "coach"
                ? "border-[color:var(--gym-line)] bg-white/[0.05] text-[color:var(--gym-ink)]"
                : "ml-auto border-transparent bg-[color:var(--gym-accent-soft)] text-[color:var(--gym-ink)]"
            )}
            key={`${message.from}-${index}`}
          >
            {message.text}
          </div>
        ))}
      </div>
      <div className="mt-6 flex flex-wrap gap-2">
        {concierge.bullets.map((bullet) => (
          <span
            className="rounded-full border border-[color:var(--gym-line)] bg-white/[0.04] px-3 py-1.5 text-[10px] uppercase tracking-[0.24em] text-[color:var(--gym-muted)]"
            key={bullet}
          >
            {bullet}
          </span>
        ))}
      </div>
    </Surface>
  );
}

function CoachCard({
  item
}: {
  item: GymFitnessDemoDefinition["coaches"]["items"][number];
}) {
  return (
    <motion.article className={cn(panelClass, "group h-full overflow-hidden p-0")} transition={{ duration: 0.35 }} whileHover={{ y: -6 }}>
      <div className="relative aspect-[4/4.8] overflow-hidden">
        <Image alt={item.name} className="object-cover transition duration-700 group-hover:scale-[1.04]" fill sizes="(max-width: 1024px) 100vw, 24vw" src={item.image} />
        <div className="absolute inset-0 bg-[linear-gradient(180deg,rgba(6,8,11,0.08),rgba(6,8,11,0.18)_28%,rgba(6,8,11,0.74)_82%,rgba(6,8,11,0.92)_100%)]" />
        <div className="absolute inset-x-5 bottom-5">
          <span className="inline-flex rounded-full border border-white/14 bg-white/10 px-3 py-1.5 text-[10px] uppercase tracking-[0.24em] text-white/80 backdrop-blur-xl">
            {item.specialty}
          </span>
        </div>
      </div>
      <div className="space-y-5 p-6 sm:p-7">
        <div>
          <p className="text-[10px] uppercase tracking-[0.28em] text-[color:var(--gym-muted)]">{item.role}</p>
          <h3 className="mt-3 text-[1.45rem] leading-tight text-[color:var(--gym-ink)]">{item.name}</h3>
          <p className="mt-4 text-sm leading-7 text-[color:var(--gym-muted)]">{item.bio}</p>
        </div>
        <div className="flex flex-wrap gap-2">
          {item.metrics.map((metric) => (
            <span
              className="rounded-full border border-[color:var(--gym-line)] bg-white/[0.04] px-3 py-1.5 text-[10px] uppercase tracking-[0.22em] text-[color:var(--gym-muted)]"
              key={metric}
            >
              {metric}
            </span>
          ))}
        </div>
      </div>
    </motion.article>
  );
}

function MembershipCard({
  item,
  featured = false
}: {
  item: GymFitnessDemoDefinition["memberships"]["items"][number];
  featured?: boolean;
}) {
  return (
    <motion.article
      className={cn(
        featured ? panelClass : softPanelClass,
        "relative h-full p-6 sm:p-7",
        featured ? "border-[color:var(--gym-accent)] shadow-[0_28px_90px_var(--gym-glow)]" : undefined
      )}
      transition={{ duration: 0.35 }}
      whileHover={{ y: -6 }}
    >
      {featured ? (
        <div
          className="absolute inset-x-6 top-0 h-px"
          style={{
            backgroundImage: "linear-gradient(90deg, transparent, color-mix(in srgb, var(--gym-accent) 95%, white), transparent)"
          }}
        />
      ) : null}
      <div className="flex h-full flex-col gap-6">
        <div className="flex items-start justify-between gap-4">
          <div>
            <p className="text-[10px] uppercase tracking-[0.28em] text-[color:var(--gym-muted)]">{item.badge}</p>
            <h3 className="mt-3 text-[1.4rem] leading-tight text-[color:var(--gym-ink)]">{item.name}</h3>
          </div>
          {featured ? (
            <span className="rounded-full bg-[color:var(--gym-accent)] px-3 py-1 text-[10px] uppercase tracking-[0.24em] text-[color:var(--gym-accent-contrast)]">
              Recommended
            </span>
          ) : null}
        </div>

        <div>
          <div className="flex items-end gap-2">
            <p className={cn(displayFontClass, "text-[3rem] leading-[0.84] tracking-[-0.06em] text-[color:var(--gym-ink)]")}>{item.price}</p>
            <p className="pb-1 text-sm text-[color:var(--gym-muted)]">{item.cadence}</p>
          </div>
          <p className="mt-4 text-sm leading-7 text-[color:var(--gym-muted)]">{item.description}</p>
        </div>

        <div className="space-y-3">
          {item.perks.map((perk) => (
            <div className="flex items-start gap-3 text-sm text-[color:var(--gym-ink)]" key={perk}>
              <span className="mt-0.5 inline-flex h-6 w-6 items-center justify-center rounded-full bg-[color:var(--gym-accent-soft)]">
                <Check className="h-3.5 w-3.5 text-[color:var(--gym-accent)]" />
              </span>
              <span className="leading-7">{perk}</span>
            </div>
          ))}
        </div>

        <div className="mt-auto rounded-[22px] border border-[color:var(--gym-line)] bg-white/[0.03] px-4 py-4 text-sm leading-7 text-[color:var(--gym-muted)]">
          {item.note}
        </div>
      </div>
    </motion.article>
  );
}

function TransformationCard({
  item,
  featured = false
}: {
  item: GymFitnessDemoDefinition["transformations"]["items"][number];
  featured?: boolean;
}) {
  return (
    <motion.article className={cn(panelClass, "group h-full overflow-hidden p-0")} transition={{ duration: 0.35 }} whileHover={{ y: -6 }}>
      <div className={cn("grid h-full", featured ? "lg:grid-cols-[1.08fr_0.92fr]" : undefined)}>
        <div className={cn("relative overflow-hidden", featured ? "min-h-[30rem]" : "min-h-[20rem]")}>
          <Image alt={item.name} className="object-cover transition duration-700 group-hover:scale-[1.04]" fill sizes={featured ? "(max-width: 1024px) 100vw, 42vw" : "(max-width: 1024px) 100vw, 32vw"} src={item.image} />
          <div className="absolute inset-0 bg-[linear-gradient(180deg,rgba(7,10,14,0.06),rgba(7,10,14,0.24)_28%,rgba(7,10,14,0.78)_86%,rgba(7,10,14,0.92)_100%)]" />
          <div className="absolute inset-x-5 bottom-5 space-y-3">
            <span className="inline-flex rounded-full border border-white/14 bg-white/10 px-3 py-1.5 text-[10px] uppercase tracking-[0.24em] text-white/82 backdrop-blur-xl">
              {item.duration}
            </span>
            <h3 className={cn(displayFontClass, "text-[clamp(2.3rem,5vw,3.8rem)] leading-[0.88] tracking-[-0.06em] text-white")}>{item.name}</h3>
            <p className="max-w-[30rem] text-sm leading-7 text-white/72">{item.result}</p>
          </div>
        </div>
        <div className="flex flex-col gap-5 p-6 sm:p-7">
          <div className="grid gap-4 sm:grid-cols-2">
            <div className="rounded-[22px] border border-[color:var(--gym-line)] bg-white/[0.03] p-4">
              <p className="text-[10px] uppercase tracking-[0.24em] text-[color:var(--gym-muted)]">Before</p>
              <p className="mt-3 text-sm leading-7 text-[color:var(--gym-ink)]">{item.before}</p>
            </div>
            <div className="rounded-[22px] border border-[color:var(--gym-line)] bg-[color:var(--gym-accent-soft)] p-4">
              <p className="text-[10px] uppercase tracking-[0.24em] text-[color:var(--gym-accent)]">After</p>
              <p className="mt-3 text-sm leading-7 text-[color:var(--gym-ink)]">{item.after}</p>
            </div>
          </div>
          <div className="rounded-[24px] border border-[color:var(--gym-line)] bg-white/[0.03] p-5">
            <div className="flex items-center gap-3">
              <Star className="h-5 w-5 text-[color:var(--gym-accent)]" />
              <p className="text-[10px] uppercase tracking-[0.28em] text-[color:var(--gym-muted)]">{item.stat}</p>
            </div>
            <p className="mt-4 text-base leading-8 text-[color:var(--gym-ink)]">"{item.quote}"</p>
          </div>
        </div>
      </div>
    </motion.article>
  );
}

function TestimonialCard({
  item
}: {
  item: GymFitnessDemoDefinition["testimonials"]["items"][number];
}) {
  return (
    <Surface className="h-full p-6 sm:p-7">
      <div className="flex items-center gap-2 text-[color:var(--gym-accent)]">
        <Star className="h-4 w-4" />
        <Star className="h-4 w-4" />
        <Star className="h-4 w-4" />
        <Star className="h-4 w-4" />
        <Star className="h-4 w-4" />
      </div>
      <p className="mt-5 text-base leading-8 text-[color:var(--gym-ink)]">"{item.quote}"</p>
      <div className="mt-6 border-t border-[color:var(--gym-line)] pt-5">
        <p className="text-sm font-medium text-[color:var(--gym-ink)]">{item.author}</p>
        <p className="mt-2 text-sm leading-7 text-[color:var(--gym-muted)]">{item.role}</p>
        <p className="mt-3 inline-flex rounded-full border border-[color:var(--gym-line)] bg-white/[0.04] px-3 py-1.5 text-[10px] uppercase tracking-[0.24em] text-[color:var(--gym-muted)]">
          {item.highlight}
        </p>
      </div>
    </Surface>
  );
}

function FaqCard({
  item,
  defaultOpen = false
}: {
  item: GymFitnessDemoDefinition["faq"]["items"][number];
  defaultOpen?: boolean;
}) {
  return (
    <Surface className="p-0">
      <details className="group p-6 sm:p-7" open={defaultOpen}>
        <summary className="flex cursor-pointer list-none items-center justify-between gap-4">
          <h3 className="text-left text-[1.12rem] leading-tight text-[color:var(--gym-ink)]">{item.question}</h3>
          <span className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-[color:var(--gym-line)] bg-white/[0.04] text-[color:var(--gym-muted)] transition duration-300 group-open:rotate-180">
            <ArrowUpRight className="h-4 w-4 rotate-45" />
          </span>
        </summary>
        <p className="mt-5 pr-8 text-sm leading-8 text-[color:var(--gym-muted)]">{item.answer}</p>
      </details>
    </Surface>
  );
}

function TopBar({ demo }: { demo: GymFitnessDemoDefinition }) {
  return (
    <div className="pointer-events-none fixed inset-x-0 top-4 z-50 px-4 sm:px-6 lg:px-8">
      <div className="pointer-events-auto mx-auto flex max-w-[1560px] items-center justify-between gap-3 rounded-full border border-[color:var(--gym-line)] bg-[rgba(8,11,15,0.56)] px-3 py-3 shadow-[0_20px_50px_rgba(0,0,0,0.28)] backdrop-blur-2xl sm:px-5">
        <Link
          className="inline-flex items-center gap-2 rounded-full border border-[color:var(--gym-line)] bg-white/[0.04] px-4 py-2 text-[11px] uppercase tracking-[0.24em] text-[color:var(--gym-ink)] transition duration-300 hover:-translate-y-0.5"
          href={demo.backHref}
        >
          <ArrowLeft className="h-3.5 w-3.5" />
          Volver al catalogo
        </Link>

        <nav className="hidden items-center gap-2 lg:flex">
          {demo.navigation.map((item) => (
            <a
              className="rounded-full px-4 py-2 text-[11px] uppercase tracking-[0.24em] text-[color:var(--gym-muted)] transition duration-300 hover:bg-white/[0.06] hover:text-[color:var(--gym-ink)]"
              href={item.href}
              key={item.href}
            >
              {item.label}
            </a>
          ))}
        </nav>

        <DemoButton className="min-h-11 px-5 text-[11px] uppercase tracking-[0.24em]" href={demo.quoteHref}>
          {demo.pageMeta.primaryCta}
          <ArrowUpRight className="h-3.5 w-3.5" />
        </DemoButton>
      </div>
    </div>
  );
}

function HeroStage({ demo }: { demo: GymFitnessDemoDefinition }) {
  const rootRef = useRef<HTMLDivElement | null>(null);
  const reduceMotion = useReducedMotion();
  const { scrollYProgress } = useScroll({
    target: rootRef,
    offset: ["start start", "end start"]
  });
  const mediaY = useTransform(scrollYProgress, [0, 1], [0, reduceMotion ? 0 : -72]);
  const mediaScale = useTransform(scrollYProgress, [0, 1], [1, reduceMotion ? 1 : 1.06]);
  const noteY = useTransform(scrollYProgress, [0, 1], [0, reduceMotion ? 0 : 46]);

  return (
    <section className="relative overflow-hidden pt-28 sm:pt-32 lg:pt-36" ref={rootRef}>
      <div className={containerClass}>
        <div className="grid gap-10 xl:grid-cols-[0.9fr_1.1fr] xl:items-center">
          <div className="relative z-10">
            <Reveal preset="metric">
              <span className={pillClass}>
                <Sparkles className="h-3.5 w-3.5 text-[color:var(--gym-accent)]" />
                {demo.hero.eyebrow}
              </span>
            </Reveal>
            <RevealText
              as="h1"
              className={cn(
                displayFontClass,
                "mt-7 max-w-[8ch] text-[clamp(3.7rem,8vw,8rem)] leading-[0.82] tracking-[-0.08em] text-[color:var(--gym-ink)]"
              )}
            >
              {demo.hero.title}
            </RevealText>
            <Reveal
              as="p"
              className="mt-6 max-w-[24ch] text-[1.3rem] leading-[1.2] text-[color:var(--gym-ink)] sm:text-[1.45rem]"
              delay={0.08}
              preset="text"
            >
              {demo.hero.statement}
            </Reveal>
            <Reveal
              as="p"
              className="mt-6 max-w-[38rem] text-base leading-8 text-[color:var(--gym-muted)] sm:text-lg"
              delay={0.14}
              preset="text"
            >
              {demo.hero.description}
            </Reveal>

            <Reveal className="mt-8 flex flex-wrap gap-3" delay={0.18} preset="cta">
              <DemoButton href={demo.quoteHref}>
                {demo.pageMeta.primaryCta}
                <ArrowUpRight className="h-4 w-4" />
              </DemoButton>
              <DemoButton href="#schedule" variant="secondary">
                {demo.pageMeta.secondaryCta}
                <CalendarDays className="h-4 w-4" />
              </DemoButton>
            </Reveal>

            <Reveal className="mt-8 flex flex-wrap gap-2.5" delay={0.22} preset="metric">
              {demo.hero.badges.map((badge) => (
                <span
                  className="rounded-full border border-[color:var(--gym-line)] bg-white/[0.04] px-3 py-1.5 text-[10px] uppercase tracking-[0.24em] text-[color:var(--gym-muted)]"
                  key={badge}
                >
                  {badge}
                </span>
              ))}
            </Reveal>

            <AnimatedGrid className="mt-10 grid gap-4 sm:grid-cols-3" delay={0.24} preset="metric">
              {demo.hero.stats.map((stat) => (
                <Surface className="px-4 py-4 sm:px-5" key={stat.label}>
                  <p className="text-[10px] uppercase tracking-[0.24em] text-[color:var(--gym-muted)]">{stat.label}</p>
                  <p className={cn(displayFontClass, "mt-3 text-[2rem] leading-[0.88] tracking-[-0.06em] text-[color:var(--gym-ink)]")}>
                    {stat.value}
                  </p>
                </Surface>
              ))}
            </AnimatedGrid>
          </div>

          <motion.div className="relative" style={{ y: mediaY }}>
            <div className="grid gap-4 sm:grid-cols-[0.78fr_0.58fr]">
              <motion.div className={cn(panelClass, "relative overflow-hidden sm:row-span-2")} style={{ scale: mediaScale }}>
                <div className="relative min-h-[26rem] sm:min-h-[36rem]">
                  <Image alt={demo.model.name} className="object-cover" fill priority sizes="(max-width: 1280px) 100vw, 44vw" src={demo.hero.primaryImage} />
                  <div className="absolute inset-0 bg-[linear-gradient(180deg,rgba(5,7,10,0.04),rgba(5,7,10,0.14)_26%,rgba(5,7,10,0.7)_78%,rgba(5,7,10,0.92)_100%)]" />
                  <div className="absolute inset-x-5 top-5 flex items-center justify-between gap-3">
                    <span className="rounded-full border border-white/14 bg-white/10 px-3 py-1.5 text-[10px] uppercase tracking-[0.24em] text-white/84 backdrop-blur-xl">
                      {demo.pageMeta.sector}
                    </span>
                    <span className="rounded-full border border-white/14 bg-black/26 px-3 py-1.5 text-[10px] uppercase tracking-[0.24em] text-white/70 backdrop-blur-xl">
                      2026 concept
                    </span>
                  </div>
                  <div className="absolute inset-x-5 bottom-5">
                    <div className="grid gap-3 sm:grid-cols-3">
                      <div className="rounded-[22px] border border-white/12 bg-black/24 p-4 backdrop-blur-xl">
                        <p className="text-[10px] uppercase tracking-[0.24em] text-white/62">Power score</p>
                        <p className={cn(displayFontClass, "mt-3 text-[2rem] leading-[0.86] tracking-[-0.06em] text-white")}>+18%</p>
                      </div>
                      <div className="rounded-[22px] border border-white/12 bg-black/24 p-4 backdrop-blur-xl">
                        <p className="text-[10px] uppercase tracking-[0.24em] text-white/62">Recovery ready</p>
                        <p className={cn(displayFontClass, "mt-3 text-[2rem] leading-[0.86] tracking-[-0.06em] text-white")}>24/7</p>
                      </div>
                      <div className="rounded-[22px] border border-white/12 bg-black/24 p-4 backdrop-blur-xl">
                        <p className="text-[10px] uppercase tracking-[0.24em] text-white/62">Club vibe</p>
                        <p className={cn(displayFontClass, "mt-3 text-[2rem] leading-[0.86] tracking-[-0.06em] text-white")}>4.9/5</p>
                      </div>
                    </div>
                  </div>
                </div>
              </motion.div>

              <div className="space-y-4">
                <div className={cn(panelClass, "relative overflow-hidden")}>
                  <div className="relative min-h-[15rem]">
                    <Image alt="Recovery training" className="object-cover" fill sizes="(max-width: 1280px) 100vw, 24vw" src={demo.hero.secondaryImage} />
                    <div className="absolute inset-0 bg-[linear-gradient(180deg,rgba(5,7,10,0.12),rgba(5,7,10,0.72)_100%)]" />
                    <div className="absolute inset-x-5 bottom-5">
                      <p className="text-[10px] uppercase tracking-[0.24em] text-white/62">Recovery lab</p>
                      <p className="mt-2 text-lg text-white">Cold, mobility, breath, and reset in one flow.</p>
                    </div>
                  </div>
                </div>

                <motion.div style={{ y: noteY }}>
                  <HeroNoteCard note={demo.hero.notes[0]} />
                </motion.div>
              </div>
            </div>

            <div className="mt-4 grid gap-4 lg:grid-cols-[0.9fr_1.1fr]">
              <HeroNoteCard note={demo.hero.notes[1]} />
              <div className="grid gap-4 sm:grid-cols-[0.68fr_0.92fr]">
                <div className={cn(panelClass, "relative overflow-hidden")}>
                  <div className="relative min-h-[14rem]">
                    <Image alt="Training rhythm" className="object-cover" fill sizes="(max-width: 1280px) 100vw, 22vw" src={demo.hero.tertiaryImage} />
                    <div className="absolute inset-0 bg-[linear-gradient(180deg,rgba(5,7,10,0.06),rgba(5,7,10,0.78)_100%)]" />
                    <div className="absolute inset-x-4 bottom-4">
                      <p className="text-[10px] uppercase tracking-[0.24em] text-white/62">Team energy</p>
                      <p className="mt-2 text-base text-white">Move harder. Recover smarter. Stay longer.</p>
                    </div>
                  </div>
                </div>
                <HeroNoteCard note={demo.hero.notes[2]} />
              </div>
            </div>
          </motion.div>
        </div>

        <div className="mt-12 sm:mt-14 lg:mt-18">
          <AnimatedGrid className="grid gap-4 md:grid-cols-2 xl:grid-cols-5" delay={0.1} preset="card">
            {demo.metrics.map((item) => (
              <MetricCard item={item} key={item.label} />
            ))}
          </AnimatedGrid>
        </div>
      </div>
    </section>
  );
}

export function GymFitnessDemoPage({ demo }: GymFitnessDemoPageProps) {
  return (
    <main className={cn(bodyFontClass, "relative min-h-screen overflow-hidden bg-[color:var(--gym-bg)] text-[color:var(--gym-ink)]")} style={getThemeStyle(demo)}>
      <div className="pointer-events-none absolute inset-0">
        <div
          className="absolute inset-0 opacity-95"
          style={{
            backgroundImage: `
              linear-gradient(180deg, rgba(5,7,11,0.98) 0%, rgba(7,10,14,0.98) 44%, rgba(6,9,13,1) 100%),
              radial-gradient(circle at 12% 10%, rgba(216,255,84,0.18), transparent 24%),
              radial-gradient(circle at 85% 12%, rgba(81,229,182,0.12), transparent 28%),
              radial-gradient(circle at 52% 72%, rgba(255,139,100,0.08), transparent 26%)
            `
          }}
        />
        <div
          className="absolute inset-0 opacity-25"
          style={{
            backgroundImage:
              "linear-gradient(to right, rgba(255,255,255,0.04) 1px, transparent 1px), linear-gradient(to bottom, rgba(255,255,255,0.03) 1px, transparent 1px)",
            backgroundSize: "140px 140px"
          }}
        />
        <div
          className="absolute left-[-8rem] top-[22rem] h-64 w-64 rounded-full blur-[110px]"
          style={{ backgroundColor: "var(--gym-accent-soft)" }}
        />
        <div
          className="absolute right-[-6rem] top-[10rem] h-72 w-72 rounded-full blur-[120px]"
          style={{ backgroundColor: "color-mix(in srgb, var(--gym-accent-strong) 18%, transparent)" }}
        />
      </div>

      <TopBar demo={demo} />

      <div className="relative z-10">
        <HeroStage demo={demo} />

        <section className={sectionClass} id="programs">
          <div className={containerClass}>
            <div className="grid gap-6 xl:grid-cols-[0.74fr_1.26fr] xl:items-end">
              <SectionIntro eyebrow="Programs" body={demo.programs.body} title={demo.programs.heading} />
              <Reveal className="xl:justify-self-end" preset="card">
                <Surface className="p-6 sm:p-7">
                  <div className="flex items-start gap-4">
                    <span className="inline-flex h-12 w-12 items-center justify-center rounded-2xl border border-[color:var(--gym-line)] bg-[color:var(--gym-accent-soft)]">
                      <TrendingUp className="h-5 w-5 text-[color:var(--gym-accent)]" />
                    </span>
                    <div>
                      <p className="text-[10px] uppercase tracking-[0.28em] text-[color:var(--gym-muted)]">Why this demo works</p>
                      <h3 className="mt-3 text-[1.3rem] leading-tight text-[color:var(--gym-ink)]">{demo.demoMeta.title}</h3>
                      <p className="mt-4 text-sm leading-7 text-[color:var(--gym-muted)]">{demo.demoMeta.description}</p>
                    </div>
                  </div>
                  <div className="mt-6 flex flex-wrap gap-2">
                    {demo.demoMeta.adaptableTo.map((item) => (
                      <span
                        className="rounded-full border border-[color:var(--gym-line)] bg-white/[0.04] px-3 py-1.5 text-[10px] uppercase tracking-[0.22em] text-[color:var(--gym-muted)]"
                        key={item}
                      >
                        {item}
                      </span>
                    ))}
                  </div>
                </Surface>
              </Reveal>
            </div>

            <AnimatedGrid className="mt-10 grid gap-5 md:grid-cols-2 xl:grid-cols-3" delay={0.08} preset="card">
              {demo.programs.items.map((item) => (
                <ProgramCard item={item} key={item.name} />
              ))}
            </AnimatedGrid>
          </div>
        </section>

        <section className={cn(sectionClass, "pt-0")}>
          <div className={containerClass}>
            <SectionIntro align="center" eyebrow="Club rhythm" body={demo.rhythm.body} title={demo.rhythm.heading} />
            <div className="relative mt-10">
              <div className="absolute left-0 right-0 top-9 hidden h-px bg-[linear-gradient(90deg,transparent,rgba(216,255,84,0.5),transparent)] lg:block" />
              <AnimatedGrid className="grid gap-5 lg:grid-cols-4" delay={0.08} preset="card">
                {demo.rhythm.steps.map((item) => (
                  <RhythmCard item={item} key={item.label} />
                ))}
              </AnimatedGrid>
            </div>
          </div>
        </section>

        <section className={sectionClass} id="schedule">
          <div className={containerClass}>
            <div className="grid gap-6 xl:grid-cols-[0.72fr_1.28fr]">
              <SectionIntro eyebrow="Schedule preview" body={demo.schedule.body} title={demo.schedule.heading} />
              <Reveal preset="card">
                <ConciergeCard concierge={demo.schedule.concierge} />
              </Reveal>
            </div>

            <AnimatedGrid className="mt-10 grid gap-5 md:grid-cols-2 xl:grid-cols-4" delay={0.08} preset="card">
              {demo.schedule.days.map((day) => (
                <ScheduleDayCard day={day} key={day.label} />
              ))}
            </AnimatedGrid>
          </div>
        </section>

        <section className={cn(sectionClass, "pt-0")} id="coaches">
          <div className={containerClass}>
            <SectionIntro align="center" eyebrow="Coaches" body={demo.coaches.body} title={demo.coaches.heading} />
            <AnimatedGrid className="mt-10 grid gap-5 md:grid-cols-2 xl:grid-cols-4" delay={0.08} preset="card">
              {demo.coaches.items.map((item) => (
                <CoachCard item={item} key={item.name} />
              ))}
            </AnimatedGrid>
          </div>
        </section>

        <section className={sectionClass} id="membership">
          <div className={containerClass}>
            <div className="grid gap-6 xl:grid-cols-[0.72fr_1.28fr] xl:items-end">
              <SectionIntro eyebrow="Membership" body={demo.memberships.body} title={demo.memberships.heading} />
              <Reveal preset="card">
                <Surface className="p-6 sm:p-7">
                  <div className="grid gap-4 sm:grid-cols-3">
                    <div className="rounded-[22px] border border-[color:var(--gym-line)] bg-white/[0.03] p-4">
                      <Users className="h-5 w-5 text-[color:var(--gym-accent)]" />
                      <p className="mt-4 text-[10px] uppercase tracking-[0.24em] text-[color:var(--gym-muted)]">Community</p>
                      <p className="mt-3 text-sm leading-7 text-[color:var(--gym-ink)]">Clubs, group energy, and accountability built into the offer.</p>
                    </div>
                    <div className="rounded-[22px] border border-[color:var(--gym-line)] bg-white/[0.03] p-4">
                      <Medal className="h-5 w-5 text-[color:var(--gym-accent)]" />
                      <p className="mt-4 text-[10px] uppercase tracking-[0.24em] text-[color:var(--gym-muted)]">Coaching</p>
                      <p className="mt-3 text-sm leading-7 text-[color:var(--gym-ink)]">Every plan has a coaching logic, not just entry permission.</p>
                    </div>
                    <div className="rounded-[22px] border border-[color:var(--gym-line)] bg-white/[0.03] p-4">
                      <HeartPulse className="h-5 w-5 text-[color:var(--gym-accent)]" />
                      <p className="mt-4 text-[10px] uppercase tracking-[0.24em] text-[color:var(--gym-muted)]">Recovery</p>
                      <p className="mt-3 text-sm leading-7 text-[color:var(--gym-ink)]">Premium support keeps the promise believable and sticky.</p>
                    </div>
                  </div>
                </Surface>
              </Reveal>
            </div>

            <AnimatedGrid className="mt-10 grid gap-5 lg:grid-cols-3" delay={0.08} preset="card">
              {demo.memberships.items.map((item, index) => (
                <MembershipCard featured={index === 1} item={item} key={item.name} />
              ))}
            </AnimatedGrid>
          </div>
        </section>

        <section className={cn(sectionClass, "pt-0")} id="results">
          <div className={containerClass}>
            <SectionIntro eyebrow={demo.transformations.eyebrow} body={demo.transformations.body} title={demo.transformations.title} />
            <div className="mt-10 grid gap-5 xl:grid-cols-12">
              {demo.transformations.items.map((item, index) => (
                <Reveal
                  className={cn(index === 0 ? "xl:col-span-7" : index === 1 ? "xl:col-span-5" : "xl:col-span-12")}
                  delay={index * 0.06}
                  key={item.name}
                  preset="card"
                >
                  <TransformationCard featured={index === 0} item={item} />
                </Reveal>
              ))}
            </div>
          </div>
        </section>

        <section className={sectionClass}>
          <div className={containerClass}>
            <div className="grid gap-6 xl:grid-cols-[0.74fr_1.26fr] xl:items-end">
              <SectionIntro eyebrow="Testimonials" body={demo.testimonials.body} title={demo.testimonials.heading} />
              <Reveal preset="card">
                <Surface className="p-6 sm:p-7">
                  <div className="grid gap-4 sm:grid-cols-3">
                    <div className="rounded-[22px] border border-[color:var(--gym-line)] bg-white/[0.03] p-4">
                      <Flame className="h-5 w-5 text-[color:var(--gym-accent)]" />
                      <p className="mt-4 text-[10px] uppercase tracking-[0.24em] text-[color:var(--gym-muted)]">Atmosphere</p>
                      <p className="mt-3 text-sm leading-7 text-[color:var(--gym-ink)]">Dark, energetic, and polished enough to feel aspirational.</p>
                    </div>
                    <div className="rounded-[22px] border border-[color:var(--gym-line)] bg-white/[0.03] p-4">
                      <Activity className="h-5 w-5 text-[color:var(--gym-accent)]" />
                      <p className="mt-4 text-[10px] uppercase tracking-[0.24em] text-[color:var(--gym-muted)]">Progress</p>
                      <p className="mt-3 text-sm leading-7 text-[color:var(--gym-ink)]">Performance, energy, and retention all reinforced by the page story.</p>
                    </div>
                    <div className="rounded-[22px] border border-[color:var(--gym-line)] bg-white/[0.03] p-4">
                      <Clock3 className="h-5 w-5 text-[color:var(--gym-accent)]" />
                      <p className="mt-4 text-[10px] uppercase tracking-[0.24em] text-[color:var(--gym-muted)]">Cadence</p>
                      <p className="mt-3 text-sm leading-7 text-[color:var(--gym-ink)]">The layout moves like a training week instead of a generic template.</p>
                    </div>
                  </div>
                </Surface>
              </Reveal>
            </div>

            <AnimatedGrid className="mt-10 grid gap-5 lg:grid-cols-3" delay={0.08} preset="card">
              {demo.testimonials.items.map((item) => (
                <TestimonialCard item={item} key={item.author} />
              ))}
            </AnimatedGrid>
          </div>
        </section>

        <section className={cn(sectionClass, "pt-0")} id="faq">
          <div className={containerClass}>
            <div className="grid gap-6 xl:grid-cols-[0.72fr_1.28fr]">
              <div className="space-y-6">
                <SectionIntro eyebrow="FAQ" body={demo.faq.body} title={demo.faq.heading} />
                <Reveal preset="card">
                  <Surface className="p-6 sm:p-7">
                    <p className="text-[10px] uppercase tracking-[0.28em] text-[color:var(--gym-muted)]">Included demo modules</p>
                    <div className="mt-5 flex flex-wrap gap-2">
                      {demo.demoMeta.modules.map((item) => (
                        <span
                          className="rounded-full border border-[color:var(--gym-line)] bg-white/[0.04] px-3 py-1.5 text-[10px] uppercase tracking-[0.22em] text-[color:var(--gym-muted)]"
                          key={item}
                        >
                          {item}
                        </span>
                      ))}
                    </div>
                  </Surface>
                </Reveal>
              </div>
              <div className="space-y-4">
                {demo.faq.items.map((item, index) => (
                  <Reveal delay={index * 0.05} key={item.question} preset="card">
                    <FaqCard defaultOpen={index === 0} item={item} />
                  </Reveal>
                ))}
              </div>
            </div>
          </div>
        </section>

        <section className="relative pb-16 sm:pb-20 lg:pb-24">
          <div className={containerClass}>
            <RevealCta>
              <Surface className="overflow-hidden p-0" strong>
                <div className="grid gap-0 xl:grid-cols-[1.12fr_0.88fr]">
                  <div className="space-y-6 p-6 sm:p-8 lg:p-10 xl:p-12">
                    <span className={pillClass}>
                      <Sparkles className="h-3.5 w-3.5 text-[color:var(--gym-accent)]" />
                      Final CTA
                    </span>
                    <h2 className={cn(displayFontClass, "max-w-[9ch] text-[clamp(3rem,5vw,5.2rem)] leading-[0.86] tracking-[-0.07em] text-[color:var(--gym-ink)]")}>
                      {demo.finalCta.heading}
                    </h2>
                    <p className="max-w-[34rem] text-base leading-8 text-[color:var(--gym-muted)] sm:text-lg">{demo.finalCta.body}</p>
                    <div className="flex flex-wrap gap-2">
                      {demo.finalCta.chips.map((chip) => (
                        <span
                          className="rounded-full border border-[color:var(--gym-line)] bg-white/[0.04] px-3 py-1.5 text-[10px] uppercase tracking-[0.22em] text-[color:var(--gym-muted)]"
                          key={chip}
                        >
                          {chip}
                        </span>
                      ))}
                    </div>
                    <div className="flex flex-wrap gap-3 pt-2">
                      <DemoButton href={getSimilarRequestHrefFromQuoteHref(demo.quoteHref)}>
                        Pedir algo similar
                        <ArrowUpRight className="h-4 w-4" />
                      </DemoButton>
                      <DemoButton href="#programs" variant="secondary">
                        Explore sections
                        <ArrowUpRight className="h-4 w-4" />
                      </DemoButton>
                    </div>
                  </div>

                  <div className="relative border-t border-[color:var(--gym-line)] xl:border-l xl:border-t-0">
                    <div className="absolute inset-0 bg-[linear-gradient(180deg,rgba(255,255,255,0.03),transparent)]" />
                    <div className="relative flex h-full flex-col justify-between gap-8 p-6 sm:p-8 lg:p-10 xl:p-12">
                      <div>
                        <p className="text-[10px] uppercase tracking-[0.28em] text-[color:var(--gym-muted)]">Closing note</p>
                        <p className="mt-5 text-[1.45rem] leading-tight text-[color:var(--gym-ink)]">{demo.finalCta.note}</p>
                      </div>
                      <div className="space-y-4">
                        <div className="rounded-[24px] border border-[color:var(--gym-line)] bg-white/[0.03] p-5">
                          <div className="flex items-center gap-3">
                            <Users className="h-5 w-5 text-[color:var(--gym-accent)]" />
                            <p className="text-[10px] uppercase tracking-[0.24em] text-[color:var(--gym-muted)]">Brand fit</p>
                          </div>
                          <p className="mt-4 text-sm leading-7 text-[color:var(--gym-ink)]">
                            Premium gyms, transformation studios, PT clubs, HYROX concepts, and recovery-led wellness brands.
                          </p>
                        </div>
                        <div className="rounded-[24px] border border-[color:var(--gym-line)] bg-white/[0.03] p-5">
                          <div className="flex items-center gap-3">
                            <CalendarDays className="h-5 w-5 text-[color:var(--gym-accent)]" />
                            <p className="text-[10px] uppercase tracking-[0.24em] text-[color:var(--gym-muted)]">Demo adaptable</p>
                          </div>
                          <p className="mt-4 text-sm leading-7 text-[color:var(--gym-ink)]">
                            Una referencia con identidad propia para valorar encaje, tono visual y siguiente paso dentro del catalogo.
                          </p>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </Surface>
            </RevealCta>

            <footer className="mt-8 flex flex-col gap-5 border-t border-[color:var(--gym-line)] pt-6 text-sm text-[color:var(--gym-muted)] sm:flex-row sm:items-center sm:justify-between">
              <p className="max-w-[44rem] leading-7">{demo.footer.tagline}</p>
              <div className="flex flex-wrap gap-3">
                {demo.footer.links.map((item) => (
                  shouldUseDocumentNavigationHref(item.href) ? (
                    <a
                      className="rounded-full border border-[color:var(--gym-line)] bg-white/[0.04] px-4 py-2 text-[11px] uppercase tracking-[0.22em] text-[color:var(--gym-ink)] transition duration-300 hover:bg-white/[0.08]"
                      href={item.href}
                      key={item.href}
                    >
                      {item.label}
                    </a>
                  ) : (
                    <Link
                      className="rounded-full border border-[color:var(--gym-line)] bg-white/[0.04] px-4 py-2 text-[11px] uppercase tracking-[0.22em] text-[color:var(--gym-ink)] transition duration-300 hover:bg-white/[0.08]"
                      href={item.href}
                      key={item.href}
                    >
                      {item.label}
                    </Link>
                  )
                ))}
              </div>
            </footer>
          </div>
        </section>
      </div>
      <CatalogDemoBridge backHref={demo.backHref} businessName={demo.pageMeta.businessName} quoteHref={demo.quoteHref} sector={demo.pageMeta.sector} />
    </main>
  );
}
