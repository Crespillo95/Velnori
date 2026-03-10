"use client";

import { CatalogCategoryCard } from "@/components/marketing/catalog-category-card";
import { Reveal, RevealText } from "@/components/motion/reveal";
import { RevealStagger } from "@/components/motion/stagger";
import { Badge } from "@/components/ui/badge";
import { cn } from "@/lib/utils";

type Category = {
  id: string;
  slug: string;
  name: string;
  description: string;
  shortDescription?: string | null;
  coverImage: string;
  _count?: { models: number };
};

const desktopPatternBySlug = {
  restaurante: { className: "xl:col-span-7 xl:row-span-2", variant: "featured" },
  dentista: { className: "xl:col-span-5 xl:translate-y-4", variant: "wide" },
  electricista: { className: "xl:col-span-3 xl:col-start-8 xl:row-start-2", variant: "standard" },
  abogado: { className: "xl:col-span-2 xl:col-start-11 xl:row-start-2", variant: "compact" },
  "clinica-estetica": { className: "xl:col-span-4 xl:row-start-3", variant: "standard" },
  interiorismo: { className: "xl:col-span-4 xl:row-start-3 xl:-translate-y-3", variant: "standard" },
  inmobiliaria: { className: "xl:col-span-4 xl:row-start-3 xl:translate-y-3", variant: "standard" }
} as const;

const fallbackPattern = [
  { className: "xl:col-span-4", variant: "standard" },
  { className: "xl:col-span-4 xl:-translate-y-3", variant: "standard" },
  { className: "xl:col-span-4 xl:translate-y-3", variant: "standard" }
] as const;

function getPattern(category: Category, index: number) {
  return (
    desktopPatternBySlug[category.slug as keyof typeof desktopPatternBySlug] ??
    fallbackPattern[index % fallbackPattern.length]
  );
}

export function CatalogCategoryGrid({ categories }: { categories: Category[] }) {
  const totalModels = categories.reduce((acc, category) => acc + (category._count?.models ?? 0), 0);

  return (
    <div className="space-y-8 sm:space-y-10 lg:space-y-12">
      <div className="grid gap-6 xl:grid-cols-12 xl:items-end xl:gap-8 2xl:gap-10">
        <div className="space-y-5 xl:col-span-5">
          <Reveal preset="metric">
            <Badge>Sectores destacados</Badge>
          </Reveal>
          <RevealText
            as="h2"
            className="section-title max-w-[12ch] text-balance text-safe"
            delay={0.04}
          >
            El catálogo entra mejor cuando la composición ya sugiere jerarquía, valor y dirección.
          </RevealText>
          <Reveal as="p" className="body-large max-w-2xl" delay={0.08} preset="text">
            La selección no se presenta como una galería plana. Cada bloque ocupa un peso distinto para que el catálogo se sienta más cercano a un showroom editorial que a una malla de tarjetas repetidas.
          </Reveal>
        </div>

        <Reveal className="tone-editorial-panel premium-panel p-5 sm:p-6 xl:col-span-4" delay={0.12} preset="card">
          <div className="flex items-center justify-between gap-3">
            <p className="text-[11px] uppercase tracking-[0.28em] text-black/42">Ritmo visual</p>
            <p className="text-[11px] uppercase tracking-[0.24em] text-black/34">Grid system</p>
          </div>
          <div className="mt-4 grid gap-3">
            {[
              "Featured card para abrir la lectura",
              "Wide cards para sostener el ritmo editorial",
              "Standard cards para completar densidad sin ruido"
            ].map((item) => (
              <div className="rounded-[18px] border border-black/8 bg-white/58 px-4 py-3 text-sm leading-7 text-black/64" key={item}>
                {item}
              </div>
            ))}
          </div>
        </Reveal>

        <Reveal className="premium-panel border border-black/8 bg-white/72 p-5 sm:p-6 xl:col-span-3" delay={0.16} preset="card">
          <div className="grid gap-4 sm:grid-cols-3 xl:grid-cols-1">
            <div>
              <p className="text-[11px] uppercase tracking-[0.28em] text-black/42">Sectores</p>
              <p className="mt-3 font-display text-[2.35rem] leading-[0.95] tracking-[-0.04em]">{categories.length}</p>
            </div>
            <div>
              <p className="text-[11px] uppercase tracking-[0.28em] text-black/42">Modelos</p>
              <p className="mt-3 font-display text-[2.35rem] leading-[0.95] tracking-[-0.04em]">{totalModels}</p>
            </div>
            <div>
              <p className="text-[11px] uppercase tracking-[0.28em] text-black/42">Enfoque</p>
              <p className="mt-3 text-sm leading-7 text-black/62">Sectores destacados, ritmo modular y acceso directo a modelos más claros.</p>
            </div>
          </div>
        </Reveal>
      </div>

      <RevealStagger
        className="grid gap-5 md:grid-cols-2 md:gap-6 xl:auto-rows-[minmax(15rem,auto)] xl:grid-cols-12 xl:gap-x-7 xl:gap-y-8"
        delay={0.06}
        stagger={0.06}
      >
        {categories.map((category, index) => {
          const pattern = getPattern(category, index);

          return (
            <CatalogCategoryCard
              category={category}
              className={cn(
                "md:col-span-1",
                category.slug === "restaurante" ? "md:col-span-2" : "",
                pattern.className
              )}
              key={category.id}
              variant={pattern.variant}
            />
          );
        })}
      </RevealStagger>
    </div>
  );
}
