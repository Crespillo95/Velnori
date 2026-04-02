"use client";

import { BriefcaseBusiness, ClipboardList, Code2, Compass, Rocket, SearchCheck } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { motion } from "framer-motion";

import { useLocale } from "@/components/i18n/locale-provider";
import { Reveal, RevealCta, RevealText } from "@/components/motion/reveal";
import { Button } from "@/components/ui/button";
import { getCtaLabels } from "@/lib/marketing/cta";
import { cn } from "@/lib/utils";

type ProcessStep = {
  title: string;
  body: string;
  phase?: string;
  deliverable?: string;
  support?: string;
};

const stepIcons = [BriefcaseBusiness, Compass, ClipboardList, Code2, SearchCheck, Rocket];

export function ProcessWalkthrough({ steps }: { steps: ProcessStep[] }) {
  const { locale } = useLocale();
  const ctaLabels = getCtaLabels(locale);
  const [activeIndex, setActiveIndex] = useState(0);
  const activeStep = steps[activeIndex] ?? steps[0];
  const stepRefs = useRef<Array<HTMLElement | null>>([]);
  const copy =
    locale === "en"
      ? {
          body:
            "Each phase has a specific role: understand the business, define the direction, design the structure, build the site, and prepare it for launch on a solid base.",
          defaultDeliverable: "A completed phase ready to continue without improvisation.",
          defaultSupport:
            "We define and resolve this phase with visual, technical, and commercial criteria.",
          eyebrow: "Process",
          result: "Outcome",
          title:
            "A clear process to move from the first idea to a professional website ready to launch.",
          whatWeDo: "What we do"
        }
      : {
          body:
            "Cada fase tiene una función concreta: entender el negocio, definir el enfoque, diseñar la estructura, desarrollar la web y dejarla preparada para salir con buena base.",
          defaultDeliverable: "Una fase cerrada y lista para continuar sin improvisación.",
          defaultSupport:
            "Definimos y resolvemos esta fase con criterio visual, técnico y comercial.",
          eyebrow: "Proceso",
          result: "Resultado",
          title:
            "Un proceso claro para pasar de la idea a una web profesional lista para publicar.",
          whatWeDo: "Qué hacemos"
        };

  useEffect(() => {
    if (steps.length === 0 || typeof window === "undefined") {
      return;
    }

    let frameId = 0;
    const cards = stepRefs.current.filter((card): card is HTMLElement => Boolean(card));

    if (cards.length === 0) {
      return;
    }

    const getClosestIndex = () => {
      const activationLine = window.innerHeight * 0.42;
      let nextIndex = 0;
      let closestDistance = Number.POSITIVE_INFINITY;

      cards.forEach((card, index) => {
        const rect = card.getBoundingClientRect();
        const cardCenter = rect.top + rect.height / 2;
        const distance = Math.abs(cardCenter - activationLine);

        if (distance < closestDistance) {
          closestDistance = distance;
          nextIndex = index;
        }
      });

      return nextIndex;
    };

    const updateActiveStep = () => {
      frameId = 0;
      const nextIndex = getClosestIndex();

      setActiveIndex((current) => (current === nextIndex ? current : nextIndex));
    };

    const requestUpdate = () => {
      if (frameId !== 0) {
        return;
      }

      frameId = window.requestAnimationFrame(updateActiveStep);
    };

    const observer = new IntersectionObserver(
      (entries) => {
        let nextIndex: number | null = null;
        let bestScore = Number.NEGATIVE_INFINITY;

        entries.forEach((entry) => {
          if (!entry.isIntersecting) {
            return;
          }

          const index = Number(entry.target.getAttribute("data-process"));

          if (!Number.isFinite(index)) {
            return;
          }

          const center = entry.boundingClientRect.top + entry.boundingClientRect.height / 2;
          const distanceToLine = Math.abs(center - window.innerHeight * 0.42);
          const score = entry.intersectionRatio - distanceToLine / window.innerHeight;

          if (score > bestScore) {
            bestScore = score;
            nextIndex = index;
          }
        });

        if (typeof nextIndex === "number") {
          const resolvedIndex = nextIndex;
          setActiveIndex((current) => (current === resolvedIndex ? current : resolvedIndex));
          return;
        }

        requestUpdate();
      },
      {
        threshold: [0.15, 0.35, 0.55, 0.75],
        rootMargin: "-18% 0px -30% 0px"
      }
    );

    cards.forEach((card) => observer.observe(card));
    requestUpdate();
    window.addEventListener("scroll", requestUpdate, { passive: true });
    window.addEventListener("resize", requestUpdate);

    return () => {
      if (frameId !== 0) {
        window.cancelAnimationFrame(frameId);
      }

      observer.disconnect();
      window.removeEventListener("scroll", requestUpdate);
      window.removeEventListener("resize", requestUpdate);
    };
  }, [steps.length]);

  return (
    <section className="section-space ambient-divider">
      <div className="container-shell grid gap-10 xl:grid-cols-[0.94fr_1.06fr] xl:gap-10 2xl:grid-cols-[1fr_1fr]">
        <div className="xl:sticky xl:top-28 xl:h-fit">
          <Reveal className="eyebrow">{copy.eyebrow}</Reveal>
          <RevealText as="h2" className="section-title mt-7 max-w-[14ch] text-balance text-safe text-white xl:max-w-[12ch]">
            {copy.title}
          </RevealText>
          <Reveal className="body-large mt-6 max-w-[56rem] xl:max-w-[42rem] text-white/72">
            {copy.body}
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
                <p className="text-[11px] uppercase tracking-[0.24em] text-white/40">{copy.whatWeDo}</p>
                <p className="mt-3 text-sm leading-7 text-white/72">
                  {activeStep?.support ?? copy.defaultSupport}
                </p>
              </div>
              <div className="rounded-[22px] border border-[#6fc8da]/16 bg-[linear-gradient(180deg,rgba(22,163,191,0.12),rgba(255,255,255,0.04))] px-4 py-4">
                <p className="text-[11px] uppercase tracking-[0.24em] text-white/40">{copy.result}</p>
                <p className="mt-3 text-sm leading-7 text-white/72">
                  {activeStep?.deliverable ?? copy.defaultDeliverable}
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
                    aria-label={`Ir al paso ${index + 1}: ${step.title}`}
                    className={cn(
                      "rounded-full border px-3 py-2 text-[11px] uppercase tracking-[0.22em] transition",
                      activeIndex === index
                        ? "border-[#6fc8da]/18 bg-[#16a3bf]/18 text-[#dff7fb]"
                        : "border-white/10 bg-white/6 text-white/54 hover:bg-white/12 hover:text-white"
                    )}
                    key={step.title}
                    onClick={() => {
                      setActiveIndex(index);
                      stepRefs.current[index]?.scrollIntoView({
                        behavior: "smooth",
                        block: "center"
                      });
                    }}
                    type="button"
                  >
                    {`0${index + 1}`}
                  </button>
                ))}
              </div>
            </div>

            <RevealCta className="mt-6 flex flex-wrap gap-3">
              <Button className="min-h-11 px-5 text-sm" href="/book" variant="ghost">
                {ctaLabels.book}
              </Button>
            </RevealCta>
          </div>
        </div>

        <div className="relative space-y-5 sm:space-y-6">
          <div className="pointer-events-none absolute bottom-0 left-[1.05rem] top-0 hidden w-px bg-[linear-gradient(180deg,rgba(196,215,232,0.06),rgba(196,215,232,0.2),rgba(196,215,232,0.06))] md:block" />

          {steps.map((step, index) => {
            const Icon = stepIcons[index] ?? stepIcons[0];
            const active = activeIndex === index;

            return (
              <article
                className={cn(
                  "relative scroll-mt-32 overflow-hidden rounded-[30px] border p-6 shadow-[0_30px_120px_rgba(3,8,15,0.28)] backdrop-blur-2xl transition-[transform,border-color,background] duration-300 sm:p-7 lg:p-8",
                  active
                    ? "border-[#6fc8da]/16 bg-[linear-gradient(180deg,rgba(12,26,41,0.96),rgba(8,18,29,0.9))]"
                    : "border-white/8 bg-[linear-gradient(180deg,rgba(11,22,35,0.86),rgba(8,16,26,0.8))]"
                )}
                data-process={index}
                id={`process-step-${index + 1}`}
                key={step.title}
                ref={(element) => {
                  stepRefs.current[index] = element;
                }}
                style={{ transform: active ? "scale(1)" : "scale(0.985)" }}
              >
                <motion.div
                  animate={{
                    opacity: active ? 1 : 0.5,
                    scale: active ? 1 : 0.92
                  }}
                  className={cn(
                    "absolute left-3 top-8 hidden h-8 w-8 items-center justify-center rounded-full border shadow-[0_12px_24px_rgba(3,8,15,0.28)] md:flex",
                    active
                      ? "border-[#6fc8da]/40 bg-[linear-gradient(135deg,rgba(22,163,191,0.34),rgba(111,200,218,0.18))] shadow-[0_0_0_6px_rgba(22,163,191,0.08),0_12px_24px_rgba(3,8,15,0.28)]"
                      : "border-white/10 bg-[#0c1826]"
                  )}
                  transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
                >
                  <span
                    className={cn(
                      "h-2.5 w-2.5 rounded-full transition-colors duration-300",
                      active ? "bg-[#dff7fb]" : "bg-white/18"
                    )}
                  />
                </motion.div>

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
                  {active ? (
                    <div className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/8 px-4 py-2 text-[11px] uppercase tracking-[0.22em] text-white/52">
                      Fase activa
                    </div>
                  ) : null}
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
