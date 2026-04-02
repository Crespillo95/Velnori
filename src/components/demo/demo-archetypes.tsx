"use client";

import Image from "next/image";
import type { ReactNode } from "react";
import { ArrowUpRight } from "lucide-react";

import { LocalizedLink } from "@/components/i18n/localized-link";
import { useLocale } from "@/components/i18n/locale-provider";
import { Reveal, RevealCta, RevealHero, RevealHeroMedia, RevealText } from "@/components/motion/reveal";
import { AnimatedGrid } from "@/components/motion/stagger";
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

function HeroBadge({
  demo,
  locale,
  theme
}: {
  demo: DemoPageRecord;
  locale: "en" | "es";
  theme: ThemeTokens;
}) {
  return (
    <div className={cn("motion-pill inline-flex flex-wrap items-center gap-2 rounded-full border px-4 py-2 text-[11px] uppercase tracking-[0.22em]", theme.softPanel, theme.edge)}>
      <span className={theme.accent}>{locale === "en" ? "Velnori catalog demo" : "Demo del catálogo de Velnori"}</span>
      <span className={cn("h-1 w-1 rounded-full bg-current opacity-30", theme.textMuted)} />
      <span className={theme.textMuted}>{locale === "en" ? `Reference business: ${demo.sector}` : `Negocio tipo: ${demo.sector}`}</span>
    </div>
  );
}

function HeroActions({
  className,
  contactHref,
  primaryLabel,
  primaryLinkClass,
  quoteHref,
  secondaryLinkClass
}: {
  className?: string;
  contactHref: string;
  primaryLabel: string;
  primaryLinkClass: string;
  quoteHref: string;
  secondaryLinkClass: string;
}) {
  const { locale } = useLocale();
  const useDocumentNavigationForContact = shouldUseDocumentNavigationHref(contactHref);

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
      <LocalizedLink className={className} href={contactHref}>
        {children}
      </LocalizedLink>
    );
  }

  return (
    <RevealCta className={cn("mt-8 flex flex-wrap gap-3", className)} delay={0.2}>
      <LocalizedLink className={primaryLinkClass} href={quoteHref}>
        {primaryLabel}
        <ArrowUpRight className="h-4 w-4" />
      </LocalizedLink>
      <ContactLink className={secondaryLinkClass}>{locale === "en" ? "Contact" : "Contacto"}</ContactLink>
    </RevealCta>
  );
}

