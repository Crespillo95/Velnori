import Image from "next/image";
import Link from "next/link";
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

import { Reveal, RevealText } from "@/components/motion/reveal";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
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
  const params = new URLSearchParams({
    modelDescription: `Referencia de catálogo: ${model.name}. ${model.description}`
  });

  return `/quote?${params.toString()}`;
}

function getSimilarRequestHref(model: GridModel) {
  const params = new URLSearchParams({
    modelName: model.name,
    modelDescription: model.description || model.subtitle
  });

  return `/contact?${params.toString()}`;
}

export function CatalogSolutionBrowser({
  categories,
  activeCategoryKey = "all"
}: {
  categories: CatalogBrowserCategory[];
  activeCategoryKey?: string;
}) {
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

  function getFilterHref(key: string) {
    if (key === activeCategory) {
      return "/catalogo#filters";
    }

    return `/catalogo?filter=${encodeURIComponent(key)}#filters`;
  }

  return (
    <>
      <section className="section-space pb-4 pt-6 sm:pb-5 sm:pt-8">
        <div className="container-shell">
          <div className="space-y-5">
            <Reveal preset="metric">
              <Badge>Catalogo</Badge>
            </Reveal>
            <div className="flex flex-col gap-3 lg:flex-row lg:items-end lg:justify-between">
              <RevealText as="h1" className="section-title-adaptive max-w-[14ch] text-safe text-white sm:section-title" delay={0.04}>
                Modelos de web por sector
              </RevealText>
              <Reveal as="p" className="text-sm text-white/58" delay={0.08} preset="text">
                {activeFilterLabel
                  ? `Explorando la selección de ${activeFilterLabel}.`
                  : "Explora direcciones reales por sector y pasa a demo o propuesta."}
              </Reveal>
            </div>
            <Reveal className="flex flex-wrap items-center gap-3" delay={0.12} preset="card">
              <div className="rounded-full border border-white/10 bg-white/6 px-4 py-2 text-[11px] uppercase tracking-[0.24em] text-white/54">
                Siguiente paso recomendado
              </div>
              <Button data-cta="primary-next-step" href="/quote">
                Pedir propuesta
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
          <div id="filters">
            <Reveal className="premium-panel overflow-hidden px-3 py-3 sm:px-4" preset="card">
            <div className="mobile-scroll-row flex gap-2 overflow-x-auto pb-1">
              <Link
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
                Todos
              </Link>
              {filters.map((filter) => {
                const isActive = activeCategory === filter.key;

                return (
                  <Link
                    aria-label={`Filtrar por ${filter.name}`}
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
                  </Link>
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
                          <p className="mt-3 text-sm leading-6 text-white/72">{truncate(model.description || model.subtitle, 118)}</p>
                        </div>

                        <div className="mt-5 grid gap-3">
                          <Button
                            aria-label={
                              model.hasDemo
                                ? `Explorar demo para ${model.categoryName.toLowerCase()}: ${model.name}`
                                : `Pedir propuesta para ${model.name}`
                            }
                            href={
                              model.hasDemo
                                ? buildCanonicalDemoPath(model.demoPage?.slug ?? "", {
                                    categorySlug: model.categorySlug,
                                    sector: model.categoryName
                                  })
                                : getProposalHref(model)
                            }
                          >
                            {model.hasDemo ? "Explorar demo del sector" : "Pedir propuesta"}
                          </Button>
                          <Button
                            aria-label={`Pedir algo similar a ${model.name}`}
                            href={getSimilarRequestHref(model)}
                            variant="secondary"
                          >
                            Pedir algo similar
                          </Button>
                          <p className="text-xs leading-6 text-white/54">
                            {model.hasDemo
                              ? "Si la demo encaja, el siguiente paso recomendado sigue siendo pedir propuesta para adaptarla a tu caso."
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
                <p className="text-[11px] uppercase tracking-[0.28em] text-white/42">Sin coincidencias</p>
                <h2 className="mt-4 max-w-[14ch] font-display text-[clamp(2rem,4vw,2.8rem)] leading-[0.94] tracking-[-0.05em] text-white">
                  No hay modelos visibles con ese filtro.
                </h2>
                <div className="mt-6 flex flex-wrap gap-3">
                  <Button href="/catalogo#filters">
                    Ver todos
                  </Button>
                  <Button href="/quote" variant="secondary">
                    Pedir propuesta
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
