import Image from "next/image";
import type { LucideIcon } from "lucide-react";
import {
  CalendarDays,
  Dumbbell,
  HeartPulse,
  House,
  LayoutGrid,
  Scale,
  Scissors,
  ShoppingBag,
  UtensilsCrossed
} from "lucide-react";

import { LocalizedLink } from "@/components/i18n/localized-link";
import { Reveal, RevealText } from "@/components/motion/reveal";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { getRequestLocale } from "@/lib/i18n/request";
import { getDecisionRuleItems } from "@/lib/marketing/cta";
import { buildCatalogQuoteHref } from "@/lib/marketing/quote-entry-context";
import { whatsappCta } from "@/lib/marketing/whatsapp";
import { buildCanonicalDemoPath } from "@/lib/seo/demo-routes";
import { cn } from "@/lib/utils";

type CatalogBrowserModel = {
  id: string;
  slug: string;
  name: string;
  subtitle: string;
  description: string;
  visualStyle: string;
  thumbnailImage: string;
  features: string[];
  demoPage?: { slug: string } | null;
};

type CatalogBrowserCategory = {
  id: string;
  slug: string;
  name: string;
  description: string;
  shortDescription?: string | null;
  coverImage: string;
  _count?: { models: number };
  models: CatalogBrowserModel[];
};

type FilterItem = {
  key: string;
  name: string;
  count: number;
  icon: LucideIcon;
  categorySlugs: string[];
};

type GridModel = CatalogBrowserModel & {
  categorySlug: string;
  categoryName: string;
  hasDemo: boolean;
};

function getCategoryIcon(slug: string) {
  switch (slug) {
    case "restaurantes":
    case "hoteles":
      return UtensilsCrossed;
    case "barberias":
    case "clinicas-esteticas":
      return Scissors;
    case "clinicas-dentales":
    case "clinicas-veterinarias":
      return HeartPulse;
    case "despachos-de-abogados":
    case "electricistas":
      return Scale;
    case "gimnasios-fitness":
      return Dumbbell;
    case "tiendas-online":
      return ShoppingBag;
    case "interiorismo-arquitectura":
    case "inmobiliarias":
    case "empresas-de-reformas":
      return House;
    case "eventos":
      return CalendarDays;
    default:
      return LayoutGrid;
  }
}

function truncate(text: string, maxLength: number) {
  if (text.length <= maxLength) {
    return text;
  }

  return `${text.slice(0, maxLength - 1).trimEnd()}...`;
}

function getProposalHref(model: GridModel) {
  return buildCatalogQuoteHref({
    modelDescription: `Referencia de catálogo: ${model.name}. ${model.description}`,
    modelName: model.name,
    modelSlug: model.slug,
    sectorSlug: model.categorySlug
  });
}

function getSimilarRequestHref(model: GridModel) {
  const params = new URLSearchParams({
    modelName: model.name,
    modelDescription: model.description || model.subtitle
  });

  return `/contact?${params.toString()}`;
}

function getCatalogModelAriaLabel(model: GridModel, locale: "es" | "en") {
  if (model.hasDemo) {
    return locale === "en"
      ? `Open demo for ${model.categoryName.toLowerCase()}: ${model.name}`
      : `Explorar demo para ${model.categoryName.toLowerCase()}: ${model.name}`;
  }

  return locale === "en" ? `Request proposal for ${model.name}` : `Pedir propuesta para ${model.name}`;
}

function getFilterSummary(key: string, locale: "es" | "en") {
  if (locale === "en") {
    switch (key) {
      case "electricistas":
        return "Urgent services, direct reading, and visible CTAs from the first scroll.";
      case "empresas-de-reformas":
        return "Visual comparison, before-and-after framing, and trust arguments for medium and high-ticket projects.";
      case "commerce":
        return "Cleaner product storytelling and conversion logic for online selling.";
      case "despachos-de-abogados":
        return "Authority, service clarity, and a sober structure for better qualified enquiries.";
      case "clinicas-dentales":
        return "Trust, treatment clarity, and a visible next step.";
      default:
        return "A sector direction designed to compare quickly and move to a demo or proposal without noise.";
    }
  }

  switch (key) {
    case "electricistas":
      return "Servicios urgentes, lectura directa y CTA visibles desde el primer scroll.";
    case "empresas-de-reformas":
      return "Comparativa visual, antes/después y argumentos de confianza para tickets medios y altos.";
    case "commerce":
      return "Producto, storytelling y conversion mas limpia para vender online con mejor percepcion.";
    case "despachos-de-abogados":
      return "Autoridad, claridad de servicios y una estructura sobria para captar consultas mejor filtradas.";
    case "clinicas-dentales":
      return "Confianza, tratamiento y prueba visual con un siguiente paso claro.";
    default:
      return "Una direccion sectorial pensada para comparar rapido y pasar a demo o propuesta sin ruido.";
  }
}

