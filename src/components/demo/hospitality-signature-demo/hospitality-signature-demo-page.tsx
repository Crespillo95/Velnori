"use client";

import type { CSSProperties, ReactNode } from "react";
import Image from "next/image";
import Link from "next/link";
import { motion, useReducedMotion } from "framer-motion";
import {
  ArrowLeft,
  ArrowUpRight,
  CalendarDays,
  Clock3,
  MapPin,
  Music4,
  PhoneCall,
  Sparkles,
  Star,
  Users
} from "lucide-react";

import { CatalogDemoBridge } from "@/components/demo/catalog-demo-bridge";
import { AnimatedGrid } from "@/components/motion/stagger";
import { Reveal, RevealCta, RevealImage, RevealText } from "@/components/motion/reveal";
import {
  getHospitalitySignatureDemoBySlug,
  hospitalitySignatureDemos,
  type HospitalitySignatureDemoDefinition
} from "@/lib/demo/hospitality-signature-demos";
import {
  getSimilarRequestHrefFromQuoteHref,
  shouldUseDocumentNavigationHref
} from "@/lib/marketing/similar-request";
import { cn } from "@/lib/utils";
import { useLocale } from "@/components/i18n/locale-provider";
import { localizeDemoNode } from "@/lib/i18n/demo-translations";

type HospitalitySignatureDemoPageProps = {
  demo?: HospitalitySignatureDemoDefinition;
};

const containerClass = "mx-auto w-full max-w-[1640px] px-4 sm:px-6 lg:px-8";
const sectionClass = "relative py-16 sm:py-20 lg:py-28";

function getThemeStyle(demo: HospitalitySignatureDemoDefinition): CSSProperties {
  const { palette, displayFont, bodyFont } = demo.style;

  return {
    ["--hospitality-page" as string]: palette.page,
    ["--hospitality-page-soft" as string]: palette.pageSoft,
    ["--hospitality-surface" as string]: palette.surface,
    ["--hospitality-surface-soft" as string]: palette.surfaceSoft,
    ["--hospitality-line" as string]: palette.line,
    ["--hospitality-line-strong" as string]: palette.lineStrong,
    ["--hospitality-text" as string]: palette.text,
    ["--hospitality-muted" as string]: palette.muted,
    ["--hospitality-accent" as string]: palette.accent,
    ["--hospitality-accent-soft" as string]: palette.accentSoft,
    ["--hospitality-accent-strong" as string]: palette.accentStrong,
    ["--hospitality-accent-alt" as string]: palette.accentAlt,
    ["--hospitality-button-text" as string]: palette.buttonText,
    ["--hospitality-font-display" as string]: displayFont,
    ["--hospitality-font-body" as string]: bodyFont
  };
}

function useStyleFlags(styleId: HospitalitySignatureDemoDefinition["style"]["id"]) {
  return {
    light: styleId === "rooftop" || styleId === "cafe",
    dynamic: styleId === "gastrobar" || styleId === "cocktail",
    sports: styleId === "sports",
    airy: styleId === "rooftop" || styleId === "cafe",
    intimate: styleId === "fine-dining" || styleId === "wine" || styleId === "pub",
    nightlife: styleId === "cocktail"
  };
}

function HospitalityButton({
  href,
  children,
  variant = "primary",
  className
}: {
  href: string;
  children: ReactNode;
  variant?: "primary" | "secondary" | "ghost";
  className?: string;
}) {
  const variantClass =
    variant === "primary"
      ? "border-transparent bg-[linear-gradient(135deg,var(--hospitality-accent),var(--hospitality-accent-strong))] text-[color:var(--hospitality-button-text)] shadow-[0_20px_50px_rgba(0,0,0,0.16)] hover:-translate-y-0.5 hover:brightness-[1.03]"
      : variant === "secondary"
        ? "border-[color:var(--hospitality-line-strong)] bg-[color:var(--hospitality-surface-soft)] text-[color:var(--hospitality-text)] hover:-translate-y-0.5 hover:bg-[color:var(--hospitality-surface)]"
        : "border-transparent bg-transparent text-[color:var(--hospitality-muted)] hover:bg-[color:var(--hospitality-surface-soft)] hover:text-[color:var(--hospitality-text)]";

  const classes = cn(
    "inline-flex min-h-12 items-center justify-center gap-2 rounded-full border px-6 text-sm font-medium tracking-[0.04em] transition duration-300",
    variantClass,
    className
  );

  if (shouldUseDocumentNavigationHref(href)) {
    return (
      <a className={classes} href={href}>
        {children}
      </a>
    );
  }

  return (
    <Link className={classes} href={href}>
      {children}
    </Link>
  );
}

function EyebrowPill({
  children,
  centered = false
}: {
  children: ReactNode;
  centered?: boolean;
}) {
  return (
    <span
      className={cn(
        "inline-flex items-center gap-2 rounded-full border border-[color:var(--hospitality-line-strong)] bg-[color:var(--hospitality-surface-soft)] px-4 py-2 text-[10px] uppercase tracking-[0.3em] text-[color:var(--hospitality-muted)]",
        centered ? "justify-center" : undefined
      )}
    >
      <Sparkles className="h-3.5 w-3.5 text-[color:var(--hospitality-accent-strong)]" />
      {children}
    </span>
  );
}

function SectionHeading({
  eyebrow,
  title,
  body,
  centered = false
}: {
  eyebrow: string;
  title: string;
  body: string;
  centered?: boolean;
}) {
  return (
    <div className={cn("max-w-3xl", centered ? "mx-auto text-center" : undefined)}>
      <Reveal preset="metric">
        <EyebrowPill centered={centered}>{eyebrow}</EyebrowPill>
      </Reveal>
      <RevealText
        as="h2"
        className={cn(
          "mt-5 font-[family-name:var(--hospitality-font-display)] text-[clamp(2.6rem,5vw,5.4rem)] leading-[0.9] tracking-[-0.055em] text-[color:var(--hospitality-text)]",
          centered ? "mx-auto max-w-[12ch]" : "max-w-[13ch]"
        )}
      >
        {title}
      </RevealText>
      <Reveal as="p" className="mt-5 text-base leading-8 text-[color:var(--hospitality-muted)] sm:text-lg" delay={0.08} preset="text">
        {body}
      </Reveal>
    </div>
  );
}

