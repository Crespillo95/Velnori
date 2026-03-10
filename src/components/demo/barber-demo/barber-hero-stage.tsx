"use client";

import Image from "next/image";
import { motion, useReducedMotion } from "framer-motion";
import { BadgeCheck, Droplets, Scissors, Sparkles, Star } from "lucide-react";

import { premiumEase } from "@/components/motion/reveal";
import type { BarberDemoDefinition } from "@/lib/demo/barber-demo";
import { cn } from "@/lib/utils";

const particles = [
  { top: "12%", left: "14%", size: 5, delay: 0.2 },
  { top: "18%", left: "82%", size: 4, delay: 0.6 },
  { top: "41%", left: "9%", size: 6, delay: 0.9 },
  { top: "56%", left: "90%", size: 3, delay: 0.3 },
  { top: "79%", left: "16%", size: 4, delay: 1.1 },
  { top: "84%", left: "74%", size: 5, delay: 0.5 },
  { top: "34%", left: "58%", size: 3, delay: 1.4 }
] as const;

function useFloatingMotion(amplitude: number, duration: number, delay = 0) {
  const reducedMotion = useReducedMotion();

  if (reducedMotion) {
    return {};
  }

  const y = [0, -amplitude, 0, amplitude * 0.55, 0];
  const x = [0, amplitude * 0.22, 0, -amplitude * 0.18, 0];

  return {
    animate: {
      y,
      x
    },
    transition: {
      duration,
      delay,
      repeat: Number.POSITIVE_INFINITY,
      ease: premiumEase
    }
  };
}

