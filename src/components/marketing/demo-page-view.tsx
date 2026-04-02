import { ArrowLeft, ArrowUpRight } from "lucide-react";

import { LocalizedLink } from "@/components/i18n/localized-link";
import { CatalogDemoBridge } from "@/components/demo/catalog-demo-bridge";
import { DemoBlockRenderer } from "@/components/demo/demo-blocks";
import { DemoHero } from "@/components/demo/demo-archetypes";
import { Reveal, RevealCta } from "@/components/motion/reveal";
import { AnimatedGrid } from "@/components/motion/stagger";
import { StructuredData } from "@/components/seo/structured-data";
import { Button } from "@/components/ui/button";
import { demoThemeMap } from "@/lib/demo/themes";
import { getRequestLocale, getRequestVisiblePath } from "@/lib/i18n/request";
import type { DemoBlock, DemoLayoutArchetype, DemoPageRecord } from "@/lib/demo/types";
import { buildBreadcrumbSchema, buildSchemaGraph } from "@/lib/seo/schema";
import { cn } from "@/lib/utils";

type DemoPageViewRecord = Omit<DemoPageRecord, "layoutArchetype"> & {
  layoutArchetype: string;
  backHref?: string;
  backLabel?: string;
};

type DemoPageViewProps = {
  demo: DemoPageViewRecord;
};

function normalizeArchetype(value: string): DemoLayoutArchetype {
  if (
    value === "editorial-luxury" ||
    value === "local-conversion" ||
    value === "professional-trust" ||
    value === "visual-showcase" ||
    value === "premium-service"
  ) {
    return value;
  }

  return "premium-service";
}

function normalizeBlocks(sections: unknown): DemoBlock[] {
  if (!Array.isArray(sections)) {
    return [];
  }

  return sections.filter(
    (section): section is DemoBlock =>
      typeof section === "object" &&
      section !== null &&
      "type" in section &&
      section.type !== "testimonial-carousel"
  );
}

function orderBlocks(blocks: DemoBlock[], archetype: DemoLayoutArchetype) {
  const priority: Record<DemoLayoutArchetype, string[]> = {
    "editorial-luxury": ["trust-bar", "menu-showcase", "gallery-masonry", "cta-floating"],
    "local-conversion": ["coverage-map", "trust-bar", "service-columns", "booking-panel", "cta-floating"],
    "professional-trust": ["metrics-band", "trust-bar", "doctor-profiles", "practice-areas", "service-columns", "sticky-process", "booking-panel", "cta-floating"],
    "visual-showcase": ["gallery-masonry", "sticky-process", "service-columns", "before-after", "cta-floating"],
    "premium-service": ["gallery-masonry", "metrics-band", "service-columns", "booking-panel", "sticky-process", "cta-floating"]
  };

  const rank = priority[archetype];

  return [...blocks].sort((left, right) => {
    const leftIndex = rank.indexOf(left.type);
    const rightIndex = rank.indexOf(right.type);

    return (leftIndex === -1 ? 99 : leftIndex) - (rightIndex === -1 ? 99 : rightIndex);
  });
}

function sectionClassName(archetype: DemoLayoutArchetype, type: DemoBlock["type"], index: number) {
  if (archetype === "visual-showcase") {
    if (type === "gallery-masonry" || type === "sticky-process") {
      return "lg:col-span-12";
    }

    return index % 2 === 0 ? "lg:col-span-7" : "lg:col-span-5";
  }

  if (archetype === "local-conversion") {
    if (type === "coverage-map" || type === "service-columns") {
      return "lg:col-span-8";
    }

    if (type === "cta-floating") {
      return "lg:col-span-4";
    }

    return "lg:col-span-4";
  }

  if (archetype === "professional-trust") {
    if (type === "sticky-process" || type === "metrics-band") {
      return "lg:col-span-12";
    }

    return "lg:col-span-6";
  }

  if (archetype === "editorial-luxury") {
    if (type === "gallery-masonry") {
      return "lg:col-span-12";
    }

    return index === 0 ? "lg:col-span-4" : "lg:col-span-8";
  }

  if (type === "gallery-masonry" || type === "sticky-process") {
    return "lg:col-span-12";
  }

  return index % 3 === 0 ? "lg:col-span-7" : "lg:col-span-5";
}

