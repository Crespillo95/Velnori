"use client";

import Image from "next/image";
import Link from "next/link";
import { useMemo, useState, type CSSProperties, type FormEvent, type ReactNode } from "react";
import {
  ArrowLeft,
  ArrowRight,
  BadgeCheck,
  Bath,
  Bolt,
  Building2,
  Check,
  ChevronDown,
  Cpu,
  Hammer,
  House,
  MessageCircle,
  Phone,
  ShieldCheck,
  Sparkles,
  Wrench
} from "lucide-react";
import { motion } from "framer-motion";

import { CatalogDemoBridge } from "@/components/demo/catalog-demo-bridge";
import { useLocale } from "@/components/i18n/locale-provider";
import { Reveal, RevealCta, RevealText, premiumEase } from "@/components/motion/reveal";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import type {
  LocalServiceIconKey,
  LocalServicesPremiumDemoDefinition,
  LocalServicesThemeKey
} from "@/lib/demo/local-services-premium-demos";
import { localizeDemoNode, localizeDemoString } from "@/lib/i18n/demo-translations";
import { cn } from "@/lib/utils";

type LocalServicesPremiumDemoPageProps = {
  demo: LocalServicesPremiumDemoDefinition;
};

type TranslateFn = (value: string) => string;

const iconMap: Record<LocalServiceIconKey, typeof Bolt> = {
  bolt: Bolt,
  shield: ShieldCheck,
  wrench: Wrench,
  building: Building2,
  layers: Hammer,
  spark: Sparkles,
  bath: Bath,
  kitchen: House,
  home: House,
  cpu: Cpu,
  phone: Phone,
  check: Check
};

