"use client";

import Image from "next/image";
import Link from "next/link";
import { useState, type CSSProperties } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowLeft, ArrowUpRight, Check, Sparkles } from "lucide-react";

import { CatalogDemoBridge } from "@/components/demo/catalog-demo-bridge";
import { Reveal, RevealText, premiumEase } from "@/components/motion/reveal";
import { Button } from "@/components/ui/button";
import type { PremiumInteriorArchitectureDemoDefinition } from "@/lib/demo/premium-interior-architecture-demo";
import { premiumInteriorArchitectureDemo } from "@/lib/demo/premium-interior-architecture-demo";
import {
  getSimilarRequestHrefFromQuoteHref,
  shouldUseDocumentNavigationHref
} from "@/lib/marketing/similar-request";
import { cn } from "@/lib/utils";
import { useLocale } from "@/components/i18n/locale-provider";
import { localizeDemoNode } from "@/lib/i18n/demo-translations";

type PremiumInteriorArchitectureDemoPageProps = {
  demo?: PremiumInteriorArchitectureDemoDefinition;
};

const panelClassName =
  "rounded-[34px] border border-[var(--interior-line)] bg-[linear-gradient(180deg,var(--interior-panel),rgba(246,241,234,0.72))] shadow-[0_28px_90px_rgba(17,14,11,0.08)] backdrop-blur-2xl";

const softPanelClassName =
  "rounded-[28px] border border-[var(--interior-line)] bg-[linear-gradient(180deg,var(--interior-panel-soft),rgba(255,255,255,0.5))] backdrop-blur-2xl";

function getThemeStyle(): CSSProperties {
  return {
    ["--interior-bg" as string]: "#f4efe8",
    ["--interior-panel" as string]: "rgba(255, 255, 255, 0.76)",
    ["--interior-panel-soft" as string]: "rgba(255, 255, 255, 0.56)",
    ["--interior-line" as string]: "rgba(98, 84, 72, 0.12)",
    ["--interior-line-strong" as string]: "rgba(98, 84, 72, 0.22)",
    ["--interior-ink" as string]: "#181310",
    ["--interior-muted" as string]: "rgba(24, 19, 16, 0.64)",
    ["--interior-accent" as string]: "#8a7259",
    ["--interior-accent-soft" as string]: "rgba(138, 114, 89, 0.12)",
    ["--interior-orbit" as string]: "rgba(162, 154, 144, 0.2)",
    ["--interior-font-display" as string]: "\"Iowan Old Style\", \"Palatino Linotype\", \"Book Antiqua\", Georgia, serif"
  };
}

function InteriorSectionIntro({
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
        <div
          className={cn(
            "inline-flex items-center gap-2 rounded-full border border-[var(--interior-line)] bg-[var(--interior-panel-soft)] px-4 py-2 text-[10px] uppercase tracking-[0.3em] text-[var(--interior-muted)] backdrop-blur-xl",
            align === "center" ? "justify-center" : ""
          )}
        >
          <Sparkles className="h-3.5 w-3.5 text-[var(--interior-accent)]" />
          {eyebrow}
        </div>
      </Reveal>
      <RevealText
        as="h2"
        className={cn(
          "mt-5 text-safe [font-family:var(--interior-font-display)] text-[clamp(2.6rem,5vw,5.1rem)] leading-[0.88] tracking-[-0.06em] text-[var(--interior-ink)]",
          align === "center" ? "mx-auto max-w-[12ch]" : "max-w-[12ch]"
        )}
        delay={0.04}
      >
        {title}
      </RevealText>
      <Reveal as="p" className="mt-5 text-base leading-8 text-[var(--interior-muted)] sm:text-lg" delay={0.08} preset="text">
        {body}
      </Reveal>
    </div>
  );
}