function toCanonicalBreadcrumbPath(href: string) {
  const [pathname] = href.split("#");
  return pathname?.split("?")[0] || "/";
}

export async function DemoPageView({ demo }: DemoPageViewProps) {
  const locale = await getRequestLocale();
  const visiblePath = await getRequestVisiblePath();
  const archetype = normalizeArchetype(demo.layoutArchetype);
  const theme = demoThemeMap[demo.theme] ?? demoThemeMap["editorial-light"];
  const blocks = orderBlocks(normalizeBlocks(demo.sections), archetype);
  const backHref = demo.backHref ?? "/catalogo";
  const backLabel = demo.backLabel ?? (locale === "en" ? "Back to catalog" : "Volver al catálogo");
  const quoteHref = `/quote?demo=${encodeURIComponent(demo.slug)}`;
  const compactMode = demo.interactionProfile === "fast";
  const showFloatingCta = demo.navigationMode === "floating-cta" || demo.ctaMode === "call-now";
  const showTopCta = demo.navigationMode === "minimal-back" || demo.navigationMode === "sticky-contact";
  const canonicalBackHref = toCanonicalBreadcrumbPath(backHref);
  const demoSchema = buildSchemaGraph(
    buildBreadcrumbSchema(
      canonicalBackHref === "/catalogo"
        ? [
            { name: locale === "en" ? "Home" : "Inicio", path: "/" },
            { name: locale === "en" ? "Catalog" : "Catálogo", path: "/catalogo" },
            { name: demo.businessName, path: visiblePath }
          ]
        : [
            { name: locale === "en" ? "Home" : "Inicio", path: "/" },
            { name: locale === "en" ? "Catalog" : "Catálogo", path: "/catalogo" },
            { name: demo.sector, path: canonicalBackHref },
            { name: demo.businessName, path: visiblePath }
          ]
    )
  );
  const copy =
    locale === "en"
      ? {
          breadcrumb: "Catalog",
          catalogDemo: "Catalog demo",
          demoReview: "Demo under review",
          fallbackBody: "You can return to the sector to keep comparing, or use this reference as a starting point to request a proposal.",
          fallbackHeading: "This reference is not fully open right now, but we do not leave you at a dead end.",
          heroBody:
            `Here you can review a professional direction for ${demo.sector.toLowerCase()}. It is designed to validate tone, structure, the main CTA, and visual quality before requesting a version adapted to your project.`,
          heroHeading: "A commercial reference designed to feel like a real business, not an empty template.",
          nextStep: "Next step",
          nextStepBody: "If the direction fits, request a proposal and we will adapt it to your real case.",
          primaryCta: "Main CTA",
          requestProposal: "Request proposal",
          represents: "What it represents",
          representsBody: `A reference business in ${demo.sector.toLowerCase()} with a clear offer and a cleaner commercial reading.`,
          sector: "Sector",
          topCta: "Request proposal"
        }
      : {
          breadcrumb: "Catálogo",
          catalogDemo: "Demo del catálogo",
          demoReview: "Demo en revisión",
          fallbackBody: "Puedes volver al sector para seguir comparando o usar esta referencia como punto de partida para pedir propuesta.",
          fallbackHeading: "Esta referencia no está abierta completa ahora mismo, pero no te dejamos en un punto muerto.",
          heroBody:
            `Aquí ves una dirección profesional para ${demo.sector.toLowerCase()}. Sirve para validar tono, estructura, CTA principal y calidad visual antes de pedir una versión adaptada a tu proyecto.`,
          heroHeading: "Una referencia comercial pensada para parecer negocio real, no una plantilla vacía.",
          nextStep: "Siguiente paso",
          nextStepBody: "Si te encaja el enfoque, pide propuesta y lo aterrizamos a tu caso real.",
          primaryCta: "CTA principal",
          requestProposal: "Pedir propuesta",
          represents: "Qué representa",
          representsBody: `Un negocio tipo de ${demo.sector.toLowerCase()} con una propuesta clara y una lectura comercial más limpia.`,
          sector: "Sector",
          topCta: "Pedir propuesta"
        };

  return (
    <main className={cn("min-h-screen overflow-x-hidden", theme.shell)}>
      <StructuredData data={demoSchema} />
      <div className="relative">
        <div className="section-halo premium-orb left-[2%] top-[20%]" />
        <div className="section-halo section-halo-cool premium-orb right-[4%] top-[48%] [animation-duration:24s]" />
        <div className="pointer-events-none absolute inset-x-0 top-0 z-30 px-4 pt-4 sm:px-6 lg:px-8">
          <div className="pointer-events-auto mx-auto flex max-w-[1780px] items-start justify-between gap-3">
            <LocalizedLink
              className={cn(
                "motion-pill inline-flex items-center gap-2 rounded-full border px-4 py-2.5 text-[11px] uppercase tracking-[0.24em] backdrop-blur-2xl transition-transform duration-300",
                theme.softPanel,
                theme.edge
              )}
              href={backHref}
            >
              <ArrowLeft className="h-3.5 w-3.5" />
              {backLabel}
            </LocalizedLink>

            <div className="flex items-center gap-3">
              <div
                className={cn(
                  "hidden rounded-full border px-4 py-2 text-[11px] uppercase tracking-[0.26em] backdrop-blur-2xl md:block",
                  theme.softPanel,
                  theme.edge,
                  theme.accent
                )}
              >
                {demo.sector} · {demo.styleVariant}
              </div>
              {showTopCta ? (
                <LocalizedLink
                  className={cn(
                    "motion-pill inline-flex items-center gap-2 rounded-full border px-4 py-2.5 text-[11px] uppercase tracking-[0.24em] backdrop-blur-2xl transition-transform duration-300",
                    theme.softPanel,
                    theme.edge
                  )}
                  href={quoteHref}
                >
                  {copy.topCta}
                  <ArrowUpRight className="h-3.5 w-3.5" />
                </LocalizedLink>
              ) : null}
            </div>
          </div>
        </div>

        <DemoHero contentHref="#demo-content" demo={{ ...demo, layoutArchetype: archetype }} quoteHref={quoteHref} theme={theme} />

        <section
          id="demo-content"
          className={cn(
            "relative mx-auto max-w-[1780px] px-4 pb-10 sm:px-6 lg:px-8",
            compactMode ? "space-y-4 pb-24" : "space-y-6 pb-20"
          )}
        >
          <nav
            aria-label="Breadcrumb"
            className={cn("flex flex-wrap items-center gap-2 text-[10px] uppercase tracking-[0.26em]", theme.textMuted)}
          >
            <LocalizedLink className="transition hover:text-white/80" href="/catalogo">
              {copy.breadcrumb}
            </LocalizedLink>
            <span>/</span>
            {demo.sector ? (
              <>
                {backHref !== "/catalogo" ? (
                  <LocalizedLink className="transition hover:text-white/80" href={backHref}>
                    {demo.sector}
                  </LocalizedLink>
                ) : (
                  <span>{demo.sector}</span>
                )}
                <span>/</span>
              </>
            ) : null}
            <span aria-current="page" className={theme.accent}>
              {demo.businessName}
            </span>
          </nav>

          <div className="grid gap-4 xl:grid-cols-[0.82fr_1.18fr]">
            <Reveal className={cn("rounded-[30px] border p-6 sm:p-7", theme.panel, theme.edge)} preset="card">
              <p className={cn("text-[11px] uppercase tracking-[0.3em]", theme.accent)}>{copy.catalogDemo}</p>
              <h2 className="mt-4 max-w-[14ch] text-safe font-display text-[clamp(2.1rem,3.6vw,3.4rem)] leading-[0.94] tracking-[-0.05em]">
                {copy.heroHeading}
              </h2>
              <p className={cn("mt-4 max-w-[46rem] text-sm leading-8", theme.textMuted)}>
                {copy.heroBody}
              </p>
            </Reveal>

            <Reveal className={cn("rounded-[30px] border p-6 sm:p-7", theme.softPanel, theme.edge)} delay={0.06} preset="card">
              <AnimatedGrid className="grid gap-3 sm:grid-cols-3" delay={0.04} preset="metric">
                <div className={cn("rounded-[22px] border px-4 py-4 text-sm leading-7", theme.panel, theme.edge)}>
                  <p className={cn("text-[10px] uppercase tracking-[0.26em]", theme.accent)}>{copy.represents}</p>
                  <p className="mt-3">{copy.representsBody}</p>
                </div>
                <div className={cn("rounded-[22px] border px-4 py-4 text-sm leading-7", theme.panel, theme.edge)}>
                  <p className={cn("text-[10px] uppercase tracking-[0.26em]", theme.accent)}>{copy.primaryCta}</p>
                  <p className="mt-3">{demo.primaryCta}</p>
                </div>
                <div className={cn("rounded-[22px] border px-4 py-4 text-sm leading-7", theme.panel, theme.edge)}>
                  <p className={cn("text-[10px] uppercase tracking-[0.26em]", theme.accent)}>{copy.nextStep}</p>
                  <p className="mt-3">{copy.nextStepBody}</p>
                </div>
              </AnimatedGrid>
            </Reveal>
          </div>

          {blocks.length > 0 ? (
            <div className={cn("grid gap-4 lg:grid-cols-12", compactMode ? "lg:gap-4" : "lg:gap-5")}>
              {blocks.map((block, index) => (
                <Reveal
                  className={sectionClassName(archetype, block.type, index)}
                  distance={compactMode ? 18 : 24}
                  key={`${block.type}-${index}`}
                  delay={index * 0.05}
                  preset={block.type === "gallery-masonry" ? "image" : "card"}
                >
                  <DemoBlockRenderer archetype={archetype} block={block} quoteHref={quoteHref} theme={theme} />
                </Reveal>
              ))}
            </div>
          ) : (
            <div className={cn("rounded-[32px] border px-6 py-10 sm:px-8", theme.panel, theme.edge)}>
              <p className="text-[11px] uppercase tracking-[0.28em] text-white/44">{copy.demoReview}</p>
              <p className="mt-4 max-w-[15ch] font-display text-[clamp(2.2rem,4vw,3.2rem)] leading-[0.94] tracking-[-0.05em] text-white">
                {copy.fallbackHeading}
              </p>
              <p className={cn("mt-4 max-w-[42rem] text-sm leading-7", theme.textMuted)}>
                {copy.fallbackBody}
              </p>
              <div className="mt-6 flex flex-wrap gap-3">
                <Button href={quoteHref}>{copy.requestProposal}</Button>
                <Button href={backHref} variant="secondary">
                  {backLabel}
                </Button>
              </div>
            </div>
          )}
        </section>

        <CatalogDemoBridge backHref={backHref} businessName={demo.businessName} quoteHref={quoteHref} sector={demo.sector} />
      </div>

      {showFloatingCta ? (
        <RevealCta
          className="fixed inset-x-0 bottom-[max(1rem,env(safe-area-inset-bottom))] z-40 px-3 sm:left-auto sm:right-6 sm:w-auto sm:px-0"
          delay={0.25}
        >
          <div
            className={cn(
              "mx-auto flex max-w-md items-center justify-between gap-4 rounded-full border px-4 py-3 backdrop-blur-2xl sm:max-w-none",
              theme.panel,
              theme.edge
            )}
          >
            <div className="min-w-0">
              <p className="text-[11px] uppercase tracking-[0.24em]">{copy.nextStep}</p>
              <p className={cn("truncate text-sm", theme.textMuted)}>{demo.primaryCta}</p>
            </div>
            <LocalizedLink
              className={cn(
                "inline-flex shrink-0 items-center gap-2 rounded-full border px-4 py-2 text-xs uppercase tracking-[0.24em]",
                theme.softPanel,
                theme.edge
              )}
              href={quoteHref}
            >
              {copy.requestProposal}
              <ArrowUpRight className="h-3.5 w-3.5" />
            </LocalizedLink>
          </div>
        </RevealCta>
      ) : null}
    </main>
  );
}