function TopBar({ demo }: { demo: HospitalitySignatureDemoDefinition }) {
  return (
    <div className="sticky top-0 z-40 px-3 pt-3 sm:px-6 sm:pt-5 lg:px-8">
      <div className={containerClass}>
        <div className="flex items-center justify-between gap-3 rounded-full border border-[color:var(--hospitality-line)] bg-[color:var(--hospitality-surface)] px-3 py-3 shadow-[0_20px_60px_rgba(0,0,0,0.16)] backdrop-blur-xl sm:px-5">
          <div className="flex min-w-0 items-center gap-3">
            <Link
              className="inline-flex min-h-10 items-center gap-2 rounded-full px-3 text-sm text-[color:var(--hospitality-muted)] transition duration-300 hover:bg-[color:var(--hospitality-surface-soft)] hover:text-[color:var(--hospitality-text)]"
              href={demo.backHref}
            >
              <ArrowLeft className="h-4 w-4" />
              Volver
            </Link>
            <div className="min-w-0">
              <p className="truncate text-[11px] uppercase tracking-[0.28em] text-[color:var(--hospitality-muted)]">Hospitality demo</p>
              <p className="truncate text-sm font-medium text-[color:var(--hospitality-text)]">{demo.model.name}</p>
            </div>
          </div>

          <nav className="hidden items-center gap-1 xl:flex">
            {demo.navigation.map((item) => (
              <Link
                className="rounded-full px-4 py-2 text-[11px] uppercase tracking-[0.22em] text-[color:var(--hospitality-muted)] transition duration-300 hover:bg-[color:var(--hospitality-surface-soft)] hover:text-[color:var(--hospitality-text)]"
                href={item.href}
                key={item.href}
              >
                {item.label}
              </Link>
            ))}
          </nav>

          <HospitalityButton className="min-h-10 px-4 text-xs sm:text-sm" href={getSimilarRequestHrefFromQuoteHref(demo.quoteHref)} variant="secondary">
            Contacto
          </HospitalityButton>
        </div>
      </div>
    </div>
  );
}

function MobileStickyBar({ demo }: { demo: HospitalitySignatureDemoDefinition }) {
  return (
    <div className="fixed inset-x-0 bottom-0 z-40 border-t border-[color:var(--hospitality-line)] bg-[color:var(--hospitality-surface)]/95 px-4 py-3 backdrop-blur-xl sm:hidden">
      <div className="mx-auto flex max-w-[600px] gap-3">
        <HospitalityButton className="flex-1 px-4" href="#reservation">
          {demo.pageMeta.primaryCta}
        </HospitalityButton>
        <HospitalityButton className="flex-1 px-4" href={getSimilarRequestHrefFromQuoteHref(demo.quoteHref)} variant="secondary">
          Contacto
        </HospitalityButton>
      </div>
    </div>
  );
}

function StatCard({ label, value }: { label: string; value: string }) {
  return (
    <div className="rounded-[26px] border border-[color:var(--hospitality-line)] bg-[color:var(--hospitality-surface-soft)] px-4 py-4 shadow-[0_18px_46px_rgba(0,0,0,0.08)] backdrop-blur-lg">
      <p className="text-[10px] uppercase tracking-[0.28em] text-[color:var(--hospitality-muted)]">{label}</p>
      <p className="mt-3 font-[family-name:var(--hospitality-font-display)] text-[1.95rem] leading-[0.94] tracking-[-0.05em] text-[color:var(--hospitality-text)]">
        {value}
      </p>
    </div>
  );
}

function BookingCard({
  demo,
  className
}: {
  demo: HospitalitySignatureDemoDefinition;
  className?: string;
}) {
  return (
    <Reveal className={cn("rounded-[32px] border border-[color:var(--hospitality-line)] bg-[color:var(--hospitality-surface)] p-6 shadow-[0_24px_70px_rgba(0,0,0,0.14)]", className)} preset="card">
      <p className="text-[10px] uppercase tracking-[0.28em] text-[color:var(--hospitality-accent-strong)]">{demo.hero.bookingCard.label}</p>
      <h2 className="mt-3 max-w-[13ch] font-[family-name:var(--hospitality-font-display)] text-[2rem] leading-[0.95] tracking-[-0.04em] text-[color:var(--hospitality-text)]">
        {demo.hero.bookingCard.title}
      </h2>
      <p className="mt-3 text-sm leading-7 text-[color:var(--hospitality-muted)]">{demo.hero.bookingCard.body}</p>
      <div className="mt-5 flex flex-wrap gap-2">
        {demo.hero.bookingCard.notes.map((note) => (
          <span
            className="rounded-full border border-[color:var(--hospitality-line)] bg-[color:var(--hospitality-surface-soft)] px-3 py-1.5 text-[10px] uppercase tracking-[0.22em] text-[color:var(--hospitality-muted)]"
            key={note}
          >
            {note}
          </span>
        ))}
      </div>
    </Reveal>
  );
}

function FramedImage({
  src,
  alt,
  className,
  priority = false,
  sizes = "(max-width: 1024px) 100vw, 40vw",
  aspectClassName = "aspect-[1/1]"
}: {
  src: string;
  alt: string;
  className?: string;
  priority?: boolean;
  sizes?: string;
  aspectClassName?: string;
}) {
  return (
    <RevealImage className={className}>
      <div className="rounded-[34px] border border-[color:var(--hospitality-line)] bg-[color:var(--hospitality-surface)] p-4 shadow-[0_28px_80px_rgba(0,0,0,0.12)]">
        <div className={cn("relative overflow-hidden rounded-[28px]", aspectClassName)}>
          <Image alt={alt} className="object-cover" fill priority={priority} sizes={sizes} src={src} />
          <div className="absolute inset-0 bg-[linear-gradient(180deg,rgba(8,10,14,0.04),rgba(8,10,14,0.14)_40%,rgba(8,10,14,0.56)_100%)]" />
        </div>
      </div>
    </RevealImage>
  );
}

function HeroLead({
  demo,
  centered = false,
  compact = false
}: {
  demo: HospitalitySignatureDemoDefinition;
  centered?: boolean;
  compact?: boolean;
}) {
  return (
    <div className={cn("space-y-8", centered ? "mx-auto max-w-[920px] text-center" : undefined)}>
      <Reveal preset="metric">
        <div className={centered ? "flex justify-center" : undefined}>
          <EyebrowPill>{demo.hero.eyebrow}</EyebrowPill>
        </div>
      </Reveal>
      <RevealText
        as="h1"
        className={cn(
          "font-[family-name:var(--hospitality-font-display)] text-[clamp(3.1rem,7vw,7rem)] leading-[0.84] tracking-[-0.065em] text-[color:var(--hospitality-text)]",
          centered ? "mx-auto max-w-[12ch]" : "max-w-[11ch]",
          compact ? "text-[clamp(2.8rem,6vw,5.8rem)]" : undefined
        )}
      >
        {demo.hero.title}
      </RevealText>
      <Reveal as="p" className={cn("text-lg leading-8 text-[color:var(--hospitality-text)]/90 sm:text-[1.12rem]", centered ? "mx-auto max-w-[42rem]" : "max-w-[38rem]")} delay={0.08} preset="text">
        {demo.hero.statement}
      </Reveal>
      <Reveal as="p" className={cn("text-base leading-8 text-[color:var(--hospitality-muted)]", centered ? "mx-auto max-w-[44rem]" : "max-w-[38rem]")} delay={0.12} preset="text">
        {demo.hero.description}
      </Reveal>

      <div className={cn("flex flex-wrap gap-2", centered ? "justify-center" : undefined)}>
        {demo.hero.badges.map((badge) => (
          <Reveal className="inline-flex" delay={0.14} key={badge} preset="metric">
            <span className="rounded-full border border-[color:var(--hospitality-line)] bg-[color:var(--hospitality-surface-soft)] px-3 py-1.5 text-[10px] uppercase tracking-[0.22em] text-[color:var(--hospitality-muted)]">
              {badge}
            </span>
          </Reveal>
        ))}
      </div>

      <RevealCta className={cn("flex flex-col gap-3 sm:flex-row", centered ? "sm:justify-center" : undefined)} delay={0.18}>
        <HospitalityButton href="#reservation">{demo.pageMeta.primaryCta}</HospitalityButton>
        <HospitalityButton href="#menu" variant="secondary">
          {demo.pageMeta.secondaryCta}
        </HospitalityButton>
      </RevealCta>

      <AnimatedGrid className={cn("grid gap-4 sm:grid-cols-3", centered ? "mx-auto max-w-[860px]" : undefined)} delay={0.22} preset="metric">
        {demo.hero.stats.map((item) => (
          <StatCard key={item.label} label={item.label} value={item.value} />
        ))}
      </AnimatedGrid>
    </div>
  );
}