function HeroHeading({
  intro,
  tagline,
  title,
  textMuted
}: {
  intro?: string;
  tagline: string;
  title: string;
  textMuted: string;
}) {
  return (
    <>
      <RevealText as="h1" className="mt-6 text-safe font-display text-[clamp(3rem,9vw,6rem)] leading-[0.86] tracking-[-0.06em]" delay={0.04}>
        {title}
      </RevealText>
      <RevealHero as="p" className={cn("mt-5 max-w-2xl text-lg leading-8", textMuted)} delay={0.08}>
        {tagline}
      </RevealHero>
      {intro ? (
        <Reveal as="p" className={cn("mt-4 max-w-2xl text-sm leading-8", textMuted)} delay={0.12} preset="text">
          {intro}
        </Reveal>
      ) : null}
    </>
  );
}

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
  const { locale } = useLocale();
  const primaryLabel = locale === "en" ? "Request proposal" : "Pedir propuesta";
  const contactHref = getSimilarRequestHrefFromQuoteHref(quoteHref, {
    modelName: demo.model?.name ?? demo.businessName,
    modelDescription: demo.intro ?? demo.tagline
  });
  const primaryLinkClass = cn(
    "motion-pill inline-flex min-h-12 items-center justify-center gap-2 rounded-full border px-6 py-3 text-sm font-medium backdrop-blur-xl",
    theme.softPanel,
    theme.edge
  );
  const secondaryLinkClass = cn(
    "motion-pill inline-flex min-h-12 items-center justify-center rounded-full border px-6 py-3 text-sm backdrop-blur-xl",
    theme.panel,
    theme.edge
  );
  const scrollLabel = locale === "en" ? "See sections" : "Ver secciones";

  switch (demo.layoutArchetype) {
    case "editorial-luxury":
      return (
        <section className="relative overflow-hidden px-4 pb-10 pt-24 sm:px-6 lg:px-8 lg:pb-16 lg:pt-28">
          <div className="section-halo section-halo-warm premium-orb left-[4%] top-[16%]" />
          <div className="section-halo premium-orb right-[6%] top-[52%] [animation-duration:20s]" />
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_18%_24%,rgba(213,169,106,0.16),transparent_24%),radial-gradient(circle_at_82%_72%,rgba(255,255,255,0.06),transparent_20%)]" />

          <div className="mx-auto grid max-w-[1780px] gap-8 lg:grid-cols-[0.86fr_1.14fr] lg:items-end">
            <div className="self-end">
              <Reveal preset="metric" className={cn("motion-pill inline-flex w-fit rounded-full px-4 py-2 text-[11px] uppercase tracking-[0.3em]", theme.softPanel, theme.edge, theme.accent)}>
                {demo.model?.name ?? demo.sector}
              </Reveal>
              <HeroHeading intro={demo.intro} tagline={demo.tagline} textMuted={theme.textMuted} title={demo.businessName} />
              <Reveal className="mt-6" delay={0.16} preset="metric">
                <HeroBadge demo={demo} locale={locale} theme={theme} />
              </Reveal>
              <HeroActions
                className="sm:grid sm:grid-cols-2"
                contactHref={contactHref}
                primaryLabel={primaryLabel}
                primaryLinkClass={primaryLinkClass}
                quoteHref={quoteHref}
                secondaryLinkClass={secondaryLinkClass}
              />
            </div>

            <div className="grid gap-4 lg:grid-cols-[1.08fr_0.52fr]">
              <RevealHeroMedia className={cn("motion-surface overflow-hidden rounded-[40px] border p-3", theme.panel, theme.edge)}>
                <div className="motion-media relative aspect-[5/5.9] overflow-hidden rounded-[34px]">
                  <Image alt={demo.businessName} className="object-cover" fill sizes="55vw" src={demo.heroImage} />
                  <div className="absolute inset-0 bg-[linear-gradient(180deg,rgba(0,0,0,0.04),rgba(0,0,0,0.24)_42%,rgba(0,0,0,0.56)_100%)]" />
                  <div className="absolute bottom-0 left-0 p-6 text-white/78">
                    {locale === "en" ? "Sensory composition, reservations, and visual atmosphere." : "Composición sensorial, reservas y atmósfera visual."}
                  </div>
                </div>
              </RevealHeroMedia>

              <AnimatedGrid className="grid gap-4" preset="card" stagger={0.09}>
                <div className={cn("motion-surface rounded-[30px] border p-6 text-sm leading-7", theme.panel, theme.edge)}>
                  {locale === "en"
                    ? "The editorial journey prioritises desire, atmosphere, and action around the table or a private event."
                    : "El recorrido editorial prioriza deseo, ambiente y acción en mesa o evento privado."}
                </div>
                <div className={cn("motion-surface rounded-[30px] border p-6 text-sm leading-7", theme.softPanel, theme.edge)}>
                  {locale === "en" ? "Visual tone" : "Tono visual"}: {demo.styleVariant}. {locale === "en" ? "Primary CTA" : "CTA principal"}: {demo.primaryCta}.
                </div>
              </AnimatedGrid>
            </div>
          </div>
        </section>
      );

    case "local-conversion":
      return (
        <section className="relative overflow-hidden px-4 pb-10 pt-24 sm:px-6 lg:px-8">
          <div className="section-halo premium-orb left-[2%] top-[10%]" />

          <div className="mx-auto grid max-w-[1780px] gap-6 lg:grid-cols-[1.18fr_0.82fr]">
            <RevealHero className={cn("motion-surface rounded-[38px] border p-7 sm:p-9", theme.panel, theme.edge)}>
              <Reveal preset="metric" className={cn("motion-pill inline-flex w-fit rounded-full px-4 py-2 text-[11px] uppercase tracking-[0.3em]", theme.softPanel, theme.edge, theme.accent)}>
                {demo.sector}
              </Reveal>
              <HeroHeading tagline={demo.tagline} textMuted={theme.textMuted} title={demo.businessName} />
              <Reveal className="mt-6" delay={0.16} preset="metric">
                <HeroBadge demo={demo} locale={locale} theme={theme} />
              </Reveal>
              <HeroActions
                contactHref={contactHref}
                primaryLabel={primaryLabel}
                primaryLinkClass={primaryLinkClass}
                quoteHref={quoteHref}
                secondaryLinkClass={secondaryLinkClass}
              />
              <AnimatedGrid className="mt-8 grid gap-3 sm:grid-cols-3" delay={0.22} preset="metric">
                <div className={cn("motion-surface rounded-[20px] border px-4 py-4 text-sm", theme.softPanel, theme.edge)}>
                  {locale === "en" ? "24/7 urgent response" : "Urgencias 24/7"}
                </div>
                <div className={cn("motion-surface rounded-[20px] border px-4 py-4 text-sm", theme.softPanel, theme.edge)}>
                  {locale === "en" ? "Local coverage" : "Cobertura local"}
                </div>
                <div className={cn("motion-surface rounded-[20px] border px-4 py-4 text-sm", theme.softPanel, theme.edge)}>
                  {locale === "en" ? "Fast quote" : "Presupuesto rápido"}
                </div>
              </AnimatedGrid>
            </RevealHero>

            <div className="grid gap-4">
              <RevealHeroMedia className="motion-surface">
                <div className="motion-media relative min-h-[22rem] overflow-hidden rounded-[36px] lg:min-h-[30rem]">
                  <Image alt={demo.businessName} className="object-cover" fill sizes="40vw" src={demo.heroImage} />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
                  <div className="absolute bottom-0 left-0 p-6 text-white/80">
                    {locale === "en"
                      ? "Local conversion with a more serious tone than the sector average."
                      : "Conversión local con tono más serio que la media del sector."}
                  </div>
                </div>
              </RevealHeroMedia>
              <Reveal className={cn("motion-surface rounded-[30px] border p-6 text-sm leading-7", theme.panel, theme.edge)} delay={0.1} preset="card">
                {locale === "en"
                  ? "Fast-response architecture with a dominant CTA and immediate coverage clarity."
                  : "Arquitectura de respuesta rápida con CTA dominante y lectura inmediata de cobertura."}
              </Reveal>
            </div>
          </div>
        </section>
      );

    case "professional-trust":
      return (
        <section className="relative px-4 pb-12 pt-24 sm:px-6 lg:px-8 lg:pb-16">
          <div className="section-halo section-halo-cool premium-orb right-[6%] top-[18%]" />

          <div className="mx-auto grid max-w-[1780px] gap-8 lg:grid-cols-[1.02fr_0.98fr]">
            <RevealHero className={cn("motion-surface rounded-[36px] border p-7 sm:p-9", theme.panel, theme.edge)}>
              <Reveal preset="metric" className={cn("motion-pill inline-flex w-fit rounded-full px-4 py-2 text-[11px] uppercase tracking-[0.3em]", theme.softPanel, theme.edge, theme.accent)}>
                {demo.styleVariant}
              </Reveal>
              <HeroHeading intro={demo.intro} tagline={demo.tagline} textMuted={theme.textMuted} title={demo.businessName} />
              <Reveal className="mt-6" delay={0.16} preset="metric">
                <HeroBadge demo={demo} locale={locale} theme={theme} />
              </Reveal>
              <HeroActions
                className="sm:grid sm:grid-cols-2"
                contactHref={contactHref}
                primaryLabel={primaryLabel}
                primaryLinkClass={cn(primaryLinkClass, "rounded-[20px] px-5 py-4")}
                quoteHref={quoteHref}
                secondaryLinkClass={secondaryLinkClass}
              />
            </RevealHero>

            <div className="grid gap-4 lg:grid-cols-[1fr_0.54fr]">
              <RevealHeroMedia className={cn("motion-surface grid gap-4 rounded-[34px] border p-3", theme.panel, theme.edge)}>
                <div className="motion-media relative aspect-[4/3] overflow-hidden rounded-[30px]">
                  <Image alt={demo.businessName} className="object-cover" fill sizes="45vw" src={demo.heroImage} />
                  <div className="absolute inset-0 bg-[linear-gradient(180deg,rgba(0,0,0,0.04),rgba(0,0,0,0.18)_34%,rgba(0,0,0,0.46)_100%)]" />
                </div>
                <div className={cn("motion-surface rounded-[24px] border p-5 text-sm leading-7", theme.softPanel, theme.edge)}>
                  {locale === "en" ? "Dominant CTA" : "CTA dominante"}: {demo.ctaMode}.{" "}
                  {locale === "en"
                    ? "Tone and rhythm designed for clarity, reputation, and inquiry."
                    : "Tono y ritmo pensados para claridad, reputación y consulta."}
                </div>
              </RevealHeroMedia>

              <AnimatedGrid className="grid gap-4" preset="card">
                <div className={cn("motion-surface rounded-[28px] border p-5 text-sm leading-7", theme.panel, theme.edge)}>
                  {locale === "en"
                    ? "Reputation, practice areas, and an executive reading of the service."
                    : "Reputación, áreas de práctica y lectura ejecutiva del servicio."}
                </div>
                <div className={cn("motion-surface rounded-[28px] border p-5 text-sm leading-7", theme.softPanel, theme.edge)}>
                  {locale === "en"
                    ? "Premium consultation without noisy navigation or off-brand elements."
                    : "Consulta premium sin ruido de navegación ni elementos ajenos a la marca."}
                </div>
              </AnimatedGrid>
            </div>
          </div>
        </section>
      );

    case "visual-showcase":
      return (
        <section className="relative px-4 pb-12 pt-24 sm:px-6 lg:px-8 lg:pb-16">
          <div className="section-halo section-halo-warm premium-orb left-[6%] top-[10%]" />

          <div className="mx-auto grid max-w-[1780px] gap-5 lg:grid-cols-[1.18fr_0.82fr]">
            <RevealHeroMedia className="motion-surface">
              <div className="motion-media relative min-h-[28rem] overflow-hidden rounded-[40px] lg:min-h-[42rem]">
                <Image alt={demo.businessName} className="object-cover" fill sizes="60vw" src={demo.heroImage} />
                <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-black/10 to-transparent" />
                <div className="absolute bottom-0 left-0 p-8 sm:p-10">
                  <p className="text-[11px] uppercase tracking-[0.3em] text-white/55">{demo.model?.name ?? demo.sector}</p>
                  <h1 className="mt-5 max-w-[8ch] text-safe font-display text-[clamp(3rem,9vw,6.4rem)] leading-[0.85] tracking-[-0.06em] text-white">
                    {demo.businessName}
                  </h1>
                </div>
              </div>
            </RevealHeroMedia>

            <RevealHero className={cn("motion-surface rounded-[36px] border p-7 sm:p-9", theme.panel, theme.edge)}>
              <Reveal preset="metric" className={cn("motion-pill inline-flex w-fit rounded-full px-4 py-2 text-[11px] uppercase tracking-[0.3em]", theme.softPanel, theme.edge, theme.accent)}>
                {demo.styleVariant}
              </Reveal>
              <RevealHero as="p" className={cn("mt-6 text-base leading-8", theme.textMuted)} delay={0.08}>
                {demo.tagline}
              </RevealHero>
              <Reveal as="p" className={cn("mt-4 text-sm leading-8", theme.textMuted)} delay={0.12} preset="text">
                {demo.intro}
              </Reveal>
              <Reveal className="mt-6" delay={0.16} preset="metric">
                <HeroBadge demo={demo} locale={locale} theme={theme} />
              </Reveal>
              <HeroActions
                contactHref={contactHref}
                primaryLabel={primaryLabel}
                primaryLinkClass={primaryLinkClass}
                quoteHref={quoteHref}
                secondaryLinkClass={secondaryLinkClass}
              />
              <Reveal className={cn("motion-surface mt-8 rounded-[26px] border p-5 text-sm leading-7", theme.softPanel, theme.edge)} delay={0.24} preset="card">
                {locale === "en"
                  ? "A demo designed for portfolios, projects, and qualified acquisition with a slower rhythm and more image weight."
                  : "Demo pensada para portfolio, proyectos y captación cualificada con ritmo más pausado y más imagen."}
              </Reveal>
              <Reveal className="mt-6" delay={0.28} preset="metric">
                <a className={cn("motion-pill inline-flex w-fit items-center gap-2 rounded-full border px-4 py-2 text-[11px] uppercase tracking-[0.24em]", theme.softPanel, theme.edge)} href={contentHref}>
                  {scrollLabel}
                  <ArrowUpRight className="h-3.5 w-3.5 rotate-90" />
                </a>
              </Reveal>
            </RevealHero>
          </div>
        </section>
      );

    case "premium-service":
    default:
      return (
        <section className="relative px-4 pb-12 pt-24 sm:px-6 lg:px-8 lg:pb-16">
          <div className="section-halo premium-orb right-[7%] top-[16%]" />

          <div className="mx-auto grid max-w-[1780px] gap-8 lg:grid-cols-[0.98fr_1.02fr]">
            <RevealHero className={cn("motion-surface rounded-[36px] border p-7 sm:p-9", theme.panel, theme.edge)}>
              <Reveal preset="metric" className={cn("motion-pill inline-flex w-fit rounded-full px-4 py-2 text-[11px] uppercase tracking-[0.3em]", theme.softPanel, theme.edge, theme.accent)}>
                {demo.sector}
              </Reveal>
              <HeroHeading intro={demo.intro} tagline={demo.tagline} textMuted={theme.textMuted} title={demo.businessName} />
              <Reveal className="mt-6" delay={0.16} preset="metric">
                <HeroBadge demo={demo} locale={locale} theme={theme} />
              </Reveal>
              <HeroActions
                contactHref={contactHref}
                primaryLabel={primaryLabel}
                primaryLinkClass={primaryLinkClass}
                quoteHref={quoteHref}
                secondaryLinkClass={secondaryLinkClass}
              />
            </RevealHero>

            <div className="grid gap-4 lg:grid-cols-[1fr_0.56fr]">
              <RevealHeroMedia className="motion-surface">
                <div className="motion-media relative min-h-[20rem] overflow-hidden rounded-[36px] lg:min-h-[28rem]">
                  <Image alt={demo.businessName} className="object-cover" fill sizes="45vw" src={demo.heroImage} />
                  <div className="absolute inset-0 bg-[linear-gradient(180deg,rgba(0,0,0,0.02),rgba(0,0,0,0.18)_36%,rgba(0,0,0,0.44)_100%)]" />
                </div>
              </RevealHeroMedia>
              <AnimatedGrid className="grid gap-4" preset="card" delay={0.1}>
                <div className={cn("motion-surface rounded-[28px] border p-5 text-sm leading-7", theme.softPanel, theme.edge)}>
                  {locale === "en" ? "Guided structure for the sector and primary CTA" : "Estructura guiada para sector y CTA principal"}: {demo.primaryCta}.
                </div>
                <div className={cn("motion-surface rounded-[28px] border p-5 text-sm leading-7", theme.panel, theme.edge)}>
                  {locale === "en"
                    ? "A more guided commercial journey, less narrative, and more decision-oriented."
                    : "Recorrido comercial más guiado, menos narrativo y más orientado a decisión."}
                </div>
              </AnimatedGrid>
            </div>
          </div>
        </section>
      );
  }
}
