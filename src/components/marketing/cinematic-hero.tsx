"use client";

import Image from "next/image";
import { ArrowUpRight, Gauge, Layers3, Sparkles } from "lucide-react";
import { motion, useMotionTemplate, useMotionValue, useReducedMotion, useScroll, useTransform } from "framer-motion";
import { useEffect, useRef, useState } from "react";

import { ConversionPathHints } from "@/components/marketing/conversion-path-hints";
import { CountUp } from "@/components/motion/count-up";
import { Magnetic } from "@/components/motion/magnetic";
import { ProposalCtaGroup } from "@/components/marketing/proposal-cta-group";
import { Reveal, RevealCta, RevealImage, RevealMetric, RevealText } from "@/components/motion/reveal";
import { RevealStagger, RevealStaggerItem } from "@/components/motion/stagger";
import { Button } from "@/components/ui/button";

type HeroProps = {
  title: string;
  subtitle: string;
  stats: Array<{ label: string; value: string }>;
};

function parseStatValue(value: string) {
  const numeric = Number.parseInt(value.replace(/[^\d]/g, ""), 10);
  const suffix = value.replace(String(numeric || ""), "");
  return { numeric: Number.isNaN(numeric) ? 0 : numeric, suffix };
}

export function CinematicHero({ title, subtitle, stats }: HeroProps) {
  const ref = useRef<HTMLElement | null>(null);
  const reduceMotion = useReducedMotion();
  const [isDesktop, setIsDesktop] = useState(false);
  const safeStats = stats
    .map((stat) => {
      const parsed = parseStatValue(stat.value);
      return {
        ...stat,
        parsed
      };
    })
    .filter((stat) => stat.parsed.numeric > 0);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start start", "end start"]
  });
  const mx = useMotionValue(50);
  const my = useMotionValue(50);
  const glow = useMotionTemplate`radial-gradient(circle at ${mx}% ${my}%, rgba(21,157,176,0.18), transparent 28%)`;
  const collageY = useTransform(scrollYProgress, [0, 1], [0, reduceMotion ? 0 : 80]);
  const panelY = useTransform(scrollYProgress, [0, 1], [0, reduceMotion ? 0 : -36]);
  const trustSignals = [
    "Catálogo público por sectores",
    "Demos aisladas navegables",
    "Proceso y alcance visibles"
  ];

  useEffect(() => {
    const media = window.matchMedia("(min-width: 1024px)");
    const sync = () => setIsDesktop(media.matches);

    sync();
    media.addEventListener("change", sync);

    return () => media.removeEventListener("change", sync);
  }, []);

  return (
    <section
      className="section-space relative overflow-hidden pb-10 pt-4 sm:pb-16 sm:pt-8"
      onMouseMove={(event) => {
        const target = event.currentTarget.getBoundingClientRect();
        mx.set(((event.clientX - target.left) / target.width) * 100);
        my.set(((event.clientY - target.top) / target.height) * 100);
      }}
      ref={ref}
    >
      <div className="container-shell">
        <div className="dark-panel relative overflow-hidden px-5 py-6 sm:px-7 sm:py-8 lg:px-10 lg:py-10">
          <motion.div className="absolute inset-0 opacity-90" style={{ background: glow }} />
          <div className="absolute inset-0 bg-[linear-gradient(120deg,rgba(255,255,255,0.04),transparent_36%,rgba(140,168,197,0.1)_74%,transparent)]" />

          <div className="relative grid gap-10 xl:grid-cols-12 xl:items-start xl:gap-8 2xl:gap-10">
            <motion.div className="pb-2 pt-4 xl:col-span-6 xl:pb-8 xl:pt-10 2xl:col-span-5" style={isDesktop ? { y: panelY } : undefined}>
              <Reveal className="eyebrow" preset="metric">
                VELNORI-WEB
              </Reveal>
              <RevealText
                as="h1"
                className="display-title mt-7 max-w-[11.2ch] text-balance text-safe text-ivory xl:max-w-[12.4ch] 2xl:max-w-[12.8ch]"
                delay={0.05}
              >
                {title}
              </RevealText>
              <Reveal
                as="p"
                className="mt-7 max-w-[52rem] text-[clamp(0.98rem,1.25vw,1.14rem)] leading-[1.9] text-white/78 xl:max-w-[44rem]"
                delay={0.1}
                preset="text"
              >
                {subtitle}
              </Reveal>
              <Reveal className="mt-7 text-[11px] uppercase tracking-[0.28em] text-white/44" delay={0.12} preset="metric">
                Siguiente paso recomendado
              </Reveal>
              <RevealCta className="mt-8 flex flex-wrap gap-3" delay={0.14}>
                <Magnetic className="inline-flex">
                  <ProposalCtaGroup />
                </Magnetic>
              </RevealCta>
              <Reveal className="mt-4" delay={0.16} preset="card">
                <ConversionPathHints />
              </Reveal>
              <Reveal className="mt-6" delay={0.16} preset="card">
                <div className="rounded-[24px] border border-white/10 bg-white/6 p-4 backdrop-blur-xl">
                  <p className="text-[11px] uppercase tracking-[0.28em] text-white/44">Señales verificables</p>
                  <div className="mt-4 grid gap-3 sm:grid-cols-3">
                    {trustSignals.map((item) => (
                      <div className="rounded-[18px] border border-white/10 bg-black/18 px-4 py-4 text-sm leading-6 text-white/76" key={item}>
                        {item}
                      </div>
                    ))}
                  </div>
                </div>
              </Reveal>
              {safeStats.length ? (
                <RevealStagger className="mt-8 grid max-w-[54rem] gap-4 sm:grid-cols-3 xl:max-w-[48rem]" delay={0.18}>
                  {safeStats.map((stat) => (
                    <RevealStaggerItem key={stat.label} preset="metric">
                      <div className="rounded-[24px] border border-white/10 bg-white/8 px-5 py-5 backdrop-blur-xl">
                        <p className="text-[11px] uppercase tracking-[0.28em] text-white/45">{stat.label}</p>
                        <p className="mt-3 font-display text-4xl text-white">
                          <CountUp suffix={stat.parsed.suffix} value={stat.parsed.numeric} />
                        </p>
                      </div>
                    </RevealStaggerItem>
                  ))}
                </RevealStagger>
              ) : null}
            </motion.div>

            <motion.div className="relative xl:col-span-6 xl:pt-4 2xl:col-span-7" style={isDesktop ? { y: collageY } : undefined}>
              <div className="grid gap-4 md:hidden">
                <RevealImage className="premium-panel overflow-hidden p-2">
                  <div className="relative aspect-[16/11] overflow-hidden rounded-[24px]">
                    <Image
                      alt="Premium studio screen"
                      className="object-cover"
                      fill
                      sizes="100vw"
                      src="https://images.unsplash.com/photo-1518005020951-eccb494ad742?auto=format&fit=crop&w=1200&q=80"
                    />
                  </div>
                </RevealImage>
                <div className="grid gap-4">
                  <RevealMetric className="rounded-[24px] border border-white/10 bg-black/34 p-5 backdrop-blur-xl">
                    <p className="text-[11px] uppercase tracking-[0.28em] text-white/48">Qué resolvemos</p>
                    <p className="mt-3 max-w-[10ch] font-display text-[clamp(2rem,10vw,2.9rem)] leading-[0.92] text-white">
                      Web profesional para captar mejor y transmitir más nivel.
                    </p>
                  </RevealMetric>
                  <RevealMetric className="rounded-[24px] border border-white/10 bg-black/34 p-5 backdrop-blur-xl" delay={0.05}>
                    <p className="text-[11px] uppercase tracking-[0.28em] text-white/48">Cómo se conecta</p>
                    <p className="mt-3 max-w-[10ch] font-display text-[clamp(2rem,10vw,2.9rem)] leading-[0.92] text-white">
                      Diseño, contenido y recorridos comerciales dentro de una misma base.
                    </p>
                  </RevealMetric>
                </div>
              </div>

              <div className="relative hidden min-h-[680px] xl:block 2xl:min-h-[760px]">
                <div className="grid h-full gap-5 xl:grid-cols-6 xl:grid-rows-[minmax(18rem,auto)_minmax(13rem,auto)] xl:gap-6 2xl:gap-7">
                  <motion.div
                    animate={reduceMotion ? undefined : { y: [0, -8, 0] }}
                    className="premium-panel noise-mask overflow-hidden p-3 xl:col-span-4 xl:row-span-2"
                    transition={{ duration: 7.2, repeat: Infinity, ease: "easeInOut" }}
                  >
                    <div className="relative flex h-full min-h-[39rem] flex-col overflow-hidden rounded-[30px] border border-white/10 bg-black/24 p-4 2xl:min-h-[42rem]">
                      <div className="relative aspect-[16/10.2] overflow-hidden rounded-[24px]">
                        <Image
                          alt="Vista principal del producto"
                          className="object-cover"
                          fill
                          sizes="(min-width: 1536px) 38vw, 34vw"
                          src="https://images.unsplash.com/photo-1518005020951-eccb494ad742?auto=format&fit=crop&w=1200&q=80"
                        />
                        <div className="absolute inset-0 bg-[linear-gradient(180deg,rgba(8,11,15,0.08),rgba(8,11,15,0.48))]" />
                        <div className="absolute inset-x-4 top-4 flex items-center justify-between gap-3">
                          <div className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-black/26 px-4 py-2 text-[11px] uppercase tracking-[0.24em] text-white/62 backdrop-blur-xl">
                            <Layers3 className="h-3.5 w-3.5" />
                            Ejemplo de resultado
                          </div>
                          <div className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/8 px-4 py-2 text-[11px] uppercase tracking-[0.24em] text-white/62 backdrop-blur-xl">
                            <Sparkles className="h-3.5 w-3.5" />
                            Sistema listo para negocio
                          </div>
                        </div>
                      </div>

                      <div className="mt-4 grid gap-4 xl:grid-cols-[1.08fr_0.92fr]">
                        <div>
                          <p className="text-[11px] uppercase tracking-[0.28em] text-white/62">Qué ofrecemos</p>
                          <p className="mt-3 max-w-[16ch] font-display text-[2.45rem] leading-[0.92] tracking-[-0.05em] text-white 2xl:max-w-[15ch]">
                            Webs premium con la estructura y el nivel que un negocio serio necesita para vender mejor.
                          </p>
                          <p className="mt-4 max-w-[34rem] text-base leading-8 text-white/82">
                            Diseñamos la parte visible, ordenamos el recorrido comercial y añadimos solo las conexiones que realmente mejoran el proyecto.
                          </p>
                        </div>
                        <div className="grid gap-3">
                          {[
                            "Web corporativa, catálogo o e-commerce según el caso",
                            "Estructura comercial clara, responsive serio y buena lectura en móvil",
                            "Formularios, agenda o integraciones útiles cuando de verdad aportan valor"
                          ].map((item) => (
                            <div
                              className="rounded-[20px] border border-white/12 bg-[linear-gradient(180deg,rgba(10,14,19,0.64),rgba(10,14,19,0.38))] px-5 py-4 text-sm leading-7 text-white/92 shadow-[inset_0_1px_0_rgba(255,255,255,0.04)] backdrop-blur-xl"
                              key={item}
                            >
                              {item}
                            </div>
                          ))}
                        </div>
                      </div>
                    </div>
                  </motion.div>

                  <motion.div
                    animate={reduceMotion ? undefined : { y: [0, 10, 0] }}
                    className="rounded-[30px] border border-white/10 bg-white/10 p-5 backdrop-blur-xl xl:col-span-2"
                    transition={{ duration: 6.4, repeat: Infinity, ease: "easeInOut", delay: 0.4 }}
                  >
                    <div className="flex items-center justify-between gap-4">
                      <div>
                        <p className="text-[11px] uppercase tracking-[0.28em] text-white/42">Cómo se plantea</p>
                        <p className="mt-3 text-safe font-display text-[2rem] leading-[0.95] text-white 2xl:text-[2.2rem]">
                          Dirección visual, estructura comercial y desarrollo dentro de un mismo planteamiento.
                        </p>
                      </div>
                      <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full border border-white/10 bg-white/10 text-white">
                        <ArrowUpRight className="h-4 w-4" />
                      </span>
                    </div>
                    <div className="mt-5 grid gap-3">
                      {[
                        ["01", "Entendemos el negocio"],
                        ["02", "Definimos la capa visible"],
                        ["03", "Ordenamos mensajes y recorridos"],
                        ["04", "Entregamos una web útil y sólida"]
                      ].map(([step, label]) => (
                        <div
                          className="flex items-center justify-between gap-4 rounded-[18px] border border-white/10 bg-black/18 px-4 py-3 text-sm text-white/72"
                          key={step}
                        >
                          <span>{label}</span>
                          <span className="text-white/42">{step}</span>
                        </div>
                      ))}
                    </div>
                  </motion.div>

                  <motion.div
                    animate={reduceMotion ? undefined : { y: [0, -6, 0] }}
                    className="rounded-[30px] border border-white/10 bg-[linear-gradient(180deg,rgba(14,20,28,0.78),rgba(10,14,18,0.7))] p-5 backdrop-blur-xl xl:col-span-6"
                    transition={{ duration: 6.8, repeat: Infinity, ease: "easeInOut", delay: 0.9 }}
                  >
                    <div className="grid gap-5 xl:grid-cols-[0.78fr_1.22fr] xl:items-start">
                      <div>
                        <div className="flex items-center gap-3">
                          <div className="flex h-11 w-11 items-center justify-center rounded-full border border-white/10 bg-white/8 text-white">
                            <Gauge className="h-4 w-4" />
                          </div>
                          <div>
                            <p className="text-[11px] uppercase tracking-[0.28em] text-white/42">Base técnica</p>
                            <p className="mt-1 text-sm leading-6 text-white/74">Rápida, sólida y preparada para captar, mantener y crecer.</p>
                          </div>
                        </div>
                        <p className="mt-5 max-w-[18rem] font-display text-[clamp(2rem,2.4vw,2.7rem)] leading-[0.94] tracking-[-0.05em] text-white">
                          Diseño, estructura y desarrollo dentro de una misma base técnica seria.
                        </p>
                        <p className="mt-4 max-w-[24rem] text-sm leading-7 text-white/72">
                          La portada ya deja claro que Velnori-Web puede resolver la web con una base técnica suficientemente sólida para crecer después.
                        </p>
                      </div>
                      <div className="grid gap-3 sm:grid-cols-3">
                        <div className="rounded-[18px] border border-white/10 bg-white/6 px-4 py-4">
                          <p className="text-[11px] uppercase tracking-[0.24em] text-white/42">Web</p>
                          <p className="mt-2 text-sm leading-6 text-white/74">Interfaz clara, comercial y visualmente potente.</p>
                        </div>
                        <div className="rounded-[18px] border border-white/10 bg-white/6 px-4 py-4">
                          <p className="text-[11px] uppercase tracking-[0.24em] text-white/42">Captación</p>
                          <p className="mt-2 text-sm leading-6 text-white/74">CTA, formularios y recorridos pensados para convertir mejor.</p>
                        </div>
                        <div className="rounded-[18px] border border-white/10 bg-white/6 px-4 py-4">
                          <p className="text-[11px] uppercase tracking-[0.24em] text-white/42">Base</p>
                          <p className="mt-2 text-sm leading-6 text-white/74">Estructura seria para mantener, editar y seguir mejorando.</p>
                        </div>
                      </div>
                    </div>
                  </motion.div>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}
