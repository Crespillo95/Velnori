"use client";

import { ArrowUpRight, Layers3, Sparkles } from "lucide-react";
import { motion, useReducedMotion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";

import { Reveal, RevealCta, RevealMetric, RevealText } from "@/components/motion/reveal";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";

type CatalogShowroomHeroProps = {
  categoryCount: number;
  modelCount: number;
};

export function CatalogShowroomHero({ categoryCount, modelCount }: CatalogShowroomHeroProps) {
  const ref = useRef<HTMLElement | null>(null);
  const reduceMotion = useReducedMotion();
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start start", "end start"]
  });
  const y = useTransform(scrollYProgress, [0, 1], [0, reduceMotion ? 0 : 52]);

  return (
    <section className="section-space pb-6 pt-6 sm:pt-8" ref={ref}>
      <div className="container-shell">
        <div className="dark-panel relative overflow-hidden px-6 py-8 sm:px-8 sm:py-10 lg:px-12 lg:py-14 xl:px-14 2xl:px-16 2xl:py-16">
          <motion.div
            className="absolute right-[-6%] top-[-4%] h-[18rem] w-[18rem] rounded-full bg-[radial-gradient(circle,rgba(21,157,176,0.22),transparent_62%)] xl:h-[26rem] xl:w-[26rem]"
            style={{ y }}
          />
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_72%_24%,rgba(97,196,187,0.14),transparent_24%),radial-gradient(circle_at_84%_72%,rgba(140,168,197,0.1),transparent_22%),linear-gradient(135deg,rgba(255,255,255,0.02),transparent_38%,rgba(140,168,197,0.08)_100%)]" />

          <div className="relative grid gap-8 xl:grid-cols-[minmax(0,1fr)_minmax(0,1fr)] xl:items-start xl:gap-8 2xl:gap-10">
            <div className="space-y-8 xl:max-w-none xl:pt-3">
              <Reveal preset="metric">
                <Badge className="border-white/10 bg-white/10 text-white/58">Catálogo por sectores</Badge>
              </Reveal>
              <RevealText
                as="h1"
                className="max-w-[14ch] text-safe font-display text-[clamp(3.2rem,6vw,6rem)] leading-[0.88] tracking-[-0.06em] text-white xl:max-w-[12ch]"
                delay={0.04}
              >
                Catálogo de páginas web por sector para que elijas un estilo claro para tu negocio.
              </RevealText>
              <Reveal
                as="p"
                className="max-w-[56rem] text-base leading-8 text-white/72 sm:text-lg xl:max-w-[44rem]"
                delay={0.08}
                preset="text"
              >
                Revisa sectores, compara modelos y abre demos reales para restaurantes, clínicas, despachos, negocios locales, interiorismo y muchos más.
              </Reveal>

              <Reveal className="grid gap-3 sm:grid-cols-2 xl:max-w-[44rem]" delay={0.1} preset="card">
                {[
                  "Sectores reales con modelos listos para explorar",
                  "Demos aisladas para elegir una dirección visual"
                ].map((item) => (
                  <div className="rounded-[20px] border border-white/10 bg-white/7 px-4 py-3 text-sm leading-6 text-white/72 backdrop-blur-xl" key={item}>
                    {item}
                  </div>
                ))}
              </Reveal>
            </div>

            <div className="grid gap-5 xl:grid-cols-8 xl:grid-rows-[minmax(17.5rem,auto)_minmax(11rem,auto)] 2xl:gap-6">
              <Reveal
                className="relative overflow-hidden rounded-[32px] border border-white/12 bg-[linear-gradient(145deg,rgba(255,255,255,0.08),rgba(255,255,255,0.03))] p-5 backdrop-blur-xl sm:p-6 xl:col-span-5 xl:row-span-1 2xl:min-h-[22rem] 2xl:p-7"
                delay={0.08}
                preset="card"
              >
                <div className="absolute inset-0 bg-[radial-gradient(circle_at_15%_18%,rgba(123,201,223,0.18),transparent_28%),radial-gradient(circle_at_88%_78%,rgba(97,196,187,0.14),transparent_24%)]" />
                <div className="relative flex items-center justify-between gap-3">
                  <p className="text-[11px] uppercase tracking-[0.28em] text-white/44">Vista del catálogo</p>
                  <Layers3 className="h-5 w-5 text-[#7bc9df]/80" />
                </div>

                <div className="relative mt-6 grid gap-3 sm:grid-cols-[1.18fr_0.82fr]">
                  <div className="rounded-[24px] border border-white/12 bg-[linear-gradient(180deg,rgba(10,14,20,0.2),rgba(10,14,20,0.44))] p-4">
                  <p className="text-[11px] uppercase tracking-[0.24em] text-white/48">Sector destacado</p>
                  <p className="mt-3 font-display text-[clamp(2rem,3vw,2.9rem)] leading-[0.94] tracking-[-0.05em] text-white">
                      Elige un sector y mira qué tipo de web puede encajar contigo.
                  </p>
                  <p className="mt-3 max-w-[18rem] text-sm leading-7 text-white/72">
                      Cada sector reúne modelos de páginas web pensados para un tipo de negocio concreto.
                  </p>
                  </div>

                  <div className="grid gap-3">
                    {[
                      { name: "Restaurant", tone: "from-[#159db0]/28 to-transparent" },
                      { name: "Dental", tone: "from-[#7ab5c9]/30 to-transparent" },
                      { name: "Legal", tone: "from-[#6f95d4]/26 to-transparent" }
                    ].map((item) => (
                      <div
                        className="rounded-[20px] border border-white/10 bg-[linear-gradient(180deg,rgba(255,255,255,0.08),rgba(255,255,255,0.03))] p-4"
                        key={item.name}
                      >
                        <div className={`h-16 rounded-[16px] bg-gradient-to-br ${item.tone}`} />
                        <p className="mt-3 text-sm font-medium text-white/84">{item.name}</p>
                        <p className="mt-1 text-xs uppercase tracking-[0.22em] text-white/46">Modelo disponible</p>
                      </div>
                    ))}
                  </div>
                </div>
              </Reveal>

              <Reveal
                className="rounded-[30px] border border-white/10 bg-[linear-gradient(180deg,rgba(13,20,28,0.82),rgba(9,14,19,0.76))] p-5 sm:p-6 xl:col-span-3 xl:row-span-1 2xl:p-7"
                delay={0.12}
                preset="card"
              >
                <div className="flex items-center justify-between gap-3">
                  <p className="text-[11px] uppercase tracking-[0.28em] text-white/44">Cómo funciona</p>
                  <Sparkles className="h-5 w-5 text-[#7bc9df]/80" />
                </div>
                <p className="mt-4 text-safe font-display text-[clamp(2rem,3vw,2.75rem)] leading-[0.94] tracking-[-0.05em] text-white">
                  Sectores, modelos y demos dentro de un mismo recorrido comercial.
                </p>
                <p className="mt-4 text-sm leading-7 text-white/74">
                  Empiezas por el sector, revisas modelos y entras en una demo aislada para ver una web real antes de decidir.
                </p>
                <RevealCta className="mt-7 flex flex-wrap gap-3">
                  <Button href="#sectores" variant="inverted">
                    Explorar sectores
                  </Button>
                  <Button href="/quote" variant="ghost">
                    Pedir presupuesto
                  </Button>
                </RevealCta>
              </Reveal>

              <RevealMetric className="rounded-[26px] border border-white/10 bg-white/7 p-5 backdrop-blur-xl xl:col-span-2 2xl:p-6" delay={0.14}>
                <p className="text-[11px] uppercase tracking-[0.28em] text-white/44">Sectores</p>
                <p className="mt-3 font-display text-[3rem] leading-[0.92] tracking-[-0.05em] text-white">{categoryCount}</p>
                <p className="mt-3 text-sm leading-7 text-white/72">Tipos de negocio ya organizados para elegir mejor.</p>
              </RevealMetric>

              <RevealMetric className="rounded-[26px] border border-white/10 bg-white/7 p-5 backdrop-blur-xl xl:col-span-2 2xl:p-6" delay={0.16}>
                <p className="text-[11px] uppercase tracking-[0.28em] text-white/44">Modelos</p>
                <p className="mt-3 font-display text-[3rem] leading-[0.92] tracking-[-0.05em] text-white">{modelCount}</p>
                <p className="mt-3 text-sm leading-7 text-white/72">Opciones visuales para ver cómo podría quedar tu web.</p>
              </RevealMetric>

              <Reveal className="rounded-[26px] border border-white/10 bg-white/6 p-5 backdrop-blur-xl xl:col-span-4 2xl:p-6" delay={0.18} preset="card">
                <p className="text-[11px] uppercase tracking-[0.28em] text-white/44">Recorrido</p>
                <div className="mt-4 grid gap-3 text-sm text-white/74 sm:grid-cols-2 2xl:grid-cols-3">
                  <div className="flex min-w-0 items-center justify-between gap-4 rounded-[18px] border border-white/10 bg-white/6 px-4 py-3">
                    <span>Sector</span>
                    <span className="text-white/44">01</span>
                  </div>
                  <div className="flex min-w-0 items-center justify-between gap-4 rounded-[18px] border border-white/10 bg-white/6 px-4 py-3">
                    <span>Modelos</span>
                    <span className="text-white/44">02</span>
                  </div>
                  <div className="flex min-w-0 items-center justify-between gap-4 rounded-[18px] border border-[#7bc9df]/18 bg-[#159db0]/10 px-4 py-3 text-[#dff7fb] sm:col-span-2 2xl:col-span-1">
                    <span className="min-w-0">Demo aislada</span>
                    <ArrowUpRight className="h-4 w-4" />
                  </div>
                </div>
              </Reveal>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
