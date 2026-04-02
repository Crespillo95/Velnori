"use client";

import Image from "next/image";
import Link from "next/link";
import { useMemo, useState, type CSSProperties, type FormEvent, type ReactNode } from "react";
import { ArrowLeft, ArrowRight, Check, ChevronDown, MessageCircle, Phone } from "lucide-react";
import { motion } from "framer-motion";

import { CatalogDemoBridge } from "@/components/demo/catalog-demo-bridge";
import { useLocale } from "@/components/i18n/locale-provider";
import { Reveal, RevealCta, RevealText, premiumEase } from "@/components/motion/reveal";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import type {
  ReformShowcaseDemoDefinition,
  ReformShowcaseSectionId,
  ReformShowcaseThemeKey
} from "@/lib/demo/reform-showcase-demos";
import { localizeDemoNode, localizeDemoString } from "@/lib/i18n/demo-translations";
import { cn } from "@/lib/utils";

type ReformShowcaseDemoPageProps = {
  demo: ReformShowcaseDemoDefinition;
};

type TranslateFn = (value: string) => string;

function getThemeStyle(themeKey: ReformShowcaseThemeKey): CSSProperties {
  const themeMap: Record<ReformShowcaseThemeKey, CSSProperties> = {
    "obsidian-stone": {
      ["--demo-bg" as string]: "#110f0d",
      ["--demo-bg-soft" as string]: "#171412",
      ["--demo-surface" as string]: "rgba(25, 20, 17, 0.84)",
      ["--demo-surface-soft" as string]: "rgba(255, 249, 242, 0.05)",
      ["--demo-line" as string]: "rgba(214, 186, 153, 0.18)",
      ["--demo-line-strong" as string]: "rgba(214, 186, 153, 0.32)",
      ["--demo-ink" as string]: "#f5efe7",
      ["--demo-muted" as string]: "rgba(231, 220, 207, 0.74)",
      ["--demo-accent" as string]: "#d6ba99",
      ["--demo-accent-soft" as string]: "rgba(214, 186, 153, 0.12)",
      ["--demo-spot-1" as string]: "rgba(214, 186, 153, 0.14)",
      ["--demo-spot-2" as string]: "rgba(255, 255, 255, 0.06)"
    },
    "mediterranean-canvas": {
      ["--demo-bg" as string]: "#f3ede4",
      ["--demo-bg-soft" as string]: "#ebe3d8",
      ["--demo-surface" as string]: "rgba(255, 251, 246, 0.82)",
      ["--demo-surface-soft" as string]: "rgba(255, 255, 255, 0.7)",
      ["--demo-line" as string]: "rgba(52, 42, 34, 0.09)",
      ["--demo-line-strong" as string]: "rgba(52, 42, 34, 0.16)",
      ["--demo-ink" as string]: "#181411",
      ["--demo-muted" as string]: "rgba(59, 50, 42, 0.72)",
      ["--demo-accent" as string]: "#a7674f",
      ["--demo-accent-soft" as string]: "rgba(167, 103, 79, 0.1)",
      ["--demo-spot-1" as string]: "rgba(255, 255, 255, 0.84)",
      ["--demo-spot-2" as string]: "rgba(151, 190, 159, 0.12)"
    },
    "mineral-spa": {
      ["--demo-bg" as string]: "#f5f2ee",
      ["--demo-bg-soft" as string]: "#ebe6df",
      ["--demo-surface" as string]: "rgba(255, 253, 250, 0.84)",
      ["--demo-surface-soft" as string]: "rgba(255, 255, 255, 0.74)",
      ["--demo-line" as string]: "rgba(45, 39, 32, 0.08)",
      ["--demo-line-strong" as string]: "rgba(45, 39, 32, 0.14)",
      ["--demo-ink" as string]: "#171412",
      ["--demo-muted" as string]: "rgba(60, 53, 46, 0.72)",
      ["--demo-accent" as string]: "#84776c",
      ["--demo-accent-soft" as string]: "rgba(132, 119, 108, 0.1)",
      ["--demo-spot-1" as string]: "rgba(255, 255, 255, 0.88)",
      ["--demo-spot-2" as string]: "rgba(132, 119, 108, 0.08)"
    },
    "sage-home": {
      ["--demo-bg" as string]: "#f2f0ea",
      ["--demo-bg-soft" as string]: "#e7e5dd",
      ["--demo-surface" as string]: "rgba(255, 252, 247, 0.82)",
      ["--demo-surface-soft" as string]: "rgba(255, 255, 255, 0.72)",
      ["--demo-line" as string]: "rgba(46, 48, 37, 0.1)",
      ["--demo-line-strong" as string]: "rgba(46, 48, 37, 0.16)",
      ["--demo-ink" as string]: "#171613",
      ["--demo-muted" as string]: "rgba(64, 63, 56, 0.72)",
      ["--demo-accent" as string]: "#6c7867",
      ["--demo-accent-soft" as string]: "rgba(108, 120, 103, 0.1)",
      ["--demo-spot-1" as string]: "rgba(255, 255, 255, 0.86)",
      ["--demo-spot-2" as string]: "rgba(108, 120, 103, 0.1)"
    },
    "midnight-blueprint": {
      ["--demo-bg" as string]: "#07101a",
      ["--demo-bg-soft" as string]: "#0c1723",
      ["--demo-surface" as string]: "rgba(9, 18, 29, 0.88)",
      ["--demo-surface-soft" as string]: "rgba(255, 255, 255, 0.04)",
      ["--demo-line" as string]: "rgba(101, 176, 213, 0.18)",
      ["--demo-line-strong" as string]: "rgba(101, 176, 213, 0.32)",
      ["--demo-ink" as string]: "#eef7ff",
      ["--demo-muted" as string]: "rgba(214, 230, 242, 0.72)",
      ["--demo-accent" as string]: "#65b0d5",
      ["--demo-accent-soft" as string]: "rgba(101, 176, 213, 0.14)",
      ["--demo-spot-1" as string]: "rgba(101, 176, 213, 0.18)",
      ["--demo-spot-2" as string]: "rgba(40, 97, 156, 0.16)"
    },
    "atelier-ivory": {
      ["--demo-bg" as string]: "#f4efe8",
      ["--demo-bg-soft" as string]: "#ebe5dc",
      ["--demo-surface" as string]: "rgba(255, 251, 246, 0.82)",
      ["--demo-surface-soft" as string]: "rgba(255, 255, 255, 0.72)",
      ["--demo-line" as string]: "rgba(36, 31, 27, 0.09)",
      ["--demo-line-strong" as string]: "rgba(36, 31, 27, 0.16)",
      ["--demo-ink" as string]: "#161310",
      ["--demo-muted" as string]: "rgba(57, 50, 43, 0.72)",
      ["--demo-accent" as string]: "#8d6e57",
      ["--demo-accent-soft" as string]: "rgba(141, 110, 87, 0.1)",
      ["--demo-spot-1" as string]: "rgba(255, 255, 255, 0.88)",
      ["--demo-spot-2" as string]: "rgba(141, 110, 87, 0.08)"
    },
    "signal-speed": {
      ["--demo-bg" as string]: "#f7f9fc",
      ["--demo-bg-soft" as string]: "#edf2f7",
      ["--demo-surface" as string]: "rgba(255, 255, 255, 0.88)",
      ["--demo-surface-soft" as string]: "rgba(255, 255, 255, 0.9)",
      ["--demo-line" as string]: "rgba(23, 32, 45, 0.1)",
      ["--demo-line-strong" as string]: "rgba(23, 32, 45, 0.18)",
      ["--demo-ink" as string]: "#101721",
      ["--demo-muted" as string]: "rgba(54, 66, 81, 0.72)",
      ["--demo-accent" as string]: "#2359d1",
      ["--demo-accent-soft" as string]: "rgba(35, 89, 209, 0.1)",
      ["--demo-spot-1" as string]: "rgba(35, 89, 209, 0.08)",
      ["--demo-spot-2" as string]: "rgba(255, 133, 65, 0.08)"
    },
    "graphite-grid": {
      ["--demo-bg" as string]: "#0d1116",
      ["--demo-bg-soft" as string]: "#131922",
      ["--demo-surface" as string]: "rgba(17, 23, 31, 0.88)",
      ["--demo-surface-soft" as string]: "rgba(255, 255, 255, 0.04)",
      ["--demo-line" as string]: "rgba(152, 173, 194, 0.16)",
      ["--demo-line-strong" as string]: "rgba(152, 173, 194, 0.28)",
      ["--demo-ink" as string]: "#edf4fb",
      ["--demo-muted" as string]: "rgba(214, 227, 238, 0.72)",
      ["--demo-accent" as string]: "#8fb5cc",
      ["--demo-accent-soft" as string]: "rgba(143, 181, 204, 0.12)",
      ["--demo-spot-1" as string]: "rgba(143, 181, 204, 0.14)",
      ["--demo-spot-2" as string]: "rgba(255, 255, 255, 0.04)"
    },
    "contrast-story": {
      ["--demo-bg" as string]: "#efe8e0",
      ["--demo-bg-soft" as string]: "#e4dacf",
      ["--demo-surface" as string]: "rgba(255, 251, 247, 0.82)",
      ["--demo-surface-soft" as string]: "rgba(255, 255, 255, 0.74)",
      ["--demo-line" as string]: "rgba(34, 28, 24, 0.1)",
      ["--demo-line-strong" as string]: "rgba(34, 28, 24, 0.16)",
      ["--demo-ink" as string]: "#15110e",
      ["--demo-muted" as string]: "rgba(63, 55, 48, 0.72)",
      ["--demo-accent" as string]: "#9d5f43",
      ["--demo-accent-soft" as string]: "rgba(157, 95, 67, 0.1)",
      ["--demo-spot-1" as string]: "rgba(255, 255, 255, 0.84)",
      ["--demo-spot-2" as string]: "rgba(157, 95, 67, 0.08)"
    },
    "copper-system": {
      ["--demo-bg" as string]: "#15110f",
      ["--demo-bg-soft" as string]: "#1d1917",
      ["--demo-surface" as string]: "rgba(27, 23, 20, 0.88)",
      ["--demo-surface-soft" as string]: "rgba(255, 255, 255, 0.04)",
      ["--demo-line" as string]: "rgba(189, 144, 108, 0.18)",
      ["--demo-line-strong" as string]: "rgba(189, 144, 108, 0.3)",
      ["--demo-ink" as string]: "#f5eee8",
      ["--demo-muted" as string]: "rgba(224, 213, 203, 0.72)",
      ["--demo-accent" as string]: "#bd906c",
      ["--demo-accent-soft" as string]: "rgba(189, 144, 108, 0.12)",
      ["--demo-spot-1" as string]: "rgba(189, 144, 108, 0.14)",
      ["--demo-spot-2" as string]: "rgba(255, 255, 255, 0.05)"
    }
  };

  return themeMap[themeKey];
}

