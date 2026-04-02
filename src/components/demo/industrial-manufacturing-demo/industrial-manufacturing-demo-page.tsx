"use client";

import type { CSSProperties, ReactNode } from "react";
import Image from "next/image";
import Link from "next/link";
import {
  ArrowLeft,
  ArrowUpRight,
  Boxes,
  Building2,
  Check,
  ChevronRight,
  Gauge,
  Mail,
  MapPin,
  Phone,
  ShieldCheck,
  Workflow
} from "lucide-react";

import { CatalogDemoBridge } from "@/components/demo/catalog-demo-bridge";
import { Reveal, RevealText } from "@/components/motion/reveal";
import { Button } from "@/components/ui/button";
import type { IndustrialManufacturingDemoDefinition } from "@/lib/demo/industrial-manufacturing-demo";
import { industrialManufacturingDemo } from "@/lib/demo/industrial-manufacturing-demo";
import { cn } from "@/lib/utils";
import { useLocale } from "@/components/i18n/locale-provider";
import { localizeDemoNode } from "@/lib/i18n/demo-translations";

type IndustrialManufacturingDemoPageProps = {
  demo?: IndustrialManufacturingDemoDefinition;
};

const containerClass = "mx-auto w-full max-w-[1560px] px-4 sm:px-6 lg:px-8";
const displayFontClass = "[font-family:var(--plant-font-display)]";
const bodyFontClass = "[font-family:var(--plant-font-body)]";

function getThemeStyle(): CSSProperties {
  return {
    ["--plant-bg" as string]: "#0d1722",
    ["--plant-bg-soft" as string]: "#f3f6f9",
    ["--plant-bg-elevated" as string]: "#172332",
    ["--plant-panel" as string]: "rgba(13, 22, 33, 0.92)",
    ["--plant-panel-soft" as string]: "rgba(255, 255, 255, 0.78)",
    ["--plant-line" as string]: "rgba(255, 255, 255, 0.12)",
    ["--plant-line-strong" as string]: "rgba(12, 22, 34, 0.16)",
    ["--plant-ink" as string]: "#0f1823",
    ["--plant-ink-light" as string]: "#f6f3ec",
    ["--plant-muted" as string]: "#5d6a79",
    ["--plant-muted-dark" as string]: "rgba(226, 233, 241, 0.74)",
    ["--plant-accent" as string]: "#d58b17",
    ["--plant-accent-soft" as string]: "rgba(213, 139, 23, 0.14)",
    ["--plant-steel" as string]: "#dfe6ed",
    ["--plant-grid" as string]: "rgba(255, 255, 255, 0.07)",
    ["--plant-font-display" as string]: "\"Iowan Old Style\", \"Palatino Linotype\", Georgia, serif",
    ["--plant-font-body" as string]: "\"Avenir Next\", \"Plus Jakarta Sans\", \"Segoe UI\", sans-serif"
  };
}

function SectionHeading({
  eyebrow,
  title,
  body,
  invert = false,
  className
}: {
  eyebrow: string;
  title: string;
  body: string;
  invert?: boolean;
  className?: string;
}) {
  return (
    <div className={cn("max-w-3xl space-y-5", className)}>
      <Reveal preset="metric">
        <span
          className={cn(
            "inline-flex items-center gap-2 rounded-full border px-4 py-2 text-[10px] uppercase tracking-[0.28em]",
            invert
              ? "border-white/12 bg-white/[0.05] text-[color:var(--plant-muted-dark)]"
              : "border-[color:var(--plant-line-strong)] bg-[color:var(--plant-accent-soft)] text-[#9a6512]"
          )}
        >
          <ShieldCheck className="h-3.5 w-3.5" />
          {eyebrow}
        </span>
      </Reveal>
      <RevealText
        as="h2"
        className={cn(
          displayFontClass,
          "text-[clamp(2.6rem,4vw,4.7rem)] leading-[0.92] tracking-[-0.055em]",
          invert ? "text-[color:var(--plant-ink-light)]" : "text-[color:var(--plant-ink)]"
        )}
      >
        {title}
      </RevealText>
      <Reveal
        as="p"
        className={cn(
          bodyFontClass,
          "max-w-[58rem] text-base leading-8 sm:text-lg",
          invert ? "text-[color:var(--plant-muted-dark)]" : "text-[color:var(--plant-muted)]"
        )}
        delay={0.08}
        preset="text"
      >
        {body}
      </Reveal>
    </div>
  );
}

