"use client";

import Image from "next/image";
import Link from "next/link";
import type { ReactNode } from "react";
import { motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";

import type { DemoPageRecord } from "@/lib/demo/types";
import {
  getSimilarRequestHrefFromQuoteHref,
  shouldUseDocumentNavigationHref
} from "@/lib/marketing/similar-request";
import { cn } from "@/lib/utils";

type ThemeTokens = {
  panel: string;
  softPanel: string;
  textMuted: string;
  accent: string;
  edge: string;
};

export function DemoHero({
  demo,
  theme,
  quoteHref,
  contentHref
}: {
  demo: DemoPageRecord;
  theme: ThemeTokens;
  quoteHref: string;
  contentHref: string;
}) {
  const demoBadge = (
    <div className={cn("mt-6 inline-flex flex-wrap items-center gap-2 rounded-full border px-4 py-2 text-[11px] uppercase tracking-[0.22em]", theme.softPanel, theme.edge)}>
      <span className={theme.accent}>Demo del catalogo de Velnori</span>
      <span className={cn("h-1 w-1 rounded-full bg-current opacity-30", theme.textMuted)} />
      <span className={theme.textMuted}>Negocio tipo: {demo.sector}</span>
    </div>
  );

  const primaryLinkClass = cn(
    "inline-flex min-h-12 items-center justify-center gap-2 rounded-full border px-6 py-3 text-sm font-medium backdrop-blur-xl transition hover:-translate-y-0.5",
    theme.softPanel,
    theme.edge
  );
  const contactHref = getSimilarRequestHrefFromQuoteHref(quoteHref, {
    modelName: demo.model?.name ?? demo.businessName,
    modelDescription: demo.intro ?? demo.tagline
  });
  const useDocumentNavigationForContact = shouldUseDocumentNavigationHref(contactHref);
  const primaryLabel = "Pedir propuesta";
  const secondaryLinkClass = cn(
    "inline-flex min-h-12 items-center justify-center rounded-full border px-6 py-3 text-sm backdrop-blur-xl transition hover:-translate-y-0.5",
    theme.panel,
    theme.edge
  );

  function ContactLink({
    className,
    children
  }: {
    className: string;
    children: ReactNode;
  }) {
    if (useDocumentNavigationForContact) {
      return (
        <a className={className} href={contactHref}>
          {children}
        </a>
      );
    }

    return (
      <Link className={className} href={contactHref}>
        {children}
      </Link>
    );
  }

  switch (demo.layoutArchetype) {
    case "editorial-luxury":
      return (
        <section className="relative overflow-hidden px-4 pb-10 pt-24 sm:px-6 lg:px-8 lg:pb-16 lg:pt-28">
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_18%_24%,rgba(213,169,106,0.16),transparent_24%),radial-gradient(circle_at_82%_72%,rgba(255,255,255,0.06),transparent_20%)]" />
          <div className="mx-auto grid max-w-[1780px] gap-8 lg:grid-cols-[0.86fr_1.14fr] lg:items-end">
            <div className="self-end">
              <p className={cn("text-[11px] uppercase tracking-[0.3em]", theme.accent)}>{demo.model?.name ?? demo.sector}</p>
              <h1 className="mt-6 text-safe font-display text-[clamp(3rem,9vw,6.2rem)] leading-[0.86] tracking-[-0.06em]">
                {demo.businessName}
              </h1>
              <p className={cn("mt-5 max-w-xl text-lg leading-8", theme.textMuted)}>{demo.tagline}</p>
              <p className={cn("mt-4 max-w-2xl text-sm leading-8", theme.textMuted)}>{demo.intro}</p>
              {demoBadge}
              <div className="mt-8 flex flex-wrap gap-3">
                <Link className={primaryLinkClass} href={quoteHref}>
                  {primaryLabel}
                  <ArrowUpRight className="h-4 w-4" />
                </Link>
                <ContactLink className={secondaryLinkClass}>Contacto</ContactLink>
              </div>
            </div>

            <div className="grid gap-4 lg:grid-cols-[1.08fr_0.52fr]">
              <motion.div
                className={cn("overflow-hidden rounded-[40px] border p-3", theme.panel, theme.edge)}
                initial={{ opacity: 0, y: 26 }}
                transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
                whileInView={{ opacity: 1, y: 0 }}
              >
                <div className="relative aspect-[5/5.9] overflow-hidden rounded-[34px]">
                  <Image alt={demo.businessName} className="object-cover" fill sizes="55vw" src={demo.heroImage} />
                  <div className="absolute inset-0 bg-[linear-gradient(180deg,rgba(0,0,0,0.04),rgba(0,0,0,0.24)_42%,rgba(0,0,0,0.56)_100%)]" />
                  <div className="absolute bottom-0 left-0 p-6 text-white/78">Composición sensorial, reservas y atmósfera visual.</div>
                </div>
              </motion.div>
              <div className="grid gap-4">
                <div className={cn("rounded-[30px] border p-6 text-sm leading-7", theme.panel, theme.edge)}>
                  El recorrido editorial prioriza deseo, ambiente y acción en mesa o evento privado.
                </div>
                <div className={cn("rounded-[30px] border p-6 text-sm leading-7", theme.softPanel, theme.edge)}>
                  Tono visual: {demo.styleVariant}. CTA principal: {demo.primaryCta}.
                </div>
              </div>
            </div>
          </div>
        </section>
      );

    case "local-conversion":
      return (
        <section className="relative overflow-hidden px-4 pb-10 pt-24 sm:px-6 lg:px-8">
          <div className="mx-auto grid max-w-[1780px] gap-6 lg:grid-cols-[1.18fr_0.82fr]">
            <div className={cn("rounded-[38px] border p-7 sm:p-9", theme.panel, theme.edge)}>
              <p className={cn("text-[11px] uppercase tracking-[0.3em]", theme.accent)}>{demo.sector}</p>
              <h1 className="mt-5 text-safe font-display text-[clamp(3rem,9vw,5.6rem)] leading-[0.87] tracking-[-0.06em]">
                {demo.businessName}
              </h1>
              <p className={cn("mt-5 max-w-xl text-base leading-8", theme.textMuted)}>{demo.tagline}</p>
              {demoBadge}
              <div className="mt-8 grid gap-3 sm:grid-cols-2">
                <Link className={primaryLinkClass} href={quoteHref}>
                  {primaryLabel}
                  <ArrowUpRight className="h-4 w-4" />
                </Link>
                <ContactLink className={secondaryLinkClass}>Contacto</ContactLink>
              </div>
              <div className="mt-8 grid gap-3 sm:grid-cols-3">
                <div className={cn("rounded-[20px] border px-4 py-4 text-sm", theme.softPanel, theme.edge)}>Urgencias 24/7</div>
                <div className={cn("rounded-[20px] border px-4 py-4 text-sm", theme.softPanel, theme.edge)}>Cobertura local</div>
                <div className={cn("rounded-[20px] border px-4 py-4 text-sm", theme.softPanel, theme.edge)}>Presupuesto rápido</div>
              </div>
            </div>

            <div className="grid gap-4">
              <div className="relative min-h-[22rem] overflow-hidden rounded-[36px] lg:min-h-[30rem]">
                <Image alt={demo.businessName} className="object-cover" fill sizes="40vw" src={demo.heroImage} />
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
                <div className="absolute bottom-0 left-0 p-6 text-white/80">Conversión local con tono más serio que la media del sector.</div>
              </div>
              <div className={cn("rounded-[30px] border p-6 text-sm leading-7", theme.panel, theme.edge)}>
                Arquitectura de respuesta rápida con CTA dominante y lectura inmediata de cobertura.
              </div>
            </div>
          </div>
        </section>
      );

    case "professional-trust":
      return (
        <section className="px-4 pb-12 pt-24 sm:px-6 lg:px-8 lg:pb-16">
          <div className="mx-auto grid max-w-[1780px] gap-8 lg:grid-cols-[1.02fr_0.98fr]">
            <div className={cn("rounded-[36px] border p-7 sm:p-9", theme.panel, theme.edge)}>
              <p className={cn("text-[11px] uppercase tracking-[0.3em]", theme.accent)}>{demo.styleVariant}</p>
              <h1 className="mt-5 text-safe font-display text-[clamp(3rem,8vw,5.4rem)] leading-[0.9] tracking-[-0.06em]">
                {demo.businessName}
              </h1>
              <p className={cn("mt-5 max-w-2xl text-base leading-8", theme.textMuted)}>{demo.tagline}</p>
              <p className={cn("mt-4 max-w-2xl text-sm leading-8", theme.textMuted)}>{demo.intro}</p>
              {demoBadge}
              <div className="mt-8 grid gap-3 sm:grid-cols-2">
                <Link className={cn(primaryLinkClass, "rounded-[20px] px-5 py-4")} href={quoteHref}>
                  {primaryLabel}
                  <ArrowUpRight className="h-4 w-4" />
                </Link>
                <ContactLink className={secondaryLinkClass}>Contacto</ContactLink>
              </div>
            </div>

            <div className="grid gap-4 lg:grid-cols-[1fr_0.54fr]">
              <div className={cn("grid gap-4 rounded-[34px] border p-3", theme.panel, theme.edge)}>
                <div className="relative aspect-[4/3] overflow-hidden rounded-[30px]">
                  <Image alt={demo.businessName} className="object-cover" fill sizes="45vw" src={demo.heroImage} />
                  <div className="absolute inset-0 bg-[linear-gradient(180deg,rgba(0,0,0,0.04),rgba(0,0,0,0.18)_34%,rgba(0,0,0,0.46)_100%)]" />
                </div>
                <div className={cn("rounded-[24px] border p-5 text-sm leading-7", theme.softPanel, theme.edge)}>
                  CTA dominante: {demo.ctaMode}. Tono y ritmo pensados para claridad, reputación y consulta.
                </div>
              </div>
              <div className="grid gap-4">
                <div className={cn("rounded-[28px] border p-5 text-sm leading-7", theme.panel, theme.edge)}>
                  Reputación, áreas de práctica y lectura ejecutiva del servicio.
                </div>
                <div className={cn("rounded-[28px] border p-5 text-sm leading-7", theme.softPanel, theme.edge)}>
                  Consulta premium sin ruido de navegación ni elementos ajenos a la marca.
                </div>
              </div>
            </div>
          </div>
        </section>
      );

    case "visual-showcase":
      return (
        <section className="px-4 pb-12 pt-24 sm:px-6 lg:px-8 lg:pb-16">
          <div className="mx-auto grid max-w-[1780px] gap-5 lg:grid-cols-[1.18fr_0.82fr]">
            <div className="relative min-h-[28rem] overflow-hidden rounded-[40px] lg:min-h-[42rem]">
              <Image alt={demo.businessName} className="object-cover" fill sizes="60vw" src={demo.heroImage} />
              <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-black/10 to-transparent" />
              <div className="absolute bottom-0 left-0 p-8 sm:p-10">
                <p className="text-[11px] uppercase tracking-[0.3em] text-white/55">{demo.model?.name ?? demo.sector}</p>
                <h1 className="mt-5 max-w-[8ch] text-safe font-display text-[clamp(3rem,9vw,6.4rem)] leading-[0.85] tracking-[-0.06em] text-white">
                  {demo.businessName}
                </h1>
              </div>
            </div>
            <div className={cn("rounded-[36px] border p-7 sm:p-9", theme.panel, theme.edge)}>
              <p className={cn("text-[11px] uppercase tracking-[0.3em]", theme.accent)}>{demo.styleVariant}</p>
              <p className={cn("mt-6 text-base leading-8", theme.textMuted)}>{demo.tagline}</p>
              <p className={cn("mt-4 text-sm leading-8", theme.textMuted)}>{demo.intro}</p>
              {demoBadge}
              <div className="mt-8 flex flex-wrap gap-3">
                <Link className={primaryLinkClass} href={quoteHref}>
                  {primaryLabel}
                  <ArrowUpRight className="h-4 w-4" />
                </Link>
                <ContactLink className={secondaryLinkClass}>Contacto</ContactLink>
              </div>
              <div className={cn("mt-8 rounded-[26px] border p-5 text-sm leading-7", theme.softPanel, theme.edge)}>
                Demo pensada para portfolio, proyectos y captación cualificada con ritmo más pausado y más imagen.
              </div>
            </div>
          </div>
        </section>
      );

    case "premium-service":
    default:
      return (
        <section className="px-4 pb-12 pt-24 sm:px-6 lg:px-8 lg:pb-16">
          <div className="mx-auto grid max-w-[1780px] gap-8 lg:grid-cols-[0.98fr_1.02fr]">
            <div className={cn("rounded-[36px] border p-7 sm:p-9", theme.panel, theme.edge)}>
              <p className={cn("text-[11px] uppercase tracking-[0.3em]", theme.accent)}>{demo.sector}</p>
              <h1 className="mt-6 text-safe font-display text-[clamp(3rem,9vw,5.8rem)] leading-[0.88] tracking-[-0.06em]">
                {demo.businessName}
              </h1>
              <p className={cn("mt-5 max-w-xl text-lg leading-8", theme.textMuted)}>{demo.tagline}</p>
              <p className={cn("mt-4 max-w-2xl text-sm leading-8", theme.textMuted)}>{demo.intro}</p>
              {demoBadge}
              <div className="mt-8 flex flex-wrap gap-3">
                <Link className={primaryLinkClass} href={quoteHref}>
                  {primaryLabel}
                  <ArrowUpRight className="h-4 w-4" />
                </Link>
                <ContactLink className={secondaryLinkClass}>Contacto</ContactLink>
              </div>
            </div>
            <div className="grid gap-4 lg:grid-cols-[1fr_0.56fr]">
              <div className="relative min-h-[20rem] overflow-hidden rounded-[36px] lg:min-h-[28rem]">
                <Image alt={demo.businessName} className="object-cover" fill sizes="45vw" src={demo.heroImage} />
                <div className="absolute inset-0 bg-[linear-gradient(180deg,rgba(0,0,0,0.02),rgba(0,0,0,0.18)_36%,rgba(0,0,0,0.44)_100%)]" />
              </div>
              <div className="grid gap-4">
                <div className={cn("rounded-[28px] border p-5 text-sm leading-7", theme.softPanel, theme.edge)}>
                  Estructura guiada para sector y CTA principal: {demo.primaryCta}.
                </div>
                <div className={cn("rounded-[28px] border p-5 text-sm leading-7", theme.panel, theme.edge)}>
                  Recorrido comercial más guiado, menos narrativo y más orientado a decisión.
                </div>
              </div>
            </div>
          </div>
        </section>
      );
  }
}