export function BarberHeroStage({
  demo,
  className
}: {
  demo: BarberDemoDefinition;
  className?: string;
}) {
  const reducedMotion = useReducedMotion();
  const [featureLook, secondLook, beardLook, fourthLook] = demo.lookbook.items;
  const orbitRotation = reducedMotion ? undefined : { rotate: 360 };
  const reverseRotation = reducedMotion ? undefined : { rotate: -360 };

  return (
    <div className={cn("relative mx-auto aspect-[0.95] w-full max-w-[760px] [perspective:1800px]", className)}>
      <div
        className="absolute inset-0 rounded-[34px] border border-[color:var(--barber-line)]"
        style={{
          backgroundImage: [
            "linear-gradient(180deg, rgba(255,255,255,0.06), rgba(255,255,255,0.01))",
            "radial-gradient(circle at 50% 12%, rgba(255,255,255,0.06), transparent 26%)"
          ].join(", "),
          boxShadow: "0 44px 140px rgba(0, 0, 0, 0.44)"
        }}
      />

      <div
        className="absolute inset-[7%] rounded-[32px]"
        style={{
          backgroundImage: [
            "linear-gradient(180deg, rgba(255,255,255,0.03), rgba(255,255,255,0.01))",
            "radial-gradient(circle at 50% 50%, var(--barber-accent-soft), transparent 42%)"
          ].join(", ")
        }}
      />

      <motion.div
        animate={orbitRotation}
        className="absolute inset-[8%] rounded-full border border-[color:var(--barber-line)]"
        transition={reducedMotion ? undefined : { duration: 32, repeat: Number.POSITIVE_INFINITY, ease: "linear" }}
      >
        <span
          className="absolute left-[12%] top-[28%] h-3 w-3 rounded-full"
          style={{ backgroundColor: "var(--barber-accent)", boxShadow: "0 0 30px var(--barber-glow)" }}
        />
        <span className="absolute bottom-[24%] right-[16%] h-2.5 w-2.5 rounded-full bg-white/70" />
      </motion.div>

      <motion.div
        animate={reverseRotation}
        className="absolute inset-[18%] rounded-full border border-dashed border-[color:var(--barber-line)]"
        transition={reducedMotion ? undefined : { duration: 24, repeat: Number.POSITIVE_INFINITY, ease: "linear" }}
      >
        <span
          className="absolute left-[18%] top-[10%] h-2.5 w-2.5 rounded-full"
          style={{ backgroundColor: "var(--barber-steel)", boxShadow: "0 0 20px rgba(255,255,255,0.16)" }}
        />
      </motion.div>

      {particles.map((particle, index) => (
        <motion.span
          animate={reducedMotion ? undefined : { opacity: [0.28, 1, 0.35], y: [0, -13, 0], scale: [1, 1.15, 1] }}
          className="absolute rounded-full bg-white/70"
          key={`${particle.top}-${particle.left}-${index}`}
          style={{
            top: particle.top,
            left: particle.left,
            width: particle.size,
            height: particle.size,
            filter: "blur(0.6px)",
            boxShadow: "0 0 22px rgba(255,255,255,0.16)"
          }}
          transition={
            reducedMotion
              ? undefined
              : {
                  duration: 5.4 + index * 0.7,
                  delay: particle.delay,
                  repeat: Number.POSITIVE_INFINITY,
                  ease: "easeInOut"
                }
          }
        />
      ))}

      <motion.div
        {...useFloatingMotion(14, 11)}
        className="absolute left-1/2 top-1/2 w-[48%] min-w-[220px] max-w-[330px] -translate-x-1/2 -translate-y-1/2 sm:w-[43%]"
      >
        <div
          className="overflow-hidden rounded-[26px] border border-[color:var(--barber-line)] bg-[color:var(--barber-panel)]"
          style={{ boxShadow: "0 40px 110px rgba(0, 0, 0, 0.46)" }}
        >
          <div className="relative aspect-[0.8] overflow-hidden">
            <Image alt={featureLook.title} className="object-cover" fill priority sizes="(max-width: 1024px) 82vw, 32vw" src={featureLook.image} />
            <div className="absolute inset-0 bg-[linear-gradient(180deg,rgba(8,8,8,0.06),rgba(8,8,8,0.62))]" />
            <div className="absolute left-4 top-4 inline-flex rounded-full border border-white/14 bg-black/26 px-3 py-1.5 text-[10px] uppercase tracking-[0.28em] text-white/82 backdrop-blur-xl">
              Signature cut
            </div>
            <div className="absolute inset-x-0 bottom-0 p-5">
              <p className="text-[10px] uppercase tracking-[0.32em] text-white/60">{featureLook.focus}</p>
              <p className="mt-2 text-lg font-medium text-white">{featureLook.title}</p>
              <p className="mt-1 text-sm text-white/72">{featureLook.result}</p>
            </div>
          </div>
        </div>
      </motion.div>

      <motion.div
        {...useFloatingMotion(9, 9.4, 0.25)}
        className="absolute left-[6%] top-[12%] hidden w-[29%] max-w-[220px] sm:block"
      >
        <div className="overflow-hidden rounded-[22px] border border-[color:var(--barber-line)] bg-[color:var(--barber-panel)] shadow-[0_26px_70px_rgba(0,0,0,0.34)]">
          <div className="relative aspect-[0.9]">
            <Image alt={secondLook.title} className="object-cover" fill sizes="(max-width: 1024px) 30vw, 14vw" src={secondLook.image} />
            <div className="absolute inset-0 bg-[linear-gradient(180deg,rgba(8,8,8,0.1),rgba(8,8,8,0.5))]" />
          </div>
          <div className="space-y-1 px-4 py-4">
            <p className="text-[10px] uppercase tracking-[0.24em] text-[color:var(--barber-muted)]">Lookbook</p>
            <p className="text-sm font-medium text-[color:var(--barber-ink)]">{secondLook.title}</p>
          </div>
        </div>
      </motion.div>

      <motion.div
        {...useFloatingMotion(10, 10.2, 0.48)}
        className="absolute right-[4%] top-[16%] w-[44%] max-w-[250px] sm:w-[34%]"
      >
        <div className="rounded-[24px] border border-[color:var(--barber-line)] bg-[color:var(--barber-panel)] p-4 shadow-[0_26px_80px_rgba(0,0,0,0.34)] backdrop-blur-2xl">
          <div className="flex items-start justify-between gap-3">
            <div>
              <p className="text-[10px] uppercase tracking-[0.28em] text-[color:var(--barber-muted)]">Consultation note</p>
              <p className="mt-2 text-base font-medium text-[color:var(--barber-ink)]">Fade geometry and beard balance</p>
            </div>
            <Sparkles className="mt-0.5 h-4 w-4 text-[color:var(--barber-accent)]" />
          </div>
          <p className="mt-4 text-sm leading-6 text-[color:var(--barber-muted)]">
            Transición limpia, volumen superior controlado y barba alineada al shape general del rostro.
          </p>
        </div>
      </motion.div>

      <motion.div
        {...useFloatingMotion(8, 8.8, 0.3)}
        className="absolute bottom-[12%] left-[4%] w-[44%] max-w-[260px] sm:w-[36%]"
      >
        <div className="rounded-[26px] border border-[color:var(--barber-line)] bg-[color:var(--barber-panel)] p-5 shadow-[0_26px_80px_rgba(0,0,0,0.34)] backdrop-blur-2xl">
          <div className="flex items-center justify-between gap-3">
            <div>
              <p className="text-[10px] uppercase tracking-[0.28em] text-[color:var(--barber-muted)]">Grooming product</p>
              <p className="mt-2 text-base font-medium text-[color:var(--barber-ink)]">Matte styling clay</p>
            </div>
            <Droplets className="h-4 w-4 text-[color:var(--barber-accent)]" />
          </div>
          <div className="mt-5 flex items-end gap-3">
            <div
              className="h-20 w-11 rounded-[14px]"
              style={{
                backgroundImage:
                  "linear-gradient(180deg, rgba(255,255,255,0.26), rgba(255,255,255,0.08)), linear-gradient(180deg, var(--barber-wood), rgba(30,24,20,0.8))",
                boxShadow: "inset 0 1px 0 rgba(255,255,255,0.28), 0 14px 34px rgba(0,0,0,0.26)"
              }}
            />
            <div className="space-y-1 text-sm text-[color:var(--barber-muted)]">
              <p>Texture without shine</p>
              <p>Clean hold</p>
              <p>Premium finish</p>
            </div>
          </div>
        </div>
      </motion.div>

      <motion.div
        {...useFloatingMotion(10, 9.6, 0.7)}
        className="absolute bottom-[13%] right-[8%] hidden w-[24%] max-w-[180px] sm:block"
      >
        <div className="overflow-hidden rounded-[20px] border border-[color:var(--barber-line)] bg-[color:var(--barber-panel)] shadow-[0_24px_70px_rgba(0,0,0,0.32)]">
          <div className="relative aspect-[0.82]">
            <Image alt={fourthLook.title} className="object-cover" fill sizes="(max-width: 1024px) 24vw, 12vw" src={fourthLook.image} />
            <div className="absolute inset-0 bg-[linear-gradient(180deg,rgba(8,8,8,0.1),rgba(8,8,8,0.56))]" />
            <div className="absolute inset-x-0 bottom-0 p-4">
              <p className="text-xs font-medium text-white">{fourthLook.title}</p>
            </div>
          </div>
        </div>
      </motion.div>

      <motion.div
        {...useFloatingMotion(7, 8.4, 0.16)}
        className="absolute left-[14%] top-[48%] hidden rounded-full border border-[color:var(--barber-line)] bg-[color:var(--barber-panel)] px-4 py-3 shadow-[0_18px_44px_rgba(0,0,0,0.24)] backdrop-blur-2xl lg:flex"
      >
        <Scissors className="mr-3 h-4 w-4 text-[color:var(--barber-accent)]" />
        <div>
          <p className="text-[10px] uppercase tracking-[0.24em] text-[color:var(--barber-muted)]">Precision work</p>
          <p className="mt-1 text-sm text-[color:var(--barber-ink)]">Clean fade architecture</p>
        </div>
      </motion.div>

      <motion.div
        {...useFloatingMotion(6, 8.6, 0.3)}
        className="absolute right-[16%] top-[6%] flex rounded-full border border-[color:var(--barber-line)] bg-[color:var(--barber-panel)] px-4 py-3 shadow-[0_18px_44px_rgba(0,0,0,0.24)] backdrop-blur-2xl"
      >
        <Star className="mr-3 h-4 w-4 fill-current text-[color:var(--barber-accent)]" />
        <div>
          <p className="text-[10px] uppercase tracking-[0.24em] text-[color:var(--barber-muted)]">Client rating</p>
          <p className="mt-1 text-sm text-[color:var(--barber-ink)]">4.9/5 after 420 reviews</p>
        </div>
      </motion.div>

      <motion.div
        {...useFloatingMotion(8, 9.2, 0.52)}
        className="absolute bottom-[8%] right-[20%] hidden rounded-full border border-[color:var(--barber-line)] bg-[color:var(--barber-panel)] px-4 py-3 shadow-[0_18px_44px_rgba(0,0,0,0.24)] backdrop-blur-2xl md:flex"
      >
        <BadgeCheck className="mr-3 h-4 w-4 text-[color:var(--barber-accent)]" />
        <div>
          <p className="text-[10px] uppercase tracking-[0.24em] text-[color:var(--barber-muted)]">Beard service</p>
          <p className="mt-1 text-sm text-[color:var(--barber-ink)]">{beardLook.title}</p>
        </div>
      </motion.div>
    </div>
  );
}
