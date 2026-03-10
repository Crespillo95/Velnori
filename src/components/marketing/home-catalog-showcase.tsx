"use client";

import { ArrowUpRight, Layers3, Sparkles } from "lucide-react";

import { Reveal, RevealCta, RevealText } from "@/components/motion/reveal";
import { Button } from "@/components/ui/button";

type HomeCatalogShowcaseProps = {
  categoryCount: number;
  modelCount: number;
  sectors: string[];
};

export function HomeCatalogShowcase({ categoryCount, modelCount, sectors }: HomeCatalogShowcaseProps) {
  const featuredSectors = sectors.slice(0, 6);

  return (
    <div className="grid gap-6 xl:grid-cols-12 xl:items-start xl:gap-8 2xl:gap-10">
      <div className="space-y-6 xl:col-span-5 xl:pt-2">
        <Reveal className="eyebrow" preset="metric">
          Catálogo por sectores
        </Reveal>
        <RevealText as="h2" className="section-title max-w-[14ch] text-balance text-safe xl:max-w-[12ch]" delay={0.04}>
          Explora la capa web por tipo de negocio y elige una dirección visual clara antes de ampliar el sistema.
        </RevealText>
        <Reveal as="p" className="body-large max-w-[54rem] xl:max-w-[38rem]" delay={0.08} preset="text">
          El catálogo sirve para decidir la parte pública del proyecto. Después podemos conectar IA, automatización, integraciones o herramientas internas si el negocio lo necesita.
        </Reveal>
        <RevealCta className="flex flex-wrap gap-3" delay={0.12}>
          <Button href="/catalogo">Ver catálogo</Button>
          <Button href="/quote" variant="secondary">
            Pedir solución personalizada
          </Button>
        </RevealCta>
      </div>

      <div className="grid gap-4 xl:col-span-7 xl:grid-cols-12 xl:grid-rows-[minmax(12rem,auto)_minmax(11rem,auto)] xl:gap-5 2xl:gap-6">
        <Reveal
          className="dark-panel relative overflow-hidden px-5 py-5 sm:px-6 sm:py-6 xl:col-span-7 xl:row-span-2 xl:px-6 xl:py-6 2xl:px-7 2xl:py-7"
          delay={0.08}
          preset="card"
        >
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_left,rgba(140,168,197,0.2),transparent_34%),radial-gradient(circle_at_bottom_right,rgba(21,157,176,0.16),transparent_28%)]" />
          <div className="relative">
            <div className="flex items-center justify-between gap-3">
              <p className="text-[11px] uppercase tracking-[0.28em] text-white/44">Showroom del catálogo</p>
              <Layers3 className="h-5 w-5 text-[#7bc9df]/80" />
            </div>
            <p className="mt-4 max-w-[14ch] font-display text-[clamp(2rem,3vw,3rem)] leading-[0.95] tracking-[-0.05em] text-white">
              Sectores reales, modelos visuales y demos para definir la cara pública del negocio.
            </p>
            <p className="mt-4 max-w-[34rem] text-sm leading-7 text-white/74">
              No es una simple galería. Es la forma de decidir tono, estructura y recorrido antes de ampliar la solución.
            </p>

            <div className="mt-6 flex flex-wrap gap-2.5">
              {featuredSectors.map((sector) => (
                <span
                  className="rounded-full border border-white/12 bg-white/6 px-3.5 py-2 text-[11px] uppercase tracking-[0.22em] text-white/74"
                  key={sector}
                >
                  {sector}
                </span>
              ))}
            </div>

            <div className="mt-6 grid gap-3 sm:grid-cols-3">
              {[
                "Entra por el sector que más se parece a tu negocio",
                "Revisa modelos con distintos estilos y estructuras",
                "Abre una demo aislada y define mejor la capa web"
              ].map((item, index) => (
                <div className="rounded-[18px] border border-white/10 bg-white/6 px-4 py-4 text-sm leading-7 text-white/74" key={item}>
                  <p className="text-[11px] uppercase tracking-[0.22em] text-white/42">{`0${index + 1}`}</p>
                  <p className="mt-3">{item}</p>
                </div>
              ))}
            </div>
          </div>
        </Reveal>

        <Reveal
          className="rounded-[30px] border border-white/10 bg-[linear-gradient(180deg,rgba(13,20,28,0.82),rgba(9,14,19,0.76))] p-5 backdrop-blur-xl sm:p-6 xl:col-span-5"
          delay={0.12}
          preset="card"
        >
          <div className="flex items-center justify-between gap-3">
            <p className="text-[11px] uppercase tracking-[0.28em] text-white/44">Qué vas a encontrar</p>
            <Sparkles className="h-5 w-5 text-[#7bc9df]/72" />
          </div>
          <div className="mt-4 grid gap-3 text-sm text-white/72">
            <div className="rounded-[18px] border border-white/10 bg-white/6 px-4 py-3">Sectores y tipos de negocio ya organizados</div>
            <div className="rounded-[18px] border border-white/10 bg-white/6 px-4 py-3">Modelos con distintas direcciones visuales</div>
            <div className="rounded-[18px] border border-white/10 bg-white/6 px-4 py-3">Demos aisladas para decidir la parte web con criterio</div>
          </div>
        </Reveal>

        <Reveal
          className="rounded-[30px] border border-white/10 bg-[linear-gradient(180deg,rgba(255,255,255,0.08),rgba(255,255,255,0.04))] p-5 backdrop-blur-xl sm:p-6 xl:col-span-5"
          delay={0.16}
          preset="card"
        >
          <div className="grid grid-cols-2 gap-4">
            <div>
              <p className="text-[11px] uppercase tracking-[0.28em] text-white/44">Sectores</p>
              <p className="mt-3 font-display text-[2.5rem] leading-[0.92] tracking-[-0.05em] text-white">{categoryCount}</p>
            </div>
            <div>
              <p className="text-[11px] uppercase tracking-[0.28em] text-white/44">Modelos</p>
              <p className="mt-3 font-display text-[2.5rem] leading-[0.92] tracking-[-0.05em] text-white">{modelCount}</p>
            </div>
          </div>
          <p className="mt-4 text-sm leading-7 text-white/68">
            El catálogo es una puerta de entrada para elegir la solución web antes de conectar automatizaciones o capas operativas.
          </p>
          <div className="mt-5">
            <Button href="/catalogo" variant="secondary">
              Explorar catálogo web
            </Button>
          </div>
        </Reveal>
      </div>
    </div>
  );
}
