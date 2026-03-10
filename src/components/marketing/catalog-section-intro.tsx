"use client";

import { ArrowUpRight, Sparkles } from "lucide-react";

import { Reveal, RevealText } from "@/components/motion/reveal";
import { Badge } from "@/components/ui/badge";

type CatalogSectionIntroProps = {
  categoryCount: number;
  modelCount: number;
};

export function CatalogSectionIntro({ categoryCount, modelCount }: CatalogSectionIntroProps) {
  return (
    <div className="grid gap-6 xl:grid-cols-12 xl:items-end xl:gap-8 2xl:gap-10">
      <div className="space-y-5 xl:col-span-6">
        <Reveal preset="metric">
          <Badge>Sectores</Badge>
        </Reveal>
        <RevealText as="h2" className="section-title max-w-[15ch] text-balance text-safe xl:max-w-[13ch]" delay={0.04}>
          Elige tu sector y revisa modelos de páginas web pensados para ese tipo de negocio.
        </RevealText>
        <Reveal as="p" className="body-large max-w-[56rem] xl:max-w-[46rem]" delay={0.08} preset="text">
          La idea es que puedas entender rápido qué hacemos, para quién lo hacemos y qué estilo de web encaja mejor con tu actividad.
        </Reveal>
      </div>

      <div className="grid gap-5 xl:col-span-6 xl:grid-cols-[1.02fr_0.98fr]">
        <Reveal className="tone-editorial-panel premium-panel p-5 sm:p-6" delay={0.12} preset="card">
          <div className="flex items-center justify-between gap-3">
            <p className="text-[11px] uppercase tracking-[0.28em] text-black/42">Visión general</p>
            <Sparkles className="h-5 w-5 text-black/38" />
          </div>
          <p className="mt-4 max-w-[30rem] font-display text-[clamp(2rem,3vw,2.85rem)] leading-[0.94] tracking-[-0.05em] text-ink">
            Un catálogo pensado para comparar sectores, modelos y demos con claridad.
          </p>
          <div className="mt-5 grid gap-3 text-sm text-black/64 sm:grid-cols-2">
            <div className="rounded-[18px] border border-black/8 bg-white/60 px-4 py-3">Sectores para muchos tipos de negocio</div>
            <div className="rounded-[18px] border border-black/8 bg-white/60 px-4 py-3">Demos aisladas conectadas con cada modelo</div>
          </div>
        </Reveal>

        <Reveal className="premium-panel border border-black/8 bg-white/72 p-5 sm:p-6" delay={0.16} preset="card">
          <div className="grid gap-4 sm:grid-cols-2">
            <div>
              <p className="text-[11px] uppercase tracking-[0.28em] text-black/42">Sectores</p>
              <p className="mt-3 font-display text-[2.6rem] leading-[0.92] tracking-[-0.05em] text-ink">{categoryCount}</p>
            </div>
            <div>
              <p className="text-[11px] uppercase tracking-[0.28em] text-black/42">Modelos</p>
              <p className="mt-3 font-display text-[2.6rem] leading-[0.92] tracking-[-0.05em] text-ink">{modelCount}</p>
            </div>
          </div>
          <div className="mt-5 flex items-center justify-between gap-4 rounded-[20px] border border-black/8 bg-black/[0.03] px-4 py-3 text-sm text-black/64">
            <span>Explora un sector, abre una demo y elige mejor tu próxima web</span>
            <ArrowUpRight className="h-4 w-4 text-black/42" />
          </div>
        </Reveal>
      </div>
    </div>
  );
}