export async function CatalogSolutionBrowser({
  categories,
  activeCategoryKey = "all"
}: {
  categories: CatalogBrowserCategory[];
  activeCategoryKey?: string;
}) {
  const locale = await getRequestLocale();
  const groupedFilterMap = new Map<string, FilterItem>();

  for (const category of categories) {
    const isCommerceGroup = category.slug === "tiendas-online";
    const key = isCommerceGroup ? "commerce" : category.slug;
    const current = groupedFilterMap.get(key);

    if (current) {
      current.count += category.models.length;
      current.categorySlugs.push(category.slug);
      continue;
    }

    groupedFilterMap.set(key, {
      key,
      name: isCommerceGroup ? "E-commerce" : category.name,
      count: category.models.length,
      icon: getCategoryIcon(category.slug),
      categorySlugs: [category.slug]
    });
  }

  const filters = [...groupedFilterMap.values()];
  const activeCategory = filters.some((filter) => filter.key === activeCategoryKey) ? activeCategoryKey : "all";
  const activeFilter = filters.find((filter) => filter.key === activeCategory) ?? null;
  const featuredFilters = [...filters].sort((left, right) => right.count - left.count).slice(0, 4);
  const visibleModels = categories
    .filter((category) => {
      if (!activeFilter) {
        return true;
      }

      return activeFilter.categorySlugs.includes(category.slug);
    })
    .flatMap((category) =>
      category.models.map((model) => ({
        ...model,
        categorySlug: category.slug,
        categoryName: category.name,
        hasDemo: Boolean(model.demoPage?.slug)
      }))
    );
  const activeFilterLabel = activeFilter?.name ?? null;
  const decisionRuleItems = getDecisionRuleItems(locale);
  const copy =
    locale === "en"
      ? {
          all: "All",
          bestFor: "Best for",
          breadcrumbIntro: "Start here",
          decisionHeading: "You do not need to see everything. You need to choose the right route.",
          empty: "No visible models match that filter.",
          emptyEyebrow: "No matches",
          emptyPrimary: "View all",
          emptySecondary: "Request proposal",
          forWho: "Best for",
          hero: "Catalog",
          heroBody: activeFilterLabel
            ? `Exploring the ${activeFilterLabel} selection.`
            : "Explore real sector directions and move to a demo or proposal.",
          heroTitle: "Website models by sector",
          nextStep: "Recommended next step",
          startBody:
            "The catalog works best when you reduce options from the top. Start with the sector or group that best reflects your business, then move down to a demo or proposal.",
          startTitle: "Choose the sector direction first. Compare specific models afterwards.",
          sells: "What it sells",
          topProposal: "Request proposal",
          viewDemo: (name: string) => `Open ${name} demo`
        }
      : {
          all: "Todos",
          bestFor: "Para quien",
          breadcrumbIntro: "Empieza por aqui",
          decisionHeading: "No hace falta ver todo: hace falta elegir la via correcta.",
          empty: "No hay modelos visibles con ese filtro.",
          emptyEyebrow: "Sin coincidencias",
          emptyPrimary: "Ver todos",
          emptySecondary: "Pedir propuesta",
          forWho: "Para quien",
          hero: "Catálogo",
          heroBody: activeFilterLabel
            ? `Explorando la selección de ${activeFilterLabel}.`
            : "Explora direcciones reales por sector y pasa a demo o propuesta.",
          heroTitle: "Modelos de web por sector",
          nextStep: "Siguiente paso recomendado",
          startBody:
            "El catalogo funciona mejor si reduces opciones desde arriba. Empieza por el sector o grupo que mejor refleje tu negocio y luego baja a demo o propuesta.",
          startTitle: "Primero elige una direccion sectorial; despues ya comparas modelos concretos.",
          sells: "Que vende",
          topProposal: "Pedir propuesta",
          viewDemo: (name: string) => `Ver demo de ${name}`
        };

  function getFilterHref(key: string) {
    if (key === activeCategory) {
      return "/catalogo#filters";
    }

    return `/catalogo?filter=${encodeURIComponent(key)}#filters`;
  }

  function getDemoHref(model: GridModel) {
    const demoPath = buildCanonicalDemoPath(model.demoPage?.slug ?? "", {
      categorySlug: model.categorySlug,
      sector: model.categoryName
    });

    return activeCategory !== "all" ? `${demoPath}?filter=${encodeURIComponent(activeCategory)}` : demoPath;
  }

  return (
    <>
      <section className="section-space pb-4 pt-6 sm:pb-5 sm:pt-8">
        <div className="container-shell">
          <div className="space-y-5">
            <Reveal preset="metric">
              <Badge>{copy.hero}</Badge>
            </Reveal>
            <div className="flex flex-col gap-3 lg:flex-row lg:items-end lg:justify-between">
              <RevealText as="h1" className="section-title-adaptive max-w-[14ch] text-safe text-white sm:section-title" delay={0.04}>
                {copy.heroTitle}
              </RevealText>
              <Reveal as="p" className="text-sm text-white/58" delay={0.08} preset="text">
                {copy.heroBody}
              </Reveal>
            </div>
            <Reveal className="flex flex-wrap items-center gap-3" delay={0.12} preset="card">
              <div className="rounded-full border border-white/10 bg-white/6 px-4 py-2 text-[11px] uppercase tracking-[0.24em] text-white/54">
                {copy.nextStep}
              </div>
              <Button data-cta="primary-next-step" href="/quote">
                {copy.topProposal}
              </Button>
              <Button
                aria-label={whatsappCta.ariaLabel}
                data-cta="secondary-whatsapp"
                href={whatsappCta.href}
                rel="noopener noreferrer"
                target="_blank"
                variant="secondary"
              >
                WhatsApp
              </Button>
            </Reveal>
          </div>
        </div>
      </section>

      <section className="pb-10 pt-0">
        <div className="container-shell">
          <div className="grid gap-4 pb-4 lg:grid-cols-[1.1fr_0.9fr]">
            <Reveal className="premium-panel overflow-hidden p-5 sm:p-6" preset="card">
              <div className="grid gap-5 xl:grid-cols-[0.92fr_1.08fr] xl:items-start">
                <div>
                  <p className="text-[11px] uppercase tracking-[0.28em] text-white/42">{copy.breadcrumbIntro}</p>
                  <h2 className="mt-4 max-w-[14ch] text-safe font-display text-[clamp(2rem,3.2vw,3rem)] leading-[0.95] tracking-[-0.05em] text-white">
                    {copy.startTitle}
                  </h2>
                  <p className="mt-4 max-w-[36rem] text-sm leading-7 text-white/70">
                    {copy.startBody}
                  </p>
                </div>
                <div className="grid gap-3 sm:grid-cols-2">
                  {featuredFilters.map((filter) => (
                    <LocalizedLink
                      className="rounded-[22px] border border-white/10 bg-white/6 px-4 py-4 transition hover:border-white/18 hover:bg-white/10"
                      href={getFilterHref(filter.key)}
                      key={filter.key}
                    >
                      <div className="flex items-center justify-between gap-3">
                        <p className="text-sm font-medium text-white">{filter.name}</p>
                        <span className="rounded-full border border-white/10 bg-black/18 px-2.5 py-1 text-[10px] uppercase tracking-[0.22em] text-white/54">
                          {filter.count}
                        </span>
                      </div>
                      <p className="mt-3 text-sm leading-7 text-white/66">{getFilterSummary(filter.key, locale)}</p>
                    </LocalizedLink>
                  ))}
                </div>
              </div>
            </Reveal>

            <Reveal className="premium-panel overflow-hidden p-5 sm:p-6" delay={0.06} preset="card">
              <p className="text-[11px] uppercase tracking-[0.28em] text-white/42">{locale === "en" ? "How to choose" : "Como decidir"}</p>
              <h2 className="mt-4 max-w-[13ch] text-safe font-display text-[clamp(1.9rem,3vw,2.7rem)] leading-[0.95] tracking-[-0.05em] text-white">
                {copy.decisionHeading}
              </h2>
              <div className="mt-5 grid gap-3">
                {decisionRuleItems.map((item) => (
                  <div className="rounded-[20px] border border-white/10 bg-white/6 px-4 py-4" key={item.label}>
                    <p className="text-[11px] uppercase tracking-[0.24em] text-white/42">{item.label}</p>
                    <p className="mt-3 text-sm leading-7 text-white/78">{item.body}</p>
                  </div>
                ))}
              </div>
            </Reveal>
          </div>

          <div id="filters">
            <Reveal className="premium-panel overflow-hidden px-3 py-3 sm:px-4" preset="card">
            <div className="mobile-scroll-row flex gap-2 overflow-x-auto pb-1">
              <LocalizedLink
                aria-pressed={activeCategory === "all"}
                className={cn(
                  "inline-flex min-h-10 shrink-0 items-center gap-2 rounded-full border px-3.5 py-2 text-sm transition focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#6fc8da]/34",
                  activeCategory === "all"
                    ? "border-[#6fc8da]/34 bg-[#16a3bf]/16 text-[#e6fbff]"
                    : "border-white/10 bg-white/6 text-white/68 hover:border-white/18 hover:bg-white/10 hover:text-white"
                )}
                href="/catalogo#filters"
              >
                <LayoutGrid className="h-4 w-4 shrink-0" />
                {copy.all}
              </LocalizedLink>
              {filters.map((filter) => {
                const isActive = activeCategory === filter.key;

                return (
                  <LocalizedLink
                    aria-label={locale === "en" ? `Filter by ${filter.name}` : `Filtrar por ${filter.name}`}
                    aria-pressed={isActive}
                    className={cn(
                      "inline-flex min-h-10 shrink-0 items-center gap-2 rounded-full border px-3.5 py-2 text-sm transition focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#6fc8da]/34",
                      isActive
                        ? "border-[#6fc8da]/34 bg-[#16a3bf]/16 text-[#e6fbff]"
                        : "border-white/10 bg-white/6 text-white/68 hover:border-white/18 hover:bg-white/10 hover:text-white"
                    )}
                    key={filter.key}
                    href={getFilterHref(filter.key)}
                  >
                    <filter.icon className="h-4 w-4 shrink-0" />
                    <span>{filter.name}</span>
                  </LocalizedLink>
                );
              })}
            </div>
            </Reveal>
          </div>

          <div className="pt-4 sm:pt-5">
            {visibleModels.length ? (
              <div className="grid auto-rows-fr gap-4 sm:grid-cols-2 xl:grid-cols-3 2xl:grid-cols-4">
                {visibleModels.map((model, index) => (
                  <Reveal className="min-w-0" delay={0.03 + index * 0.02} key={model.id} preset="card">
                    <article className="premium-panel flex h-full min-w-0 flex-col overflow-hidden p-0">
                      <div className="relative aspect-[4/3] min-w-0 overflow-hidden">
                        <Image
                          alt={model.name}
                          className="object-cover"
                          fill
                          sizes="(min-width: 1536px) 21vw, (min-width: 1280px) 27vw, (min-width: 640px) 46vw, 100vw"
                          src={model.thumbnailImage}
                        />
                        <div className="absolute inset-0 bg-[linear-gradient(180deg,rgba(8,11,15,0.08),rgba(8,11,15,0.34)_56%,rgba(8,11,15,0.82)_100%)]" />
                        <div className="absolute inset-x-4 top-4 flex flex-wrap gap-2">
                          <span className="rounded-full border border-white/14 bg-[rgba(8,12,18,0.56)] px-3 py-1.5 text-[10px] uppercase tracking-[0.24em] text-white/72 backdrop-blur-xl">
                            {model.categoryName}
                          </span>
                        </div>
                      </div>

                      <div className="flex min-h-[16.8rem] flex-1 flex-col p-4 sm:p-5">
                        <div className="flex-1 min-w-0">
                          <div className="flex flex-wrap gap-2">
                            <span className="rounded-full border border-white/10 bg-white/8 px-3 py-1.5 text-[11px] uppercase tracking-[0.22em] text-white/68">
                              {model.categoryName}
                            </span>
                            {model.features.slice(0, 1).map((feature) => (
                              <span className="rounded-full border border-white/10 bg-white/8 px-3 py-1.5 text-[11px] uppercase tracking-[0.22em] text-white/54" key={feature}>
                                {feature}
                              </span>
                            ))}
                          </div>

                          <h2 className="mt-4 text-safe font-display text-[clamp(1.7rem,3vw,2.25rem)] leading-[0.95] tracking-[-0.05em] text-white">
                            {model.name}
                          </h2>
                          <p className="mt-3 text-[11px] uppercase tracking-[0.22em] text-white/50">
                            {truncate(model.visualStyle, 34)}
                          </p>
                          <p className="mt-3 text-sm leading-6 text-white/72">
                            {locale === "en"
                              ? hasDemo(model)
                                ? `An interactive sector direction for ${model.categoryName.toLowerCase()} with a clearer visual hierarchy and a cleaner next step.`
                                : `A sector reference for ${model.categoryName.toLowerCase()} designed to move directly into a proposal.`
                              : truncate(model.description || model.subtitle, 118)}
                          </p>
                          <div className="mt-4 grid gap-2">
                            <div className="rounded-[16px] border border-white/10 bg-black/18 px-3 py-3">
                              <p className="text-[10px] uppercase tracking-[0.24em] text-white/42">{copy.forWho}</p>
                              <p className="mt-2 text-sm leading-6 text-white/76">
                                {locale === "en"
                                  ? `Businesses in ${model.categoryName.toLowerCase()} that need a clearer web presence with a stronger conversion direction.`
                                  : `Negocios de ${model.categoryName.toLowerCase()} que necesitan una presencia mas clara y mejor orientada a conversion.`}
                              </p>
                            </div>
                            <div className="rounded-[16px] border border-white/10 bg-black/18 px-3 py-3">
                              <p className="text-[10px] uppercase tracking-[0.24em] text-white/42">{copy.sells}</p>
                              <p className="mt-2 text-sm leading-6 text-white/76">
                                {locale === "en"
                                  ? hasDemo(model)
                                    ? "A cleaner path from demo to proposal."
                                    : "A commercial direction ready to adapt through proposal."
                                  : truncate(model.subtitle || model.description, 86)}
                              </p>
                            </div>
                          </div>
                        </div>

                        <div className="mt-5 grid gap-3">
                          <Button
                            aria-label={getCatalogModelAriaLabel(model, locale)}
                            href={
                              model.hasDemo
                                ? getDemoHref(model)
                                : getProposalHref(model)
                            }
                          >
                            {model.hasDemo ? copy.viewDemo(model.name) : copy.topProposal}
                          </Button>
                          <Button
                            aria-label={locale === "en" ? `Contact about ${model.name}` : `Contacto para ${model.name}`}
                            href={getSimilarRequestHref(model)}
                            variant="secondary"
                          >
                            {locale === "en" ? "Contact" : "Contacto"}
                          </Button>
                          <p className="text-xs leading-6 text-white/54">
                            {model.hasDemo
                              ? locale === "en"
                                ? "The demo opens in the same tab. From there you can return to the catalog or move to a proposal to adapt it to your case."
                                : "La demo se abre en esta misma pestaña; desde allí puedes volver al catálogo o pasar a propuesta para adaptarla a tu caso."
                              : locale === "en"
                                ? "If there is no public demo, use this model as the reference point and we will adapt the direction to your business through proposal."
                                : "Si no hay demo pública, usa este modelo como referencia y bajamos el enfoque a tu negocio desde propuesta."}
                          </p>
                        </div>
                      </div>
                    </article>
                  </Reveal>
                ))}
              </div>
            ) : (
              <Reveal className="premium-panel p-6 sm:p-8" preset="card">
                <p className="text-[11px] uppercase tracking-[0.28em] text-white/42">{copy.emptyEyebrow}</p>
                <h2 className="mt-4 max-w-[14ch] font-display text-[clamp(2rem,4vw,2.8rem)] leading-[0.94] tracking-[-0.05em] text-white">
                  {copy.empty}
                </h2>
                <div className="mt-6 flex flex-wrap gap-3">
                  <Button href="/catalogo#filters">
                    {copy.emptyPrimary}
                  </Button>
                  <Button href="/quote" variant="secondary">
                    {copy.emptySecondary}
                  </Button>
                </div>
              </Reveal>
            )}
          </div>
        </div>
      </section>
    </>
  );
}

function hasDemo(model: GridModel) {
  return model.hasDemo;
}