function LightPanel({
  children,
  className
}: {
  children: ReactNode;
  className?: string;
}) {
  return (
    <div
      className={cn(
        "rounded-[30px] border border-[color:var(--plant-line-strong)] bg-white shadow-[0_24px_70px_rgba(15,24,35,0.06)]",
        className
      )}
    >
      {children}
    </div>
  );
}

function DarkPanel({
  children,
  className
}: {
  children: ReactNode;
  className?: string;
}) {
  return (
    <div
      className={cn(
        "rounded-[30px] border border-[color:var(--plant-line)] bg-[linear-gradient(180deg,rgba(18,29,43,0.94),rgba(11,19,29,0.96))] shadow-[0_30px_90px_rgba(2,8,17,0.34)]",
        className
      )}
    >
      {children}
    </div>
  );
}

function HeroButton({
  href,
  children,
  variant = "primary"
}: {
  href: string;
  children: ReactNode;
  variant?: "primary" | "secondary";
}) {
  return (
    <Button
      className={cn(
        "min-h-12 rounded-[14px] px-6 text-sm font-medium tracking-[0.02em]",
        variant === "primary"
          ? "border border-[#d58b17] bg-[#d58b17] text-[#0e1722] shadow-none hover:border-[#e0a33d] hover:bg-[#e0a33d]"
          : "border border-white/16 bg-transparent text-white hover:border-white/28 hover:bg-white/[0.06]"
      )}
      href={href}
      variant="ghost"
    >
      {children}
    </Button>
  );
}

function CapabilityIcon({ code }: { code: string }) {
  return (
    <div className="flex h-14 w-14 items-center justify-center rounded-[16px] border border-[color:var(--plant-line-strong)] bg-[color:var(--plant-accent-soft)] text-[13px] font-semibold tracking-[0.24em] text-[#9a6512]">
      {code}
    </div>
  );
}

