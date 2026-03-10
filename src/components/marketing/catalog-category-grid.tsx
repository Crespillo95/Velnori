"use client";

import { Reveal, RevealText } from "@/components/motion/reveal";
import { RevealStagger } from "@/components/motion/stagger";
import { Badge } from "@/components/ui/badge";
import { CatalogCategoryCard } from "@/components/marketing/catalog-category-card";

type Category = {
  id: string;
  slug: string;
  name: string;
  description: string;
  shortDescription?: string | null;
  coverImage: string;
  _count?: { models: number };
};

export function CatalogCategoryGrid({ categories }: { categories: Category[] }) {
  const totalModels = categories.reduce((acc, category) => acc + (category._count?.models ?? 0), 0);

  return (
    <div className="space-y-8 sm:space-y-10 lg:space-y-12">
      <div className="grid gap-6 xl:grid-cols-[1.1fr_0.9fr_0.9fr] xl:items-stretch xl:gap-7 2xl:gap-8">
        <div className="space-y-5">
          <Reveal preset="metric">
            <Badge>Showroom</Badge>
          </Reveal>
          <RevealText as="h2" className="section-title max-w-[12ch] text-balance text-safe text-white" delay={0.04}>
            Tres categorías por fila para comparar mejor sin comprimir la lectura.
          </RevealText>
          <Reveal as="p" className="body-large max-w-2xl" delay={0.08} preset="text">
            El catálogo se recompone como una selección más clara y estable en desktop: menos tensión en las cards, mejor jerarquía de texto y CTA más cómodos.
          </Reveal>
        </div>

        <Reveal className="premium-panel p-5 sm:p-6" delay={0.12} preset="card">
          <p className="text-[11px] uppercase tracking-[0.28em] text-white/42">Qué mejora</p>
          <div className="mt-4 grid gap-3">
            {[
              "Cada categoría respira dentro de una columna real.",
              "Se evita el bloque estrecho que deformaba sectores como abogado.",
              "La comparación entre sectores es más directa y más comercial."
            ].map((item) => (
              <div className="rounded-[18px] border border-white/10 bg-white/6 px-4 py-3 text-sm leading-7 text-white/68" key={item}>
                {item}
              </div>
            ))}
          </div>
        </Reveal>

        <Reveal className="premium-panel p-5 sm:p-6" delay={0.16} preset="card">
          <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-1">
            <div>
              <p className="text-[11px] uppercase tracking-[0.28em] text-white/42">Sectores</p>
              <p className="mt-3 font-display text-[2.35rem] leading-[0.95] tracking-[-0.04em] text-white">{categories.length}</p>
            </div>
            <div>
              <p className="text-[11px] uppercase tracking-[0.28em] text-white/42">Modelos</p>
              <p className="mt-3 font-display text-[2.35rem] leading-[0.95] tracking-[-0.04em] text-white">{totalModels}</p>
            </div>
            <div>
              <p className="text-[11px] uppercase tracking-[0.28em] text-white/42">Lectura</p>
              <p className="mt-3 text-sm leading-7 text-white/66">
                Una retícula más ordenada para explorar sectores sin sensación de bloqueo o apiñamiento.
              </p>
            </div>
          </div>
        </Reveal>
      </div>

      <RevealStagger className="grid gap-6 md:grid-cols-2 xl:grid-cols-3 xl:gap-7 2xl:gap-8" delay={0.06} stagger={0.06}>
        {categories.map((category) => (
          <CatalogCategoryCard category={category} className="h-full" key={category.id} variant="standard" />
        ))}
      </RevealStagger>
    </div>
  );
}
