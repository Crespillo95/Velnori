"use client";

import { BriefcaseBusiness, ClipboardList, Code2, Compass, Rocket, SearchCheck } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { motion } from "framer-motion";

import { Reveal, RevealCta, RevealText } from "@/components/motion/reveal";
import { cn } from "@/lib/utils";

gsap.registerPlugin(ScrollTrigger);

type ProcessStep = {
  title: string;
  body: string;
  phase?: string;
  deliverable?: string;
  support?: string;
};

const stepIcons = [BriefcaseBusiness, Compass, ClipboardList, Code2, SearchCheck, Rocket];

export function ProcessWalkthrough({ steps }: { steps: ProcessStep[] }) {
  const rootRef = useRef<HTMLDivElement | null>(null);
  const [activeIndex, setActiveIndex] = useState(0);
  const activeStep = steps[activeIndex] ?? steps[0];

  useEffect(() => {
    const ctx = gsap.context(() => {
      steps.forEach((step, index) => {
        ScrollTrigger.create({
          trigger: `[data-process='${index}']`,
          start: "top center+=6%",
          end: "bottom center",
          onEnter: () => setActiveIndex(index),
          onEnterBack: () => setActiveIndex(index)
        });
      });
    }, rootRef);

    return () => ctx.revert();
  }, [steps]);

  return (
    <section className="section-space ambient-divider" ref={rootRef}>
      <div className="container-shell grid gap-10 xl:grid-cols-[0.94fr_1.06fr] xl:gap-10 2xl:grid-cols-[1fr_1fr]">
        <div className="xl:sticky xl:top-28 xl:h-fit">
          <Reveal className="eyebrow">Proceso</Reveal>
          <RevealText as="h2" className="section-title mt-7 max-w-[14ch] text-balance text-safe text-white xl:max-w-[12ch]">
            Un proceso claro para pasar de la idea a una web profesional lista para publicar.
          </RevealText>
          <Reveal className="body-large mt-6 max-w-[56rem] xl:max-w-[42rem] text-white/72">
            Cada fase tiene una función concreta: entender el negocio, definir el enfoque, diseñar la estructura, desarrollar la web y dejarla preparada para salir con buena base.
          </Reveal>

          <div className="mt-10 rounded-[32px] border border-white/10 bg-[linear-gradient(180deg,rgba(11,23,37,0.96),rgba(8,18,30,0.88))] p-5 shadow-[0_30px_120px_rgba(3,8,15,0.42)] backdrop-blur-2xl sm:p-6 xl:max-w-none">
            <div className="grid gap-4 sm:grid-cols-[auto_1fr] sm:items-start">
              <motion.div
                animate={{ rotate: activeIndex % 2 === 0 ? 0 : 6, scale: activeIndex === 0 ? 1 : 0.98 }}
                className="flex h-14 w-14 items-center justify-center rounded-full border border-white/10 bg-[linear-gradient(135deg,rgba(255,255,255,0.12),rgba(255,255,255,0.05))] text-[#9fe4ee] shadow-[inset_0_1px_0_rgba(255,255,255,0.06)]"
                transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
              >
                {(() => {
                  const Icon = stepIcons[activeIndex] ?? stepIcons[0];
                  return <Icon className="h-5 w-5" />;
                })()}
              </motion.div>
              <div className="min-w-0">
                <p className="text-[11px] uppercase tracking-[0.28em] text-white/42">
                  {activeStep?.phase ?? `Paso 0${activeIndex + 1}`}
                </p>
                <h3 className="mt-3 text-safe font-display text-[clamp(2rem,4vw,2.85rem)] leading-[0.94] tracking-[-0.05em] text-white">
                  {activeStep?.title}
                </h3>
                <p className="mt-4 text-sm leading-7 text-white/72">{activeStep?.body}</p>
              </div>
            </div>

            <div className="mt-6 grid gap-3 sm:grid-cols-2">
              <div className="rounded-[22px] border border-white/10 bg-white/6 px-4 py-4">
                <p className="text-[11px] uppercase tracking-[0.24em] text-white/40">Qué hacemos</p>
                <p className="mt-3 text-sm leading-7 text-white/72">
                  {activeStep?.support ?? "Definimos y resolvemos esta fase con criterio visual, técnico y comercial."}
                </p>
              </div>
              <div className="rounded-[22px] border border-[#6fc8da]/16 bg-[linear-gradient(180deg,rgba(22,163,191,0.12),rgba(255,255,255,0.04))] px-4 py-4">
                <p className="text-[11px] uppercase tracking-[0.24em] text-white/40">Resultado</p>
                <p className="mt-3 text-sm leading-7 text-white/72">
                  {activeStep?.deliverable ?? "Una fase cerrada y lista para continuar sin improvisación."}
                </p>
              </div>
            </div>

            <div className="mt-6">
              <div className="relative h-2 rounded-full bg-white/10">
                <motion.div
                  animate={{ width: `${((activeIndex + 1) / steps.length) * 100}%` }}
                  className="absolute inset-y-0 left-0 rounded-full bg-[linear-gradient(135deg,#16a3bf,#6fc8da)]"
                  transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
                />
              </div>
              <div className="mt-4 flex flex-wrap gap-2">
                {steps.map((step, index) => (
                  <button
                    className={cn(
                      "rounded-full border px-3 py-2 text-[11px] uppercase tracking-[0.22em] transition",
                      activeIndex === index
                        ? "border-[#6fc8da]/18 bg-[#16a3bf]/18 text-[#dff7fb]"
                        : "border-white/10 bg-white/6 text-white/54 hover:bg-white/12 hover:text-white"
                    )}
                    key={step.title}
                    onClick={() => {
                      const target = rootRef.current?.querySelector(`[data-process='${index}']`);
                      target?.scrollIntoView({ behavior: "smooth", block: "center" });
                    }}
                    type="button"
                  >
                    {`0${index + 1}`}
                  </button>
                ))}
              </div>
            </div>

            <RevealCta className="mt-6 flex flex-wrap gap-3">
              <a
                className="inline-flex min-h-11 items-center rounded-full border border-[#6fc8da]/18 bg-[#16a3bf]/16 px-5 text-sm text-[#dff7fb] transition duration-300 hover:-translate-y-0.5 hover:bg-[#16a3bf]/22"
                href="/book"
              >
                Reservar reunión
              </a>
              <a
                className="inline-flex min-h-11 items-center rounded-full border border-white/10 px-5 text-sm text-white/66 transition duration-300 hover:-translate-y-0.5 hover:bg-white/8 hover:text-white"
                href="/quote"
              >
                Pedir propuesta
              </a>
            </RevealCta>
          </div>
        </div>

        <div className="relative space-y-5 sm:space-y-6">
          <div className="pointer-events-none absolute bottom-0 left-[1.05rem] top-0 hidden w-px bg-[linear-gradient(180deg,rgba(196,215,232,0.06),rgba(196,215,232,0.2),rgba(196,215,232,0.06))] md:block" />

          {steps.map((step, index) => {
            const Icon = stepIcons[index] ?? stepIcons[0];
            const active = activeIndex === index;

            return (
              <motion.article
                className={cn(
                  "relative overflow-hidden rounded-[30px] border p-6 shadow-[0_30px_120px_rgba(3,8,15,0.28)] backdrop-blur-2xl sm:p-7 lg:p-8",
                  active
                    ? "border-[#6fc8da]/16 bg-[linear-gradient(180deg,rgba(12,26,41,0.96),rgba(8,18,29,0.9))]"
                    : "border-white/8 bg-[linear-gradient(180deg,rgba(11,22,35,0.86),rgba(8,16,26,0.8))]"
                )}
                data-process={index}
                initial={{ opacity: 0, y: 26, scale: 0.985 }}
                key={step.title}
                transition={{ duration: 0.65, delay: index * 0.04, ease: [0.22, 1, 0.36, 1] }}
                viewport={{ once: true, margin: "-10% 0px" }}
                whileInView={{ opacity: 1, y: 0, scale: 1 }}
              >
                <motion.div
                  animate={{ opacity: active ? 1 : 0.35, scale: active ? 1 : 0.92 }}
                  className="absolute left-3 top-8 hidden h-8 w-8 rounded-full border border-white/10 bg-[#0c1826] shadow-[0_12px_24px_rgba(3,8,15,0.28)] md:block"
                  transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
                />

                <div className="grid gap-6 lg:grid-cols-[auto_1fr_auto] lg:items-start">
                  <div className="flex h-14 w-14 items-center justify-center rounded-full border border-white/10 bg-[linear-gradient(135deg,rgba(255,255,255,0.12),rgba(255,255,255,0.05))] text-[#9fe4ee] shadow-[inset_0_1px_0_rgba(255,255,255,0.06)]">
                    <Icon className="h-5 w-5" />
                  </div>

                  <div className="min-w-0">
                    <div className="flex flex-wrap items-center gap-3">
                      <p className="text-[11px] uppercase tracking-[0.28em] text-white/42">{step.phase ?? `Paso 0${index + 1}`}</p>
                      <span className="rounded-full border border-white/10 bg-white/8 px-3 py-1 text-[10px] uppercase tracking-[0.22em] text-white/52">
                        {`0${index + 1}`}
                      </span>
                    </div>
                    <h3 className="mt-4 text-safe font-display text-[clamp(2rem,4vw,2.75rem)] leading-[0.94] tracking-[-0.05em] text-white">
                      {step.title}
                    </h3>
                    <p className="mt-4 max-w-2xl text-sm leading-7 text-white/72">{step.body}</p>
                  </div>

                  <div className="rounded-[22px] border border-white/10 bg-white/6 px-4 py-4 lg:max-w-[17rem]">
                    <p className="text-[11px] uppercase tracking-[0.24em] text-white/40">Resultado de fase</p>
                    <p className="mt-3 text-sm leading-7 text-white/72">{step.deliverable ?? "Fase cerrada y lista para la siguiente decisión."}</p>
                  </div>
                </div>

                <div className="mt-6 grid gap-3 lg:grid-cols-[1fr_auto] lg:items-center">
                  <div className="rounded-[22px] border border-white/10 bg-white/6 px-4 py-4 text-sm leading-7 text-white/68">
                    {step.support ?? "Trabajo ordenado, validaciones claras y decisiones tomadas con foco en negocio, diseño y ejecución."}
                  </div>
                  <div className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/8 px-4 py-2 text-[11px] uppercase tracking-[0.22em] text-white/52">
                    {active ? "Fase activa" : "Paso del proceso"}
                  </div>
                </div>
              </motion.article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