function PlantBlueprint() {
  return (
    <DarkPanel className="relative overflow-hidden p-6 sm:p-8">
      <div className="pointer-events-none absolute inset-0 opacity-60">
        <div className="absolute inset-0 bg-[linear-gradient(rgba(255,255,255,0.06)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.06)_1px,transparent_1px)] bg-[size:46px_46px]" />
        <div className="absolute left-[-4rem] top-[-5rem] h-48 w-48 rounded-full bg-[radial-gradient(circle,rgba(213,139,23,0.22),transparent_70%)] blur-3xl" />
        <div className="absolute bottom-[-5rem] right-[-4rem] h-56 w-56 rounded-full bg-[radial-gradient(circle,rgba(98,128,154,0.26),transparent_72%)] blur-3xl" />
      </div>

      <div className="relative space-y-6">
        <div className="grid gap-4 lg:grid-cols-[1.08fr_0.92fr]">
          <div className="rounded-[24px] border border-white/12 bg-white/[0.04] p-4">
            <div className="grid gap-3 sm:grid-cols-2">
              <div className="rounded-[20px] border border-white/10 bg-[#111d29] p-4">
                <p className="text-[10px] uppercase tracking-[0.26em] text-white/46">Zone A</p>
                <div className="mt-4 space-y-2.5">
                  <div className="h-4 rounded-full bg-[linear-gradient(90deg,#d58b17,#4d3a12)]" />
                  <div className="h-4 w-4/5 rounded-full bg-white/10" />
                  <div className="h-4 w-3/5 rounded-full bg-white/10" />
                </div>
              </div>
              <div className="rounded-[20px] border border-white/10 bg-[#101924] p-4">
                <p className="text-[10px] uppercase tracking-[0.26em] text-white/46">Zone B</p>
                <div className="mt-4 grid grid-cols-3 gap-2">
                  <div className="h-16 rounded-[14px] bg-white/8" />
                  <div className="h-16 rounded-[14px] bg-white/8" />
                  <div className="h-16 rounded-[14px] bg-[linear-gradient(180deg,rgba(213,139,23,0.24),rgba(213,139,23,0.08))]" />
                </div>
              </div>
            </div>
            <div className="mt-3 rounded-[20px] border border-white/10 bg-[#0f1822] p-4">
              <div className="flex items-center justify-between gap-4">
                <p className="text-[10px] uppercase tracking-[0.26em] text-white/46">Material and internal flow</p>
                <Workflow className="h-4 w-4 text-[#d8a24c]" />
              </div>
              <div className="mt-5 flex items-center gap-3">
                <div className="h-2 w-16 rounded-full bg-[#d58b17]" />
                <ChevronRight className="h-4 w-4 text-white/40" />
                <div className="h-2 w-20 rounded-full bg-white/18" />
                <ChevronRight className="h-4 w-4 text-white/40" />
                <div className="h-2 w-14 rounded-full bg-white/18" />
                <ChevronRight className="h-4 w-4 text-white/40" />
                <div className="h-2 w-24 rounded-full bg-[#8ca3b6]" />
              </div>
            </div>
          </div>

          <div className="rounded-[24px] border border-white/12 bg-[linear-gradient(180deg,rgba(247,244,238,0.94),rgba(203,214,224,0.56))] p-5 text-[color:var(--plant-ink)]">
            <p className="text-[10px] uppercase tracking-[0.28em] text-[#8f6722]">Facility control board</p>
            <div className="mt-5 space-y-4">
              <div className="rounded-[20px] bg-[#0e1823] p-4 text-white">
                <p className="text-[10px] uppercase tracking-[0.26em] text-white/46">Live production view</p>
                <div className="mt-4 grid grid-cols-3 gap-3">
                  <div className="rounded-[16px] bg-white/8 px-3 py-4">
                    <p className="text-2xl font-semibold">14</p>
                    <p className="mt-1 text-xs text-white/58">CNC</p>
                  </div>
                  <div className="rounded-[16px] bg-white/8 px-3 py-4">
                    <p className="text-2xl font-semibold">11</p>
                    <p className="mt-1 text-xs text-white/58">Forming</p>
                  </div>
                  <div className="rounded-[16px] bg-[linear-gradient(180deg,rgba(213,139,23,0.38),rgba(213,139,23,0.2))] px-3 py-4 text-[#0e1823]">
                    <p className="text-2xl font-semibold">17</p>
                    <p className="mt-1 text-xs text-[#3f2c10]">Assembly</p>
                  </div>
                </div>
              </div>
              <div className="rounded-[18px] border border-[#cad4dd] bg-white/84 p-4">
                <p className="text-sm font-medium text-[color:var(--plant-ink)]">Metrology and release traceability</p>
                <p className="mt-2 text-sm leading-7 text-[color:var(--plant-muted)]">
                  Inspection points, lot release and revision management are surfaced as plant signals, not buried in fine print.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </DarkPanel>
  );
}

