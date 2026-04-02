"use client";

import Image from "next/image";
import Link from "next/link";
import { useState, type CSSProperties } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowLeft, ArrowUpRight, Check, Sparkles } from "lucide-react";

import { CatalogDemoBridge } from "@/components/demo/catalog-demo-bridge";
import { Reveal, RevealText, premiumEase } from "@/components/motion/reveal";
import { Button } from "@/components/ui/button";
import type { PremiumPortfolioDemoDefinition } from "@/lib/demo/premium-portfolio-demo";
import { premiumPortfolioDemo } from "@/lib/demo/premium-portfolio-demo";
import { cn } from "@/lib/utils";
import { useLocale } from "@/components/i18n/locale-provider";
import { localizeDemoNode } from "@/lib/i18n/demo-translations";

type PremiumPortfolioDemoPageProps = {
  demo?: PremiumPortfolioDemoDefinition;
};

const panelClassName =
  "rounded-[34px] border border-[var(--portfolio-line)] bg-[linear-gradient(180deg,var(--portfolio-panel),rgba(8,10,14,0.88))] shadow-[0_36px_120px_rgba(0,0,0,0.38)] backdrop-blur-2xl";

const softPanelClassName =
  "rounded-[28px] border border-[var(--portfolio-line)] bg-[linear-gradient(180deg,var(--portfolio-panel-soft),rgba(255,255,255,0.02))] backdrop-blur-2xl";

function getThemeStyle(): CSSProperties {
  return {
    ["--portfolio-bg" as string]: "#0a0a0f",
    ["--portfolio-panel" as string]: "rgba(14, 14, 19, 0.84)",
    ["--portfolio-panel-soft" as string]: "rgba(255, 255, 255, 0.04)",
    ["--portfolio-line" as string]: "rgba(230, 224, 214, 0.12)",
    ["--portfolio-line-strong" as string]: "rgba(230, 224, 214, 0.22)",
    ["--portfolio-ink" as string]: "#f3eee5",
    ["--portfolio-muted" as string]: "rgba(236, 230, 221, 0.7)",
    ["--portfolio-accent" as string]: "#d6bf97",
    ["--portfolio-accent-soft" as string]: "rgba(214, 191, 151, 0.16)",
    ["--portfolio-orbit" as string]: "rgba(153, 174, 205, 0.16)",
    ["--portfolio-font-display" as string]: "\"Iowan Old Style\", \"Palatino Linotype\", \"Book Antiqua\", Georgia, serif"
  };
}

function PortfolioSectionIntro({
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
            "inline-flex items-center gap-2 rounded-full border border-[var(--portfolio-line)] bg-[var(--portfolio-panel-soft)] px-4 py-2 text-[10px] uppercase tracking-[0.3em] text-[var(--portfolio-muted)] backdrop-blur-xl",
            align === "center" ? "justify-center" : ""
          )}
        >
          <Sparkles className="h-3.5 w-3.5 text-[var(--portfolio-accent)]" />
          {eyebrow}
        </div>
      </Reveal>
      <RevealText
        as="h2"
        className={cn(
          "mt-5 text-safe [font-family:var(--portfolio-font-display)] text-[clamp(2.7rem,5vw,5.2rem)] leading-[0.88] tracking-[-0.06em] text-[var(--portfolio-ink)]",
          align === "center" ? "mx-auto max-w-[12ch]" : "max-w-[12ch]"
        )}
        delay={0.04}
      >
        {title}
      </RevealText>
      <Reveal as="p" className="mt-5 text-base leading-8 text-[var(--portfolio-muted)] sm:text-lg" delay={0.08} preset="text">
        {body}
      </Reveal>
    </div>
  );
}