function getThemeStyle(themeKey: LocalServicesThemeKey): CSSProperties {
  const themeMap: Record<LocalServicesThemeKey, CSSProperties> = {
    "electric-urgent": {
      ["--demo-bg" as string]: "#07111f",
      ["--demo-bg-soft" as string]: "#0c1728",
      ["--demo-surface" as string]: "rgba(9, 18, 33, 0.88)",
      ["--demo-surface-soft" as string]: "rgba(255, 255, 255, 0.05)",
      ["--demo-line" as string]: "rgba(255, 212, 71, 0.18)",
      ["--demo-line-strong" as string]: "rgba(255, 212, 71, 0.32)",
      ["--demo-ink" as string]: "#f7fbff",
      ["--demo-muted" as string]: "rgba(228, 239, 250, 0.74)",
      ["--demo-accent" as string]: "#ffd447",
      ["--demo-accent-soft" as string]: "rgba(255, 212, 71, 0.14)",
      ["--demo-spot-1" as string]: "rgba(22, 163, 191, 0.22)",
      ["--demo-spot-2" as string]: "rgba(255, 212, 71, 0.16)"
    },
    "electric-corporate": {
      ["--demo-bg" as string]: "#08131d",
      ["--demo-bg-soft" as string]: "#0f1b26",
      ["--demo-surface" as string]: "rgba(12, 24, 35, 0.88)",
      ["--demo-surface-soft" as string]: "rgba(255, 255, 255, 0.04)",
      ["--demo-line" as string]: "rgba(109, 200, 218, 0.18)",
      ["--demo-line-strong" as string]: "rgba(109, 200, 218, 0.32)",
      ["--demo-ink" as string]: "#eef7fb",
      ["--demo-muted" as string]: "rgba(219, 233, 240, 0.74)",
      ["--demo-accent" as string]: "#6fc8da",
      ["--demo-accent-soft" as string]: "rgba(111, 200, 218, 0.14)",
      ["--demo-spot-1" as string]: "rgba(111, 200, 218, 0.18)",
      ["--demo-spot-2" as string]: "rgba(255, 255, 255, 0.08)"
    },
    "reform-architectural": {
      ["--demo-bg" as string]: "#12100d",
      ["--demo-bg-soft" as string]: "#1a1714",
      ["--demo-surface" as string]: "rgba(22, 18, 15, 0.86)",
      ["--demo-surface-soft" as string]: "rgba(255, 248, 240, 0.04)",
      ["--demo-line" as string]: "rgba(212, 186, 154, 0.18)",
      ["--demo-line-strong" as string]: "rgba(212, 186, 154, 0.32)",
      ["--demo-ink" as string]: "#f7f1e9",
      ["--demo-muted" as string]: "rgba(235, 225, 213, 0.75)",
      ["--demo-accent" as string]: "#d7b791",
      ["--demo-accent-soft" as string]: "rgba(215, 183, 145, 0.12)",
      ["--demo-spot-1" as string]: "rgba(215, 183, 145, 0.14)",
      ["--demo-spot-2" as string]: "rgba(255, 255, 255, 0.07)"
    },
    "kitchen-light": {
      ["--demo-bg" as string]: "#f3eee7",
      ["--demo-bg-soft" as string]: "#ebe5dc",
      ["--demo-surface" as string]: "rgba(255, 252, 247, 0.82)",
      ["--demo-surface-soft" as string]: "rgba(255, 255, 255, 0.62)",
      ["--demo-line" as string]: "rgba(32, 28, 22, 0.1)",
      ["--demo-line-strong" as string]: "rgba(32, 28, 22, 0.18)",
      ["--demo-ink" as string]: "#171310",
      ["--demo-muted" as string]: "rgba(46, 37, 28, 0.72)",
      ["--demo-accent" as string]: "#8a6950",
      ["--demo-accent-soft" as string]: "rgba(138, 105, 80, 0.1)",
      ["--demo-spot-1" as string]: "rgba(255, 255, 255, 0.82)",
      ["--demo-spot-2" as string]: "rgba(138, 105, 80, 0.08)"
    },
    "bath-spa": {
      ["--demo-bg" as string]: "#f5f2ee",
      ["--demo-bg-soft" as string]: "#ede8e0",
      ["--demo-surface" as string]: "rgba(255, 254, 252, 0.84)",
      ["--demo-surface-soft" as string]: "rgba(255, 255, 255, 0.7)",
      ["--demo-line" as string]: "rgba(41, 37, 31, 0.08)",
      ["--demo-line-strong" as string]: "rgba(41, 37, 31, 0.14)",
      ["--demo-ink" as string]: "#181512",
      ["--demo-muted" as string]: "rgba(54, 47, 40, 0.7)",
      ["--demo-accent" as string]: "#8f7f73",
      ["--demo-accent-soft" as string]: "rgba(143, 127, 115, 0.1)",
      ["--demo-spot-1" as string]: "rgba(255, 255, 255, 0.84)",
      ["--demo-spot-2" as string]: "rgba(143, 127, 115, 0.08)"
    },
    "builder-solid": {
      ["--demo-bg" as string]: "#111111",
      ["--demo-bg-soft" as string]: "#1a1a19",
      ["--demo-surface" as string]: "rgba(25, 24, 22, 0.86)",
      ["--demo-surface-soft" as string]: "rgba(255, 255, 255, 0.04)",
      ["--demo-line" as string]: "rgba(213, 162, 95, 0.18)",
      ["--demo-line-strong" as string]: "rgba(213, 162, 95, 0.32)",
      ["--demo-ink" as string]: "#f5efe8",
      ["--demo-muted" as string]: "rgba(229, 220, 210, 0.72)",
      ["--demo-accent" as string]: "#d5a25f",
      ["--demo-accent-soft" as string]: "rgba(213, 162, 95, 0.12)",
      ["--demo-spot-1" as string]: "rgba(213, 162, 95, 0.12)",
      ["--demo-spot-2" as string]: "rgba(255, 255, 255, 0.06)"
    },
    "smart-tech": {
      ["--demo-bg" as string]: "#050c15",
      ["--demo-bg-soft" as string]: "#0b1420",
      ["--demo-surface" as string]: "rgba(8, 16, 27, 0.9)",
      ["--demo-surface-soft" as string]: "rgba(255, 255, 255, 0.04)",
      ["--demo-line" as string]: "rgba(77, 224, 226, 0.18)",
      ["--demo-line-strong" as string]: "rgba(77, 224, 226, 0.32)",
      ["--demo-ink" as string]: "#edf8ff",
      ["--demo-muted" as string]: "rgba(221, 235, 242, 0.72)",
      ["--demo-accent" as string]: "#4de0e2",
      ["--demo-accent-soft" as string]: "rgba(77, 224, 226, 0.12)",
      ["--demo-spot-1" as string]: "rgba(77, 224, 226, 0.18)",
      ["--demo-spot-2" as string]: "rgba(84, 102, 255, 0.12)"
    },
    "hybrid-complete": {
      ["--demo-bg" as string]: "#141210",
      ["--demo-bg-soft" as string]: "#1d1a18",
      ["--demo-surface" as string]: "rgba(25, 22, 19, 0.88)",
      ["--demo-surface-soft" as string]: "rgba(255, 255, 255, 0.04)",
      ["--demo-line" as string]: "rgba(190, 145, 112, 0.18)",
      ["--demo-line-strong" as string]: "rgba(190, 145, 112, 0.3)",
      ["--demo-ink" as string]: "#f6f0e8",
      ["--demo-muted" as string]: "rgba(227, 218, 207, 0.72)",
      ["--demo-accent" as string]: "#be9170",
      ["--demo-accent-soft" as string]: "rgba(190, 145, 112, 0.12)",
      ["--demo-spot-1" as string]: "rgba(190, 145, 112, 0.14)",
      ["--demo-spot-2" as string]: "rgba(255, 255, 255, 0.06)"
    }
  };

  return themeMap[themeKey];
}