function HeroSection({ demo }: { demo: HospitalitySignatureDemoDefinition }) {
  const styleId = demo.style.id;
  const reduceMotion = useReducedMotion();

  if (styleId === "fine-dining") {
    return (
      <section className="relative overflow-hidden pb-14 pt-10 sm:pb-16 sm:pt-12 lg:pb-24 lg:pt-16">
        <div className={containerClass}>
          <HeroLead centered demo={demo} />
          <div className="mt-12 grid gap-5 lg:grid-cols-[1.18fr_0.82fr]">
            <FramedImage
              alt={`${demo.pageMeta.businessName} hero`}
              aspectClassName="aspect-[1.22/0.92]"
              priority
              src={demo.hero.primaryImage}
            />
            <div className="grid gap-5">
              <BookingCard demo={demo} />
              <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-1">
                <FramedImage alt={`${demo.pageMeta.businessName} secondary`} aspectClassName="aspect-[1.08/0.84]" src={demo.hero.secondaryImage} />
                <FramedImage alt={`${demo.pageMeta.businessName} tertiary`} aspectClassName="aspect-[1.08/0.84]" src={demo.hero.tertiaryImage} />
              </div>
            </div>
          </div>
        </div>
      </section>
    );
  }

  if (styleId === "gastrobar") {
    return (
      <section className="relative overflow-hidden pb-14 pt-10 sm:pb-16 sm:pt-12 lg:pb-24 lg:pt-16">
        <div className={containerClass}>
          <HeroLead centered compact demo={demo} />
          <div className="mt-12 grid gap-5 lg:grid-cols-12">
            <div className="lg:col-span-4 lg:pt-10">
              <SignatureCard demo={demo} item={demo.signatures.items[0]} />
            </div>
            <div className="lg:col-span-4">
              <SignatureCard demo={demo} item={demo.signatures.items[1]} />
            </div>
            <div className="lg:col-span-4 lg:pt-16">
              <SignatureCard demo={demo} item={demo.signatures.items[2]} />
            </div>
          </div>
          <div className="mt-6 grid gap-5 lg:grid-cols-[1.06fr_0.94fr]">
            <FramedImage alt={`${demo.pageMeta.businessName} main room`} aspectClassName="aspect-[1.16/0.94]" priority src={demo.hero.primaryImage} />
            <BookingCard demo={demo} />
          </div>
        </div>
      </section>
    );
  }

  if (styleId === "cocktail") {
    return (
      <section className="relative overflow-hidden pb-14 pt-10 sm:pb-16 sm:pt-12 lg:pb-24 lg:pt-16">
        <div className={containerClass}>
          <HeroLead centered compact demo={demo} />
          <div className="mt-12 grid gap-5 lg:grid-cols-12">
            <FramedImage alt={`${demo.pageMeta.businessName} primary`} aspectClassName="aspect-[0.92/1.08]" className="lg:col-span-5" priority src={demo.hero.primaryImage} />
            <BookingCard className="lg:col-span-4" demo={demo} />
            <motion.div animate={reduceMotion ? undefined : { y: [0, -10, 0] }} className="lg:col-span-3" transition={{ duration: 6, ease: "easeInOut", repeat: Infinity }}>
              <FramedImage alt={`${demo.pageMeta.businessName} secondary`} aspectClassName="aspect-[0.88/1.02]" src={demo.hero.secondaryImage} />
            </motion.div>
            <FramedImage alt={`${demo.pageMeta.businessName} tertiary`} aspectClassName="aspect-[1.2/0.76]" className="lg:col-span-7" src={demo.hero.tertiaryImage} />
            <div className="rounded-[34px] border border-[color:var(--hospitality-line)] bg-[color:var(--hospitality-surface)] p-6 shadow-[0_24px_70px_rgba(0,0,0,0.14)] lg:col-span-5">
              <p className="text-[10px] uppercase tracking-[0.28em] text-[color:var(--hospitality-accent-strong)]">Night signatures</p>
              <div className="mt-5 grid gap-4">
                {demo.signatures.items.map((item) => (
                  <div className="flex items-start justify-between gap-4 border-b border-[color:var(--hospitality-line)] pb-4 last:border-b-0 last:pb-0" key={item.name}>
                    <div>
                      <p className="text-sm font-semibold uppercase tracking-[0.12em] text-[color:var(--hospitality-text)]">{item.name}</p>
                      <p className="mt-2 text-sm leading-7 text-[color:var(--hospitality-muted)]">{item.category}</p>
                    </div>
                    <span className="shrink-0 rounded-full border border-[color:var(--hospitality-line)] px-3 py-1 text-[11px] text-[color:var(--hospitality-accent-strong)]">
                      {item.price}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>
    );
  }

  if (styleId === "rooftop") {
    return (
      <section className="relative overflow-hidden pb-14 pt-10 sm:pb-16 sm:pt-12 lg:pb-24 lg:pt-16">
        <div className={containerClass}>
          <HeroLead centered demo={demo} />
          <div className="mt-12">
            <FramedImage alt={`${demo.pageMeta.businessName} panoramic`} aspectClassName="aspect-[1.42/0.76]" priority src={demo.hero.primaryImage} />
          </div>
          <div className="mt-6 grid gap-5 lg:grid-cols-[0.92fr_1.08fr]">
            <BookingCard demo={demo} />
            <div className="grid gap-5 sm:grid-cols-2">
              <FramedImage alt={`${demo.pageMeta.businessName} secondary`} aspectClassName="aspect-[0.98/1]" src={demo.hero.secondaryImage} />
              <FramedImage alt={`${demo.pageMeta.businessName} tertiary`} aspectClassName="aspect-[0.98/1]" src={demo.hero.tertiaryImage} />
            </div>
          </div>
        </div>
      </section>
    );
  }

  if (styleId === "sports") {
    return (
      <section className="relative overflow-hidden pb-14 pt-10 sm:pb-16 sm:pt-12 lg:pb-24 lg:pt-16">
        <div className={containerClass}>
          <div className="grid gap-10 lg:grid-cols-[0.92fr_1.08fr] lg:items-start xl:gap-12">
            <HeroLead demo={demo} />
            <div className="grid gap-5 lg:grid-cols-[1.1fr_0.9fr]">
              <FramedImage alt={`${demo.pageMeta.businessName} match room`} aspectClassName="aspect-[1.02/0.96]" priority src={demo.hero.primaryImage} />
              <BookingCard demo={demo} />
              <div className="rounded-[34px] border border-[color:var(--hospitality-line)] bg-[color:var(--hospitality-surface)] p-6 shadow-[0_24px_70px_rgba(0,0,0,0.14)] lg:col-span-2">
                <p className="text-[10px] uppercase tracking-[0.28em] text-[color:var(--hospitality-accent-strong)]">Matchday formats</p>
                <div className="mt-5 grid gap-4 sm:grid-cols-3">
                  {demo.signatures.items.map((item) => (
                    <div className="rounded-[24px] border border-[color:var(--hospitality-line)] bg-[color:var(--hospitality-surface-soft)] p-4" key={item.name}>
                      <p className="text-sm font-semibold uppercase tracking-[0.12em] text-[color:var(--hospitality-text)]">{item.name}</p>
                      <p className="mt-2 text-sm leading-7 text-[color:var(--hospitality-muted)]">{item.category}</p>
                      <p className="mt-4 text-sm font-medium text-[color:var(--hospitality-accent-strong)]">{item.price}</p>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    );
  }

  if (styleId === "cafe") {
    return (
      <section className="relative overflow-hidden pb-14 pt-10 sm:pb-16 sm:pt-12 lg:pb-24 lg:pt-16">
        <div className={containerClass}>
          <HeroLead centered compact demo={demo} />
          <div className="mt-12 grid gap-5 lg:grid-cols-[0.78fr_0.44fr_0.78fr]">
            <FramedImage alt={`${demo.pageMeta.businessName} brunch`} aspectClassName="aspect-[0.96/1.02]" priority src={demo.hero.primaryImage} />
            <BookingCard className="self-center" demo={demo} />
            <div className="grid gap-5">
              <FramedImage alt={`${demo.pageMeta.businessName} coffee`} aspectClassName="aspect-[1.06/0.82]" src={demo.hero.secondaryImage} />
              <FramedImage alt={`${demo.pageMeta.businessName} pastry`} aspectClassName="aspect-[1.06/0.82]" src={demo.hero.tertiaryImage} />
            </div>
          </div>
        </div>
      </section>
    );
  }

  if (styleId === "wine") {
    return (
      <section className="relative overflow-hidden pb-14 pt-10 sm:pb-16 sm:pt-12 lg:pb-24 lg:pt-16">
        <div className={containerClass}>
          <div className="grid gap-10 lg:grid-cols-[0.82fr_1.18fr] lg:items-start xl:gap-12">
            <div className="grid gap-5">
              <FramedImage alt={`${demo.pageMeta.businessName} cellar`} aspectClassName="aspect-[0.86/1.1]" priority src={demo.hero.primaryImage} />
              <FramedImage alt={`${demo.pageMeta.businessName} wine detail`} aspectClassName="aspect-[1.08/0.72]" src={demo.hero.secondaryImage} />
            </div>
            <div className="space-y-8 lg:pt-8">
              <HeroLead demo={demo} />
              <div className="grid gap-5 lg:grid-cols-[0.94fr_1.06fr]">
                <BookingCard demo={demo} />
                <FramedImage alt={`${demo.pageMeta.businessName} tapas`} aspectClassName="aspect-[1.08/0.84]" src={demo.hero.tertiaryImage} />
              </div>
            </div>
          </div>
        </div>
      </section>
    );
  }

  return (
    <section className="relative overflow-hidden pb-14 pt-10 sm:pb-16 sm:pt-12 lg:pb-24 lg:pt-16">
      <div className={containerClass}>
        <div className="grid gap-10 lg:grid-cols-[0.96fr_1.04fr] lg:items-start xl:gap-12">
          <HeroLead demo={demo} />
          <div className="grid gap-5 lg:grid-cols-[1.04fr_0.96fr]">
            <FramedImage alt={`${demo.pageMeta.businessName} hero`} aspectClassName="aspect-[0.98/1.08]" className="lg:row-span-2" priority src={demo.hero.primaryImage} />
            <FramedImage alt={`${demo.pageMeta.businessName} secondary`} aspectClassName="aspect-[1.02/0.9]" src={demo.hero.secondaryImage} />
            <BookingCard demo={demo} />
            <FramedImage alt={`${demo.pageMeta.businessName} tertiary`} aspectClassName="aspect-[1.02/0.9]" src={demo.hero.tertiaryImage} />
          </div>
        </div>
      </div>
    </section>
  );
}

function SignaturesSection({ demo }: { demo: HospitalitySignatureDemoDefinition }) {
  const styleId = demo.style.id;

  if (styleId === "fine-dining" || styleId === "wine") {
    return (
      <section className={sectionClass} id="signatures">
        <div className={containerClass}>
          <SectionHeading eyebrow="Signatures" title={demo.signatures.heading} body={demo.signatures.body} />
          <div className="mt-12 grid gap-5 lg:grid-cols-12">
            <div className="lg:col-span-7">
              <SignatureCard demo={demo} item={demo.signatures.items[0]} />
            </div>
            <div className="grid gap-5 lg:col-span-5">
              <SignatureCard demo={demo} item={demo.signatures.items[1]} />
              <SignatureCard demo={demo} item={demo.signatures.items[2]} />
            </div>
          </div>
        </div>
      </section>
    );
  }

  if (styleId === "sports") {
    return (
      <section className={sectionClass} id="signatures">
        <div className={containerClass}>
          <div className="grid gap-8 lg:grid-cols-[0.78fr_1.22fr] lg:items-end">
            <SectionHeading eyebrow="Matchday highlights" title={demo.signatures.heading} body={demo.signatures.body} />
            <div className="grid gap-5 lg:grid-cols-3">
              {demo.signatures.items.map((item) => (
                <SignatureCard demo={demo} item={item} key={item.name} />
              ))}
            </div>
          </div>
        </div>
      </section>
    );
  }

  if (styleId === "cafe") {
    return (
      <section className={sectionClass} id="signatures">
        <div className={containerClass}>
          <SectionHeading centered eyebrow="Signatures" title={demo.signatures.heading} body={demo.signatures.body} />
          <div className="mt-12 grid gap-5 lg:grid-cols-[1fr_1fr_0.82fr]">
            <SignatureCard demo={demo} item={demo.signatures.items[0]} />
            <SignatureCard demo={demo} item={demo.signatures.items[1]} />
            <div className="rounded-[30px] border border-[color:var(--hospitality-line)] bg-[color:var(--hospitality-surface)] p-6 shadow-[0_28px_80px_rgba(0,0,0,0.08)]">
              <p className="text-[10px] uppercase tracking-[0.28em] text-[color:var(--hospitality-accent-strong)]">{demo.signatures.items[2].category}</p>
              <h3 className="mt-4 font-[family-name:var(--hospitality-font-display)] text-[2.2rem] leading-[0.94] tracking-[-0.04em] text-[color:var(--hospitality-text)]">
                {demo.signatures.items[2].name}
              </h3>
              <p className="mt-4 text-sm leading-7 text-[color:var(--hospitality-muted)]">{demo.signatures.items[2].description}</p>
              <div className="mt-6 flex flex-wrap gap-2">
                {demo.signatures.items[2].tags.map((tag) => (
                  <span className="rounded-full border border-[color:var(--hospitality-line)] px-3 py-1 text-[10px] uppercase tracking-[0.22em] text-[color:var(--hospitality-muted)]" key={tag}>
                    {tag}
                  </span>
                ))}
              </div>
              <p className="mt-8 text-sm font-medium text-[color:var(--hospitality-accent-strong)]">{demo.signatures.items[2].price}</p>
            </div>
          </div>
        </div>
      </section>
    );
  }

  return (
    <section className={sectionClass} id="signatures">
      <div className={containerClass}>
        <SectionHeading eyebrow="Signatures" title={demo.signatures.heading} body={demo.signatures.body} centered />
        <AnimatedGrid className={cn("mt-12 grid gap-5", styleId === "cocktail" || styleId === "gastrobar" ? "lg:grid-cols-3 lg:pt-8" : "lg:grid-cols-3")} delay={0.06} preset="card">
          {demo.signatures.items.map((item) => (
            <SignatureCard demo={demo} item={item} key={item.name} />
          ))}
        </AnimatedGrid>
      </div>
    </section>
  );
}

function SignatureCard({ demo, item }: { demo: HospitalitySignatureDemoDefinition; item: HospitalitySignatureDemoDefinition["signatures"]["items"][number] }) {
  const flags = useStyleFlags(demo.style.id);

  return (
    <article
      className={cn(
        "group h-full overflow-hidden rounded-[30px] border border-[color:var(--hospitality-line)] bg-[color:var(--hospitality-surface)] shadow-[0_28px_80px_rgba(0,0,0,0.12)] transition duration-300 hover:-translate-y-1.5",
        flags.dynamic ? "lg:first:-translate-y-8" : undefined
      )}
    >
      <div className="relative aspect-[1.06/1] overflow-hidden">
        <Image alt={item.name} className="object-cover transition duration-700 group-hover:scale-[1.04]" fill sizes="(max-width: 1024px) 100vw, 30vw" src={item.image} />
        <div className="absolute inset-0 bg-[linear-gradient(180deg,rgba(8,10,14,0.04),rgba(8,10,14,0.18)_40%,rgba(8,10,14,0.72)_100%)]" />
        <div className="absolute inset-x-5 bottom-5 flex items-center justify-between gap-3">
          <span className="rounded-full border border-white/14 bg-white/10 px-3 py-1.5 text-[10px] uppercase tracking-[0.22em] text-white/86">{item.category}</span>
          <span className="rounded-full border border-white/14 bg-white/10 px-3 py-1.5 text-[11px] font-medium text-white">{item.price}</span>
        </div>
      </div>
      <div className="space-y-3 p-5 sm:p-6">
        <h3 className="font-[family-name:var(--hospitality-font-display)] text-[2rem] leading-[0.95] tracking-[-0.04em] text-[color:var(--hospitality-text)]">{item.name}</h3>
        <p className="text-sm leading-7 text-[color:var(--hospitality-muted)]">{item.description}</p>
        <div className="flex flex-wrap gap-2">
          {item.tags.map((tag) => (
            <span
              className="rounded-full border border-[color:var(--hospitality-line)] bg-[color:var(--hospitality-surface-soft)] px-3 py-1 text-[10px] uppercase tracking-[0.22em] text-[color:var(--hospitality-muted)]"
              key={tag}
            >
              {tag}
            </span>
          ))}
        </div>
        <p className="border-t border-[color:var(--hospitality-line)] pt-4 text-[11px] uppercase tracking-[0.24em] text-[color:var(--hospitality-accent-strong)]">{item.note}</p>
      </div>
    </article>
  );
}

function MenuCard({
  item
}: {
  item: HospitalitySignatureDemoDefinition["menu"]["categories"][number];
}) {
  return (
    <article className="h-full rounded-[28px] border border-[color:var(--hospitality-line)] bg-[color:var(--hospitality-surface-soft)] p-5 shadow-[0_18px_60px_rgba(0,0,0,0.08)] backdrop-blur-lg sm:p-6">
      <p className="text-[10px] uppercase tracking-[0.28em] text-[color:var(--hospitality-accent-strong)]">{item.eyebrow}</p>
      <h3 className="mt-3 font-[family-name:var(--hospitality-font-display)] text-[2rem] leading-[0.95] tracking-[-0.04em] text-[color:var(--hospitality-text)]">{item.title}</h3>
      <p className="mt-3 text-sm leading-7 text-[color:var(--hospitality-muted)]">{item.summary}</p>
      <div className="mt-6 grid gap-4 border-t border-[color:var(--hospitality-line)] pt-5">
        {item.items.map((entry) => (
          <div className="border-b border-[color:var(--hospitality-line)] pb-4 last:border-b-0 last:pb-0" key={entry.name}>
            <div className="flex items-start justify-between gap-4">
              <p className="text-sm font-semibold uppercase tracking-[0.12em] text-[color:var(--hospitality-text)]">{entry.name}</p>
              <span className="shrink-0 text-sm font-medium text-[color:var(--hospitality-accent-strong)]">{entry.price}</span>
            </div>
            <p className="mt-2 text-sm leading-7 text-[color:var(--hospitality-muted)]">{entry.detail}</p>
          </div>
        ))}
      </div>
    </article>
  );
}

function GalleryCard({
  item
}: {
  item: HospitalitySignatureDemoDefinition["gallery"]["items"][number];
}) {
  return (
    <article className={cn("overflow-hidden rounded-[30px] border border-[color:var(--hospitality-line)] bg-[color:var(--hospitality-surface)] shadow-[0_24px_70px_rgba(0,0,0,0.1)]", item.span)}>
      <div className="relative aspect-[1.08/1] sm:aspect-[1.18/0.94]">
        <Image alt={item.title} className="object-cover" fill sizes="(max-width: 1024px) 100vw, 50vw" src={item.image} />
        <div className="absolute inset-0 bg-[linear-gradient(180deg,rgba(8,10,14,0.04),rgba(8,10,14,0.16)_40%,rgba(8,10,14,0.66)_100%)]" />
      </div>
      <div className="space-y-3 p-5 sm:p-6">
        <h3 className="font-[family-name:var(--hospitality-font-display)] text-[2rem] leading-[0.95] tracking-[-0.04em] text-[color:var(--hospitality-text)]">{item.title}</h3>
        <p className="text-sm leading-7 text-[color:var(--hospitality-muted)]">{item.caption}</p>
      </div>
    </article>
  );
}

function TestimonialCard({
  item
}: {
  item: HospitalitySignatureDemoDefinition["testimonials"]["items"][number];
}) {
  return (
    <article className="h-full rounded-[28px] border border-[color:var(--hospitality-line)] bg-[color:var(--hospitality-surface)] p-5 shadow-[0_18px_60px_rgba(0,0,0,0.1)] sm:p-6">
      <Star className="h-4 w-4 text-[color:var(--hospitality-accent-strong)]" />
      <p className="mt-5 text-base leading-8 text-[color:var(--hospitality-text)]">{item.quote}</p>
      <div className="mt-6 border-t border-[color:var(--hospitality-line)] pt-4">
        <p className="text-sm font-semibold text-[color:var(--hospitality-text)]">{item.author}</p>
        <p className="text-sm text-[color:var(--hospitality-muted)]">{item.role}</p>
      </div>
    </article>
  );
}

function ReservationSummary({
  demo
}: {
  demo: HospitalitySignatureDemoDefinition;
}) {
  const icons = [MapPin, PhoneCall, CalendarDays];

  return (
    <div className="grid gap-3">
      {demo.reservation.summary.map((item, index) => {
        const Icon = icons[index] ?? MapPin;
        return (
          <div className="flex items-start gap-3 rounded-[24px] border border-[color:var(--hospitality-line)] bg-[color:var(--hospitality-surface-soft)] px-4 py-4" key={item.label}>
            <Icon className="mt-1 h-4 w-4 text-[color:var(--hospitality-accent-strong)]" />
            <div>
              <p className="text-[10px] uppercase tracking-[0.24em] text-[color:var(--hospitality-muted)]">{item.label}</p>
              <p className="mt-2 text-sm leading-7 text-[color:var(--hospitality-text)]">{item.value}</p>
            </div>
          </div>
        );
      })}
    </div>
  );
}

function BackgroundAtmosphere({ demo }: { demo: HospitalitySignatureDemoDefinition }) {
  const flags = useStyleFlags(demo.style.id);
  const overlay = flags.light
    ? "bg-[radial-gradient(circle_at_top,rgba(209,132,89,0.1),transparent_30%),radial-gradient(circle_at_84%_12%,rgba(127,152,167,0.12),transparent_24%),radial-gradient(circle_at_12%_20%,rgba(188,141,99,0.08),transparent_18%)]"
    : flags.nightlife
      ? "bg-[radial-gradient(circle_at_top,rgba(138,163,255,0.16),transparent_26%),radial-gradient(circle_at_14%_18%,rgba(124,108,201,0.18),transparent_18%),radial-gradient(circle_at_84%_14%,rgba(138,163,255,0.12),transparent_18%)]"
      : "bg-[radial-gradient(circle_at_top,rgba(210,161,135,0.12),transparent_28%),radial-gradient(circle_at_18%_16%,rgba(165,111,87,0.18),transparent_18%),radial-gradient(circle_at_82%_12%,rgba(125,57,66,0.14),transparent_18%)]";

  const gridOpacity = flags.light ? "opacity-[0.16]" : "opacity-[0.22]";

  return (
    <>
      <div className={cn("pointer-events-none absolute inset-0", overlay)} />
      <div
        className={cn(
          "pointer-events-none absolute inset-0 [background-image:linear-gradient(to_right,rgba(255,255,255,0.04)_1px,transparent_1px),linear-gradient(to_bottom,rgba(255,255,255,0.03)_1px,transparent_1px)] [background-size:132px_132px]",
          gridOpacity
        )}
      />
    </>
  );
}

export function HospitalitySignatureDemoPage({
  demo = hospitalitySignatureDemos[0]
}: HospitalitySignatureDemoPageProps) {
    const { locale: demoLocale } = useLocale();
const flags = useStyleFlags(demo.style.id);

  return localizeDemoNode( (
    <main
      className={cn(
        "relative min-h-screen overflow-x-hidden pb-24 font-[family-name:var(--hospitality-font-body)] text-[color:var(--hospitality-text)] sm:pb-0",
        flags.light ? "bg-[color:var(--hospitality-page)]" : "bg-[color:var(--hospitality-page)]"
      )}
      style={getThemeStyle(demo)}
    >
      <BackgroundAtmosphere demo={demo} />
      <TopBar demo={demo} />
      <HeroSection demo={demo} />

      <section className={sectionClass} id="identity">
        <div className={containerClass}>
          <div className="grid gap-8 lg:grid-cols-[0.92fr_1.08fr] lg:items-start xl:gap-10">
            <SectionHeading eyebrow={demo.identity.eyebrow} title={demo.identity.title} body={demo.identity.body} />

            <div className="grid gap-5">
              <RevealImage delay={0.06}>
                <div className="rounded-[34px] border border-[color:var(--hospitality-line)] bg-[color:var(--hospitality-surface)] p-4 shadow-[0_28px_80px_rgba(0,0,0,0.12)]">
                  <div className="relative aspect-[1.18/0.86] overflow-hidden rounded-[28px]">
                    <Image alt={`${demo.pageMeta.businessName} identity`} className="object-cover" fill sizes="(max-width: 1024px) 100vw, 44vw" src={demo.identity.image} />
                    <div className="absolute inset-0 bg-[linear-gradient(180deg,rgba(8,10,14,0.04),rgba(8,10,14,0.12)_38%,rgba(8,10,14,0.56)_100%)]" />
                  </div>
                </div>
              </RevealImage>

              <div className="grid gap-5 lg:grid-cols-[1.04fr_0.96fr]">
                <Reveal className="rounded-[30px] border border-[color:var(--hospitality-line)] bg-[color:var(--hospitality-surface)] p-6 shadow-[0_20px_60px_rgba(0,0,0,0.1)]" delay={0.12} preset="card">
                  <div className="grid gap-4">
                    {demo.identity.differentiators.map((item) => (
                      <div className="flex items-start gap-3" key={item}>
                        <span className="mt-2 h-2 w-2 shrink-0 rounded-full bg-[color:var(--hospitality-accent)]" />
                        <p className="text-sm leading-7 text-[color:var(--hospitality-text)]">{item}</p>
                      </div>
                    ))}
                  </div>
                </Reveal>

                <Reveal className="rounded-[30px] border border-[color:var(--hospitality-line)] bg-[color:var(--hospitality-surface-soft)] p-6 shadow-[0_20px_60px_rgba(0,0,0,0.08)]" delay={0.16} preset="card">
                  <p className="font-[family-name:var(--hospitality-font-display)] text-[1.8rem] leading-[1.02] tracking-[-0.04em] text-[color:var(--hospitality-text)]">
                    “{demo.identity.quote.body}”
                  </p>
                  <div className="mt-6 border-t border-[color:var(--hospitality-line)] pt-4">
                    <p className="text-sm font-semibold text-[color:var(--hospitality-text)]">{demo.identity.quote.name}</p>
                    <p className="text-sm text-[color:var(--hospitality-muted)]">{demo.identity.quote.role}</p>
                  </div>
                </Reveal>
              </div>
            </div>
          </div>
        </div>
      </section>

      <SignaturesSection demo={demo} />

      <section className={sectionClass} id="menu">
        <div className={containerClass}>
          <SectionHeading eyebrow="Menu system" title={demo.menu.heading} body={demo.menu.body} />
          <AnimatedGrid className="mt-12 grid gap-5 lg:grid-cols-3" delay={0.06} preset="card">
            {demo.menu.categories.map((item) => (
              <MenuCard item={item} key={item.title} />
            ))}
          </AnimatedGrid>
        </div>
      </section>

      <section className={sectionClass} id="experience">
        <div className={containerClass}>
          <div className={cn("grid gap-8 lg:items-start xl:gap-10", flags.airy ? "lg:grid-cols-[1.04fr_0.96fr]" : "lg:grid-cols-[0.96fr_1.04fr]")}>
            {flags.airy ? (
              <>
                <RevealImage delay={0.06}>
                  <div className="rounded-[34px] border border-[color:var(--hospitality-line)] bg-[color:var(--hospitality-surface)] p-4 shadow-[0_28px_80px_rgba(0,0,0,0.12)]">
                    <div className="relative aspect-[1.08/1] overflow-hidden rounded-[28px]">
                      <Image alt={`${demo.pageMeta.businessName} atmosphere`} className="object-cover" fill sizes="(max-width: 1024px) 100vw, 46vw" src={demo.experience.image} />
                      <div className="absolute inset-0 bg-[linear-gradient(180deg,rgba(8,10,14,0.04),rgba(8,10,14,0.12)_42%,rgba(8,10,14,0.56)_100%)]" />
                    </div>
                  </div>
                </RevealImage>
                <div className="space-y-8">
                  <SectionHeading eyebrow={demo.experience.eyebrow} title={demo.experience.title} body={demo.experience.body} />
                  <AnimatedGrid className="grid gap-4 sm:grid-cols-2" delay={0.08} preset="metric">
                    {demo.experience.highlights.map((item) => (
                      <div className="rounded-[24px] border border-[color:var(--hospitality-line)] bg-[color:var(--hospitality-surface-soft)] px-4 py-4" key={item.label}>
                        <p className="text-[10px] uppercase tracking-[0.24em] text-[color:var(--hospitality-muted)]">{item.label}</p>
                        <p className="mt-2 text-sm font-semibold text-[color:var(--hospitality-text)]">{item.value}</p>
                      </div>
                    ))}
                  </AnimatedGrid>
                  <AnimatedGrid className="grid gap-4" delay={0.1} preset="card">
                    {demo.experience.moments.map((moment) => (
                      <article className="rounded-[26px] border border-[color:var(--hospitality-line)] bg-[color:var(--hospitality-surface)] p-5 shadow-[0_18px_60px_rgba(0,0,0,0.08)]" key={moment.title}>
                        <p className="text-[11px] uppercase tracking-[0.24em] text-[color:var(--hospitality-accent-strong)]">{moment.title}</p>
                        <p className="mt-3 text-sm leading-7 text-[color:var(--hospitality-muted)]">{moment.body}</p>
                      </article>
                    ))}
                  </AnimatedGrid>
                </div>
              </>
            ) : (
              <>
                <div className="space-y-8">
                  <SectionHeading eyebrow={demo.experience.eyebrow} title={demo.experience.title} body={demo.experience.body} />
                  <AnimatedGrid className="grid gap-4 sm:grid-cols-2" delay={0.08} preset="metric">
                    {demo.experience.highlights.map((item) => (
                      <div className="rounded-[24px] border border-[color:var(--hospitality-line)] bg-[color:var(--hospitality-surface-soft)] px-4 py-4" key={item.label}>
                        <p className="text-[10px] uppercase tracking-[0.24em] text-[color:var(--hospitality-muted)]">{item.label}</p>
                        <p className="mt-2 text-sm font-semibold text-[color:var(--hospitality-text)]">{item.value}</p>
                      </div>
                    ))}
                  </AnimatedGrid>
                  <AnimatedGrid className="grid gap-4" delay={0.1} preset="card">
                    {demo.experience.moments.map((moment) => (
                      <article className="rounded-[26px] border border-[color:var(--hospitality-line)] bg-[color:var(--hospitality-surface)] p-5 shadow-[0_18px_60px_rgba(0,0,0,0.08)]" key={moment.title}>
                        <div className="flex items-center gap-2">
                          <Music4 className="h-4 w-4 text-[color:var(--hospitality-accent-strong)]" />
                          <p className="text-[11px] uppercase tracking-[0.24em] text-[color:var(--hospitality-accent-strong)]">{moment.title}</p>
                        </div>
                        <p className="mt-3 text-sm leading-7 text-[color:var(--hospitality-muted)]">{moment.body}</p>
                      </article>
                    ))}
                  </AnimatedGrid>
                </div>
                <RevealImage delay={0.06}>
                  <div className="rounded-[34px] border border-[color:var(--hospitality-line)] bg-[color:var(--hospitality-surface)] p-4 shadow-[0_28px_80px_rgba(0,0,0,0.12)]">
                    <div className="relative aspect-[1.02/1.04] overflow-hidden rounded-[28px]">
                      <Image alt={`${demo.pageMeta.businessName} experience`} className="object-cover" fill sizes="(max-width: 1024px) 100vw, 46vw" src={demo.experience.image} />
                      <div className="absolute inset-0 bg-[linear-gradient(180deg,rgba(8,10,14,0.04),rgba(8,10,14,0.12)_40%,rgba(8,10,14,0.56)_100%)]" />
                    </div>
                  </div>
                </RevealImage>
              </>
            )}
          </div>
        </div>
      </section>

      <section className={sectionClass} id="gallery">
        <div className={containerClass}>
          <SectionHeading eyebrow="Gallery" title={demo.gallery.heading} body={demo.gallery.body} centered />
          <AnimatedGrid className="mt-12 grid gap-5 lg:grid-cols-12" delay={0.06} preset="image">
            {demo.gallery.items.map((item) => (
              <GalleryCard item={item} key={item.title} />
            ))}
          </AnimatedGrid>
        </div>
      </section>

      <section className={sectionClass} id="reservation">
        <div className={containerClass}>
          <div className="grid gap-8 lg:grid-cols-[0.94fr_1.06fr] xl:gap-10">
            <Reveal className="rounded-[34px] border border-[color:var(--hospitality-line)] bg-[color:var(--hospitality-surface)] p-6 shadow-[0_28px_80px_rgba(0,0,0,0.12)] sm:p-7" preset="card">
              <SectionHeading eyebrow="Reservation" title={demo.reservation.heading} body={demo.reservation.body} />
              <div className="mt-8 flex flex-wrap gap-2">
                {demo.reservation.chips.map((chip) => (
                  <span
                    className="rounded-full border border-[color:var(--hospitality-line)] bg-[color:var(--hospitality-surface-soft)] px-3 py-1.5 text-[10px] uppercase tracking-[0.22em] text-[color:var(--hospitality-muted)]"
                    key={chip}
                  >
                    {chip}
                  </span>
                ))}
              </div>

              <div className="mt-8 grid gap-4 sm:grid-cols-2">
                {demo.reservation.events.map((event) => (
                  <article className="rounded-[24px] border border-[color:var(--hospitality-line)] bg-[color:var(--hospitality-surface-soft)] p-5" key={event.title}>
                    <p className="text-[10px] uppercase tracking-[0.24em] text-[color:var(--hospitality-accent-strong)]">{event.meta}</p>
                    <h3 className="mt-3 font-[family-name:var(--hospitality-font-display)] text-[1.7rem] leading-[1] tracking-[-0.04em] text-[color:var(--hospitality-text)]">
                      {event.title}
                    </h3>
                    <p className="mt-3 text-sm leading-7 text-[color:var(--hospitality-muted)]">{event.detail}</p>
                  </article>
                ))}
              </div>

              <RevealCta className="mt-8 flex flex-col gap-3 sm:flex-row" delay={0.08}>
                <HospitalityButton href={demo.quoteHref}>{demo.reservation.ctaLabel}</HospitalityButton>
                <HospitalityButton href={getSimilarRequestHrefFromQuoteHref(demo.quoteHref)} variant="secondary">
                  Contacto
                </HospitalityButton>
              </RevealCta>
              <p className="mt-5 text-sm leading-7 text-[color:var(--hospitality-muted)]">{demo.reservation.note}</p>
            </Reveal>

            <div className="grid gap-5">
              <Reveal className="rounded-[34px] border border-[color:var(--hospitality-line)] bg-[color:var(--hospitality-surface)] p-6 shadow-[0_28px_80px_rgba(0,0,0,0.12)] sm:p-7" delay={0.06} preset="card">
                <div className="grid gap-5 lg:grid-cols-[0.94fr_1.06fr]">
                  <ReservationSummary demo={demo} />
                  <div className="rounded-[28px] border border-[color:var(--hospitality-line)] bg-[color:var(--hospitality-surface-soft)] p-5">
                    <div className="flex items-center gap-2">
                      <Clock3 className="h-4 w-4 text-[color:var(--hospitality-accent-strong)]" />
                      <p className="text-[11px] uppercase tracking-[0.26em] text-[color:var(--hospitality-accent-strong)]">Horario</p>
                    </div>
                    <div className="mt-4 grid gap-3">
                      {demo.reservation.hours.map((hour) => (
                        <div className="flex items-start justify-between gap-4 border-b border-[color:var(--hospitality-line)] pb-3 last:border-b-0 last:pb-0" key={hour.day}>
                          <span className="text-sm font-medium text-[color:var(--hospitality-text)]">{hour.day}</span>
                          <span className="text-right text-sm text-[color:var(--hospitality-muted)]">{hour.value}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              </Reveal>

              <Reveal className="rounded-[34px] border border-[color:var(--hospitality-line)] bg-[color:var(--hospitality-surface-soft)] p-6 shadow-[0_20px_70px_rgba(0,0,0,0.08)] sm:p-7" delay={0.12} preset="card">
                <div className="flex flex-wrap items-center gap-3">
                  <Users className="h-4 w-4 text-[color:var(--hospitality-accent-strong)]" />
                  <p className="text-[11px] uppercase tracking-[0.26em] text-[color:var(--hospitality-accent-strong)]">Social & access</p>
                </div>
                <div className="mt-5 flex flex-wrap gap-2">
                  {demo.reservation.socials.map((item) => (
                    <Link
                      className="rounded-full border border-[color:var(--hospitality-line)] px-4 py-2 text-[11px] uppercase tracking-[0.22em] text-[color:var(--hospitality-muted)] transition duration-300 hover:bg-[color:var(--hospitality-surface)] hover:text-[color:var(--hospitality-text)]"
                      href={item.href}
                      key={item.label}
                    >
                      {item.label}
                    </Link>
                  ))}
                </div>
                <p className="mt-5 text-sm leading-7 text-[color:var(--hospitality-muted)]">
                  {demo.reservation.address} · {demo.reservation.phone} · {demo.reservation.email}
                </p>
              </Reveal>
            </div>
          </div>
        </div>
      </section>

      <section className={sectionClass}>
        <div className={containerClass}>
          <SectionHeading eyebrow="Social proof" title={demo.testimonials.heading} body={demo.testimonials.body} centered />
          <AnimatedGrid className="mt-12 grid gap-5 lg:grid-cols-3" delay={0.06} preset="card">
            {demo.testimonials.items.map((item) => (
              <TestimonialCard item={item} key={item.author} />
            ))}
          </AnimatedGrid>
        </div>
      </section>

      <footer className="px-4 pb-12 sm:px-6 lg:px-8 lg:pb-16">
        <div className="mx-auto max-w-[1640px]">
          <Reveal className="rounded-[36px] border border-[color:var(--hospitality-line)] bg-[color:var(--hospitality-surface)] p-6 shadow-[0_28px_90px_rgba(0,0,0,0.12)] sm:p-8" preset="card">
            <div className="grid gap-8 lg:grid-cols-[1fr_auto] lg:items-end">
              <div>
                <p className="text-[11px] uppercase tracking-[0.3em] text-[color:var(--hospitality-muted)]">{demo.pageMeta.sector}</p>
                <h2 className="mt-4 max-w-[12ch] font-[family-name:var(--hospitality-font-display)] text-[clamp(2.4rem,4.8vw,4.8rem)] leading-[0.9] tracking-[-0.055em] text-[color:var(--hospitality-text)]">
                  {demo.model.name}
                </h2>
                <p className="mt-4 max-w-[46rem] text-sm leading-8 text-[color:var(--hospitality-muted)] sm:text-base">{demo.footer.tagline}</p>
              </div>
              <div className="flex flex-wrap gap-2">
                {demo.footer.links.map((item) => (
                  <HospitalityButton className="px-5" href={item.href} key={item.label} variant={item.href.startsWith("/quote") ? "primary" : "secondary"}>
                    {item.label}
                  </HospitalityButton>
                ))}
              </div>
            </div>
          </Reveal>
        </div>
      </footer>

      <CatalogDemoBridge
        backHref={demo.backHref}
        businessName={demo.pageMeta.businessName}
        className="pt-2"
        quoteHref={demo.quoteHref}
        sector={demo.pageMeta.sector}
      />

      <MobileStickyBar demo={demo} />
    </main>
  ), { locale: demoLocale });
}

export { getHospitalitySignatureDemoBySlug };