export function PremiumPortfolioDemoPage({ demo = premiumPortfolioDemo }: PremiumPortfolioDemoPageProps) {
    const { locale: demoLocale } = useLocale();
const [activeProjectIndex, setActiveProjectIndex] = useState(0);
  const activeProject = demo.featuredProjects.items[activeProjectIndex] ?? demo.featuredProjects.items[0];

  return localizeDemoNode( (
    <main
      className="min-h-screen overflow-x-hidden bg-[var(--portfolio-bg)] text-[var(--portfolio-ink)] [background-image:radial-gradient(circle_at_top_left,rgba(214,191,151,0.12),transparent_22%),radial-gradient(circle_at_84%_14%,rgba(153,174,205,0.12),transparent_18%),linear-gradient(180deg,#0a0a0f,#0d0d12_42%,#09090d)]"
      style={getThemeStyle()}
    >
      <div className="relative overflow-hidden">
        <div className="pointer-events-none absolute inset-0">
          <div className="absolute left-[6%] top-[7rem] h-[24rem] w-[24rem] rounded-full border border-[var(--portfolio-orbit)] opacity-40" />
          <div className="absolute left-[10%] top-[3rem] h-[34rem] w-[34rem] rounded-full border border-[var(--portfolio-orbit)] opacity-30" />
          <div className="absolute right-[8%] top-[10rem] h-[18rem] w-[18rem] rounded-full border border-[var(--portfolio-orbit)] opacity-30" />
          <div className="absolute right-[-8rem] top-[-2rem] h-[28rem] w-[28rem] rounded-full bg-[radial-gradient(circle,rgba(214,191,151,0.14),transparent_62%)] blur-3xl" />
        </div>

        <div className="relative mx-auto max-w-[1600px] px-4 pb-8 pt-4 sm:px-6 lg:px-8 lg:pb-12 lg:pt-6">
          <div className="flex items-start justify-between gap-4">
            <Link
              className="inline-flex items-center gap-2 rounded-full border border-[var(--portfolio-line)] bg-[var(--portfolio-panel-soft)] px-4 py-2.5 text-[11px] uppercase tracking-[0.26em] text-[var(--portfolio-ink)]/76 backdrop-blur-2xl transition hover:-translate-y-0.5 hover:border-[var(--portfolio-line-strong)]"
              href={demo.backHref}
            >
              <ArrowLeft className="h-3.5 w-3.5" />
              Volver al catálogo
            </Link>

            <div className="hidden items-center gap-3 md:flex">
              <div className="hidden items-center gap-3 lg:flex">
                {demo.navigation.map((item) => (
                  <Link
                    className="rounded-full border border-transparent px-4 py-2 text-[11px] uppercase tracking-[0.24em] text-[var(--portfolio-ink)]/56 transition hover:border-[var(--portfolio-line)] hover:text-[var(--portfolio-ink)]"
                    href={item.href}
                    key={item.href}
                  >
                    {item.label}
                  </Link>
                ))}
              </div>
              <Button
                className="min-h-10 shrink-0 border border-[var(--portfolio-line)] bg-[linear-gradient(180deg,rgba(214,191,151,0.18),rgba(214,191,151,0.08))] px-5 text-[11px] uppercase tracking-[0.24em] text-[var(--portfolio-ink)] hover:border-[var(--portfolio-line-strong)] hover:bg-[rgba(214,191,151,0.14)]"
                href={demo.quoteHref}
                variant="ghost"
              >
                Solicitar este estilo
              </Button>
            </div>
          </div>
        </div>

        <section className="relative mx-auto max-w-[1600px] px-4 pb-16 sm:px-6 lg:px-8 lg:pb-24">
          <div className="grid gap-8 xl:grid-cols-[0.84fr_1.16fr] xl:items-end xl:gap-10">
            <div>
              <Reveal className="text-[11px] uppercase tracking-[0.34em] text-[var(--portfolio-accent)]" preset="metric">
                {demo.hero.eyebrow}
              </Reveal>
              <RevealText
                as="h1"
                className="mt-6 max-w-[9ch] text-safe [font-family:var(--portfolio-font-display)] text-[clamp(3.4rem,9vw,7.2rem)] leading-[0.82] tracking-[-0.075em] text-[var(--portfolio-ink)]"
              >
                {demo.hero.title}
              </RevealText>
              <Reveal as="p" className="mt-6 max-w-[46rem] text-lg leading-8 text-[var(--portfolio-ink)]/84" preset="text">
                {demo.hero.statement}
              </Reveal>
              <Reveal as="p" className="mt-5 max-w-[44rem] text-sm leading-8 text-[var(--portfolio-muted)]" preset="text" delay={0.06}>
                {demo.hero.description}
              </Reveal>

              <Reveal className="mt-8 flex flex-wrap gap-3" preset="card" delay={0.12}>
                <Button
                  className="min-h-12 border border-[var(--portfolio-line)] bg-[linear-gradient(180deg,rgba(214,191,151,0.18),rgba(214,191,151,0.08))] px-7 text-[12px] uppercase tracking-[0.24em] text-[var(--portfolio-ink)] hover:border-[var(--portfolio-line-strong)] hover:bg-[rgba(214,191,151,0.14)]"
                  href={demo.quoteHref}
                  variant="ghost"
                >
                  {demo.pageMeta.primaryCta}
                </Button>
                <Button
                  className="min-h-12 border border-[var(--portfolio-line)] bg-[var(--portfolio-panel-soft)] px-7 text-[12px] uppercase tracking-[0.24em] text-[var(--portfolio-ink)]/84 hover:bg-white/6"
                  href="#projects"
                  variant="ghost"
                >
                  {demo.pageMeta.secondaryCta}
                </Button>
              </Reveal>

              <Reveal className="mt-8 flex flex-wrap gap-2.5" preset="card" delay={0.16}>
                {demo.hero.badges.map((badge) => (
                  <div
                    className="rounded-full border border-[var(--portfolio-line)] bg-[var(--portfolio-panel-soft)] px-4 py-2 text-[11px] uppercase tracking-[0.22em] text-[var(--portfolio-ink)]/66 backdrop-blur-xl"
                    key={badge}
                  >
                    {badge}
                  </div>
                ))}
              </Reveal>
            </div>

            <Reveal className="grid gap-4 lg:grid-cols-[1.04fr_0.56fr]" delay={0.08} preset="card">
              <div className={cn(panelClassName, "overflow-hidden p-3")}>
                <div className="relative aspect-[5/6.2] overflow-hidden rounded-[30px]">
                  <Image
                    alt={demo.pageMeta.businessName}
                    className="object-cover transition duration-700"
                    fill
                    priority
                    sizes="(min-width: 1280px) 42vw, 100vw"
                    src={demo.pageMeta.heroImage}
                  />
                  <div className="absolute inset-0 bg-[linear-gradient(180deg,rgba(4,4,8,0.04),rgba(4,4,8,0.12)_30%,rgba(4,4,8,0.52)_100%)]" />
                  <div className="absolute bottom-0 left-0 p-6 sm:p-7">
                    <p className="text-[11px] uppercase tracking-[0.28em] text-[var(--portfolio-accent)]">{demo.pageMeta.sector}</p>
                    <p className="mt-3 max-w-[22rem] text-sm leading-7 text-white/78">{demo.pageMeta.tagline}</p>
                  </div>
                </div>
              </div>

              <div className="grid gap-4">
                {demo.featuredProjects.items.slice(1, 3).map((item, index) => (
                  <Reveal className={softPanelClassName} delay={0.12 + index * 0.05} key={item.title} preset="card">
                    <div className="grid gap-4 p-4">
                      <div className="relative aspect-[4/4.8] overflow-hidden rounded-[22px]">
                        <Image
                          alt={item.alt}
                          className="object-cover transition duration-700 hover:scale-[1.03]"
                          fill
                          sizes="(min-width: 1280px) 18vw, 100vw"
                          src={item.image}
                        />
                      </div>
                      <div>
                        <p className="text-[10px] uppercase tracking-[0.28em] text-[var(--portfolio-accent)]">
                          {item.category} · {item.year}
                        </p>
                        <h2 className="mt-3 text-safe [font-family:var(--portfolio-font-display)] text-[2rem] leading-[0.92] tracking-[-0.05em] text-[var(--portfolio-ink)]">
                          {item.title}
                        </h2>
                      </div>
                    </div>
                  </Reveal>
                ))}
              </div>
            </Reveal>
          </div>
        </section>
      </div>

      <div className="space-y-16 pb-16 lg:space-y-24 lg:pb-24">
        <section className="mx-auto max-w-[1600px] px-4 sm:px-6 lg:px-8" id="projects">
          <PortfolioSectionIntro
            eyebrow={demo.featuredProjects.eyebrow}
            title={demo.featuredProjects.heading}
            body={demo.featuredProjects.body}
          />

          <div className="mt-8 grid gap-4 md:grid-cols-2 xl:grid-cols-12">
            {demo.featuredProjects.items.map((project, index) => (
              <Reveal
                className={cn(
                  "group overflow-hidden",
                  index === 0
                    ? "md:col-span-2 xl:col-span-7"
                    : index === 1
                      ? "xl:col-span-5"
                      : index === 2
                        ? "xl:col-span-5"
                        : "xl:col-span-7"
                )}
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
                  <div
                    className={cn(
                      "relative overflow-hidden rounded-[28px]",
                      index === 0 ? "aspect-[5/4.2]" : index === 1 ? "aspect-[4/5.4]" : index === 2 ? "aspect-[4/5]" : "aspect-[5/4.4]"
                    )}
                  >
                    <Image
                      alt={project.alt}
                      className="object-cover transition duration-700 ease-out group-hover:scale-[1.04]"
                      fill
                      sizes="(min-width: 1280px) 35vw, (min-width: 768px) 45vw, 100vw"
                      src={project.image}
                    />
                    <div className="absolute inset-0 bg-[linear-gradient(180deg,rgba(4,4,8,0.02),rgba(4,4,8,0.12)_36%,rgba(4,4,8,0.58)_100%)]" />
                    <div className="absolute inset-x-0 bottom-0 p-5 sm:p-6">
                      <p className="text-[10px] uppercase tracking-[0.3em] text-[var(--portfolio-accent)]">
                        {project.category} · {project.year}
                      </p>
                      <h3 className="mt-3 text-safe [font-family:var(--portfolio-font-display)] text-[clamp(2rem,4vw,3rem)] leading-[0.9] tracking-[-0.055em] text-white">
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

        <section className="mx-auto max-w-[1600px] px-4 sm:px-6 lg:px-8" id="previews">
          <PortfolioSectionIntro
            eyebrow="Project detail previews"
            title="Each project opens with a stronger point of view, not a generic case-study block."
            body="The preview system lets the visitor move through selected work without breaking the immersive rhythm of the page. Images stay dominant, while supporting detail remains controlled."
          />

          <div className="mt-8 grid gap-4 xl:grid-cols-[0.52fr_1.48fr]">
            <Reveal className={panelClassName} preset="card">
              <div className="grid gap-2 p-4">
                {demo.featuredProjects.items.map((project, index) => {
                  const active = activeProjectIndex === index;

                  return (
                    <button
                      className={cn(
                        "rounded-[22px] border px-4 py-4 text-left transition",
                        active
                          ? "border-[var(--portfolio-line-strong)] bg-[rgba(214,191,151,0.1)]"
                          : "border-[var(--portfolio-line)] bg-[var(--portfolio-panel-soft)] hover:bg-white/5"
                      )}
                      key={project.title}
                      onClick={() => setActiveProjectIndex(index)}
                      type="button"
                    >
                      <p className="text-[10px] uppercase tracking-[0.28em] text-[var(--portfolio-accent)]">
                        {project.category} · {project.year}
                      </p>
                      <p className="mt-3 [font-family:var(--portfolio-font-display)] text-[1.8rem] leading-[0.94] tracking-[-0.045em] text-[var(--portfolio-ink)]">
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
                  className="grid gap-5 p-4 sm:p-5 lg:grid-cols-[1.02fr_0.98fr]"
                  exit={{ opacity: 0, y: 14 }}
                  initial={{ opacity: 0, y: 14 }}
                  key={activeProject.title}
                  transition={{ duration: 0.42, ease: premiumEase }}
                >
                  <div className="relative aspect-[4/4.8] overflow-hidden rounded-[28px]">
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
                      <p className="text-[10px] uppercase tracking-[0.28em] text-[var(--portfolio-accent)]">
                        {activeProject.category} · {activeProject.year}
                      </p>
                      <h3 className="mt-4 text-safe [font-family:var(--portfolio-font-display)] text-[clamp(2.1rem,4vw,3.4rem)] leading-[0.9] tracking-[-0.055em] text-[var(--portfolio-ink)]">
                        {activeProject.title}
                      </h3>
                      <p className="mt-4 text-base leading-8 text-[var(--portfolio-ink)]/82">{activeProject.summary}</p>
                      <p className="mt-4 text-sm leading-8 text-[var(--portfolio-muted)]">{activeProject.detail}</p>
                    </div>

                    <div className="grid gap-3 sm:grid-cols-3 lg:grid-cols-1">
                      {activeProject.credits.map((credit) => (
                        <div
                          className="rounded-[20px] border border-[var(--portfolio-line)] bg-[var(--portfolio-panel-soft)] px-4 py-4 text-sm leading-7 text-[var(--portfolio-ink)]/74"
                          key={credit}
                        >
                          {credit}
                        </div>
                      ))}
                    </div>
                  </div>
                </motion.div>
              </AnimatePresence>
            </Reveal>
          </div>
        </section>

        <section className="mx-auto max-w-[1600px] px-4 sm:px-6 lg:px-8" id="studio">
          <PortfolioSectionIntro eyebrow={demo.studio.eyebrow} title={demo.studio.heading} body={demo.studio.body} />

          <div className="mt-8 grid gap-4 xl:grid-cols-[0.9fr_1.1fr]">
            <Reveal className={panelClassName} preset="image">
              <div className="relative aspect-[4/4.7] overflow-hidden rounded-[30px] p-3">
                <div className="relative h-full overflow-hidden rounded-[24px]">
                  <Image
                    alt="Creative studio workspace and presentation environment"
                    className="object-cover"
                    fill
                    sizes="(min-width: 1280px) 36vw, 100vw"
                    src={demo.studio.image}
                  />
                </div>
              </div>
            </Reveal>

            <div className="grid gap-4">
              {demo.studio.notes.map((note, index) => (
                <Reveal className={panelClassName} delay={index * 0.05} key={note} preset="card">
                  <div className="flex items-start gap-4 p-6 sm:p-7">
                    <div className="rounded-full border border-[var(--portfolio-line)] bg-[var(--portfolio-accent-soft)] p-3">
                      <Check className="h-4 w-4 text-[var(--portfolio-accent)]" />
                    </div>
                    <p className="text-sm leading-8 text-[var(--portfolio-ink)]/76">{note}</p>
                  </div>
                </Reveal>
              ))}
            </div>
          </div>
        </section>

        <section className="mx-auto max-w-[1600px] px-4 sm:px-6 lg:px-8" id="approach">
          <PortfolioSectionIntro eyebrow={demo.approach.eyebrow} title={demo.approach.heading} body={demo.approach.body} />
          <div className="mt-8 grid gap-4 lg:grid-cols-3">
            {demo.approach.principles.map((item, index) => (
              <Reveal className={panelClassName} delay={index * 0.05} key={item.title} preset="card">
                <div className="p-6 sm:p-7">
                  <h3 className="text-safe [font-family:var(--portfolio-font-display)] text-[2.1rem] leading-[0.92] tracking-[-0.05em] text-[var(--portfolio-ink)]">
                    {item.title}
                  </h3>
                  <p className="mt-4 text-sm leading-8 text-[var(--portfolio-muted)]">{item.body}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </section>

        <section className="mx-auto max-w-[1600px] px-4 sm:px-6 lg:px-8" id="contact">
          <Reveal className={panelClassName} preset="card">
            <div className="grid gap-8 p-6 sm:p-8 lg:grid-cols-[0.92fr_1.08fr] lg:items-end lg:p-10">
              <div>
                <p className="text-[11px] uppercase tracking-[0.32em] text-[var(--portfolio-accent)]">{demo.contact.eyebrow}</p>
                <h2 className="mt-5 max-w-[10ch] text-safe [font-family:var(--portfolio-font-display)] text-[clamp(2.7rem,4vw,5rem)] leading-[0.88] tracking-[-0.06em] text-[var(--portfolio-ink)]">
                  {demo.contact.heading}
                </h2>
                <p className="mt-5 max-w-[44rem] text-sm leading-8 text-[var(--portfolio-muted)]">{demo.contact.body}</p>
                <div className="mt-8 flex flex-wrap gap-3">
                  <Button
                    className="min-h-12 border border-[var(--portfolio-line)] bg-[linear-gradient(180deg,rgba(214,191,151,0.18),rgba(214,191,151,0.08))] px-7 text-[12px] uppercase tracking-[0.24em] text-[var(--portfolio-ink)] hover:border-[var(--portfolio-line-strong)] hover:bg-[rgba(214,191,151,0.14)]"
                    href={demo.quoteHref}
                    variant="ghost"
                  >
                    {demo.pageMeta.primaryCta}
                  </Button>
                  <Button
                    className="min-h-12 border border-[var(--portfolio-line)] bg-[var(--portfolio-panel-soft)] px-7 text-[12px] uppercase tracking-[0.24em] text-[var(--portfolio-ink)]/84 hover:bg-white/6"
                    href="/book"
                    variant="ghost"
                  >
                    Solicitar llamada de portfolio
                  </Button>
                </div>
              </div>

              <div className="grid gap-4 lg:grid-cols-[0.88fr_1.12fr]">
                <div className="grid gap-3">
                  {demo.contact.bullets.map((item) => (
                    <div className={softPanelClassName} key={item}>
                      <div className="flex items-start gap-3 px-4 py-4 text-sm leading-7 text-[var(--portfolio-ink)]/76">
                        <Check className="mt-1 h-4 w-4 shrink-0 text-[var(--portfolio-accent)]" />
                        <span>{item}</span>
                      </div>
                    </div>
                  ))}
                </div>

                <div className={softPanelClassName}>
                  <div className="grid gap-3 p-5">
                    {demo.contact.details.map((item) => (
                      <div className="rounded-[20px] border border-[var(--portfolio-line)] bg-[rgba(255,255,255,0.04)] px-4 py-4" key={item.label}>
                        <p className="text-[10px] uppercase tracking-[0.28em] text-[var(--portfolio-accent)]">{item.label}</p>
                        <p className="mt-3 text-sm leading-7 text-[var(--portfolio-ink)]/76">{item.value}</p>
                      </div>
                    ))}
                    <Link
                      className="mt-2 inline-flex items-center gap-2 text-sm uppercase tracking-[0.24em] text-[var(--portfolio-ink)]/76 transition hover:text-[var(--portfolio-ink)]"
                      href={demo.quoteHref}
                    >
                      Abrir briefing creativo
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