export function PremiumInteriorArchitectureDemoPage({
  demo = premiumInteriorArchitectureDemo
}: PremiumInteriorArchitectureDemoPageProps) {
    const { locale: demoLocale } = useLocale();
const [activeProjectIndex, setActiveProjectIndex] = useState(0);
  const activeProject = demo.projects.items[activeProjectIndex] ?? demo.projects.items[0];

  return localizeDemoNode( (
    <main
      className="min-h-screen overflow-x-hidden bg-[var(--interior-bg)] text-[var(--interior-ink)] [background-image:radial-gradient(circle_at_top_left,rgba(138,114,89,0.12),transparent_24%),radial-gradient(circle_at_84%_16%,rgba(162,154,144,0.12),transparent_22%),linear-gradient(180deg,#f4efe8,#efe6dc_44%,#f6f1ea)]"
      style={getThemeStyle()}
    >
      <div className="relative overflow-hidden">
        <div className="pointer-events-none absolute inset-0">
          <div className="absolute left-[8%] top-[4rem] h-[22rem] w-[22rem] rounded-full border border-[var(--interior-orbit)] opacity-38" />
          <div className="absolute left-[14%] top-[9rem] h-[30rem] w-[30rem] rounded-full border border-[var(--interior-orbit)] opacity-22" />
          <div className="absolute right-[-10rem] top-[-4rem] h-[24rem] w-[24rem] rounded-full bg-[radial-gradient(circle,rgba(138,114,89,0.1),transparent_62%)] blur-3xl" />
        </div>

        <div className="relative mx-auto max-w-[1600px] px-4 pb-8 pt-4 sm:px-6 lg:px-8 lg:pb-12 lg:pt-6">
          <div className="flex items-start justify-between gap-4">
            <Link
              className="inline-flex items-center gap-2 rounded-full border border-[var(--interior-line)] bg-[var(--interior-panel-soft)] px-4 py-2.5 text-[11px] uppercase tracking-[0.26em] text-[var(--interior-ink)]/74 backdrop-blur-2xl transition hover:-translate-y-0.5 hover:border-[var(--interior-line-strong)]"
              href={demo.backHref}
            >
              <ArrowLeft className="h-3.5 w-3.5" />
              Volver al catálogo
            </Link>

            <div className="hidden items-center gap-3 md:flex">
              <div className="hidden items-center gap-3 lg:flex">
                {demo.navigation.map((item) => (
                  <Link
                    className="rounded-full border border-transparent px-4 py-2 text-[11px] uppercase tracking-[0.24em] text-[var(--interior-ink)]/48 transition hover:border-[var(--interior-line)] hover:text-[var(--interior-ink)]"
                    href={item.href}
                    key={item.href}
                  >
                    {item.label}
                  </Link>
                ))}
              </div>
              <Button
                className="min-h-10 shrink-0 border border-[var(--interior-line)] bg-[linear-gradient(180deg,rgba(138,114,89,0.14),rgba(138,114,89,0.06))] px-5 text-[11px] uppercase tracking-[0.24em] text-[var(--interior-ink)] hover:border-[var(--interior-line-strong)] hover:bg-[rgba(138,114,89,0.12)]"
                href={demo.quoteHref}
                variant="ghost"
              >
                Solicitar este estilo
              </Button>
            </div>
          </div>
        </div>

        <section className="relative mx-auto max-w-[1600px] px-4 pb-16 sm:px-6 lg:px-8 lg:pb-24">
          <div className="grid gap-8 xl:grid-cols-[0.82fr_1.18fr] xl:items-end xl:gap-10">
            <div>
              <Reveal className="text-[11px] uppercase tracking-[0.34em] text-[var(--interior-accent)]" preset="metric">
                {demo.hero.eyebrow}
              </Reveal>
              <RevealText
                as="h1"
                className="mt-6 max-w-[9ch] text-safe [font-family:var(--interior-font-display)] text-[clamp(3.5rem,9vw,7.2rem)] leading-[0.82] tracking-[-0.075em] text-[var(--interior-ink)]"
              >
                {demo.hero.title}
              </RevealText>
              <Reveal as="p" className="mt-6 max-w-[46rem] text-lg leading-8 text-[var(--interior-ink)]/82" preset="text">
                {demo.hero.statement}
              </Reveal>
              <Reveal as="p" className="mt-5 max-w-[44rem] text-sm leading-8 text-[var(--interior-muted)]" preset="text" delay={0.06}>
                {demo.hero.description}
              </Reveal>

              <Reveal className="mt-8 flex flex-wrap gap-3" preset="card" delay={0.12}>
                <Button
                  className="min-h-12 border border-[var(--interior-line)] bg-[linear-gradient(180deg,rgba(138,114,89,0.14),rgba(138,114,89,0.06))] px-7 text-[12px] uppercase tracking-[0.24em] text-[var(--interior-ink)] hover:border-[var(--interior-line-strong)] hover:bg-[rgba(138,114,89,0.12)]"
                  href={demo.quoteHref}
                  variant="ghost"
                >
                  {demo.pageMeta.primaryCta}
                </Button>
                <Button
                  className="min-h-12 border border-[var(--interior-line)] bg-[var(--interior-panel-soft)] px-7 text-[12px] uppercase tracking-[0.24em] text-[var(--interior-ink)]/84 hover:bg-white/40"
                  href="#projects"
                  variant="ghost"
                >
                  {demo.pageMeta.secondaryCta}
                </Button>
              </Reveal>

              <Reveal className="mt-8 flex flex-wrap gap-2.5" preset="card" delay={0.16}>
                {demo.hero.badges.map((badge) => (
                  <div
                    className="rounded-full border border-[var(--interior-line)] bg-[var(--interior-panel-soft)] px-4 py-2 text-[11px] uppercase tracking-[0.22em] text-[var(--interior-ink)]/64 backdrop-blur-xl"
                    key={badge}
                  >
                    {badge}
                  </div>
                ))}
              </Reveal>

              <Reveal className="mt-8 grid gap-4 sm:grid-cols-3" preset="card" delay={0.18}>
                {demo.hero.metrics.map((metric) => (
                  <div className={softPanelClassName} key={metric.label}>
                    <div className="px-5 py-5">
                      <p className="[font-family:var(--interior-font-display)] text-[2.3rem] leading-none tracking-[-0.05em] text-[var(--interior-ink)]">
                        {metric.value}
                      </p>
                      <p className="mt-3 text-sm leading-7 text-[var(--interior-muted)]">{metric.label}</p>
                    </div>
                  </div>
                ))}
              </Reveal>
            </div>

            <Reveal className={panelClassName} delay={0.08} preset="image">
              <div className="p-3">
                <div className="relative aspect-[5/5.9] overflow-hidden rounded-[30px]">
                  <Image
                    alt={demo.pageMeta.businessName}
                    className="object-cover"
                    fill
                    priority
                    sizes="(min-width: 1280px) 48vw, 100vw"
                    src={demo.pageMeta.heroImage}
                  />
                  <div className="absolute inset-0 bg-[linear-gradient(180deg,rgba(18,14,10,0.02),rgba(18,14,10,0.12)_30%,rgba(18,14,10,0.46)_100%)]" />
                  <div className="absolute inset-x-0 bottom-0 p-6 sm:p-7">
                    <p className="text-[11px] uppercase tracking-[0.28em] text-[var(--interior-accent)]">{demo.pageMeta.sector}</p>
                    <p className="mt-3 max-w-[24rem] text-sm leading-7 text-white/78">{demo.pageMeta.tagline}</p>
                  </div>
                </div>
              </div>
            </Reveal>
          </div>
        </section>
      </div>

      <div className="space-y-16 pb-16 lg:space-y-24 lg:pb-24">
        <section className="mx-auto max-w-[1600px] px-4 sm:px-6 lg:px-8" id="projects">
          <InteriorSectionIntro eyebrow={demo.projects.eyebrow} title={demo.projects.heading} body={demo.projects.body} />

          <div className="mt-8 grid gap-4 lg:grid-cols-12">
            {demo.projects.items.map((project, index) => (
              <Reveal
                className={cn(index === 0 ? "lg:col-span-7" : "lg:col-span-5")}
                delay={index * 0.05}
                key={project.title}
                preset="image"
              >
                <motion.button
                  className={cn(panelClassName, "block w-full overflow-hidden p-3 text-left")}
                  onClick={() => setActiveProjectIndex(index)}
                  type="button"
                  whileHover={{ y: -4 }}
                >
                  <div className={cn("relative overflow-hidden rounded-[28px]", index === 0 ? "aspect-[5/4.2]" : "aspect-[4/5.2]")}>
                    <Image
                      alt={project.alt}
                      className="object-cover transition duration-700 ease-out hover:scale-[1.03]"
                      fill
                      sizes="(min-width: 1280px) 42vw, 100vw"
                      src={project.image}
                    />
                    <div className="absolute inset-0 bg-[linear-gradient(180deg,rgba(18,14,10,0.02),rgba(18,14,10,0.12)_36%,rgba(18,14,10,0.5)_100%)]" />
                    <div className="absolute inset-x-0 bottom-0 p-5 sm:p-6">
                      <p className="text-[10px] uppercase tracking-[0.3em] text-[var(--interior-accent)]">
                        {project.category} · {project.location} · {project.year}
                      </p>
                      <h3 className="mt-3 text-safe [font-family:var(--interior-font-display)] text-[clamp(2rem,4vw,3rem)] leading-[0.9] tracking-[-0.055em] text-white">
                        {project.title}
                      </h3>
                      <p className="mt-3 max-w-[30rem] text-sm leading-7 text-white/76">{project.summary}</p>
                    </div>
                  </div>
                </motion.button>
              </Reveal>
            ))}
          </div>
        </section>

        <section className="mx-auto max-w-[1600px] px-4 sm:px-6 lg:px-8">
          <InteriorSectionIntro
            eyebrow="Project detail previews"
            title="Each project preview balances atmosphere, project logic, and quieter commercial framing."
            body="The project detail layer stays secondary to the imagery, but it gives enough clarity for a prospective client to understand what the studio actually does and how transformation is approached."
          />

          <div className="mt-8 grid gap-4 xl:grid-cols-[0.54fr_1.46fr]">
            <Reveal className={panelClassName} preset="card">
              <div className="grid gap-2 p-4">
                {demo.projects.items.map((project, index) => {
                  const active = activeProjectIndex === index;

                  return (
                    <button
                      className={cn(
                        "rounded-[22px] border px-4 py-4 text-left transition",
                        active
                          ? "border-[var(--interior-line-strong)] bg-[rgba(138,114,89,0.08)]"
                          : "border-[var(--interior-line)] bg-[var(--interior-panel-soft)] hover:bg-white/40"
                      )}
                      key={project.title}
                      onClick={() => setActiveProjectIndex(index)}
                      type="button"
                    >
                      <p className="text-[10px] uppercase tracking-[0.28em] text-[var(--interior-accent)]">
                        {project.location} · {project.year}
                      </p>
                      <p className="mt-3 [font-family:var(--interior-font-display)] text-[1.9rem] leading-[0.94] tracking-[-0.045em] text-[var(--interior-ink)]">
                        {project.title}
                      </p>
                    </button>
                  );
                })}
              </div>
            </Reveal>

            <Reveal className={panelClassName} preset="card">
              <AnimatePresence mode="wait">
                <motion.div
                  animate={{ opacity: 1, y: 0 }}
                  className="grid gap-5 p-4 sm:p-5 lg:grid-cols-[1.04fr_0.96fr]"
                  exit={{ opacity: 0, y: 12 }}
                  initial={{ opacity: 0, y: 12 }}
                  key={activeProject.title}
                  transition={{ duration: 0.42, ease: premiumEase }}
                >
                  <div className="relative aspect-[4/4.9] overflow-hidden rounded-[28px]">
                    <Image
                      alt={activeProject.alt}
                      className="object-cover"
                      fill
                      sizes="(min-width: 1280px) 38vw, 100vw"
                      src={activeProject.image}
                    />
                  </div>

                  <div className="flex flex-col justify-between gap-6">
                    <div>
                      <p className="text-[10px] uppercase tracking-[0.28em] text-[var(--interior-accent)]">
                        {activeProject.category} · {activeProject.location}
                      </p>
                      <h3 className="mt-4 text-safe [font-family:var(--interior-font-display)] text-[clamp(2.2rem,4vw,3.4rem)] leading-[0.9] tracking-[-0.055em] text-[var(--interior-ink)]">
                        {activeProject.title}
                      </h3>
                      <p className="mt-4 text-base leading-8 text-[var(--interior-ink)]/82">{activeProject.summary}</p>
                      <p className="mt-4 text-sm leading-8 text-[var(--interior-muted)]">{activeProject.detail}</p>
                    </div>
                    {(() => {
                      const similarRequestHref = getSimilarRequestHrefFromQuoteHref(demo.quoteHref);

                      if (shouldUseDocumentNavigationHref(similarRequestHref)) {
                        return (
                          <a
                            className="inline-flex items-center gap-2 text-sm uppercase tracking-[0.24em] text-[var(--interior-ink)]/74 transition hover:text-[var(--interior-ink)]"
                            href={similarRequestHref}
                          >
                            Contacto
                            <ArrowUpRight className="h-4 w-4" />
                          </a>
                        );
                      }

                      return (
                        <Link
                          className="inline-flex items-center gap-2 text-sm uppercase tracking-[0.24em] text-[var(--interior-ink)]/74 transition hover:text-[var(--interior-ink)]"
                          href={similarRequestHref}
                        >
                          Contacto
                          <ArrowUpRight className="h-4 w-4" />
                        </Link>
                      );
                    })()}
                  </div>
                </motion.div>
              </AnimatePresence>
            </Reveal>
          </div>
        </section>

        <section className="mx-auto max-w-[1600px] px-4 sm:px-6 lg:px-8" id="studio">
          <InteriorSectionIntro eyebrow={demo.philosophy.eyebrow} title={demo.philosophy.heading} body={demo.philosophy.body} />

          <div className="mt-8 grid gap-4 xl:grid-cols-[0.92fr_1.08fr]">
            <Reveal className={panelClassName} preset="image">
              <div className="relative aspect-[4/4.9] overflow-hidden rounded-[30px] p-3">
                <div className="relative h-full overflow-hidden rounded-[24px]">
                  <Image
                    alt="Interior architecture studio workspace with material samples"
                    className="object-cover"
                    fill
                    sizes="(min-width: 1280px) 36vw, 100vw"
                    src={demo.philosophy.image}
                  />
                </div>
              </div>
            </Reveal>

            <div className="grid gap-4">
              {demo.philosophy.notes.map((note, index) => (
                <Reveal className={panelClassName} delay={index * 0.05} key={note} preset="card">
                  <div className="flex items-start gap-4 p-6 sm:p-7">
                    <div className="rounded-full border border-[var(--interior-line)] bg-[var(--interior-accent-soft)] p-3">
                      <Check className="h-4 w-4 text-[var(--interior-accent)]" />
                    </div>
                    <p className="text-sm leading-8 text-[var(--interior-ink)]/76">{note}</p>
                  </div>
                </Reveal>
              ))}
            </div>
          </div>
        </section>

        <section className="mx-auto max-w-[1600px] px-4 sm:px-6 lg:px-8" id="services">
          <InteriorSectionIntro eyebrow={demo.services.eyebrow} title={demo.services.heading} body={demo.services.body} />

          <div className="mt-8 grid gap-4 lg:grid-cols-3">
            {demo.services.items.map((item, index) => (
              <Reveal className={panelClassName} delay={index * 0.05} key={item.title} preset="card">
                <div className="p-6 sm:p-7">
                  <p className="text-[10px] uppercase tracking-[0.28em] text-[var(--interior-accent)]">{`Service 0${index + 1}`}</p>
                  <h3 className="mt-4 text-safe [font-family:var(--interior-font-display)] text-[2.15rem] leading-[0.92] tracking-[-0.05em] text-[var(--interior-ink)]">
                    {item.title}
                  </h3>
                  <p className="mt-4 text-sm leading-8 text-[var(--interior-muted)]">{item.body}</p>
                  <div className="mt-5 rounded-[22px] border border-[var(--interior-line)] bg-[var(--interior-panel-soft)] px-4 py-4 text-sm leading-7 text-[var(--interior-ink)]/72">
                    {item.note}
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
        </section>

        <section className="mx-auto max-w-[1600px] px-4 sm:px-6 lg:px-8" id="approach">
          <InteriorSectionIntro eyebrow={demo.approach.eyebrow} title={demo.approach.heading} body={demo.approach.body} />

          <div className="mt-8 grid gap-4 lg:grid-cols-3">
            {demo.approach.blocks.map((item, index) => (
              <Reveal className={panelClassName} delay={index * 0.05} key={item.caption} preset="card">
                <div className="p-6 sm:p-7">
                  <p className="text-[10px] uppercase tracking-[0.28em] text-[var(--interior-accent)]">Before</p>
                  <p className="mt-3 text-sm leading-8 text-[var(--interior-muted)]">{item.before}</p>
                  <p className="mt-6 text-[10px] uppercase tracking-[0.28em] text-[var(--interior-accent)]">After</p>
                  <p className="mt-3 text-sm leading-8 text-[var(--interior-muted)]">{item.after}</p>
                  <p className="mt-6 [font-family:var(--interior-font-display)] text-[1.9rem] leading-[0.94] tracking-[-0.045em] text-[var(--interior-ink)]">
                    {item.caption}
                  </p>
                </div>
              </Reveal>
            ))}
          </div>
        </section>

        <section className="mx-auto max-w-[1600px] px-4 sm:px-6 lg:px-8">
          <InteriorSectionIntro eyebrow={demo.trust.eyebrow} title={demo.trust.heading} body={demo.trust.body} />

          <div className="mt-8 grid gap-4 xl:grid-cols-[0.72fr_1.28fr]">
            <Reveal className={panelClassName} preset="card">
              <div className="grid gap-3 p-6 sm:p-7">
                {demo.trust.mentions.map((item) => (
                  <div
                    className="rounded-[22px] border border-[var(--interior-line)] bg-[var(--interior-panel-soft)] px-4 py-4 text-sm leading-7 text-[var(--interior-ink)]/72"
                    key={item}
                  >
                    {item}
                  </div>
                ))}
              </div>
            </Reveal>

            <div className="grid gap-4 md:grid-cols-2">
              {demo.trust.testimonials.map((item, index) => (
                <Reveal className={panelClassName} delay={index * 0.05} key={item.author} preset="card">
                  <div className="p-6 sm:p-7">
                    <p className="text-safe [font-family:var(--interior-font-display)] text-[2.15rem] leading-[0.98] tracking-[-0.05em] text-[var(--interior-ink)]">
                      “{item.quote}”
                    </p>
                    <p className="mt-6 text-sm font-medium text-[var(--interior-ink)]">{item.author}</p>
                    <p className="mt-1 text-sm leading-7 text-[var(--interior-muted)]">{item.role}</p>
                  </div>
                </Reveal>
              ))}
            </div>
          </div>
        </section>

        <section className="mx-auto max-w-[1600px] px-4 sm:px-6 lg:px-8" id="contact">
          <Reveal className={panelClassName} preset="card">
            <div className="grid gap-8 p-6 sm:p-8 lg:grid-cols-[0.92fr_1.08fr] lg:items-end lg:p-10">
              <div>
                <p className="text-[11px] uppercase tracking-[0.32em] text-[var(--interior-accent)]">{demo.contact.eyebrow}</p>
                <h2 className="mt-5 max-w-[10ch] text-safe [font-family:var(--interior-font-display)] text-[clamp(2.7rem,4vw,4.9rem)] leading-[0.88] tracking-[-0.06em] text-[var(--interior-ink)]">
                  {demo.contact.heading}
                </h2>
                <p className="mt-5 max-w-[44rem] text-sm leading-8 text-[var(--interior-muted)]">{demo.contact.body}</p>
                <div className="mt-8 flex flex-wrap gap-3">
                  <Button
                    className="min-h-12 border border-[var(--interior-line)] bg-[linear-gradient(180deg,rgba(138,114,89,0.14),rgba(138,114,89,0.06))] px-7 text-[12px] uppercase tracking-[0.24em] text-[var(--interior-ink)] hover:border-[var(--interior-line-strong)] hover:bg-[rgba(138,114,89,0.12)]"
                    href={demo.quoteHref}
                    variant="ghost"
                  >
                    {demo.pageMeta.primaryCta}
                  </Button>
                  <Button
                    className="min-h-12 border border-[var(--interior-line)] bg-[var(--interior-panel-soft)] px-7 text-[12px] uppercase tracking-[0.24em] text-[var(--interior-ink)]/84 hover:bg-white/40"
                    href="/book"
                    variant="ghost"
                  >
                    Solicitar consulta
                  </Button>
                </div>
              </div>

              <div className="grid gap-4 lg:grid-cols-[0.88fr_1.12fr]">
                <div className="grid gap-3">
                  {demo.contact.bullets.map((item) => (
                    <div className={softPanelClassName} key={item}>
                      <div className="flex items-start gap-3 px-4 py-4 text-sm leading-7 text-[var(--interior-ink)]/74">
                        <Check className="mt-1 h-4 w-4 shrink-0 text-[var(--interior-accent)]" />
                        <span>{item}</span>
                      </div>
                    </div>
                  ))}
                </div>

                <div className={softPanelClassName}>
                  <div className="grid gap-3 p-5">
                    {demo.contact.details.map((item) => (
                      <div className="rounded-[20px] border border-[var(--interior-line)] bg-[rgba(255,255,255,0.36)] px-4 py-4" key={item.label}>
                        <p className="text-[10px] uppercase tracking-[0.28em] text-[var(--interior-accent)]">{item.label}</p>
                        <p className="mt-3 text-sm leading-7 text-[var(--interior-ink)]/74">{item.value}</p>
                      </div>
                    ))}
                    <Link
                      className="mt-2 inline-flex items-center gap-2 text-sm uppercase tracking-[0.24em] text-[var(--interior-ink)]/72 transition hover:text-[var(--interior-ink)]"
                      href={demo.quoteHref}
                    >
                      Abrir briefing de consulta
                      <ArrowUpRight className="h-4 w-4" />
                    </Link>
                  </div>
                </div>
              </div>
            </div>
          </Reveal>
        </section>
      </div>
      <CatalogDemoBridge backHref={demo.backHref} businessName={demo.pageMeta.businessName} quoteHref={demo.quoteHref} sector={demo.pageMeta.sector} />
    </main>
  ), { locale: demoLocale });
}