function surfaceClasses(isLight: boolean) {
  return {
    shell: "text-[color:var(--demo-ink)]",
    surface: isLight ? "shadow-[0_28px_80px_rgba(22,16,12,0.08)]" : "shadow-[0_28px_90px_rgba(0,0,0,0.28)]",
    accentButton: isLight
      ? "bg-[color:var(--demo-ink)] text-white hover:bg-black"
      : "bg-[color:var(--demo-accent)] text-[#08101b] hover:brightness-105",
    secondaryButton: isLight
      ? "border border-[color:var(--demo-line-strong)] bg-white/90 text-[color:var(--demo-ink)] hover:bg-white"
      : "border border-[color:var(--demo-line)] bg-white/[0.04] text-[color:var(--demo-ink)] hover:bg-white/[0.07]"
  };
}

function DemoPanel({ children, className }: { children: ReactNode; className?: string }) {
  return (
    <div
      className={cn(
        "rounded-[28px] border border-[color:var(--demo-line)] bg-[color:var(--demo-surface)] backdrop-blur-2xl",
        className
      )}
    >
      {children}
    </div>
  );
}

function SectionFrame({
  id,
  eyebrow,
  title,
  body,
  children,
  wide = false,
  variant = "split"
}: {
  id?: string;
  eyebrow: string;
  title: string;
  body: string;
  children: ReactNode;
  wide?: boolean;
  variant?: "split" | "centered" | "band" | "editorial";
}) {
  if (variant === "centered") {
    return (
      <section className="mx-auto max-w-[1600px] px-4 sm:px-6 lg:px-8" id={id}>
        <div className="mx-auto max-w-[980px] text-center">
          <Reveal className="text-[11px] uppercase tracking-[0.32em] text-[color:var(--demo-accent)]" preset="metric">
            {eyebrow}
          </Reveal>
          <RevealText
            as="h2"
            className="mx-auto mt-5 max-w-[14ch] text-safe font-display text-[clamp(2.3rem,4vw,4.4rem)] leading-[0.9] tracking-[-0.055em]"
          >
            {title}
          </RevealText>
          <Reveal as="p" className="mx-auto mt-5 max-w-[52rem] text-sm leading-8 text-[color:var(--demo-muted)]" preset="text">
            {body}
          </Reveal>
        </div>
        <div className="mt-8">{children}</div>
      </section>
    );
  }

  if (variant === "band") {
    return (
      <section className="mx-auto max-w-[1600px] px-4 sm:px-6 lg:px-8" id={id}>
        <div className="rounded-[34px] border border-[color:var(--demo-line)] bg-[color:var(--demo-surface-soft)] px-5 py-8 sm:px-7 lg:px-8">
          <div className="grid gap-6 xl:grid-cols-[0.72fr_1.28fr] xl:items-end">
            <div>
              <Reveal className="text-[11px] uppercase tracking-[0.32em] text-[color:var(--demo-accent)]" preset="metric">
                {eyebrow}
              </Reveal>
              <RevealText
                as="h2"
                className="mt-5 max-w-[13ch] text-safe font-display text-[clamp(2.2rem,3.6vw,4rem)] leading-[0.92] tracking-[-0.055em]"
              >
                {title}
              </RevealText>
            </div>
            <Reveal as="p" className="max-w-[46rem] text-sm leading-8 text-[color:var(--demo-muted)]" preset="text">
              {body}
            </Reveal>
          </div>
          <div className="mt-8">{children}</div>
        </div>
      </section>
    );
  }

  if (variant === "editorial") {
    return (
      <section className="mx-auto max-w-[1600px] px-4 sm:px-6 lg:px-8" id={id}>
        <div className="grid gap-6 border-t border-[color:var(--demo-line)] pt-8 lg:grid-cols-[0.56fr_1.44fr] lg:gap-10">
          <div>
            <Reveal className="text-[11px] uppercase tracking-[0.32em] text-[color:var(--demo-accent)]" preset="metric">
              {eyebrow}
            </Reveal>
          </div>
          <div>
            <RevealText
              as="h2"
              className="max-w-[16ch] text-safe font-display text-[clamp(2.3rem,4vw,4.4rem)] leading-[0.9] tracking-[-0.055em]"
            >
              {title}
            </RevealText>
            <Reveal as="p" className="mt-5 max-w-[52rem] text-sm leading-8 text-[color:var(--demo-muted)]" preset="text">
              {body}
            </Reveal>
          </div>
        </div>
        <div className="mt-8">{children}</div>
      </section>
    );
  }

  return (
    <section className="mx-auto max-w-[1600px] px-4 sm:px-6 lg:px-8" id={id}>
      <div className={cn("grid gap-8 xl:gap-10", wide ? "xl:grid-cols-1" : "xl:grid-cols-[0.82fr_1.18fr]")}>
        <div className={cn(!wide && "xl:sticky xl:top-28 xl:h-fit")}>
          <Reveal className="text-[11px] uppercase tracking-[0.32em] text-[color:var(--demo-accent)]" preset="metric">
            {eyebrow}
          </Reveal>
          <RevealText
            as="h2"
            className="mt-5 max-w-[13ch] text-safe font-display text-[clamp(2.3rem,4vw,4.4rem)] leading-[0.9] tracking-[-0.055em]"
          >
            {title}
          </RevealText>
          <Reveal as="p" className="mt-5 max-w-[42rem] text-sm leading-8 text-[color:var(--demo-muted)]" preset="text">
            {body}
          </Reveal>
        </div>
        <div>{children}</div>
      </div>
    </section>
  );
}