function surfaceClasses(isLight: boolean) {
  return {
    shell: isLight ? "text-[color:var(--demo-ink)]" : "text-[color:var(--demo-ink)]",
    surface: isLight ? "shadow-[0_24px_80px_rgba(23,17,12,0.08)]" : "shadow-[0_28px_90px_rgba(0,0,0,0.28)]",
    accentButton: isLight
      ? "bg-[color:var(--demo-ink)] text-white hover:bg-black"
      : "bg-[color:var(--demo-accent)] text-[#09111b] hover:brightness-105",
    secondaryButton: isLight
      ? "border border-[color:var(--demo-line-strong)] bg-white/80 text-[color:var(--demo-ink)] hover:bg-white"
      : "border border-[color:var(--demo-line)] bg-white/[0.04] text-[color:var(--demo-ink)] hover:bg-white/[0.07]"
  };
}

function DemoPanel({
  children,
  className
}: {
  children: ReactNode;
  className?: string;
}) {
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

function SectionShell({
  id,
  eyebrow,
  title,
  body,
  children
}: {
  id?: string;
  eyebrow: string;
  title: string;
  body: string;
  children: ReactNode;
}) {
  return (
    <section className="mx-auto max-w-[1600px] px-4 sm:px-6 lg:px-8" id={id}>
      <div className="grid gap-8 xl:grid-cols-[0.82fr_1.18fr] xl:gap-10">
        <div className="xl:sticky xl:top-28 xl:h-fit">
          <Reveal className="text-[11px] uppercase tracking-[0.32em] text-[color:var(--demo-accent)]" preset="metric">
            {eyebrow}
          </Reveal>
          <RevealText
            as="h2"
            className="mt-5 max-w-[12ch] text-safe font-display text-[clamp(2.4rem,4vw,4.4rem)] leading-[0.9] tracking-[-0.055em]"
          >
            {title}
          </RevealText>
          <Reveal as="p" className="mt-5 max-w-[40rem] text-sm leading-8 text-[color:var(--demo-muted)]" preset="text">
            {body}
          </Reveal>
        </div>
        <div>{children}</div>
      </div>
    </section>
  );
}

function HeroAside({
  demo,
  t
}: {
  demo: LocalServicesPremiumDemoDefinition;
  t: TranslateFn;
}) {
  const { brand, hero, pageMeta, projects } = demo;

  if (demo.heroLayout === "urgent") {
    return (
      <div className="grid gap-4">
        <DemoPanel className="p-6 sm:p-7">
          <p className="text-[11px] uppercase tracking-[0.3em] text-[color:var(--demo-accent)]">{brand.emergencyLabel}</p>
          <div className="mt-5 grid gap-4 sm:grid-cols-[1fr_auto] sm:items-end">
            <div>
              <p className="text-[clamp(2rem,6vw,3.2rem)] font-display leading-none tracking-[-0.05em]">{brand.phoneDisplay}</p>
              <p className="mt-3 text-sm leading-7 text-[color:var(--demo-muted)]">{brand.responseTime}</p>
            </div>
            <a
              className="inline-flex min-h-12 items-center justify-center rounded-full bg-[color:var(--demo-accent)] px-5 text-sm font-medium text-[#08101b] transition hover:brightness-105"
              href={brand.phone}
            >
              {t("Llamar ahora")}
            </a>
          </div>
          <div className="mt-6 grid gap-3">
            {hero.quickFacts.map((fact) => (
              <div
                className="flex items-start gap-3 rounded-[20px] border border-[color:var(--demo-line)] bg-[color:var(--demo-surface-soft)] px-4 py-3"
                key={fact}
              >
                <BadgeCheck className="mt-0.5 h-4 w-4 text-[color:var(--demo-accent)]" />
                <p className="text-sm leading-7 text-[color:var(--demo-muted)]">{fact}</p>
              </div>
            ))}
          </div>
        </DemoPanel>
        <div className="grid gap-4 sm:grid-cols-2">
          {hero.highlightCards.map((item) => (
            <DemoPanel className="p-5" key={item.title}>
              <p className="text-[10px] uppercase tracking-[0.28em] text-[color:var(--demo-accent)]">{item.label}</p>
              <h3 className="mt-4 text-safe font-display text-[1.85rem] leading-[0.94] tracking-[-0.04em]">{item.title}</h3>
              <p className="mt-4 text-sm leading-7 text-[color:var(--demo-muted)]">{item.body}</p>
            </DemoPanel>
          ))}
        </div>
      </div>
    );
  }

  if (demo.heroLayout === "corporate") {
    return (
      <div className="grid gap-4">
        <DemoPanel className="overflow-hidden p-3">
          <div className="relative aspect-[4/3.55] overflow-hidden rounded-[24px]">
            <Image alt={pageMeta.businessName} className="object-cover" fill priority sizes="(min-width: 1280px) 36vw, 100vw" src={pageMeta.heroImage} />
            <div className="absolute inset-0 bg-[linear-gradient(180deg,rgba(4,8,12,0.06),rgba(4,8,12,0.58)_100%)]" />
            <div className="absolute inset-x-0 bottom-0 p-5">
              <p className="text-[10px] uppercase tracking-[0.3em] text-[color:var(--demo-accent)]">{pageMeta.sector}</p>
              <p className="mt-3 text-sm leading-7 text-white/82">{pageMeta.tagline}</p>
            </div>
          </div>
        </DemoPanel>
        <div className="grid gap-4 sm:grid-cols-2">
          <DemoPanel className="p-5">
            <p className="text-[10px] uppercase tracking-[0.28em] text-[color:var(--demo-accent)]">{t("Capacidad")}</p>
            <div className="mt-4 space-y-3">
              {hero.metrics.map((metric) => (
                <div className="rounded-[20px] border border-[color:var(--demo-line)] px-4 py-3" key={metric.label}>
                  <p className="font-display text-[1.8rem] leading-none tracking-[-0.04em]">{metric.value}</p>
                  <p className="mt-2 text-sm leading-6 text-[color:var(--demo-muted)]">{metric.label}</p>
                </div>
              ))}
            </div>
          </DemoPanel>
          <DemoPanel className="p-5">
            <p className="text-[10px] uppercase tracking-[0.28em] text-[color:var(--demo-accent)]">{t("Cobertura")}</p>
            <h3 className="mt-4 font-display text-[1.9rem] leading-[0.95] tracking-[-0.04em]">{brand.coverage}</h3>
            <p className="mt-4 text-sm leading-7 text-[color:var(--demo-muted)]">
              {t("Preparado para captar proyectos residenciales, negocio y mantenimiento con lectura de empresa consolidada.")}
            </p>
          </DemoPanel>
        </div>
      </div>
    );
  }

  if (demo.heroLayout === "tech") {
    return (
      <div className="grid gap-4">
        <DemoPanel className="overflow-hidden p-5">
          <div className="rounded-[24px] border border-[color:var(--demo-line)] bg-[linear-gradient(180deg,rgba(77,224,226,0.1),rgba(255,255,255,0.02))] p-5">
            <div className="grid gap-3 sm:grid-cols-2">
              {hero.metrics.map((metric) => (
                <div className="rounded-[20px] border border-[color:var(--demo-line)] bg-[color:var(--demo-surface-soft)] px-4 py-4" key={metric.label}>
                  <p className="font-display text-[1.95rem] leading-none tracking-[-0.04em]">{metric.value}</p>
                  <p className="mt-2 text-sm leading-6 text-[color:var(--demo-muted)]">{metric.label}</p>
                </div>
              ))}
            </div>
            <div className="mt-4 rounded-[22px] border border-[color:var(--demo-line)] p-4">
              <p className="text-[10px] uppercase tracking-[0.28em] text-[color:var(--demo-accent)]">{t("Panel de sistema")}</p>
              <div className="mt-4 grid gap-3 sm:grid-cols-3">
                {[t("Iluminación"), t("Clima"), t("Seguridad")].map((item, index) => (
                  <div className="rounded-[18px] border border-[color:var(--demo-line)] px-3 py-4" key={item}>
                    <p className="text-sm">{item}</p>
                    <div className="mt-3 h-1.5 rounded-full bg-white/6">
                      <div className="h-full rounded-full bg-[color:var(--demo-accent)]" style={{ width: `${72 - index * 14}%` }} />
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </DemoPanel>
        <div className="grid gap-4 sm:grid-cols-2">
          {hero.highlightCards.map((item) => (
            <DemoPanel className="p-5" key={item.title}>
              <p className="text-[10px] uppercase tracking-[0.28em] text-[color:var(--demo-accent)]">{item.label}</p>
              <h3 className="mt-4 font-display text-[1.8rem] leading-[0.96] tracking-[-0.04em]">{item.title}</h3>
              <p className="mt-4 text-sm leading-7 text-[color:var(--demo-muted)]">{item.body}</p>
            </DemoPanel>
          ))}
        </div>
      </div>
    );
  }

  if (demo.heroLayout === "hybrid") {
    return (
      <div className="grid gap-4">
        <DemoPanel className="overflow-hidden p-3">
          <div className="grid gap-3 sm:grid-cols-[1.1fr_0.9fr]">
            <div className="relative aspect-[4/4.2] overflow-hidden rounded-[24px]">
              <Image alt={pageMeta.businessName} className="object-cover" fill priority sizes="(min-width: 1280px) 28vw, 100vw" src={pageMeta.heroImage} />
              <div className="absolute inset-0 bg-[linear-gradient(180deg,rgba(11,10,8,0.05),rgba(11,10,8,0.62)_100%)]" />
            </div>
            <div className="grid gap-3">
              {[
                { label: t("Reforma"), body: t("Obra interior, redistribución y acabados.") },
                { label: t("Electricidad"), body: t("Instalación, cuadros, iluminación y tomas.") },
                { label: t("Fontanería"), body: t("Baños, cocinas y redes de agua.") },
                { label: t("Climatización"), body: t("Confort y eficiencia dentro del proyecto.") }
              ].map((item) => (
                <div className="rounded-[22px] border border-[color:var(--demo-line)] px-4 py-4" key={item.label}>
                  <p className="text-[10px] uppercase tracking-[0.26em] text-[color:var(--demo-accent)]">{item.label}</p>
                  <p className="mt-2 text-sm leading-7 text-[color:var(--demo-muted)]">{item.body}</p>
                </div>
              ))}
            </div>
          </div>
        </DemoPanel>
      </div>
    );
  }

  if (demo.heroLayout === "gallery" || demo.heroLayout === "spa" || demo.heroLayout === "editorial" || demo.heroLayout === "builder") {
    return (
      <div className="grid gap-4">
        <DemoPanel className="overflow-hidden p-3">
          <div className="grid gap-3 sm:grid-cols-[1.08fr_0.92fr]">
            <div className="relative aspect-[4/4.4] overflow-hidden rounded-[26px]">
              <Image alt={pageMeta.businessName} className="object-cover" fill priority sizes="(min-width: 1280px) 30vw, 100vw" src={pageMeta.heroImage} />
              <div className="absolute inset-0 bg-[linear-gradient(180deg,rgba(8,8,8,0.04),rgba(8,8,8,0.5)_100%)]" />
            </div>
            <div className="grid gap-3">
              {projects.items.slice(0, 2).map((project) => (
                <div className="relative overflow-hidden rounded-[24px] border border-[color:var(--demo-line)]" key={project.title}>
                  <div className="relative aspect-[4/3]">
                    <Image alt={project.title} className="object-cover" fill sizes="(min-width: 1280px) 18vw, 100vw" src={project.image} />
                    <div className="absolute inset-0 bg-[linear-gradient(180deg,rgba(10,10,10,0.02),rgba(10,10,10,0.58)_100%)]" />
                    <div className="absolute inset-x-0 bottom-0 p-4">
                      <p className="text-[10px] uppercase tracking-[0.28em] text-[color:var(--demo-accent)]">{project.location}</p>
                      <p className="mt-2 text-sm leading-6 text-white/86">{project.title}</p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </DemoPanel>
        <div className="grid gap-4 sm:grid-cols-2">
          {hero.highlightCards.map((item) => (
            <DemoPanel className="p-5" key={item.title}>
              <p className="text-[10px] uppercase tracking-[0.28em] text-[color:var(--demo-accent)]">{item.label}</p>
              <h3 className="mt-4 font-display text-[1.8rem] leading-[0.96] tracking-[-0.04em]">{item.title}</h3>
              <p className="mt-4 text-sm leading-7 text-[color:var(--demo-muted)]">{item.body}</p>
            </DemoPanel>
          ))}
        </div>
      </div>
    );
  }

  return null;
}

export function LocalServicesPremiumDemoPage({ demo }: LocalServicesPremiumDemoPageProps) {
    const { locale: demoLocale } = useLocale();
const { locale, localizeHref } = useLocale();
  const [submittedName, setSubmittedName] = useState<string | null>(null);
  const isLightTheme = demo.themeKey === "kitchen-light" || demo.themeKey === "bath-spa";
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

        <section className="relative mx-auto max-w-[1600px] px-4 pb-16 sm:px-6 lg:px-8 lg:pb-24">
          <div className="grid gap-8 xl:grid-cols-[0.9fr_1.1fr] xl:items-end xl:gap-10">
            <div>
              <Reveal className="text-[11px] uppercase tracking-[0.34em] text-[color:var(--demo-accent)]" preset="metric">
                {demo.hero.eyebrow}
              </Reveal>
              <RevealText
                as="h1"
                className="mt-6 max-w-[10ch] text-safe font-display text-[clamp(3.15rem,7vw,6.9rem)] leading-[0.84] tracking-[-0.065em]"
              >
                {demo.hero.title}
              </RevealText>
              <Reveal as="p" className="mt-6 max-w-[48rem] text-lg leading-8 text-[color:var(--demo-ink)]/88" preset="text">
                {demo.hero.description}
              </Reveal>

              <Reveal className="mt-7 flex flex-wrap gap-3" preset="cta" delay={0.08}>
                <Button className={cn("px-7", chrome.accentButton)} href={demo.quoteHref}>
                  {demo.pageMeta.primaryCta}
                </Button>
                <a
                  className={cn(
                    "inline-flex min-h-12 items-center justify-center rounded-full px-6 text-sm font-medium transition",
                    chrome.secondaryButton
                  )}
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
              </Reveal>

              <Reveal className="mt-7 flex flex-wrap gap-2.5" preset="card" delay={0.12}>
                {demo.hero.badges.map((badge) => (
                  <span
                    className="rounded-full border border-[color:var(--demo-line)] bg-[color:var(--demo-surface-soft)] px-4 py-2 text-[11px] uppercase tracking-[0.22em] text-[color:var(--demo-ink)]/74 backdrop-blur-xl"
                    key={badge}
                  >
                    {badge}
                  </span>
                ))}
              </Reveal>

              <Reveal className="mt-8 grid gap-3 sm:grid-cols-3" preset="card" delay={0.16}>
                {demo.hero.metrics.map((metric) => (
                  <DemoPanel className={cn("px-5 py-6", chrome.surface)} key={metric.label}>
                    <p className="font-display text-[2.1rem] leading-none tracking-[-0.04em]">{metric.value}</p>
                    <p className="mt-3 text-sm leading-7 text-[color:var(--demo-muted)]">{metric.label}</p>
                  </DemoPanel>
                ))}
              </Reveal>
            </div>

            <Reveal preset="card" delay={0.08}>
              <HeroAside demo={demo} t={t} />
            </Reveal>
          </div>
        </section>
      </div>

      <div className="space-y-16 pb-24 lg:space-y-24 lg:pb-28">
        <SectionShell
          body={t("Cada demo define concepto visual, paleta, tono de marca y estructura comercial. Esta sección hace visible esa capa estratégica para vender mejor la referencia.")}
          eyebrow={t("Dirección visual")}
          id="direccion"
          title={t("Una pieza vendible necesita sistema, no solo una home bonita.")}
        >
          <div className="grid gap-4 lg:grid-cols-2">
            <Reveal preset="card">
              <DemoPanel className={cn("p-6", chrome.surface)}>
                <p className="text-[10px] uppercase tracking-[0.28em] text-[color:var(--demo-accent)]">{t("Concepto")}</p>
                <h3 className="mt-4 font-display text-[2rem] leading-[0.95] tracking-[-0.04em]">{demo.concept.visualConcept}</h3>
              </DemoPanel>
            </Reveal>
            <Reveal preset="card" delay={0.04}>
              <DemoPanel className={cn("p-6", chrome.surface)}>
                <p className="text-[10px] uppercase tracking-[0.28em] text-[color:var(--demo-accent)]">{t("Tono")}</p>
                <h3 className="mt-4 font-display text-[2rem] leading-[0.95] tracking-[-0.04em]">{demo.concept.tone}</h3>
              </DemoPanel>
            </Reveal>
            <Reveal preset="card" delay={0.08}>
              <DemoPanel className={cn("p-6", chrome.surface)}>
                <p className="text-[10px] uppercase tracking-[0.28em] text-[color:var(--demo-accent)]">{t("Paleta")}</p>
                <div className="mt-5 flex flex-wrap gap-2.5">
                  {demo.concept.palette.map((color) => (
                    <span
                      className="rounded-full border border-[color:var(--demo-line)] bg-[color:var(--demo-surface-soft)] px-4 py-2 text-[11px] uppercase tracking-[0.22em] text-[color:var(--demo-ink)]/76"
                      key={color}
                    >
                      {color}
                    </span>
                  ))}
                </div>
              </DemoPanel>
            </Reveal>
            <Reveal preset="card" delay={0.12}>
              <DemoPanel className={cn("p-6", chrome.surface)}>
                <p className="text-[10px] uppercase tracking-[0.28em] text-[color:var(--demo-accent)]">{t("Estructura comercial")}</p>
                <div className="mt-4 grid gap-3">
                  {demo.concept.structure.map((item) => (
                    <div className="flex items-center gap-3 rounded-[18px] border border-[color:var(--demo-line)] px-4 py-3" key={item}>
                      <ArrowRight className="h-4 w-4 text-[color:var(--demo-accent)]" />
                      <p className="text-sm leading-7 text-[color:var(--demo-muted)]">{item}</p>
                    </div>
                  ))}
                </div>
              </DemoPanel>
            </Reveal>
          </div>
        </SectionShell>

        <SectionShell body={demo.trust.body} eyebrow={demo.trust.eyebrow} id="confianza" title={demo.trust.heading}>
          <div className="grid gap-4">
            <div className="grid gap-4 lg:grid-cols-3">
              {demo.trust.stats.map((item, index) => (
                <Reveal delay={index * 0.04} key={item.label} preset="card">
                  <DemoPanel className={cn("p-6", chrome.surface)}>
                    <p className="font-display text-[2.55rem] leading-none tracking-[-0.05em]">{item.value}</p>
                    <p className="mt-3 text-base leading-7">{item.label}</p>
                    <p className="mt-3 text-sm leading-7 text-[color:var(--demo-muted)]">{item.detail}</p>
                  </DemoPanel>
                </Reveal>
              ))}
            </div>
            <Reveal preset="card" delay={0.08}>
              <DemoPanel className={cn("p-6 sm:p-7", chrome.surface)}>
                <div className="grid gap-3 sm:grid-cols-2">
                  {demo.trust.assurances.map((item) => (
                    <div className="flex items-start gap-3 rounded-[20px] border border-[color:var(--demo-line)] bg-[color:var(--demo-surface-soft)] px-4 py-4" key={item}>
                      <BadgeCheck className="mt-0.5 h-4 w-4 shrink-0 text-[color:var(--demo-accent)]" />
                      <p className="text-sm leading-7 text-[color:var(--demo-muted)]">{item}</p>
                    </div>
                  ))}
                </div>
              </DemoPanel>
            </Reveal>
          </div>
        </SectionShell>

        <SectionShell body={demo.services.body} eyebrow={demo.services.eyebrow} id="servicios" title={demo.services.heading}>
          <div className="grid gap-4 lg:grid-cols-2">
            {demo.services.items.map((service, index) => {
              const Icon = iconMap[service.icon];
              return (
                <Reveal delay={index * 0.05} key={service.title} preset="card">
                  <motion.div transition={{ duration: 0.28, ease: premiumEase }} whileHover={{ y: -6 }}>
                    <DemoPanel className={cn("h-full p-6 sm:p-7", chrome.surface)}>
                      <div className="flex items-start justify-between gap-4">
                        <div className="rounded-[18px] border border-[color:var(--demo-line)] bg-[color:var(--demo-accent-soft)] p-3">
                          <Icon className="h-5 w-5 text-[color:var(--demo-accent)]" />
                        </div>
                        <span className="text-[10px] uppercase tracking-[0.28em] text-[color:var(--demo-accent)]">{`0${index + 1}`}</span>
                      </div>
                      <h3 className="mt-6 max-w-[15ch] font-display text-[2.2rem] leading-[0.95] tracking-[-0.045em]">{service.title}</h3>
                      <p className="mt-4 text-sm leading-8 text-[color:var(--demo-muted)]">{service.body}</p>
                      <div className="mt-5 flex flex-wrap gap-2">
                        {service.bullets.map((bullet) => (
                          <span
                            className="rounded-full border border-[color:var(--demo-line)] bg-[color:var(--demo-surface-soft)] px-3 py-1.5 text-[11px] uppercase tracking-[0.22em] text-[color:var(--demo-ink)]/74"
                            key={bullet}
                          >
                            {bullet}
                          </span>
                        ))}
                      </div>
                    </DemoPanel>
                  </motion.div>
                </Reveal>
              );
            })}
          </div>
        </SectionShell>

        <SectionShell body={demo.projects.body} eyebrow={demo.projects.eyebrow} id="proyectos" title={demo.projects.heading}>
          <div className="grid gap-4 xl:grid-cols-3">
            {demo.projects.items.map((project, index) => (
              <Reveal delay={index * 0.05} key={project.title} preset="card">
                <motion.div transition={{ duration: 0.28, ease: premiumEase }} whileHover={{ y: -6 }}>
                  <DemoPanel className={cn("h-full overflow-hidden p-3", chrome.surface)}>
                    <div className="relative aspect-[4/3.35] overflow-hidden rounded-[24px]">
                      <Image alt={project.title} className="object-cover transition duration-700 hover:scale-[1.04]" fill sizes="(min-width: 1280px) 24vw, 100vw" src={project.image} />
                      <div className="absolute inset-0 bg-[linear-gradient(180deg,rgba(10,10,10,0.02),rgba(10,10,10,0.62)_100%)]" />
                      <div className="absolute inset-x-0 bottom-0 p-5">
                        <p className="text-[10px] uppercase tracking-[0.28em] text-[color:var(--demo-accent)]">{project.location}</p>
                        <h3 className="mt-3 font-display text-[2rem] leading-[0.95] tracking-[-0.045em] text-white">{project.title}</h3>
                      </div>
                    </div>
                    <div className="px-2 pb-2 pt-5">
                      <p className="text-[10px] uppercase tracking-[0.26em] text-[color:var(--demo-accent)]">{project.service}</p>
                      <p className="mt-3 text-sm leading-7 text-[color:var(--demo-muted)]">{project.summary}</p>
                      <div className="mt-4 rounded-[20px] border border-[color:var(--demo-line)] bg-[color:var(--demo-surface-soft)] px-4 py-4">
                        <p className="text-sm leading-7">{project.result}</p>
                      </div>
                    </div>
                  </DemoPanel>
                </motion.div>
              </Reveal>
            ))}
          </div>
        </SectionShell>

        <SectionShell body={demo.process.body} eyebrow={demo.process.eyebrow} id="proceso" title={demo.process.heading}>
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
        </SectionShell>

        <SectionShell body={demo.testimonials.body} eyebrow={demo.testimonials.eyebrow} id="resenas" title={demo.testimonials.heading}>
          <div className="grid gap-4 xl:grid-cols-[1.08fr_0.92fr]">
            <div className="grid gap-4">
              {demo.testimonials.items.map((item, index) => (
                <Reveal delay={index * 0.05} key={item.author} preset="card">
                  <DemoPanel className={cn("p-6 sm:p-7", chrome.surface)}>
                    <p className="font-display text-[2.1rem] leading-[1] tracking-[-0.03em]">“</p>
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
                <p className="text-[10px] uppercase tracking-[0.28em] text-[color:var(--demo-accent)]">{t("Datos de contacto visibles")}</p>
                <h3 className="mt-5 max-w-[12ch] font-display text-[2.4rem] leading-[0.94] tracking-[-0.05em]">{demo.brand.shortName} · {demo.brand.location}</h3>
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
                    className={cn(
                      "inline-flex min-h-12 items-center justify-center rounded-full px-6 text-sm font-medium transition",
                      chrome.accentButton
                    )}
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
                    {t("Escribir por WhatsApp")}
                  </a>
                </div>
              </DemoPanel>
            </Reveal>
          </div>
        </SectionShell>

        <SectionShell body={demo.contact.body} eyebrow={demo.contact.eyebrow} id="contacto" title={demo.contact.heading}>
          <div className="grid gap-4 xl:grid-cols-[0.9fr_1.1fr]">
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

            <Reveal delay={0.05} preset="card">
              <DemoPanel className={cn("p-6 sm:p-7", chrome.surface)}>
                <form className="grid gap-4" onSubmit={handleSubmit}>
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
                    placeholder={t("Zona / barrio / municipio")}
                  />
                  <Textarea
                    className="min-h-[144px] border-[color:var(--demo-line)] bg-[color:var(--demo-surface-soft)] text-[color:var(--demo-ink)] placeholder:text-[color:var(--demo-muted)]"
                    name="message"
                    placeholder={t("Describe brevemente el trabajo, la avería o la reforma que necesitas.")}
                  />
                  <div className="flex flex-wrap gap-3">
                    <button className={cn("inline-flex min-h-12 items-center justify-center rounded-full px-6 text-sm font-medium transition", chrome.accentButton)} type="submit">
                      {t("Enviar solicitud")}
                    </button>
                    <Button className={cn("px-6", chrome.secondaryButton)} href={demo.quoteHref} variant="ghost">
                      {t("Ir al formulario completo")}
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
          </div>
        </SectionShell>

        <SectionShell
          body={t("Las FAQs están seleccionadas para atacar objeciones reales del sector y ayudar a cerrar visitas o presupuestos.")}
          eyebrow={demo.faq.eyebrow}
          id="faq"
          title={demo.faq.heading}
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
        </SectionShell>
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
              <h2 className="mt-4 max-w-[14ch] font-display text-[clamp(2.1rem,4vw,3.6rem)] leading-[0.94] tracking-[-0.055em]">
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