export function IndustrialManufacturingDemoPage({
  demo = industrialManufacturingDemo
}: IndustrialManufacturingDemoPageProps) {
    const { locale: demoLocale } = useLocale();
return localizeDemoNode( (
    <main
      className={cn(bodyFontClass, "min-h-screen bg-[color:var(--plant-bg-soft)] text-[color:var(--plant-ink)]")}
      style={getThemeStyle()}
    >
      <header className="sticky top-0 z-40 border-b border-black/6 bg-white/95 backdrop-blur-xl">
        <div className={cn(containerClass, "flex min-h-[78px] items-center justify-between gap-6")}>
          <div className="flex items-center gap-5">
            <Link
              className="inline-flex items-center gap-2 rounded-full border border-black/8 bg-[#f7f9fb] px-3 py-2 text-[11px] uppercase tracking-[0.24em] text-[#506171] transition hover:border-black/14 hover:bg-white"
              href={demo.backHref}
            >
              <ArrowLeft className="h-3.5 w-3.5" />
              Catalog
            </Link>
            <div>
              <p className={cn(displayFontClass, "text-lg leading-none tracking-[-0.03em] text-[#172331]")}>Asteron</p>
              <p className="mt-1 text-[11px] uppercase tracking-[0.26em] text-[#667585]">Manufacturing Group</p>
            </div>
          </div>

          <nav className="hidden items-center gap-7 text-sm text-[#536476] lg:flex">
            {demo.navigation.map((item) => (
              <a className="transition hover:text-[#111b26]" href={item.href} key={item.href}>
                {item.label}
              </a>
            ))}
          </nav>

          <Button
            className="min-h-11 rounded-[12px] border border-[#d58b17] bg-[#d58b17] px-5 text-sm text-[#0d1722] shadow-none hover:border-[#e0a33d] hover:bg-[#e0a33d]"
            href={demo.quoteHref}
            variant="ghost"
          >
            Pedir propuesta
          </Button>
        </div>
      </header>

      <section className="relative overflow-hidden bg-[color:var(--plant-bg)] text-[color:var(--plant-ink-light)]">
        <div className="pointer-events-none absolute inset-0">
          <div className="absolute inset-0 bg-[linear-gradient(rgba(255,255,255,0.05)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.05)_1px,transparent_1px)] bg-[size:32px_32px]" />
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_right,rgba(213,139,23,0.16),transparent_26%),radial-gradient(circle_at_14%_18%,rgba(109,143,170,0.18),transparent_24%)]" />
        </div>

        <div className={cn(containerClass, "relative py-14 sm:py-18 lg:py-24")}>
          <div className="grid gap-10 xl:grid-cols-[0.9fr_1.1fr] xl:items-center">
            <div>
              <Reveal preset="metric">
                <div className="inline-flex items-center gap-2 rounded-full border border-[#5b4a20] bg-[rgba(213,139,23,0.16)] px-4 py-2 text-[10px] uppercase tracking-[0.28em] text-[#d7a14b]">
                  <span className="h-2 w-2 rounded-full bg-[#d58b17]" />
                  {demo.hero.eyebrow}
                </div>
              </Reveal>

              <RevealText
                as="h1"
                className={cn(
                  displayFontClass,
                  "mt-7 max-w-[11ch] text-[clamp(3.2rem,7vw,6rem)] leading-[0.9] tracking-[-0.06em] text-[color:var(--plant-ink-light)]"
                )}
              >
                {demo.hero.title}
              </RevealText>

              <Reveal as="p" className="mt-6 max-w-[44rem] text-lg leading-8 text-white/82" delay={0.06} preset="text">
                {demo.hero.statement}
              </Reveal>
              <Reveal as="p" className="mt-5 max-w-[46rem] text-sm leading-8 text-[color:var(--plant-muted-dark)]" delay={0.12} preset="text">
                {demo.hero.description}
              </Reveal>

              <Reveal className="mt-8 flex flex-wrap gap-3" delay={0.16} preset="card">
                <HeroButton href={demo.quoteHref}>{demo.pageMeta.primaryCta}</HeroButton>
                <HeroButton href="#plant" variant="secondary">
                  {demo.pageMeta.secondaryCta}
                </HeroButton>
              </Reveal>

              <Reveal className="mt-8 flex flex-wrap gap-2.5" delay={0.2} preset="card">
                {demo.hero.chips.map((chip) => (
                  <span
                    className="rounded-full border border-white/12 bg-white/[0.04] px-4 py-2 text-[11px] uppercase tracking-[0.22em] text-white/64"
                    key={chip}
                  >
                    {chip}
                  </span>
                ))}
              </Reveal>
            </div>

            <Reveal className="relative" delay={0.08} preset="card">
              <DarkPanel className="overflow-hidden p-3 shadow-[0_36px_130px_rgba(0,0,0,0.34)]">
                <div className="relative overflow-hidden rounded-[26px]">
                  <Image
                    alt={demo.pageMeta.businessName}
                    className="h-auto w-full"
                    height={1000}
                    priority
                    sizes="(min-width: 1280px) 48vw, 100vw"
                    src={demo.pageMeta.heroImage}
                    width={1600}
                  />
                </div>

                <div className="relative mx-auto -mt-12 w-[92%] rounded-[24px] bg-[#f7f4ee] shadow-[0_22px_80px_rgba(8,13,20,0.32)]">
                  <div className="grid gap-0 md:grid-cols-3">
                    {demo.hero.stats.map((stat, index) => (
                      <div
                        className={cn(
                          "px-5 py-5 text-center",
                          index < demo.hero.stats.length - 1 ? "border-b border-[#d8d6d1] md:border-b-0 md:border-r" : undefined
                        )}
                        key={stat.label}
                      >
                        <p className={cn(displayFontClass, "text-[2.1rem] leading-none tracking-[-0.045em] text-[#0f1823]")}>{stat.value}</p>
                        <p className="mt-2 text-sm text-[#66717f]">{stat.label}</p>
                      </div>
                    ))}
                  </div>
                </div>
              </DarkPanel>
            </Reveal>
          </div>
        </div>
      </section>

      <section className="border-b border-black/6 bg-[#f7f9fb] py-6">
        <div className={cn(containerClass, "grid gap-3 md:grid-cols-4")}>
          {[
            "Plant-first commercial narrative",
            "Capability before decoration",
            "Operational credibility for B2B buyers",
            "RFQ and contact path built for sourcing teams"
          ].map((item) => (
            <div
              className="rounded-[20px] border border-black/8 bg-white px-4 py-4 text-sm text-[#5d6978] shadow-[0_18px_40px_rgba(15,24,35,0.04)]"
              key={item}
            >
              {item}
            </div>
          ))}
        </div>
      </section>

      <section className="py-18 scroll-mt-24 sm:py-24" id="about">
        <div className={cn(containerClass, "grid gap-12 xl:grid-cols-[0.82fr_1.18fr] xl:items-start")}>
          <SectionHeading
            body={demo.overview.body}
            eyebrow={demo.overview.eyebrow}
            title={demo.overview.heading}
          />

          <div className="space-y-5">
            <div className="grid gap-4 lg:grid-cols-3">
              {demo.overview.metrics.map((item, index) => (
                <Reveal
                  className="h-full"
                  delay={index * 0.05}
                  key={item.label}
                  preset="card"
                >
                  <LightPanel className="h-full p-6">
                    <p className="text-[10px] uppercase tracking-[0.28em] text-[#8c98a6]">{item.label}</p>
                    <p className={cn(displayFontClass, "mt-4 text-[2.4rem] leading-[0.92] tracking-[-0.05em] text-[color:var(--plant-ink)]")}>
                      {item.value}
                    </p>
                    <p className="mt-4 text-sm leading-7 text-[color:var(--plant-muted)]">{item.detail}</p>
                  </LightPanel>
                </Reveal>
              ))}
            </div>

            <div className="grid gap-4 lg:grid-cols-3">
              {demo.overview.pillars.map((pillar, index) => (
                <Reveal
                  className="h-full"
                  delay={0.12 + index * 0.05}
                  key={pillar.title}
                  preset="card"
                >
                  <LightPanel className="h-full p-6">
                    <div className="flex items-center gap-3">
                      {index === 0 ? (
                        <Gauge className="h-5 w-5 text-[#a36814]" />
                      ) : index === 1 ? (
                        <Building2 className="h-5 w-5 text-[#a36814]" />
                      ) : (
                        <Boxes className="h-5 w-5 text-[#a36814]" />
                      )}
                      <h3 className="text-lg font-semibold text-[color:var(--plant-ink)]">{pillar.title}</h3>
                    </div>
                    <p className="mt-4 text-sm leading-7 text-[color:var(--plant-muted)]">{pillar.body}</p>
                  </LightPanel>
                </Reveal>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="scroll-mt-24 border-y border-black/6 bg-white py-18 sm:py-24" id="capabilities">
        <div className={cn(containerClass, "space-y-12")}>
          <SectionHeading
            body={demo.capabilities.body}
            eyebrow={demo.capabilities.eyebrow}
            title={demo.capabilities.heading}
          />

          <div className="grid gap-4 lg:grid-cols-2 xl:grid-cols-4">
            {demo.capabilities.items.map((item, index) => (
              <Reveal className="h-full" delay={index * 0.05} key={item.title} preset="card">
                <LightPanel className="flex h-full flex-col p-6">
                  <CapabilityIcon code={item.code} />
                  <h3 className={cn(displayFontClass, "mt-8 text-[2rem] leading-[0.94] tracking-[-0.045em] text-[color:var(--plant-ink)]")}>
                    {item.title}
                  </h3>
                  <p className="mt-4 flex-1 text-sm leading-7 text-[color:var(--plant-muted)]">{item.body}</p>
                  <div className="mt-6 rounded-[16px] border border-[color:var(--plant-line-strong)] bg-[#f7f9fb] px-4 py-3 text-sm text-[#6b7786]">
                    {item.note}
                  </div>
                </LightPanel>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="scroll-mt-24 py-18 sm:py-24" id="plant">
        <div className={cn(containerClass, "grid gap-12 xl:grid-cols-[0.8fr_1.2fr]")}>
          <SectionHeading
            body={demo.plant.body}
            eyebrow={demo.plant.eyebrow}
            title={demo.plant.heading}
          />

          <div className="space-y-5">
            <Reveal preset="card">
              <PlantBlueprint />
            </Reveal>

            <div className="grid gap-4 lg:grid-cols-2">
              {demo.plant.zones.map((zone, index) => (
                <Reveal className="h-full" delay={index * 0.05} key={zone.name} preset="card">
                  <LightPanel className="h-full p-6">
                    <p className="text-[10px] uppercase tracking-[0.28em] text-[#8c98a6]">{zone.name}</p>
                    <p className="mt-4 text-sm leading-7 text-[color:var(--plant-muted)]">{zone.body}</p>
                  </LightPanel>
                </Reveal>
              ))}
            </div>

            <div className="grid gap-4 lg:grid-cols-3">
              {demo.plant.indicators.map((indicator, index) => (
                <Reveal className="h-full" delay={0.12 + index * 0.05} key={indicator.label} preset="card">
                  <DarkPanel className="h-full p-5 text-white">
                    <p className="text-[10px] uppercase tracking-[0.28em] text-white/46">{indicator.label}</p>
                    <p className={cn(displayFontClass, "mt-4 text-[1.8rem] leading-[0.96] tracking-[-0.04em] text-white")}>
                      {indicator.value}
                    </p>
                  </DarkPanel>
                </Reveal>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="border-y border-black/6 bg-[#eef2f6] py-18 sm:py-24">
        <div className={cn(containerClass, "space-y-12")}>
          <SectionHeading
            body={demo.sectors.body}
            eyebrow={demo.sectors.eyebrow}
            title={demo.sectors.heading}
          />

          <div className="grid gap-4 lg:grid-cols-2 xl:grid-cols-4">
            {demo.sectors.items.map((item, index) => (
              <Reveal className="h-full" delay={index * 0.05} key={item.title} preset="card">
                <LightPanel className="flex h-full flex-col p-6">
                  <p className="text-[10px] uppercase tracking-[0.28em] text-[#8c98a6]">Sector fit</p>
                  <h3 className={cn(displayFontClass, "mt-5 text-[1.9rem] leading-[0.96] tracking-[-0.045em] text-[color:var(--plant-ink)]")}>
                    {item.title}
                  </h3>
                  <p className="mt-4 flex-1 text-sm leading-7 text-[color:var(--plant-muted)]">{item.body}</p>
                  <div className="mt-6 inline-flex w-fit items-center gap-2 rounded-full border border-[color:var(--plant-line-strong)] bg-white px-3 py-1.5 text-[11px] uppercase tracking-[0.2em] text-[#6f7d8c]">
                    <ChevronRight className="h-3.5 w-3.5 text-[#a36814]" />
                    {item.emphasis}
                  </div>
                </LightPanel>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="scroll-mt-24 bg-[color:var(--plant-bg)] py-18 text-white sm:py-24" id="quality">
        <div className={cn(containerClass, "space-y-12")}>
          <SectionHeading
            body={demo.quality.body}
            eyebrow={demo.quality.eyebrow}
            invert
            title={demo.quality.heading}
          />

          <div className="grid gap-5 xl:grid-cols-[1.12fr_0.88fr]">
            <Reveal preset="card">
              <DarkPanel className="p-6 sm:p-8">
                <div className="grid gap-3 sm:grid-cols-2">
                  {demo.quality.standards.map((item, index) => (
                    <div
                      className="flex items-start gap-3 rounded-[20px] border border-white/10 bg-white/[0.04] px-4 py-4"
                      key={item}
                    >
                      <Check className={cn("mt-0.5 h-4 w-4 shrink-0", index === 0 ? "text-[#d9a24c]" : "text-[#9fb2c3]")} />
                      <p className="text-sm leading-7 text-white/78">{item}</p>
                    </div>
                  ))}
                </div>
              </DarkPanel>
            </Reveal>

            <div className="grid gap-4">
              {demo.quality.metrics.map((metric, index) => (
                <Reveal key={metric.label} delay={index * 0.05} preset="card">
                  <div className="rounded-[28px] border border-white/10 bg-[linear-gradient(180deg,rgba(255,255,255,0.06),rgba(255,255,255,0.03))] px-6 py-6">
                    <p className={cn(displayFontClass, "text-[2.3rem] leading-none tracking-[-0.05em] text-white")}>{metric.value}</p>
                    <p className="mt-3 text-sm leading-7 text-white/70">{metric.label}</p>
                  </div>
                </Reveal>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="scroll-mt-24 bg-white py-18 sm:py-24" id="process">
        <div className={cn(containerClass, "space-y-12")}>
          <SectionHeading
            body={demo.process.body}
            eyebrow={demo.process.eyebrow}
            title={demo.process.heading}
          />

          <div className="grid gap-4 lg:grid-cols-2 xl:grid-cols-4">
            {demo.process.steps.map((step, index) => (
              <Reveal className="h-full" delay={index * 0.05} key={step.step} preset="card">
                <LightPanel className="flex h-full flex-col p-6">
                  <div className="flex items-center justify-between gap-4">
                    <span className="rounded-full border border-[color:var(--plant-line-strong)] bg-[color:var(--plant-accent-soft)] px-3 py-1 text-[10px] uppercase tracking-[0.28em] text-[#9a6512]">
                      Step {step.step}
                    </span>
                    <Workflow className="h-4 w-4 text-[#9a6512]" />
                  </div>
                  <h3 className={cn(displayFontClass, "mt-7 text-[1.95rem] leading-[0.96] tracking-[-0.045em] text-[color:var(--plant-ink)]")}>
                    {step.title}
                  </h3>
                  <p className="mt-4 text-sm leading-7 text-[color:var(--plant-muted)]">{step.body}</p>
                </LightPanel>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="scroll-mt-24 bg-[#eef3f7] py-18 sm:py-24" id="contact">
        <div className={cn(containerClass, "space-y-8")}>
          <Reveal preset="card">
            <DarkPanel className="overflow-hidden">
              <div className="grid gap-0 xl:grid-cols-[1.02fr_0.98fr]">
                <div className="relative p-7 sm:p-9">
                  <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_top_left,rgba(213,139,23,0.2),transparent_28%)]" />
                  <div className="relative">
                    <SectionHeading
                      body={demo.contact.body}
                      className="max-w-[42rem]"
                      eyebrow={demo.contact.eyebrow}
                      invert
                      title={demo.contact.heading}
                    />

                    <div className="mt-8 grid gap-3">
                      {demo.contact.details.map((detail) => (
                        <div
                          className="flex items-center justify-between gap-4 rounded-[20px] border border-white/10 bg-white/[0.05] px-4 py-4"
                          key={detail.label}
                        >
                          <p className="text-[11px] uppercase tracking-[0.24em] text-white/44">{detail.label}</p>
                          <p className="text-sm text-white/78">{detail.value}</p>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>

                <div className="border-t border-white/8 bg-[#111c28] p-7 sm:p-9 xl:border-l xl:border-t-0">
                  <p className="text-[11px] uppercase tracking-[0.28em] text-[#d7a14b]">Recommended next step</p>
                  <div className="mt-6 space-y-3">
                    {demo.contact.bullets.map((bullet) => (
                      <div className="flex items-start gap-3" key={bullet}>
                        <Check className="mt-1 h-4 w-4 shrink-0 text-[#d7a14b]" />
                        <p className="text-sm leading-7 text-white/76">{bullet}</p>
                      </div>
                    ))}
                  </div>

                  <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
                    <HeroButton href={demo.quoteHref}>{demo.pageMeta.primaryCta}</HeroButton>
                    <HeroButton href="#capabilities" variant="secondary">
                      Review capabilities
                    </HeroButton>
                  </div>

                  <div className="mt-8 grid gap-4 text-sm text-white/64 sm:grid-cols-3">
                    <div className="flex items-center gap-2">
                      <MapPin className="h-4 w-4 text-[#d7a14b]" />
                      Bilbao industrial corridor
                    </div>
                    <div className="flex items-center gap-2">
                      <Mail className="h-4 w-4 text-[#d7a14b]" />
                      sales@asteron-manufacturing.demo
                    </div>
                    <div className="flex items-center gap-2">
                      <Phone className="h-4 w-4 text-[#d7a14b]" />
                      +34 944 20 18 42
                    </div>
                  </div>
                </div>
              </div>
            </DarkPanel>
          </Reveal>
        </div>
      </section>

      <CatalogDemoBridge
        backHref={demo.backHref}
        businessName={demo.pageMeta.businessName}
        className="bg-[#eef3f7] pb-0 pt-0"
        quoteHref={demo.quoteHref}
        sector="Fabricación industrial"
      />

      <footer className="border-t border-black/8 bg-white py-10">
        <div className={cn(containerClass, "grid gap-8 lg:grid-cols-[1.2fr_0.8fr_0.8fr]")}>
          <div>
            <p className={cn(displayFontClass, "text-[2rem] leading-none tracking-[-0.04em] text-[#13202d]")}>Asteron Manufacturing Group</p>
            <p className="mt-4 max-w-[42rem] text-sm leading-8 text-[#5d6978]">{demo.footer.tagline}</p>
          </div>

          <div>
            <p className="text-[11px] uppercase tracking-[0.28em] text-[#7a8796]">Navigation</p>
            <div className="mt-4 grid gap-3">
              {demo.footer.links.map((item) => (
                <a className="inline-flex items-center gap-2 text-sm text-[#233140] transition hover:text-[#0f1823]" href={item.href} key={item.href}>
                  <ArrowUpRight className="h-3.5 w-3.5" />
                  {item.label}
                </a>
              ))}
            </div>
          </div>

          <div>
            <p className="text-[11px] uppercase tracking-[0.28em] text-[#7a8796]">Contact</p>
            <div className="mt-4 space-y-3 text-sm text-[#233140]">
              <p>{demo.footer.address}</p>
              <p>{demo.footer.email}</p>
              <p>{demo.footer.phone}</p>
            </div>
          </div>
        </div>
      </footer>
    </main>
  ), { locale: demoLocale });
}