function HeroFrames({
  demo,
  t
}: {
  demo: ReformShowcaseDemoDefinition;
  t: TranslateFn;
}) {
  if (demo.family === "architectural-editorial" || demo.family === "interior-premium") {
    return (
      <div className="grid gap-4">
        <DemoPanel className="overflow-hidden p-3">
          <div className="grid gap-3 lg:grid-cols-[1.1fr_0.9fr]">
            <div className="relative aspect-[4/4.6] overflow-hidden rounded-[26px]">
              <Image alt={demo.pageMeta.businessName} className="object-cover" fill priority sizes="(min-width: 1280px) 34vw, 100vw" src={demo.pageMeta.heroImage} />
              <div className="absolute inset-0 bg-[linear-gradient(180deg,rgba(8,8,8,0.04),rgba(8,8,8,0.56)_100%)]" />
            </div>
            <div className="grid gap-3">
              {demo.hero.frames.map((frame) => (
                <div className="relative overflow-hidden rounded-[24px] border border-[color:var(--demo-line)]" key={frame.title}>
                  <div className="relative aspect-[4/3]">
                    <Image alt={frame.title} className="object-cover" fill sizes="(min-width: 1280px) 20vw, 100vw" src={frame.image} />
                    <div className="absolute inset-0 bg-[linear-gradient(180deg,rgba(10,10,10,0.02),rgba(10,10,10,0.62)_100%)]" />
                    <div className="absolute inset-x-0 bottom-0 p-4">
                      <p className="text-[10px] uppercase tracking-[0.26em] text-[color:var(--demo-accent)]">{frame.subtitle}</p>
                      <p className="mt-2 text-base leading-6 text-white/86">{frame.title}</p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </DemoPanel>
        <div className="grid gap-4 md:grid-cols-3">
          {demo.hero.sideNotes.map((note) => (
            <DemoPanel className="p-5" key={note}>
              <p className="text-sm leading-7 text-[color:var(--demo-muted)]">{note}</p>
            </DemoPanel>
          ))}
        </div>
      </div>
    );
  }

  if (demo.family === "rapid-capture" || demo.family === "bath-functional" || demo.family === "family-trust") {
    return (
      <div className="grid gap-4">
        <DemoPanel className="overflow-hidden p-3">
          <div className="grid gap-3 lg:grid-cols-[0.96fr_1.04fr]">
            <div className="grid gap-3">
              {demo.hero.sideNotes.map((note, index) => (
                <div className="rounded-[22px] border border-[color:var(--demo-line)] bg-[color:var(--demo-surface-soft)] px-5 py-5" key={note}>
                  <p className="text-[10px] uppercase tracking-[0.26em] text-[color:var(--demo-accent)]">{`0${index + 1}`}</p>
                  <p className="mt-3 text-sm leading-7 text-[color:var(--demo-muted)]">{note}</p>
                </div>
              ))}
            </div>
            <div className="relative aspect-[4/3.65] overflow-hidden rounded-[26px]">
              <Image alt={demo.pageMeta.businessName} className="object-cover" fill priority sizes="(min-width: 1280px) 30vw, 100vw" src={demo.pageMeta.heroImage} />
              <div className="absolute inset-0 bg-[linear-gradient(180deg,rgba(8,8,8,0.04),rgba(8,8,8,0.56)_100%)]" />
              <div className="absolute inset-x-0 bottom-0 p-5">
                <p className="text-[10px] uppercase tracking-[0.28em] text-[color:var(--demo-accent)]">{demo.pageMeta.sector}</p>
                <p className="mt-3 text-sm leading-7 text-white/84">{demo.pageMeta.tagline}</p>
              </div>
            </div>
          </div>
        </DemoPanel>
        <DemoPanel className="p-6 sm:p-7">
          <div className="grid gap-4 sm:grid-cols-2">
            <div>
              <p className="text-[10px] uppercase tracking-[0.28em] text-[color:var(--demo-accent)]">{t("Contacto inmediato")}</p>
              <p className="mt-4 font-display text-[2rem] leading-[0.95] tracking-[-0.04em]">{demo.brand.phoneDisplay}</p>
              <p className="mt-3 text-sm leading-7 text-[color:var(--demo-muted)]">{demo.brand.responseTime}</p>
            </div>
            <div className="grid gap-3">
              {demo.hero.trustPills.slice(0, 2).map((pill) => (
                <div className="rounded-[20px] border border-[color:var(--demo-line)] px-4 py-4" key={pill}>
                  <p className="text-sm leading-7">{pill}</p>
                </div>
              ))}
            </div>
          </div>
        </DemoPanel>
      </div>
    );
  }

  return (
    <div className="grid gap-4">
      <DemoPanel className="overflow-hidden p-3">
        <div className="grid gap-3 lg:grid-cols-[1.04fr_0.96fr]">
          <div className="relative aspect-[4/3.9] overflow-hidden rounded-[26px]">
            <Image alt={demo.pageMeta.businessName} className="object-cover" fill priority sizes="(min-width: 1280px) 30vw, 100vw" src={demo.pageMeta.heroImage} />
            <div className="absolute inset-0 bg-[linear-gradient(180deg,rgba(8,8,8,0.04),rgba(8,8,8,0.58)_100%)]" />
          </div>
          <div className="grid gap-3">
            {demo.hero.frames.map((frame) => (
              <div className="rounded-[22px] border border-[color:var(--demo-line)] px-5 py-5" key={frame.title}>
                <p className="text-[10px] uppercase tracking-[0.26em] text-[color:var(--demo-accent)]">{frame.subtitle}</p>
                <h3 className="mt-3 font-display text-[1.9rem] leading-[0.95] tracking-[-0.04em]">{frame.title}</h3>
              </div>
            ))}
          </div>
        </div>
      </DemoPanel>
      <div className="grid gap-4 sm:grid-cols-3">
        {demo.hero.sideNotes.map((note) => (
          <DemoPanel className="p-5" key={note}>
            <p className="text-sm leading-7 text-[color:var(--demo-muted)]">{note}</p>
          </DemoPanel>
        ))}
      </div>
    </div>
  );
}

function renderHeroSection(
  demo: ReformShowcaseDemoDefinition,
  chrome: ReturnType<typeof surfaceClasses>,
  t: TranslateFn
) {
  const sharedHeader = (
    <>
      <Reveal className="text-[11px] uppercase tracking-[0.34em] text-[color:var(--demo-accent)]" preset="metric">
        {demo.hero.eyebrow}
      </Reveal>
      <RevealText
        as="h1"
        className="mt-6 max-w-[11ch] text-safe font-display text-[clamp(3.1rem,7vw,6.9rem)] leading-[0.84] tracking-[-0.065em]"
      >
        {demo.hero.title}
      </RevealText>
      <Reveal as="p" className="mt-6 max-w-[48rem] text-lg leading-8 text-[color:var(--demo-ink)]/88" preset="text">
        {demo.hero.description}
      </Reveal>
      <RevealCta className="mt-7 flex flex-wrap gap-3" delay={0.06}>
        <Button className={cn("px-7", chrome.accentButton)} href={demo.quoteHref}>
          {demo.pageMeta.primaryCta}
        </Button>
        <a
          className={cn("inline-flex min-h-12 items-center justify-center rounded-full px-6 text-sm font-medium transition", chrome.secondaryButton)}
          href={demo.brand.phone}
        >
          {demo.pageMeta.secondaryCta}
        </a>
        <a
          className="inline-flex min-h-12 items-center justify-center rounded-full border border-[color:var(--demo-line)] bg-[color:var(--demo-surface-soft)] px-6 text-sm font-medium text-[color:var(--demo-ink)] transition hover:border-[color:var(--demo-line-strong)] hover:-translate-y-0.5"
          href={demo.brand.whatsapp}
          rel="noreferrer"
          target="_blank"
        >
          {t("WhatsApp")}
        </a>
      </RevealCta>
    </>
  );

  if (demo.family === "architectural-editorial") {
    return (
      <section className="relative mx-auto max-w-[1600px] px-4 pb-16 sm:px-6 lg:px-8 lg:pb-24">
        <div className="grid gap-10 xl:grid-cols-[0.74fr_1.26fr] xl:items-end">
          <div>
            {sharedHeader}
            <Reveal className="mt-7 grid gap-3" preset="card" delay={0.12}>
              {demo.hero.sideNotes.map((note) => (
                <div className="border-l border-[color:var(--demo-line-strong)] pl-5" key={note}>
                  <p className="text-sm leading-8 text-[color:var(--demo-muted)]">{note}</p>
                </div>
              ))}
            </Reveal>
          </div>
          <Reveal preset="card" delay={0.08}>
            <div className="grid gap-4 xl:grid-cols-[1.08fr_0.92fr]">
              <div className="relative aspect-[4/4.8] overflow-hidden rounded-[34px] border border-[color:var(--demo-line)]">
                <Image alt={demo.pageMeta.businessName} className="object-cover" fill priority sizes="(min-width: 1280px) 40vw, 100vw" src={demo.pageMeta.heroImage} />
                <div className="absolute inset-0 bg-[linear-gradient(180deg,rgba(8,8,8,0.02),rgba(8,8,8,0.52)_100%)]" />
              </div>
              <div className="grid gap-4">
                {demo.hero.frames.map((frame) => (
                  <div className="relative overflow-hidden rounded-[28px] border border-[color:var(--demo-line)]" key={frame.title}>
                    <div className="relative aspect-[4/3.2]">
                      <Image alt={frame.title} className="object-cover" fill sizes="(min-width: 1280px) 18vw, 100vw" src={frame.image} />
                      <div className="absolute inset-0 bg-[linear-gradient(180deg,rgba(8,8,8,0.03),rgba(8,8,8,0.62)_100%)]" />
                      <div className="absolute inset-x-0 bottom-0 p-5">
                        <p className="text-[10px] uppercase tracking-[0.28em] text-[color:var(--demo-accent)]">{frame.subtitle}</p>
                        <p className="mt-2 text-white/88">{frame.title}</p>
                      </div>
                    </div>
                  </div>
                ))}
                <div className="grid gap-3 sm:grid-cols-3">
                  {demo.hero.metrics.map((metric) => (
                    <DemoPanel className={cn("px-5 py-5", chrome.surface)} key={metric.label}>
                      <p className="font-display text-[2rem] leading-none tracking-[-0.04em]">{metric.value}</p>
                      <p className="mt-3 text-sm leading-7 text-[color:var(--demo-muted)]">{metric.label}</p>
                    </DemoPanel>
                  ))}
                </div>
              </div>
            </div>
          </Reveal>
        </div>
      </section>
    );
  }

  if (demo.family === "kitchen-lifestyle" || demo.family === "interior-premium") {
    return (
      <section className="relative mx-auto max-w-[1600px] px-4 pb-16 sm:px-6 lg:px-8 lg:pb-24">
        <div className="grid gap-8 xl:grid-cols-[0.82fr_1.18fr] xl:items-center">
          <div>{sharedHeader}</div>
          <Reveal preset="card" delay={0.08}>
            <div className="grid gap-4 md:grid-cols-2">
              <div className="relative aspect-[4/5.2] overflow-hidden rounded-[34px] border border-[color:var(--demo-line)] md:row-span-2">
                <Image alt={demo.pageMeta.businessName} className="object-cover" fill priority sizes="(min-width: 1280px) 30vw, 100vw" src={demo.pageMeta.heroImage} />
                <div className="absolute inset-0 bg-[linear-gradient(180deg,rgba(8,8,8,0.02),rgba(8,8,8,0.44)_100%)]" />
              </div>
              {demo.hero.frames.map((frame) => (
                <div className="relative overflow-hidden rounded-[28px] border border-[color:var(--demo-line)]" key={frame.title}>
                  <div className="relative aspect-[4/3.2]">
                    <Image alt={frame.title} className="object-cover" fill sizes="(min-width: 1280px) 16vw, 100vw" src={frame.image} />
                    <div className="absolute inset-0 bg-[linear-gradient(180deg,rgba(8,8,8,0.03),rgba(8,8,8,0.58)_100%)]" />
                    <div className="absolute inset-x-0 bottom-0 p-5">
                      <p className="text-[10px] uppercase tracking-[0.28em] text-[color:var(--demo-accent)]">{frame.subtitle}</p>
                      <p className="mt-2 text-white/88">{frame.title}</p>
                    </div>
                  </div>
                </div>
              ))}
              <div className="md:col-span-2">
                <DemoPanel className={cn("p-6", chrome.surface)}>
                  <div className="grid gap-4 sm:grid-cols-3">
                    {demo.hero.metrics.map((metric) => (
                      <div key={metric.label}>
                        <p className="font-display text-[1.95rem] leading-none tracking-[-0.04em]">{metric.value}</p>
                        <p className="mt-3 text-sm leading-7 text-[color:var(--demo-muted)]">{metric.label}</p>
                      </div>
                    ))}
                  </div>
                </DemoPanel>
              </div>
            </div>
          </Reveal>
        </div>
      </section>
    );
  }

  if (demo.family === "bath-functional" || demo.family === "rapid-capture") {
    return (
      <section className="relative mx-auto max-w-[1400px] px-4 pb-16 sm:px-6 lg:px-8 lg:pb-24">
        <div className="grid gap-5">
          <DemoPanel className={cn("p-6 sm:p-8", chrome.surface)}>
            <div className="grid gap-8 xl:grid-cols-[0.88fr_1.12fr] xl:items-center">
              <div>{sharedHeader}</div>
              <div className="grid gap-4 lg:grid-cols-[0.94fr_1.06fr]">
                <div className="grid gap-4">
                  {demo.hero.sideNotes.map((note, index) => (
                    <div className="rounded-[22px] border border-[color:var(--demo-line)] bg-[color:var(--demo-surface-soft)] px-5 py-5" key={note}>
                      <p className="text-[10px] uppercase tracking-[0.26em] text-[color:var(--demo-accent)]">{`0${index + 1}`}</p>
                      <p className="mt-3 text-sm leading-7 text-[color:var(--demo-muted)]">{note}</p>
                    </div>
                  ))}
                </div>
                <div className="relative aspect-[4/3.8] overflow-hidden rounded-[30px] border border-[color:var(--demo-line)]">
                  <Image alt={demo.pageMeta.businessName} className="object-cover" fill priority sizes="(min-width: 1280px) 28vw, 100vw" src={demo.pageMeta.heroImage} />
                  <div className="absolute inset-0 bg-[linear-gradient(180deg,rgba(8,8,8,0.03),rgba(8,8,8,0.56)_100%)]" />
                </div>
              </div>
            </div>
          </DemoPanel>
          <div className="grid gap-4 sm:grid-cols-3">
            {demo.hero.metrics.map((metric) => (
              <DemoPanel className={cn("px-5 py-5", chrome.surface)} key={metric.label}>
                <p className="font-display text-[2rem] leading-none tracking-[-0.04em]">{metric.value}</p>
                <p className="mt-3 text-sm leading-7 text-[color:var(--demo-muted)]">{metric.label}</p>
              </DemoPanel>
            ))}
          </div>
        </div>
      </section>
    );
  }

  if (demo.family === "family-trust") {
    return (
      <section className="relative mx-auto max-w-[1500px] px-4 pb-16 sm:px-6 lg:px-8 lg:pb-24">
        <div className="grid gap-5 xl:grid-cols-[1.04fr_0.96fr] xl:items-center">
          <DemoPanel className={cn("p-6 sm:p-8", chrome.surface)}>
            {sharedHeader}
            <Reveal className="mt-7 grid gap-3 sm:grid-cols-3" preset="card" delay={0.12}>
              {demo.hero.metrics.map((metric) => (
                <div className="rounded-[20px] border border-[color:var(--demo-line)] bg-[color:var(--demo-surface-soft)] px-4 py-4" key={metric.label}>
                  <p className="font-display text-[1.95rem] leading-none tracking-[-0.04em]">{metric.value}</p>
                  <p className="mt-3 text-sm leading-7 text-[color:var(--demo-muted)]">{metric.label}</p>
                </div>
              ))}
            </Reveal>
          </DemoPanel>
          <div className="grid gap-4">
            <div className="relative aspect-[4/3.7] overflow-hidden rounded-[34px] border border-[color:var(--demo-line)]">
              <Image alt={demo.pageMeta.businessName} className="object-cover" fill priority sizes="(min-width: 1280px) 30vw, 100vw" src={demo.pageMeta.heroImage} />
              <div className="absolute inset-0 bg-[linear-gradient(180deg,rgba(8,8,8,0.03),rgba(8,8,8,0.56)_100%)]" />
            </div>
            <DemoPanel className={cn("p-6", chrome.surface)}>
              <div className="grid gap-3 sm:grid-cols-2">
                {demo.hero.sideNotes.map((note) => (
                  <p className="text-sm leading-7 text-[color:var(--demo-muted)]" key={note}>
                    {note}
                  </p>
                ))}
              </div>
            </DemoPanel>
          </div>
        </div>
      </section>
    );
  }

  if (demo.family === "before-after") {
    return (
      <section className="relative mx-auto max-w-[1600px] px-4 pb-16 sm:px-6 lg:px-8 lg:pb-24">
        <div className="grid gap-8 xl:grid-cols-[0.78fr_1.22fr] xl:items-center">
          <div>{sharedHeader}</div>
          <Reveal preset="card" delay={0.08}>
            <DemoPanel className="overflow-hidden p-3">
              <div className="grid gap-3 lg:grid-cols-[1.02fr_0.98fr]">
                <div className="relative aspect-[4/4.1] overflow-hidden rounded-[28px] border border-[color:var(--demo-line)]">
                  <Image alt={demo.pageMeta.businessName} className="object-cover" fill priority sizes="(min-width: 1280px) 28vw, 100vw" src={demo.pageMeta.heroImage} />
                  <div className="absolute inset-0 bg-[linear-gradient(90deg,rgba(18,12,9,0.08),rgba(18,12,9,0.54))]" />
                  <div className="absolute left-5 top-5 rounded-full border border-white/20 bg-black/25 px-4 py-2 text-[10px] uppercase tracking-[0.24em] text-white/84">
                    {t("Después")}
                  </div>
                </div>
                <div className="grid gap-3">
                  {demo.hero.frames.map((frame, index) => (
                    <div className="rounded-[24px] border border-[color:var(--demo-line)] px-5 py-5" key={frame.title}>
                      <p className="text-[10px] uppercase tracking-[0.28em] text-[color:var(--demo-accent)]">
                        {index === 0 ? t("Antes") : t("Resultado")}
                      </p>
                      <h3 className="mt-3 font-display text-[1.9rem] leading-[0.95] tracking-[-0.04em]">{frame.title}</h3>
                      <p className="mt-3 text-sm leading-7 text-[color:var(--demo-muted)]">{frame.subtitle}</p>
                    </div>
                  ))}
                  <div className="grid gap-3 sm:grid-cols-3">
                    {demo.hero.metrics.map((metric) => (
                      <DemoPanel className={cn("px-4 py-4", chrome.surface)} key={metric.label}>
                        <p className="font-display text-[1.8rem] leading-none tracking-[-0.04em]">{metric.value}</p>
                        <p className="mt-2 text-sm leading-7 text-[color:var(--demo-muted)]">{metric.label}</p>
                      </DemoPanel>
                    ))}
                  </div>
                </div>
              </div>
            </DemoPanel>
          </Reveal>
        </div>
      </section>
    );
  }

  if (
    demo.family === "corporate-technical" ||
    demo.family === "commercial-b2b" ||
    demo.family === "hybrid-installations"
  ) {
    return (
      <section className="relative mx-auto max-w-[1600px] px-4 pb-16 sm:px-6 lg:px-8 lg:pb-24">
        <div className="grid gap-5">
          <DemoPanel className={cn("overflow-hidden p-4 sm:p-5", chrome.surface)}>
            <div className="grid gap-5 xl:grid-cols-[1.02fr_0.98fr] xl:items-center">
              <div>
                {sharedHeader}
                <Reveal className="mt-7 grid gap-3 sm:grid-cols-3" preset="card" delay={0.12}>
                  {demo.hero.metrics.map((metric) => (
                    <div className="rounded-[20px] border border-[color:var(--demo-line)] bg-[color:var(--demo-surface-soft)] px-4 py-4" key={metric.label}>
                      <p className="font-display text-[1.95rem] leading-none tracking-[-0.04em]">{metric.value}</p>
                      <p className="mt-3 text-sm leading-7 text-[color:var(--demo-muted)]">{metric.label}</p>
                    </div>
                  ))}
                </Reveal>
              </div>
              <div className="grid gap-4 lg:grid-cols-[1.08fr_0.92fr]">
                <div className="relative aspect-[4/3.9] overflow-hidden rounded-[32px] border border-[color:var(--demo-line)]">
                  <Image alt={demo.pageMeta.businessName} className="object-cover" fill priority sizes="(min-width: 1280px) 30vw, 100vw" src={demo.pageMeta.heroImage} />
                  <div className="absolute inset-0 bg-[linear-gradient(180deg,rgba(8,8,8,0.03),rgba(8,8,8,0.58)_100%)]" />
                </div>
                <div className="grid gap-3">
                  {demo.hero.frames.map((frame) => (
                    <div className="rounded-[24px] border border-[color:var(--demo-line)] px-5 py-5" key={frame.title}>
                      <p className="text-[10px] uppercase tracking-[0.28em] text-[color:var(--demo-accent)]">{frame.subtitle}</p>
                      <h3 className="mt-3 font-display text-[1.85rem] leading-[0.95] tracking-[-0.04em]">{frame.title}</h3>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </DemoPanel>
          <div className="grid gap-4 lg:grid-cols-3">
            {demo.hero.sideNotes.map((note) => (
              <DemoPanel className={cn("p-5", chrome.surface)} key={note}>
                <p className="text-sm leading-7 text-[color:var(--demo-muted)]">{note}</p>
              </DemoPanel>
            ))}
          </div>
        </div>
      </section>
    );
  }

  return (
    <section className="relative mx-auto max-w-[1600px] px-4 pb-16 sm:px-6 lg:px-8 lg:pb-24">
      <div className="grid gap-8 xl:grid-cols-[0.9fr_1.1fr] xl:items-end xl:gap-10">
        <div>
          {sharedHeader}
          <Reveal className="mt-7 flex flex-wrap gap-2.5" preset="card" delay={0.1}>
            {demo.hero.trustPills.map((badge) => (
              <span
                className="rounded-full border border-[color:var(--demo-line)] bg-[color:var(--demo-surface-soft)] px-4 py-2 text-[11px] uppercase tracking-[0.22em] text-[color:var(--demo-ink)]/74 backdrop-blur-xl"
                key={badge}
              >
                {badge}
              </span>
            ))}
          </Reveal>
          <Reveal className="mt-8 grid gap-3 sm:grid-cols-3" preset="card" delay={0.14}>
            {demo.hero.metrics.map((metric) => (
              <DemoPanel className={cn("px-5 py-6", chrome.surface)} key={metric.label}>
                <p className="font-display text-[2.1rem] leading-none tracking-[-0.04em]">{metric.value}</p>
                <p className="mt-3 text-sm leading-7 text-[color:var(--demo-muted)]">{metric.label}</p>
              </DemoPanel>
            ))}
          </Reveal>
        </div>
        <Reveal preset="card" delay={0.08}>
          <HeroFrames demo={demo} t={t} />
        </Reveal>
      </div>
    </section>
  );
}

function renderStrategySection(demo: ReformShowcaseDemoDefinition, chrome: ReturnType<typeof surfaceClasses>) {
  void demo;
  void chrome;
  return null;
}

function renderManifestoSection(demo: ReformShowcaseDemoDefinition, chrome: ReturnType<typeof surfaceClasses>) {
  if (!demo.manifesto) {
    return null;
  }

  return (
    <SectionFrame
      body={demo.manifesto.paragraphs[0] ?? ""}
      eyebrow={demo.manifesto.eyebrow}
      title={demo.manifesto.heading}
      variant={demo.family === "architectural-editorial" ? "editorial" : "centered"}
    >
      <div className="grid gap-4 xl:grid-cols-[1.1fr_0.9fr]">
        <Reveal preset="card">
          <DemoPanel className={cn("p-7", chrome.surface)}>
            <div className="grid gap-5">
              {demo.manifesto.paragraphs.map((paragraph) => (
                <p className="text-base leading-8 text-[color:var(--demo-muted)]" key={paragraph}>
                  {paragraph}
                </p>
              ))}
            </div>
          </DemoPanel>
        </Reveal>
        <Reveal delay={0.05} preset="card">
          <DemoPanel className={cn("p-7", chrome.surface)}>
            <div className="grid gap-3">
              {demo.manifesto.points.map((point) => (
                <div className="flex items-start gap-3 rounded-[20px] border border-[color:var(--demo-line)] px-4 py-4" key={point}>
                  <ArrowRight className="mt-0.5 h-4 w-4 text-[color:var(--demo-accent)]" />
                  <p className="text-sm leading-7 text-[color:var(--demo-muted)]">{point}</p>
                </div>
              ))}
            </div>
          </DemoPanel>
        </Reveal>
      </div>
    </SectionFrame>
  );
}

function renderTrustSection(demo: ReformShowcaseDemoDefinition, chrome: ReturnType<typeof surfaceClasses>) {
  const layout =
    demo.family === "rapid-capture" ||
    demo.family === "corporate-technical" ||
    demo.family === "commercial-b2b" ||
    demo.family === "hybrid-installations"
      ? "band"
      : demo.family === "family-trust" || demo.family === "kitchen-lifestyle" || demo.family === "interior-premium"
        ? "centered"
        : "split";

  return (
    <SectionFrame body={demo.trust.body} eyebrow={demo.trust.eyebrow} id="confianza" title={demo.trust.heading} variant={layout}>
      <div className="grid gap-4">
        <div className="grid gap-4 lg:grid-cols-3">
          {demo.trust.stats.map((item, index) => (
            <Reveal delay={index * 0.04} key={item.label} preset="card">
              <DemoPanel className={cn("p-6", chrome.surface)}>
                <p className="font-display text-[2.45rem] leading-none tracking-[-0.05em]">{item.value}</p>
                <p className="mt-3 text-base leading-7">{item.label}</p>
                {item.detail ? <p className="mt-3 text-sm leading-7 text-[color:var(--demo-muted)]">{item.detail}</p> : null}
              </DemoPanel>
            </Reveal>
          ))}
        </div>
        <div className="grid gap-4 xl:grid-cols-[1.05fr_0.95fr]">
          <Reveal delay={0.06} preset="card">
            <DemoPanel className={cn("p-6 sm:p-7", chrome.surface)}>
              <div className="grid gap-3 sm:grid-cols-2">
                {demo.trust.proofs.map((item) => (
                  <div className="flex items-start gap-3 rounded-[20px] border border-[color:var(--demo-line)] bg-[color:var(--demo-surface-soft)] px-4 py-4" key={item}>
                    <Check className="mt-0.5 h-4 w-4 shrink-0 text-[color:var(--demo-accent)]" />
                    <p className="text-sm leading-7 text-[color:var(--demo-muted)]">{item}</p>
                  </div>
                ))}
              </div>
            </DemoPanel>
          </Reveal>
          {demo.trust.featuredQuote ? (
            <Reveal delay={0.1} preset="card">
              <DemoPanel className={cn("p-6 sm:p-7", chrome.surface)}>
                <p className="font-display text-[2.1rem] leading-none tracking-[-0.03em]">“</p>
                <p className="mt-3 text-base leading-8 text-[color:var(--demo-ink)]/92">{demo.trust.featuredQuote.quote}</p>
                <div className="mt-5 border-t border-[color:var(--demo-line)] pt-4">
                  <p className="text-sm font-medium">{demo.trust.featuredQuote.author}</p>
                  <p className="mt-1 text-sm text-[color:var(--demo-muted)]">{demo.trust.featuredQuote.role}</p>
                </div>
              </DemoPanel>
            </Reveal>
          ) : null}
        </div>
      </div>
    </SectionFrame>
  );
}

function renderServicesSection(demo: ReformShowcaseDemoDefinition, chrome: ReturnType<typeof surfaceClasses>) {
  const isMatrix = demo.family === "hybrid-installations" || demo.family === "commercial-b2b" || demo.family === "rapid-capture";
  const layout =
    demo.family === "rapid-capture" || demo.family === "hybrid-installations" || demo.family === "commercial-b2b"
      ? "band"
      : demo.family === "kitchen-lifestyle" || demo.family === "family-trust" || demo.family === "before-after"
        ? "centered"
        : demo.family === "architectural-editorial" || demo.family === "interior-premium"
          ? "editorial"
          : "split";

  return (
    <SectionFrame body={demo.services.body} eyebrow={demo.services.eyebrow} id="servicios" title={demo.services.heading} variant={layout}>
      <div className={cn("grid gap-4", isMatrix ? "lg:grid-cols-1" : "lg:grid-cols-3")}>
        {demo.services.items.map((service, index) => (
          <Reveal delay={index * 0.05} key={service.title} preset="card">
            <motion.div transition={{ duration: 0.28, ease: premiumEase }} whileHover={{ y: -6 }}>
              <DemoPanel className={cn("h-full p-6 sm:p-7", chrome.surface)}>
                <div className={cn("grid gap-5", isMatrix && "lg:grid-cols-[0.9fr_1.1fr] lg:items-start")}>
                  <div>
                    <p className="text-[10px] uppercase tracking-[0.28em] text-[color:var(--demo-accent)]">{`0${index + 1}`}</p>
                    <h3 className="mt-5 font-display text-[2rem] leading-[0.95] tracking-[-0.045em]">{service.title}</h3>
                    <p className="mt-4 text-sm leading-8 text-[color:var(--demo-muted)]">{service.body}</p>
                  </div>
                  <div className="flex flex-wrap gap-2">
                    {service.bullets.map((bullet) => (
                      <span
                        className="rounded-full border border-[color:var(--demo-line)] bg-[color:var(--demo-surface-soft)] px-3 py-1.5 text-[11px] uppercase tracking-[0.22em] text-[color:var(--demo-ink)]/74"
                        key={bullet}
                      >
                        {bullet}
                      </span>
                    ))}
                  </div>
                </div>
              </DemoPanel>
            </motion.div>
          </Reveal>
        ))}
      </div>
    </SectionFrame>
  );
}

function renderProjectsSection(demo: ReformShowcaseDemoDefinition, chrome: ReturnType<typeof surfaceClasses>) {
  const editorial = demo.family === "architectural-editorial" || demo.family === "interior-premium";
  const horizontal = demo.family === "commercial-b2b" || demo.family === "corporate-technical";
  const compact = demo.family === "bath-functional" || demo.family === "rapid-capture";

  return (
    <SectionFrame
      body={demo.projects.body}
      eyebrow={demo.projects.eyebrow}
      id="proyectos"
      title={demo.projects.heading}
      variant={editorial ? "editorial" : compact ? "band" : "centered"}
      wide={editorial || horizontal}
    >
      <div
        className={cn(
          "grid gap-4",
          editorial ? "xl:grid-cols-[0.84fr_1.16fr]" : horizontal ? "xl:grid-cols-1" : compact ? "xl:grid-cols-2" : "xl:grid-cols-3"
        )}
      >
        {demo.projects.items.map((project, index) => (
          <Reveal delay={index * 0.05} key={project.title} preset="card">
            <motion.div transition={{ duration: 0.28, ease: premiumEase }} whileHover={{ y: -6 }}>
              <DemoPanel className={cn("h-full overflow-hidden p-3", chrome.surface)}>
                <div
                  className={cn(
                    "grid gap-4",
                    horizontal
                      ? "lg:grid-cols-[0.78fr_1.22fr]"
                      : editorial && index === 0
                        ? "lg:grid-cols-[1.05fr_0.95fr]"
                        : compact && index === 0
                          ? "lg:grid-cols-[1.02fr_0.98fr]"
                          : ""
                  )}
                >
                  <div className="relative aspect-[4/3.4] overflow-hidden rounded-[24px]">
                    <Image alt={project.title} className="object-cover transition duration-700 hover:scale-[1.04]" fill sizes="(min-width: 1280px) 24vw, 100vw" src={project.image} />
                    <div className="absolute inset-0 bg-[linear-gradient(180deg,rgba(10,10,10,0.02),rgba(10,10,10,0.62)_100%)]" />
                    <div className="absolute inset-x-0 bottom-0 p-5">
                      <p className="text-[10px] uppercase tracking-[0.28em] text-[color:var(--demo-accent)]">{project.location}</p>
                      <h3 className="mt-3 font-display text-[2rem] leading-[0.95] tracking-[-0.045em] text-white">{project.title}</h3>
                    </div>
                  </div>
                  <div className="px-2 pb-2 pt-5">
                    <p className="text-[10px] uppercase tracking-[0.26em] text-[color:var(--demo-accent)]">{project.type}</p>
                    <p className="mt-3 text-sm leading-8 text-[color:var(--demo-muted)]">{project.summary}</p>
                    <div className="mt-4 rounded-[20px] border border-[color:var(--demo-line)] bg-[color:var(--demo-surface-soft)] px-4 py-4">
                      <p className="text-sm leading-7">{project.result}</p>
                    </div>
                  </div>
                </div>
              </DemoPanel>
            </motion.div>
          </Reveal>
        ))}
      </div>
    </SectionFrame>
  );
}

function renderBeforeAfterSection(
  demo: ReformShowcaseDemoDefinition,
  chrome: ReturnType<typeof surfaceClasses>,
  t: TranslateFn
) {
  if (!demo.beforeAfter) {
    return null;
  }

  return (
    <SectionFrame body={demo.beforeAfter.body} eyebrow={demo.beforeAfter.eyebrow} title={demo.beforeAfter.heading} variant="centered" wide>
      <div className="grid gap-4 lg:grid-cols-3">
        {demo.beforeAfter.items.map((item, index) => (
          <Reveal delay={index * 0.05} key={item.title} preset="card">
            <DemoPanel className={cn("h-full overflow-hidden p-3", chrome.surface)}>
              <div className="relative aspect-[4/3.35] overflow-hidden rounded-[24px]">
                <Image alt={item.title} className="object-cover" fill sizes="(min-width: 1280px) 28vw, 100vw" src={item.image} />
                <div className="absolute inset-0 bg-[linear-gradient(180deg,rgba(10,10,10,0.02),rgba(10,10,10,0.62)_100%)]" />
                <div className="absolute inset-x-0 bottom-0 p-5">
                  <p className="text-[10px] uppercase tracking-[0.28em] text-[color:var(--demo-accent)]">{t("Before / After")}</p>
                  <h3 className="mt-3 font-display text-[2rem] leading-[0.95] tracking-[-0.045em] text-white">{item.title}</h3>
                </div>
              </div>
              <div className="grid gap-3 px-2 pb-2 pt-5">
                <div className="rounded-[18px] border border-[color:var(--demo-line)] px-4 py-4">
                  <p className="text-[10px] uppercase tracking-[0.26em] text-[color:var(--demo-accent)]">{t("Antes")}</p>
                  <p className="mt-2 text-sm leading-7 text-[color:var(--demo-muted)]">{item.before}</p>
                </div>
                <div className="rounded-[18px] border border-[color:var(--demo-line)] bg-[color:var(--demo-surface-soft)] px-4 py-4">
                  <p className="text-[10px] uppercase tracking-[0.26em] text-[color:var(--demo-accent)]">{t("Después")}</p>
                  <p className="mt-2 text-sm leading-7 text-[color:var(--demo-muted)]">{item.after}</p>
                </div>
                <p className="text-sm leading-7">{item.impact}</p>
              </div>
            </DemoPanel>
          </Reveal>
        ))}
      </div>
    </SectionFrame>
  );
}

function renderMaterialsSection(demo: ReformShowcaseDemoDefinition, chrome: ReturnType<typeof surfaceClasses>) {
  if (!demo.materials) {
    return null;
  }

  return (
    <SectionFrame
      body={demo.materials.body}
      eyebrow={demo.materials.eyebrow}
      title={demo.materials.heading}
      variant={demo.family === "interior-premium" || demo.family === "architectural-editorial" ? "editorial" : "centered"}
    >
      <div className="grid gap-4 lg:grid-cols-3">
        {demo.materials.items.map((item, index) => (
          <Reveal delay={index * 0.05} key={item.title} preset="card">
            <DemoPanel className={cn("h-full p-6 sm:p-7", chrome.surface)}>
              <p className="text-[10px] uppercase tracking-[0.28em] text-[color:var(--demo-accent)]">{item.accent}</p>
              <h3 className="mt-5 font-display text-[2rem] leading-[0.95] tracking-[-0.045em]">{item.title}</h3>
              <p className="mt-4 text-sm leading-8 text-[color:var(--demo-muted)]">{item.body}</p>
            </DemoPanel>
          </Reveal>
        ))}
      </div>
    </SectionFrame>
  );
}

function renderSegmentsSection(demo: ReformShowcaseDemoDefinition, chrome: ReturnType<typeof surfaceClasses>) {
  if (!demo.segments) {
    return null;
  }

  return (
    <SectionFrame body={demo.segments.body} eyebrow={demo.segments.eyebrow} title={demo.segments.heading} variant="band">
      <div className="grid gap-4 lg:grid-cols-3">
        {demo.segments.items.map((item, index) => (
          <Reveal delay={index * 0.05} key={item.title} preset="card">
            <DemoPanel className={cn("h-full p-6", chrome.surface)}>
              <p className="text-[10px] uppercase tracking-[0.28em] text-[color:var(--demo-accent)]">{`0${index + 1}`}</p>
              <h3 className="mt-5 font-display text-[1.95rem] leading-[0.96] tracking-[-0.045em]">{item.title}</h3>
              <p className="mt-4 text-sm leading-8 text-[color:var(--demo-muted)]">{item.body}</p>
              <div className="mt-5 flex flex-wrap gap-2">
                {item.bullets.map((bullet) => (
                  <span
                    className="rounded-full border border-[color:var(--demo-line)] bg-[color:var(--demo-surface-soft)] px-3 py-1.5 text-[11px] uppercase tracking-[0.22em] text-[color:var(--demo-ink)]/74"
                    key={bullet}
                  >
                    {bullet}
                  </span>
                ))}
              </div>
            </DemoPanel>
          </Reveal>
        ))}
      </div>
    </SectionFrame>
  );
}

function renderPricingSection(demo: ReformShowcaseDemoDefinition, chrome: ReturnType<typeof surfaceClasses>) {
  if (!demo.pricing) {
    return null;
  }

  return (
    <SectionFrame body={demo.pricing.body} eyebrow={demo.pricing.eyebrow} title={demo.pricing.heading} variant="band">
      <div className="grid gap-4 lg:grid-cols-3">
        {demo.pricing.items.map((item, index) => (
          <Reveal delay={index * 0.05} key={item.label} preset="card">
            <DemoPanel className={cn("h-full p-6 sm:p-7", chrome.surface)}>
              <p className="text-[10px] uppercase tracking-[0.28em] text-[color:var(--demo-accent)]">{item.label}</p>
              <h3 className="mt-5 font-display text-[2.2rem] leading-[0.92] tracking-[-0.05em]">{item.price}</h3>
              <p className="mt-4 text-sm leading-8 text-[color:var(--demo-muted)]">{item.detail}</p>
              <div className="mt-5 grid gap-3">
                {item.bullets.map((bullet) => (
                  <div className="flex items-start gap-3" key={bullet}>
                    <Check className="mt-1 h-4 w-4 shrink-0 text-[color:var(--demo-accent)]" />
                    <p className="text-sm leading-7 text-[color:var(--demo-muted)]">{bullet}</p>
                  </div>
                ))}
              </div>
            </DemoPanel>
          </Reveal>
        ))}
      </div>
    </SectionFrame>
  );
}

function renderZonesSection(demo: ReformShowcaseDemoDefinition, chrome: ReturnType<typeof surfaceClasses>) {
  if (!demo.zones) {
    return null;
  }

  return (
    <SectionFrame body={demo.zones.body} eyebrow={demo.zones.eyebrow} title={demo.zones.heading} variant="band">
      <div className="grid gap-4 xl:grid-cols-[0.95fr_1.05fr]">
        <Reveal preset="card">
          <DemoPanel className={cn("p-6 sm:p-7", chrome.surface)}>
            <p className="text-base leading-8 text-[color:var(--demo-muted)]">{demo.zones.note}</p>
          </DemoPanel>
        </Reveal>
        <Reveal delay={0.05} preset="card">
          <DemoPanel className={cn("p-6 sm:p-7", chrome.surface)}>
            <div className="flex flex-wrap gap-2.5">
              {demo.zones.areas.map((area) => (
                <span
                  className="rounded-full border border-[color:var(--demo-line)] bg-[color:var(--demo-surface-soft)] px-4 py-2 text-[11px] uppercase tracking-[0.22em] text-[color:var(--demo-ink)]/74"
                  key={area}
                >
                  {area}
                </span>
              ))}
            </div>
          </DemoPanel>
        </Reveal>
      </div>
    </SectionFrame>
  );
}

function renderGuaranteesSection(demo: ReformShowcaseDemoDefinition, chrome: ReturnType<typeof surfaceClasses>) {
  if (!demo.guarantees) {
    return null;
  }

  return (
    <SectionFrame body={demo.guarantees.body} eyebrow={demo.guarantees.eyebrow} title={demo.guarantees.heading} variant="band">
      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        {demo.guarantees.items.map((item, index) => (
          <Reveal delay={index * 0.04} key={item} preset="card">
            <DemoPanel className={cn("h-full p-6", chrome.surface)}>
              <p className="text-sm leading-8 text-[color:var(--demo-ink)]/92">{item}</p>
            </DemoPanel>
          </Reveal>
        ))}
      </div>
    </SectionFrame>
  );
}

function renderTimelineSection(demo: ReformShowcaseDemoDefinition, chrome: ReturnType<typeof surfaceClasses>) {
  if (!demo.timeline) {
    return null;
  }

  return (
    <SectionFrame body={demo.timeline.body} eyebrow={demo.timeline.eyebrow} title={demo.timeline.heading} variant="band" wide>
      <div className="grid gap-4 lg:grid-cols-4">
        {demo.timeline.phases.map((phase, index) => (
          <Reveal delay={index * 0.04} key={phase.phase} preset="card">
            <DemoPanel className={cn("h-full p-6", chrome.surface)}>
              <div className="flex items-center justify-between gap-4">
                <p className="text-[10px] uppercase tracking-[0.28em] text-[color:var(--demo-accent)]">{phase.phase}</p>
                <div className="h-px flex-1 bg-[color:var(--demo-line)]" />
              </div>
              <h3 className="mt-5 font-display text-[2rem] leading-[0.95] tracking-[-0.045em]">{phase.duration}</h3>
              <p className="mt-4 text-sm leading-8 text-[color:var(--demo-muted)]">{phase.detail}</p>
            </DemoPanel>
          </Reveal>
        ))}
      </div>
    </SectionFrame>
  );
}

function renderProcessSection(demo: ReformShowcaseDemoDefinition, chrome: ReturnType<typeof surfaceClasses>) {
  const layout =
    demo.family === "corporate-technical" || demo.family === "commercial-b2b" || demo.family === "hybrid-installations"
      ? "band"
      : demo.family === "architectural-editorial" || demo.family === "interior-premium"
        ? "editorial"
        : "centered";

  return (
    <SectionFrame body={demo.process.body} eyebrow={demo.process.eyebrow} id="proceso" title={demo.process.heading} variant={layout}>
      <div className="grid gap-4 lg:grid-cols-2">
        {demo.process.steps.map((step, index) => (
          <Reveal delay={index * 0.05} key={step.step} preset="card">
            <DemoPanel className={cn("h-full p-6", chrome.surface)}>
              <div className="flex items-center justify-between gap-4">
                <p className="text-[10px] uppercase tracking-[0.28em] text-[color:var(--demo-accent)]">{step.step}</p>
                <div className="h-px flex-1 bg-[color:var(--demo-line)]" />
              </div>
              <h3 className="mt-5 font-display text-[2rem] leading-[0.95] tracking-[-0.045em]">{step.title}</h3>
              <p className="mt-4 text-sm leading-8 text-[color:var(--demo-muted)]">{step.body}</p>
            </DemoPanel>
          </Reveal>
        ))}
      </div>
    </SectionFrame>
  );
}

function renderTestimonialsSection(
  demo: ReformShowcaseDemoDefinition,
  chrome: ReturnType<typeof surfaceClasses>,
  t: TranslateFn
) {
  const layout =
    demo.family === "family-trust" || demo.family === "kitchen-lifestyle" || demo.family === "interior-premium" ? "centered" : "split";

  return (
    <SectionFrame body={demo.testimonials.body} eyebrow={demo.testimonials.eyebrow} title={demo.testimonials.heading} variant={layout}>
      <div className="grid gap-4 xl:grid-cols-[1.05fr_0.95fr]">
        <div className="grid gap-4">
          {demo.testimonials.items.map((item, index) => (
            <Reveal delay={index * 0.05} key={item.author} preset="card">
              <DemoPanel className={cn("p-6 sm:p-7", chrome.surface)}>
                <p className="font-display text-[2rem] leading-[1] tracking-[-0.03em]">“</p>
                <p className="mt-3 text-base leading-8 text-[color:var(--demo-ink)]/92">{item.quote}</p>
                <div className="mt-5 border-t border-[color:var(--demo-line)] pt-4">
                  <p className="text-sm font-medium">{item.author}</p>
                  <p className="mt-1 text-sm text-[color:var(--demo-muted)]">{item.role}</p>
                </div>
              </DemoPanel>
            </Reveal>
          ))}
        </div>
        <Reveal delay={0.08} preset="card">
          <DemoPanel className={cn("h-full p-6 sm:p-7", chrome.surface)}>
            <p className="text-[10px] uppercase tracking-[0.28em] text-[color:var(--demo-accent)]">{t("Datos visibles")}</p>
            <h3 className="mt-5 max-w-[12ch] font-display text-[2.4rem] leading-[0.94] tracking-[-0.05em]">
              {demo.brand.shortName} · {demo.brand.location}
            </h3>
            <div className="mt-5 grid gap-3">
              {[
                { label: t("Cobertura"), value: demo.brand.coverage },
                { label: t("Horario"), value: demo.brand.schedule },
                { label: t("Respuesta"), value: demo.brand.responseTime }
              ].map((detail) => (
                <div className="rounded-[20px] border border-[color:var(--demo-line)] px-4 py-4" key={detail.label}>
                  <p className="text-[10px] uppercase tracking-[0.26em] text-[color:var(--demo-accent)]">{detail.label}</p>
                  <p className="mt-2 text-sm leading-7 text-[color:var(--demo-muted)]">{detail.value}</p>
                </div>
              ))}
            </div>
            <div className="mt-6 flex flex-wrap gap-3">
              <a
                className={cn("inline-flex min-h-12 items-center justify-center rounded-full px-6 text-sm font-medium transition", chrome.accentButton)}
                href={demo.brand.phone}
              >
                {`${t("Llamar")} ${demo.brand.phoneDisplay}`}
              </a>
              <a
                className="inline-flex min-h-12 items-center justify-center rounded-full border border-[color:var(--demo-line)] bg-[color:var(--demo-surface-soft)] px-6 text-sm font-medium text-[color:var(--demo-ink)] transition hover:border-[color:var(--demo-line-strong)]"
                href={demo.brand.whatsapp}
                rel="noreferrer"
                target="_blank"
              >
                {t("WhatsApp")}
              </a>
            </div>
          </DemoPanel>
        </Reveal>
      </div>
    </SectionFrame>
  );
}

function renderContactSection({
  demo,
  chrome,
  submittedName,
  onSubmit,
  t
}: {
  demo: ReformShowcaseDemoDefinition;
  chrome: ReturnType<typeof surfaceClasses>;
  submittedName: string | null;
  onSubmit: (event: FormEvent<HTMLFormElement>) => void;
  t: TranslateFn;
}) {
  const formFirst = demo.family === "rapid-capture";
  const compactBand = demo.family === "rapid-capture" || demo.family === "bath-functional";
  const qualitative = demo.family === "architectural-editorial" || demo.family === "interior-premium";

  const infoPanel = (
    <Reveal preset="card">
      <DemoPanel className={cn("h-full p-6 sm:p-7", chrome.surface)}>
        <p className="text-[10px] uppercase tracking-[0.28em] text-[color:var(--demo-accent)]">{demo.contact.formTitle}</p>
        <div className="mt-6 grid gap-3">
          {demo.contact.details.map((detail) => (
            <div className="rounded-[20px] border border-[color:var(--demo-line)] px-4 py-4" key={detail.label}>
              <p className="text-[10px] uppercase tracking-[0.26em] text-[color:var(--demo-accent)]">{detail.label}</p>
              <p className="mt-2 text-sm leading-7 text-[color:var(--demo-muted)]">{detail.value}</p>
            </div>
          ))}
        </div>
        <div className="mt-6 grid gap-3">
          {demo.contact.bullets.map((bullet) => (
            <div className="flex items-start gap-3" key={bullet}>
              <Check className="mt-1 h-4 w-4 shrink-0 text-[color:var(--demo-accent)]" />
              <p className="text-sm leading-7 text-[color:var(--demo-muted)]">{bullet}</p>
            </div>
          ))}
        </div>
        <div className="mt-7 flex flex-wrap gap-3">
          <a
            className="inline-flex min-h-12 items-center justify-center rounded-full border border-[color:var(--demo-line)] bg-[color:var(--demo-surface-soft)] px-6 text-sm font-medium text-[color:var(--demo-ink)] transition hover:border-[color:var(--demo-line-strong)]"
            href={demo.brand.phone}
          >
            <Phone className="mr-2 h-4 w-4" />
            {demo.brand.phoneDisplay}
          </a>
          <a
            className="inline-flex min-h-12 items-center justify-center rounded-full border border-[color:var(--demo-line)] bg-[color:var(--demo-surface-soft)] px-6 text-sm font-medium text-[color:var(--demo-ink)] transition hover:border-[color:var(--demo-line-strong)]"
            href={demo.brand.whatsapp}
            rel="noreferrer"
            target="_blank"
          >
            <MessageCircle className="mr-2 h-4 w-4" />
            {t("WhatsApp")}
          </a>
        </div>
      </DemoPanel>
    </Reveal>
  );

  const formPanel = (
    <Reveal delay={0.05} preset="card">
      <DemoPanel className={cn("p-6 sm:p-7", chrome.surface)}>
        <form className="grid gap-4" onSubmit={onSubmit}>
          <div className="grid gap-4 sm:grid-cols-2">
            <Input
              className="border-[color:var(--demo-line)] bg-[color:var(--demo-surface-soft)] text-[color:var(--demo-ink)] placeholder:text-[color:var(--demo-muted)]"
              name="name"
              placeholder={t("Nombre")}
              required
            />
            <Input
              className="border-[color:var(--demo-line)] bg-[color:var(--demo-surface-soft)] text-[color:var(--demo-ink)] placeholder:text-[color:var(--demo-muted)]"
              name="phone"
              placeholder={t("Teléfono")}
              required
            />
          </div>
          <Input
            className="border-[color:var(--demo-line)] bg-[color:var(--demo-surface-soft)] text-[color:var(--demo-ink)] placeholder:text-[color:var(--demo-muted)]"
            name="email"
            placeholder={t("Email")}
            type="email"
          />
          <Input
            className="border-[color:var(--demo-line)] bg-[color:var(--demo-surface-soft)] text-[color:var(--demo-ink)] placeholder:text-[color:var(--demo-muted)]"
            name="zone"
            placeholder={t("Zona / ciudad / municipio")}
          />
          <Textarea
            className="min-h-[144px] border-[color:var(--demo-line)] bg-[color:var(--demo-surface-soft)] text-[color:var(--demo-ink)] placeholder:text-[color:var(--demo-muted)]"
            name="message"
            placeholder={t("Describe tu reforma, el tipo de espacio y cualquier dato útil para orientarte mejor.")}
          />
          <div className="flex flex-wrap gap-3">
            <button className={cn("inline-flex min-h-12 items-center justify-center rounded-full px-6 text-sm font-medium transition", chrome.accentButton)} type="submit">
              {t("Enviar solicitud")}
            </button>
            <Button className={cn("px-6", chrome.secondaryButton)} href={demo.quoteHref} variant="ghost">
              {t("Ir al briefing completo")}
            </Button>
          </div>
        </form>
        {submittedName ? (
          <div className="mt-5 rounded-[22px] border border-[color:var(--demo-line)] bg-[color:var(--demo-accent-soft)] px-5 py-4">
            <p className="text-sm leading-7">
              {t("Gracias, {submittedName}. La demo ya muestra el siguiente paso correcto: llamada, WhatsApp o propuesta adaptada.").replace(
                "{submittedName}",
                submittedName
              )}
            </p>
          </div>
        ) : null}
      </DemoPanel>
    </Reveal>
  );

  return (
    <SectionFrame
      body={demo.contact.body}
      eyebrow={demo.contact.eyebrow}
      id="contacto"
      title={demo.contact.heading}
      variant={compactBand ? "band" : qualitative ? "editorial" : "split"}
    >
      <div
        className={cn(
          "grid gap-4",
          compactBand ? "xl:grid-cols-1" : qualitative ? "xl:grid-cols-[0.78fr_1.22fr]" : "xl:grid-cols-[0.9fr_1.1fr]"
        )}
      >
        {formFirst ? (
          <>
            {formPanel}
            {infoPanel}
          </>
        ) : (
          <>
            {infoPanel}
            {formPanel}
          </>
        )}
      </div>
    </SectionFrame>
  );
}

function renderFaqSection(demo: ReformShowcaseDemoDefinition, t: TranslateFn) {
  return (
    <SectionFrame
      body={t("Las FAQs se usan para resolver objeciones reales del sector y facilitar la decisión de contacto.")}
      eyebrow={demo.faq.eyebrow}
      id="faq"
      title={demo.faq.heading}
      variant={demo.family === "rapid-capture" || demo.family === "bath-functional" ? "band" : "centered"}
    >
      <div className="grid gap-4">
        {demo.faq.items.map((item, index) => (
          <Reveal delay={index * 0.04} key={item.question} preset="card">
            <details className="group rounded-[24px] border border-[color:var(--demo-line)] bg-[color:var(--demo-surface)] px-5 py-5 backdrop-blur-2xl">
              <summary className="flex cursor-pointer list-none items-center justify-between gap-4">
                <span className="text-left text-base font-medium leading-7">{item.question}</span>
                <ChevronDown className="h-5 w-5 shrink-0 transition group-open:rotate-180" />
              </summary>
              <p className="pt-4 text-sm leading-8 text-[color:var(--demo-muted)]">{item.answer}</p>
            </details>
          </Reveal>
        ))}
      </div>
    </SectionFrame>
  );
}

function renderSection(
  section: ReformShowcaseSectionId,
  demo: ReformShowcaseDemoDefinition,
  chrome: ReturnType<typeof surfaceClasses>,
  submittedName: string | null,
  onSubmit: (event: FormEvent<HTMLFormElement>) => void,
  t: TranslateFn
) {
  switch (section) {
    case "strategy":
      return renderStrategySection(demo, chrome);
    case "manifesto":
      return renderManifestoSection(demo, chrome);
    case "trust":
      return renderTrustSection(demo, chrome);
    case "services":
      return renderServicesSection(demo, chrome);
    case "projects":
      return renderProjectsSection(demo, chrome);
    case "beforeAfter":
      return renderBeforeAfterSection(demo, chrome, t);
    case "materials":
      return renderMaterialsSection(demo, chrome);
    case "segments":
      return renderSegmentsSection(demo, chrome);
    case "pricing":
      return renderPricingSection(demo, chrome);
    case "zones":
      return renderZonesSection(demo, chrome);
    case "guarantees":
      return renderGuaranteesSection(demo, chrome);
    case "timeline":
      return renderTimelineSection(demo, chrome);
    case "process":
      return renderProcessSection(demo, chrome);
    case "testimonials":
      return renderTestimonialsSection(demo, chrome, t);
    case "contact":
      return renderContactSection({ demo, chrome, submittedName, onSubmit, t });
    case "faq":
      return renderFaqSection(demo, t);
    default:
      return null;
  }
}

export function ReformShowcaseDemoPage({ demo }: ReformShowcaseDemoPageProps) {
    const { locale: demoLocale } = useLocale();
const { locale, localizeHref } = useLocale();
  const [submittedName, setSubmittedName] = useState<string | null>(null);
  const isLightTheme = !["obsidian-stone", "midnight-blueprint", "graphite-grid", "copper-system"].includes(demo.themeKey);
  const themeStyles = useMemo(() => getThemeStyle(demo.themeKey), [demo.themeKey]);
  const chrome = useMemo(() => surfaceClasses(isLightTheme), [isLightTheme]);
  const t: TranslateFn = (value) => localizeDemoString(value, locale);

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const formData = new FormData(event.currentTarget);
    const name = String(formData.get("name") || "").trim();
    setSubmittedName(name || t("Tu solicitud"));
    event.currentTarget.reset();
  }

  return localizeDemoNode( (
    <main
      className={cn(
        "min-h-screen overflow-x-hidden [background-image:radial-gradient(circle_at_top_left,var(--demo-spot-1),transparent_24%),radial-gradient(circle_at_84%_10%,var(--demo-spot-2),transparent_18%),linear-gradient(180deg,var(--demo-bg),var(--demo-bg-soft)_42%,var(--demo-bg))]",
        chrome.shell
      )}
      style={themeStyles}
    >
      <div className="relative overflow-hidden">
        <div className="pointer-events-none absolute inset-0">
          <div className="absolute left-[-8rem] top-[-4rem] h-[22rem] w-[22rem] rounded-full bg-[radial-gradient(circle,var(--demo-spot-1),transparent_65%)] blur-3xl" />
          <div className="absolute right-[-8rem] top-[10rem] h-[22rem] w-[22rem] rounded-full bg-[radial-gradient(circle,var(--demo-spot-2),transparent_65%)] blur-3xl" />
        </div>

        <div className="relative mx-auto max-w-[1600px] px-4 pb-8 pt-4 sm:px-6 lg:px-8 lg:pb-10 lg:pt-6">
          <div className="flex items-start justify-between gap-4">
            <Link
              className="inline-flex items-center gap-2 rounded-full border border-[color:var(--demo-line)] bg-[color:var(--demo-surface-soft)] px-4 py-2.5 text-[11px] uppercase tracking-[0.26em] text-[color:var(--demo-ink)]/86 backdrop-blur-xl transition hover:-translate-y-0.5 hover:border-[color:var(--demo-line-strong)]"
              href={localizeHref(demo.backHref)}
            >
              <ArrowLeft className="h-3.5 w-3.5" />
              {t("Volver al catálogo")}
            </Link>

            <div className="hidden items-center gap-3 md:flex">
              <div className="hidden items-center gap-2 xl:flex">
                {demo.navigation.map((item) => (
                  <Link
                    className="rounded-full border border-transparent px-4 py-2 text-[11px] uppercase tracking-[0.24em] text-[color:var(--demo-ink)]/58 transition hover:border-[color:var(--demo-line)] hover:text-[color:var(--demo-ink)]"
                    href={item.href}
                    key={item.href}
                  >
                    {item.label}
                  </Link>
                ))}
              </div>
              <Button className={cn("min-h-10 px-5 text-[11px] uppercase tracking-[0.24em]", chrome.accentButton)} href={demo.quoteHref}>
                {demo.pageMeta.primaryCta}
              </Button>
            </div>
          </div>
        </div>

        {renderHeroSection(demo, chrome, t)}
      </div>

      <div className="space-y-16 pb-24 lg:space-y-24 lg:pb-28">
        {demo.sectionOrder.map((section) => (
          <div key={section}>{renderSection(section, demo, chrome, submittedName, handleSubmit, t)}</div>
        ))}
      </div>

      <CatalogDemoBridge
        backHref={demo.backHref}
        businessName={demo.pageMeta.businessName}
        className="pt-0"
        quoteHref={demo.quoteHref}
        sector={demo.pageMeta.sector}
      />

      <footer className="mx-auto max-w-[1600px] px-4 pb-28 sm:px-6 lg:px-8 lg:pb-16">
        <DemoPanel className={cn("overflow-hidden px-6 py-8 sm:px-8", chrome.surface)}>
          <div className="grid gap-8 lg:grid-cols-[1.1fr_0.9fr_auto] lg:items-end">
            <div>
              <p className="text-[11px] uppercase tracking-[0.32em] text-[color:var(--demo-accent)]">{demo.pageMeta.businessName}</p>
              <h2 className="mt-4 max-w-[15ch] font-display text-[clamp(2.1rem,4vw,3.6rem)] leading-[0.94] tracking-[-0.055em]">
                {demo.footer.closing}
              </h2>
              <p className="mt-4 max-w-[48rem] text-sm leading-8 text-[color:var(--demo-muted)]">{demo.footer.note}</p>
            </div>

            <div className="grid gap-5 sm:grid-cols-2">
              <div>
                <p className="text-[10px] uppercase tracking-[0.26em] text-[color:var(--demo-accent)]">{t("Contacto")}</p>
                <div className="mt-3 space-y-2 text-sm leading-7 text-[color:var(--demo-muted)]">
                  <p>{demo.brand.phoneDisplay}</p>
                  <p>{demo.brand.email}</p>
                  <p>{demo.brand.schedule}</p>
                </div>
              </div>
              <div>
                <p className="text-[10px] uppercase tracking-[0.26em] text-[color:var(--demo-accent)]">{t("Zona de servicio")}</p>
                <div className="mt-3 flex flex-wrap gap-2">
                  {demo.footer.areas.map((area) => (
                    <span
                      className="rounded-full border border-[color:var(--demo-line)] bg-[color:var(--demo-surface-soft)] px-3 py-1.5 text-[11px] uppercase tracking-[0.22em] text-[color:var(--demo-ink)]/72"
                      key={area}
                    >
                      {area}
                    </span>
                  ))}
                </div>
              </div>
            </div>

            <div className="flex flex-wrap gap-3">
              <Button className={cn("px-6", chrome.accentButton)} href={demo.quoteHref}>
                {demo.pageMeta.primaryCta}
              </Button>
              <a
                className="inline-flex min-h-12 items-center justify-center rounded-full border border-[color:var(--demo-line)] bg-[color:var(--demo-surface-soft)] px-6 text-sm font-medium text-[color:var(--demo-ink)] transition hover:border-[color:var(--demo-line-strong)]"
                href={demo.brand.phone}
              >
                {t("Llamar")}
              </a>
            </div>
          </div>
        </DemoPanel>
      </footer>

      <div className="fixed inset-x-0 bottom-0 z-40 border-t border-white/10 bg-[rgba(7,11,17,0.82)] px-4 py-3 backdrop-blur-2xl md:hidden">
        <div className="mx-auto flex max-w-[520px] gap-3">
          <a
            className="inline-flex min-h-12 flex-1 items-center justify-center rounded-full bg-[color:var(--demo-accent)] px-4 text-sm font-medium text-[#08101b]"
            href={demo.brand.phone}
          >
            <Phone className="mr-2 h-4 w-4" />
            {t("Llamar")}
          </a>
          <a
            className="inline-flex min-h-12 flex-1 items-center justify-center rounded-full border border-[color:var(--demo-line)] bg-white/8 px-4 text-sm font-medium text-white"
            href={demo.brand.whatsapp}
            rel="noreferrer"
            target="_blank"
          >
            <MessageCircle className="mr-2 h-4 w-4" />
            {t("WhatsApp")}
          </a>
        </div>
      </div>
    </main>
  ), { locale: demoLocale });
}
