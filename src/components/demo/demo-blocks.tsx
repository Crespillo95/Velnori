"use client";

import Image from "next/image";
import { MapPin, PhoneCall } from "lucide-react";

import { useLocale } from "@/components/i18n/locale-provider";
import { RevealImage } from "@/components/motion/reveal";
import { AnimatedGrid } from "@/components/motion/stagger";
import { Button } from "@/components/ui/button";
import type { DemoBlock } from "@/lib/demo/types";
import { getSimilarRequestHrefFromQuoteHref } from "@/lib/marketing/similar-request";
import { cn } from "@/lib/utils";

type ThemeTokens = {
  panel: string;
  softPanel: string;
  textMuted: string;
  accent: string;
  edge: string;
};

export function DemoBlockRenderer({
  block,
  theme,
  archetype,
  quoteHref
}: {
  block: DemoBlock;
  theme: ThemeTokens;
  archetype: string;
  quoteHref: string;
}) {
  const { locale } = useLocale();
  const similarRequestHref = getSimilarRequestHrefFromQuoteHref(quoteHref);
  const copy =
    locale === "en"
      ? {
          after: "After",
          before: "Before",
          bookingProcess: "A staged process instead of a flat list.",
          contact: "Contact",
          coverage: "Local coverage",
          galleryAlt: "Gallery",
          priorityResponse: "Priority response and persistent CTA",
          review: "Review",
          stepLabel: "Step"
        }
      : {
          after: "Después",
          before: "Before",
          bookingProcess: "Proceso articulado por etapas y scroll, no como lista plana.",
          contact: "Contacto",
          coverage: "Cobertura local",
          galleryAlt: "Gallery",
          priorityResponse: "Respuesta prioritaria y CTA permanente",
          review: "Revisión",
          stepLabel: "Paso"
        };

  switch (block.type) {
    case "trust-bar":
      return (
        <AnimatedGrid className={cn("grid gap-3 md:grid-cols-2 xl:grid-cols-4", theme.textMuted)} preset="metric" stagger={0.06}>
          {block.items.map((item) => (
            <div className={cn("motion-surface rounded-[22px] border px-4 py-4 text-sm backdrop-blur-xl", theme.panel, theme.edge)} key={item}>
              {item}
            </div>
          ))}
        </AnimatedGrid>
      );

    case "menu-showcase":
      return (
        <section className={cn("rounded-[34px] border p-6 sm:p-8", theme.panel, theme.edge)}>
          <p className={cn("text-[11px] uppercase tracking-[0.28em]", theme.accent)}>{block.title}</p>
          <div className="mt-6 grid gap-4">
            {block.items.map((item) => (
              <div className="grid gap-2 border-b border-current/10 pb-4 last:border-b-0 last:pb-0" key={item.name}>
                <div>
                  <h3 className="text-safe font-display text-[1.8rem] leading-[0.95] tracking-[-0.04em] sm:text-[2rem]">{item.name}</h3>
                  <p className={cn("mt-2 text-sm leading-7", theme.textMuted)}>{item.detail}</p>
                </div>
              </div>
            ))}
          </div>
        </section>
      );

    case "doctor-profiles":
      return (
        <section className={cn("rounded-[34px] border p-6 sm:p-8", theme.panel, theme.edge)}>
          <p className={cn("text-[11px] uppercase tracking-[0.28em]", theme.accent)}>{block.title}</p>
          <AnimatedGrid className="mt-6 grid gap-4 lg:grid-cols-2" preset="card">
            {block.profiles.map((profile) => (
              <div className={cn("motion-surface rounded-[24px] border p-5", theme.softPanel, theme.edge)} key={profile.name}>
                <h3 className="text-safe font-display text-[1.8rem] leading-[0.96] tracking-[-0.04em] sm:text-[2rem]">{profile.name}</h3>
                <p className={cn("mt-2 text-sm uppercase tracking-[0.22em]", theme.accent)}>{profile.role}</p>
                <p className={cn("mt-4 text-sm leading-7", theme.textMuted)}>{profile.blurb}</p>
              </div>
            ))}
          </AnimatedGrid>
        </section>
      );

    case "coverage-map":
      return (
        <section className={cn("rounded-[34px] border p-6 sm:p-8", theme.panel, theme.edge)}>
          <div className="grid gap-8 lg:grid-cols-[1fr_0.75fr]">
            <div>
              <p className={cn("text-[11px] uppercase tracking-[0.28em]", theme.accent)}>{block.title}</p>
              <div className="mt-6 grid gap-3">
                {block.areas.map((area) => (
                  <div className={cn("inline-flex items-center gap-3 rounded-full border px-4 py-3 text-sm", theme.softPanel, theme.edge)} key={area}>
                    <MapPin className="h-4 w-4" />
                    {area}
                  </div>
                ))}
              </div>
            </div>
            <div className={cn("rounded-[28px] border p-6", theme.softPanel, theme.edge)}>
              <p className="font-display text-[2.4rem] leading-[0.95] tracking-[-0.04em]">{block.emergencyLabel ?? copy.coverage}</p>
              <div className={cn("mt-5 flex items-center gap-3 text-sm", theme.textMuted)}>
                <PhoneCall className="h-4 w-4" />
                {copy.priorityResponse}
              </div>
            </div>
          </div>
        </section>
      );

    case "gallery-masonry":
      return (
        <section className={cn("rounded-[34px] border p-6 sm:p-8", theme.panel, theme.edge)}>
          <p className={cn("text-[11px] uppercase tracking-[0.28em]", theme.accent)}>{block.title}</p>
          <div className={cn("mt-6 grid gap-4", archetype === "visual-showcase" ? "md:grid-cols-[0.9fr_1.1fr]" : "md:grid-cols-3")}>
            {block.images.map((image, index) => (
              <RevealImage
                className={cn(
                  "motion-media relative overflow-hidden rounded-[26px]",
                  index === 0 && archetype === "visual-showcase" ? "min-h-[22rem] md:row-span-2 md:min-h-[28rem]" : "min-h-[16rem]"
                )}
                key={image.src}
                delay={index * 0.04}
              >
                <Image alt={image.caption ?? copy.galleryAlt} className="object-cover" fill sizes="50vw" src={image.src} />
                {image.caption ? (
                  <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/60 to-transparent p-4 text-sm text-white/78">
                    {image.caption}
                  </div>
                ) : null}
              </RevealImage>
            ))}
          </div>
        </section>
      );

    case "sticky-process":
      return (
        <section className="grid gap-5 lg:grid-cols-[0.7fr_1.3fr]">
          <div className={cn("rounded-[34px] border p-6 sm:p-8 lg:sticky lg:top-20 lg:h-fit", theme.panel, theme.edge)}>
            <p className={cn("text-[11px] uppercase tracking-[0.28em]", theme.accent)}>{block.title}</p>
            <p className={cn("mt-5 text-sm leading-7", theme.textMuted)}>{copy.bookingProcess}</p>
          </div>
          <div className="space-y-4">
            {block.steps.map((step, index) => (
              <div className={cn("motion-surface rounded-[30px] border p-6 sm:p-8", theme.panel, theme.edge)} key={step.title}>
                <p className={cn("text-[11px] uppercase tracking-[0.28em]", theme.accent)}>{`0${index + 1}`}</p>
                <h3 className="mt-4 text-safe font-display text-[2rem] leading-[0.95] tracking-[-0.04em] sm:text-[2.4rem]">{step.title}</h3>
                <p className={cn("mt-4 text-sm leading-7", theme.textMuted)}>{step.body}</p>
              </div>
            ))}
          </div>
        </section>
      );

    case "practice-areas":
    case "service-columns":
      return (
        <section className={cn("rounded-[34px] border p-6 sm:p-8", theme.panel, theme.edge)}>
          <p className={cn("text-[11px] uppercase tracking-[0.28em]", theme.accent)}>{block.title}</p>
          <AnimatedGrid className="mt-6 grid gap-4 md:grid-cols-2 xl:grid-cols-3" preset="card">
            {block.items.map((item) => (
              <div className={cn("motion-surface rounded-[24px] border p-5", theme.softPanel, theme.edge)} key={item.name}>
                <h3 className="text-safe font-display text-[1.8rem] leading-[0.95] tracking-[-0.04em] sm:text-[2rem]">{item.name}</h3>
                <p className={cn("mt-4 text-sm leading-7", theme.textMuted)}>{item.body}</p>
              </div>
            ))}
          </AnimatedGrid>
        </section>
      );

    case "before-after":
      return (
        <section className={cn("rounded-[34px] border p-6 sm:p-8", theme.panel, theme.edge)}>
          <p className={cn("text-[11px] uppercase tracking-[0.28em]", theme.accent)}>{block.title}</p>
          <AnimatedGrid className="mt-6 grid gap-4 md:grid-cols-2 xl:grid-cols-3" preset="card">
            {block.items.map((item) => (
              <div className={cn("motion-surface rounded-[24px] border p-5", theme.softPanel, theme.edge)} key={item.caption}>
                <p className={cn("text-xs uppercase tracking-[0.24em]", theme.accent)}>{copy.before}</p>
                <p className={cn("mt-2 text-sm leading-7", theme.textMuted)}>{item.before}</p>
                <p className={cn("mt-4 text-xs uppercase tracking-[0.24em]", theme.accent)}>{copy.after}</p>
                <p className={cn("mt-2 text-sm leading-7", theme.textMuted)}>{item.after}</p>
                <p className="mt-4 font-medium">{item.caption}</p>
              </div>
            ))}
          </AnimatedGrid>
        </section>
      );

    case "testimonial-carousel":
      return (
        <section className={cn("rounded-[34px] border p-6 sm:p-8", theme.panel, theme.edge)}>
          <p className={cn("text-[11px] uppercase tracking-[0.28em]", theme.accent)}>{block.title}</p>
          <AnimatedGrid className="mt-6 grid gap-4 lg:grid-cols-2" preset="card">
            {block.items.map((item) => (
              <div className={cn("motion-surface rounded-[24px] border p-5", theme.softPanel, theme.edge)} key={item.author}>
                <p className="text-safe font-display text-[2rem] leading-[1] tracking-[-0.04em]">“{item.quote}”</p>
                <p className={cn("mt-4 text-sm", theme.textMuted)}>{item.author}</p>
              </div>
            ))}
          </AnimatedGrid>
        </section>
      );

    case "booking-panel":
      return (
        <section className={cn("rounded-[34px] border p-6 sm:p-8", theme.panel, theme.edge)}>
          <p className={cn("text-[11px] uppercase tracking-[0.28em]", theme.accent)}>{block.title}</p>
          <p className={cn("mt-5 max-w-2xl text-sm leading-7", theme.textMuted)}>{block.body}</p>
          <AnimatedGrid className="mt-6 grid gap-3 md:grid-cols-3" preset="metric" stagger={0.06}>
            {block.bullets.map((bullet) => (
              <div className={cn("motion-surface rounded-[20px] border px-4 py-3 text-sm", theme.softPanel, theme.edge)} key={bullet}>
                {bullet}
              </div>
            ))}
          </AnimatedGrid>
        </section>
      );

    case "cta-floating":
      return (
        <section className={cn("rounded-[34px] border p-6 sm:p-8", theme.panel, theme.edge)}>
          <div className="flex flex-col gap-5 lg:flex-row lg:items-end lg:justify-between">
            <div>
              <p className={cn("text-[11px] uppercase tracking-[0.28em]", theme.accent)}>{block.title}</p>
              <p className={cn("mt-4 text-sm leading-7", theme.textMuted)}>{block.body}</p>
            </div>
            <Button className={cn("self-start", theme.softPanel, theme.edge)} href={similarRequestHref} variant="secondary">
              {copy.contact}
            </Button>
          </div>
        </section>
      );

    case "metrics-band":
      return (
        <AnimatedGrid className="grid gap-3 sm:grid-cols-2 xl:grid-cols-3" preset="metric" stagger={0.06}>
          {block.items.map((item) => (
            <div className={cn("motion-surface rounded-[24px] border px-5 py-5 text-sm", theme.panel, theme.edge)} key={item}>
              {item}
            </div>
          ))}
        </AnimatedGrid>
      );

    default:
      return null;
  }
}
