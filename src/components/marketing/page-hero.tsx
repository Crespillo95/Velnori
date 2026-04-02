import { Layers3 } from "lucide-react";

import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Reveal, RevealText } from "@/components/motion/reveal";
import { cn } from "@/lib/utils";

type HeroCta = {
  href: string;
  label: string;
  target?: string;
  rel?: string;
  ariaLabel?: string;
  className?: string;
  variant?: "primary" | "secondary" | "ghost" | "inverted";
};

export function PageHero({
  eyebrow,
  title,
  description,
  supportLabel = "Resumen",
  supportTitle = "Una solución clara, profesional y bien resuelta para presentar tu negocio.",
  supportPoints = [],
  primaryCta,
  secondaryCta
}: {
  eyebrow: string;
  title: string;
  description: string;
  supportLabel?: string;
  supportTitle?: string;
  supportPoints?: string[];
  primaryCta?: HeroCta;
  secondaryCta?: HeroCta;
}) {
  const hasBothCtas = Boolean(primaryCta && secondaryCta);
  const ctaSizeClassName = cn(
    "min-h-[3.35rem] px-6 text-[15px] sm:min-h-[3.6rem] sm:px-7 sm:text-base",
    hasBothCtas ? "w-full justify-center" : ""
  );
  const defaultPoints = supportPoints.length
    ? supportPoints
    : [
        "Dirección visual clara y profesional",
        "Responsive cuidado para móvil, tablet y desktop",
        "Recorrido comercial preparado para captar contactos"
      ];

  return (
    <section className="section-space pb-6 pt-6 sm:pt-8">
      <div className="container-shell">
        <div className="dark-panel relative overflow-hidden px-5 py-9 sm:px-8 sm:py-12 lg:px-10 lg:py-14 xl:px-12 xl:py-16 2xl:px-14 2xl:py-18">
          <div className="absolute -right-14 top-0 h-[16rem] w-[16rem] rounded-full bg-[radial-gradient(circle,rgba(21,157,176,0.24),transparent_62%)] sm:h-[22rem] sm:w-[22rem]" />
          <div className="absolute bottom-[-7rem] left-[-3rem] h-[14rem] w-[14rem] rounded-full bg-[radial-gradient(circle,rgba(97,196,187,0.2),transparent_62%)] sm:h-[18rem] sm:w-[18rem]" />
          <div className="relative grid gap-8 xl:grid-cols-12 xl:gap-8 2xl:gap-10">
            <div className="space-y-6 sm:space-y-7 xl:col-span-7 xl:pr-6">
              <Reveal preset="metric">
                <Badge className="border-white/10 bg-white/10 text-white/55">{eyebrow}</Badge>
              </Reveal>
              <RevealText
                as="h1"
                className="display-title-adaptive max-w-full text-balance text-safe text-ivory sm:max-w-[13ch] xl:max-w-[12ch] 2xl:max-w-[13ch]"
                delay={0.04}
              >
                {title}
              </RevealText>
              <Reveal
                as="p"
                className="body-large max-w-[34rem] text-white/70 sm:max-w-[52rem] xl:max-w-[46rem]"
                delay={0.1}
                preset="text"
              >
                {description}
              </Reveal>
              {(primaryCta || secondaryCta) ? (
                <Reveal
                  className={cn(
                    "gap-3",
                    hasBothCtas ? "grid max-w-[44rem] grid-cols-1 sm:grid-cols-2" : "flex flex-wrap"
                  )}
                  delay={0.14}
                  preset="card"
                >
                  {primaryCta ? (
                    <Button
                      aria-label={primaryCta.ariaLabel}
                      className={cn(ctaSizeClassName, primaryCta.className)}
                      data-cta="primary-next-step"
                      href={primaryCta.href}
                      rel={primaryCta.rel}
                      target={primaryCta.target}
                      variant={primaryCta.variant ?? "primary"}
                    >
                      {primaryCta.label}
                    </Button>
                  ) : null}
                  {secondaryCta ? (
                    <Button
                      aria-label={secondaryCta.ariaLabel}
                      className={cn(ctaSizeClassName, secondaryCta.className)}
                      href={secondaryCta.href}
                      rel={secondaryCta.rel}
                      target={secondaryCta.target}
                      variant={secondaryCta.variant ?? "secondary"}
                    >
                      {secondaryCta.label}
                    </Button>
                  ) : null}
                </Reveal>
              ) : null}
            </div>

            <div className="xl:col-span-5">
              <Reveal
                className="relative isolate overflow-hidden rounded-[30px] border border-white/12 bg-[linear-gradient(180deg,rgba(255,255,255,0.08),rgba(255,255,255,0.04))] p-5 backdrop-blur-xl sm:p-6 2xl:p-7"
                delay={0.08}
                preset="card"
              >
                <div className="pointer-events-none absolute inset-0 z-0 bg-[radial-gradient(circle_at_top_left,rgba(140,168,197,0.18),transparent_34%),radial-gradient(circle_at_bottom_right,rgba(97,196,187,0.16),transparent_28%)]" />
                <div className="relative z-10">
                  <div className="flex items-center justify-between gap-3">
                    <p className="text-[11px] uppercase tracking-[0.28em] text-white/44">{supportLabel}</p>
                    <Layers3 className="h-5 w-5 text-[#7bc9df]/80" />
                  </div>
                  <p className="mt-5 max-w-[16ch] text-safe font-display text-[clamp(2.15rem,3vw,3.1rem)] leading-[0.94] tracking-[-0.05em] text-white">
                    {supportTitle}
                  </p>
                  <div className="mt-6 grid gap-3">
                    {defaultPoints.map((point) => (
                      <div
                        className="rounded-[20px] border border-white/10 bg-[linear-gradient(180deg,rgba(8,12,18,0.34),rgba(8,12,18,0.18))] px-4 py-4 text-sm leading-7 text-white/82"
                        key={point}
                      >
                        {point}
                      </div>
                    ))}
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
