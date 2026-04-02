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
  MessageCircle,
  PhoneCall,
  Scissors,
  ShieldCheck,
  Sparkles,
  Star
} from "lucide-react";

import { CatalogDemoBridge } from "@/components/demo/catalog-demo-bridge";
import { AnimatedGrid } from "@/components/motion/stagger";
import { Reveal } from "@/components/motion/reveal";
import type { ObsidianBarberDemoDefinition } from "@/lib/demo/obsidian-barber-demo";
import {
  getSimilarRequestHrefFromQuoteHref,
  shouldUseDocumentNavigationHref
} from "@/lib/marketing/similar-request";
import { cn } from "@/lib/utils";
import { useLocale } from "@/components/i18n/locale-provider";
import { localizeDemoNode } from "@/lib/i18n/demo-translations";

const shellClass = "mx-auto w-full max-w-[1540px] px-4 sm:px-6 lg:px-8";
const sectionClass = "relative py-20 sm:py-24 lg:py-32";
const displayFontClass = "[font-family:\"Avenir Next Condensed\",\"Avenir Next\",\"Plus Jakarta Sans\",\"Segoe UI\",sans-serif]";
const bodyFontClass = "[font-family:\"Avenir Next\",\"Plus Jakarta Sans\",\"Segoe UI\",sans-serif]";

function getThemeStyle(): CSSProperties {
  return {
    "--obsidian-bg": "#060709",
    "--obsidian-bg-soft": "#0e1114",
    "--obsidian-panel": "rgba(18, 23, 29, 0.8)",
    "--obsidian-panel-strong": "rgba(14, 18, 24, 0.9)",
    "--obsidian-line": "rgba(232, 223, 206, 0.12)",
    "--obsidian-line-strong": "rgba(232, 223, 206, 0.22)",
    "--obsidian-ink": "#f6f2eb",
    "--obsidian-muted": "rgba(246, 242, 235, 0.7)",
    "--obsidian-accent": "#d0a16a",
    "--obsidian-accent-strong": "#8e6239",
    "--obsidian-accent-soft": "rgba(208, 161, 106, 0.16)",
    "--obsidian-steel": "#9ca6b1",
    "--obsidian-shadow": "0 28px 90px rgba(0, 0, 0, 0.34)"
  } as CSSProperties;
}

function Surface({
  children,
  className,
  strong = false
}: {
  children: ReactNode;
  className?: string;
  strong?: boolean;
}) {
  return (
    <div
      className={cn(
        "rounded-[28px] border border-[color:var(--obsidian-line)] backdrop-blur-2xl",
        strong && "border-[color:var(--obsidian-line-strong)]",
        className
      )}
      style={{
        backgroundColor: strong ? "var(--obsidian-panel-strong)" : "var(--obsidian-panel)",
        backgroundImage: strong
          ? "linear-gradient(180deg, rgba(255,255,255,0.06), rgba(255,255,255,0.015)), linear-gradient(135deg, rgba(255,255,255,0.04), transparent 62%)"
          : "linear-gradient(180deg, rgba(255,255,255,0.045), rgba(255,255,255,0.015))",
        boxShadow: "var(--obsidian-shadow)"
      }}
    >
      {children}
    </div>
  );
}

function ButtonLink({
  href,
  children,
  variant = "primary",
  external = false,
  className
}: {
  href: string;
  children: ReactNode;
  variant?: "primary" | "secondary" | "ghost";
  external?: boolean;
  className?: string;
}) {
  const classes = cn(
    "inline-flex min-h-12 items-center justify-center gap-2 rounded-full px-6 text-sm font-medium tracking-[0.04em] transition duration-300",
    variant === "primary" &&
      "bg-[linear-gradient(135deg,var(--obsidian-accent),var(--obsidian-accent-strong))] text-[#140f0b] shadow-[0_18px_44px_rgba(0,0,0,0.24)] hover:-translate-y-0.5",
    variant === "secondary" &&
      "border border-[color:var(--obsidian-line)] bg-white/[0.04] text-[color:var(--obsidian-ink)] hover:-translate-y-0.5 hover:bg-white/[0.08]",
    variant === "ghost" && "text-[color:var(--obsidian-muted)] hover:text-[color:var(--obsidian-ink)]",
    className
  );

  if (external || href.startsWith("tel:") || href.startsWith("mailto:") || shouldUseDocumentNavigationHref(href)) {
    return (
      <a className={classes} href={href} rel={external ? "noreferrer" : undefined} target={external ? "_blank" : undefined}>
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

function SectionLead({
  eyebrow,
  title,
  description,
  align = "left"
}: {
  eyebrow: string;
  title: string;
  description: string;
  align?: "left" | "center";
}) {
  return (
    <Reveal
      className={cn("space-y-5", align === "center" ? "mx-auto max-w-3xl text-center" : "max-w-3xl")}
      preset="text"
    >
      <p className="text-[11px] uppercase tracking-[0.34em] text-[color:var(--obsidian-muted)]">{eyebrow}</p>
      <h2 className={cn(displayFontClass, "text-[clamp(2.7rem,5vw,5rem)] leading-[0.9] tracking-[-0.06em] text-[color:var(--obsidian-ink)]")}>
        {title}
      </h2>
      <p className="text-base leading-8 text-[color:var(--obsidian-muted)]">{description}</p>
    </Reveal>
  );
}

function HeroStat({
  value,
  label
}: {
  value: string;
  label: string;
}) {
  return (
    <Surface className="p-5">
      <p className="text-[10px] uppercase tracking-[0.28em] text-[color:var(--obsidian-muted)]">{label}</p>
      <p className={cn(displayFontClass, "mt-3 text-4xl leading-[0.92] tracking-[-0.05em] text-[color:var(--obsidian-ink)]")}>
        {value}
      </p>
    </Surface>
  );
}

function ServiceCard({
  item
}: {
  item: ObsidianBarberDemoDefinition["services"]["items"][number];
}) {
  return (
    <Surface className="group h-full p-6 transition duration-300 hover:-translate-y-1.5 hover:border-[color:var(--obsidian-line-strong)]">
      <div className="flex h-full flex-col gap-6">
        <div className="flex items-start justify-between gap-4">
          <div>
            <p className="text-[10px] uppercase tracking-[0.28em] text-[color:var(--obsidian-accent)]">{item.accent}</p>
            <h3 className="mt-3 text-2xl font-medium text-[color:var(--obsidian-ink)]">{item.name}</h3>
          </div>
          <div className="text-right">
            <p className="text-sm font-semibold text-[color:var(--obsidian-ink)]">{item.price}</p>
            <p className="mt-1 text-[10px] uppercase tracking-[0.24em] text-[color:var(--obsidian-muted)]">{item.duration}</p>
          </div>
        </div>
        <p className="text-sm leading-7 text-[color:var(--obsidian-muted)]">{item.description}</p>
        <div className="mt-auto inline-flex items-center gap-2 text-sm text-[color:var(--obsidian-ink)]">
          <span>Book this service</span>
          <ArrowUpRight className="h-4 w-4 transition duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
        </div>
      </div>
    </Surface>
  );
}

function GalleryCard({
  item,
  className
}: {
  item: ObsidianBarberDemoDefinition["gallery"]["items"][number];
  className?: string;
}) {
  return (
    <Surface className={cn("group h-full overflow-hidden p-0", className)} strong>
      <div className="relative h-full min-h-[280px] overflow-hidden">
        <Image alt={item.title} className="object-cover transition duration-700 group-hover:scale-[1.05]" fill sizes="(max-width: 1024px) 100vw, 33vw" src={item.image} />
        <div className="absolute inset-0 bg-[linear-gradient(180deg,rgba(8,10,14,0.08),rgba(8,10,14,0.7))]" />
        <div className="absolute inset-x-0 bottom-0 p-6 sm:p-7">
          <p className="text-[10px] uppercase tracking-[0.28em] text-white/62">{item.title}</p>
          <p className="mt-3 max-w-[36ch] text-sm leading-7 text-white/84">{item.caption}</p>
        </div>
      </div>
    </Surface>
  );
}

function ReviewCard({
  item
}: {
  item: ObsidianBarberDemoDefinition["testimonials"]["items"][number];
}) {
  return (
    <Surface className="h-full p-6 sm:p-7">
      <div className="flex items-center gap-1 text-[color:var(--obsidian-accent)]">
        {Array.from({ length: 5 }).map((_, index) => (
          <Star className="h-4 w-4 fill-current" key={index} />
        ))}
      </div>
      <p className="mt-5 text-base leading-8 text-[color:var(--obsidian-ink)]">{item.quote}</p>
      <div className="mt-6 border-t border-white/8 pt-5">
        <p className="text-sm font-semibold text-[color:var(--obsidian-ink)]">{item.author}</p>
        <p className="mt-1 text-sm text-[color:var(--obsidian-muted)]">{item.role}</p>
        <p className="mt-3 text-[10px] uppercase tracking-[0.28em] text-[color:var(--obsidian-accent)]">{item.service}</p>
      </div>
    </Surface>
  );
}

export function ObsidianBarberDemoPage({ demo }: { demo: ObsidianBarberDemoDefinition }) {
    const { locale: demoLocale } = useLocale();
const reduceMotion = useReducedMotion();
  const themeStyle = getThemeStyle();
  const [leadGallery, ...supportGallery] = demo.gallery.items;

  return localizeDemoNode( (
    <main
      className={cn(
        "relative min-h-screen overflow-x-clip bg-[color:var(--obsidian-bg)] text-[color:var(--obsidian-ink)]",
        bodyFontClass
      )}
      id="top"
      style={themeStyle}
    >
      <div
        className="pointer-events-none absolute inset-0"
        style={{
          backgroundImage: [
            "radial-gradient(circle at 14% 12%, rgba(208,161,106,0.16), transparent 24%)",
            "radial-gradient(circle at 84% 9%, rgba(255,255,255,0.06), transparent 20%)",
            "radial-gradient(circle at 68% 70%, rgba(208,161,106,0.12), transparent 20%)",
            "linear-gradient(to right, rgba(255,255,255,0.03) 1px, transparent 1px)",
            "linear-gradient(to bottom, rgba(255,255,255,0.02) 1px, transparent 1px)"
          ].join(", "),
          backgroundSize: "auto, auto, auto, 140px 140px, 140px 140px"
        }}
      />

      <motion.div
        animate={reduceMotion ? undefined : { opacity: [0.35, 0.62, 0.38] }}
        className="pointer-events-none absolute inset-0"
        style={{
          backgroundImage:
            "radial-gradient(circle at 50% 12%, rgba(255,255,255,0.06), transparent 26%), radial-gradient(circle at 50% 60%, rgba(255,255,255,0.04), transparent 34%)"
        }}
        transition={reduceMotion ? undefined : { duration: 14, repeat: Number.POSITIVE_INFINITY, ease: "easeInOut" }}
      />

      <header className="sticky top-0 z-50 px-4 py-4 sm:px-6 lg:px-8">
        <div className="mx-auto flex max-w-[1760px] items-center justify-between gap-3 rounded-full border border-[color:var(--obsidian-line)] bg-black/30 px-4 py-3 shadow-[0_20px_50px_rgba(0,0,0,0.28)] backdrop-blur-2xl sm:px-5">
          <div className="flex min-w-0 items-center gap-3">
            <Link
              className="inline-flex items-center gap-2 rounded-full border border-[color:var(--obsidian-line)] bg-white/[0.03] px-4 py-2 text-xs uppercase tracking-[0.24em] text-[color:var(--obsidian-muted)] transition hover:text-[color:var(--obsidian-ink)]"
              href={demo.backHref}
            >
              <ArrowLeft className="h-3.5 w-3.5" />
              Volver al catalogo
            </Link>
            <div className="min-w-0">
              <p className="truncate text-[11px] uppercase tracking-[0.28em] text-[color:var(--obsidian-muted)]">Premium barber demo</p>
              <p className="truncate text-sm font-semibold text-[color:var(--obsidian-ink)]">{demo.model.name}</p>
            </div>
          </div>

          <nav className="hidden items-center gap-1 lg:flex">
            {demo.navigation.map((item) => (
              <Link
                className="rounded-full px-4 py-2 text-xs uppercase tracking-[0.24em] text-[color:var(--obsidian-muted)] transition hover:bg-white/[0.05] hover:text-[color:var(--obsidian-ink)]"
                href={item.href}
                key={item.href}
              >
                {item.label}
              </Link>
            ))}
          </nav>

          <div className="flex items-center gap-2">
            <ButtonLink className="hidden md:inline-flex" href={demo.contact.whatsappHref} variant="secondary" external>
              WhatsApp
            </ButtonLink>
            <ButtonLink href="#booking">{demo.pageMeta.primaryCta}</ButtonLink>
          </div>
        </div>
      </header>

      <section className="relative px-4 pb-18 pt-8 sm:px-6 lg:px-8 lg:pb-24 lg:pt-10">
        <div className="mx-auto grid max-w-[1760px] gap-10 lg:grid-cols-[minmax(0,0.84fr)_minmax(0,1.16fr)] lg:items-center xl:gap-16">
          <div className="relative z-10 max-w-[720px]">
            <Reveal className="inline-flex items-center gap-2 rounded-full border border-[color:var(--obsidian-line)] bg-white/[0.04] px-4 py-2 text-[10px] uppercase tracking-[0.32em] text-[color:var(--obsidian-muted)]" preset="metric">
              <Scissors className="h-3.5 w-3.5 text-[color:var(--obsidian-accent)]" />
              {demo.hero.eyebrow}
            </Reveal>

            <Reveal
              as="h1"
              className={cn(displayFontClass, "mt-6 max-w-[11ch] text-[clamp(3.4rem,8vw,7.4rem)] leading-[0.82] tracking-[-0.07em]")}
              delay={0.05}
              preset="text"
            >
              {demo.hero.title}
            </Reveal>

            <Reveal as="p" className="mt-6 max-w-2xl text-xl leading-8 text-[color:var(--obsidian-accent)] sm:text-2xl" delay={0.1} preset="text">
              {demo.hero.description}
            </Reveal>

            <Reveal as="p" className="mt-5 max-w-2xl text-base leading-8 text-[color:var(--obsidian-muted)] sm:text-lg" delay={0.14} preset="text">
              {demo.hero.supportingCopy}
            </Reveal>

            <Reveal className="mt-8 flex flex-wrap gap-3" delay={0.18} preset="cta">
              <ButtonLink href="#booking">{demo.pageMeta.primaryCta}</ButtonLink>
              <ButtonLink href="#services" variant="secondary">
                {demo.pageMeta.secondaryCta}
              </ButtonLink>
            </Reveal>

            <Reveal className="mt-8 flex flex-wrap gap-2.5" delay={0.22} preset="card">
              {demo.hero.highlights.map((item) => (
                <span
                  className="rounded-full border border-[color:var(--obsidian-line)] bg-white/[0.04] px-4 py-2 text-[10px] uppercase tracking-[0.28em] text-[color:var(--obsidian-muted)]"
                  key={item}
                >
                  {item}
                </span>
              ))}
            </Reveal>

            <AnimatedGrid className="mt-10 grid gap-4 sm:grid-cols-3" preset="metric" stagger={0.1}>
              {demo.hero.stats.map((item) => (
                <HeroStat key={item.label} label={item.label} value={item.value} />
              ))}
            </AnimatedGrid>
          </div>

          <Reveal className="relative" delay={0.1} preset="image">
            <div className="relative grid gap-4 lg:grid-cols-[minmax(0,1fr)_220px]">
              <Surface className="relative overflow-hidden p-0" strong>
                <div className="relative min-h-[560px] overflow-hidden rounded-[28px]">
                  <Image
                    alt={demo.model.name}
                    className="object-cover"
                    fill
                    priority
                    sizes="(max-width: 1024px) 100vw, 48vw"
                    src={demo.pageMeta.heroImage}
                  />
                  <div className="absolute inset-0 bg-[linear-gradient(180deg,rgba(5,8,10,0.12),rgba(5,8,10,0.76))]" />

                  <div className="absolute left-5 top-5 inline-flex items-center gap-2 rounded-full border border-white/12 bg-black/28 px-4 py-2 text-[10px] uppercase tracking-[0.28em] text-white/76 backdrop-blur-xl sm:left-6 sm:top-6">
                    <Sparkles className="h-3.5 w-3.5 text-[color:var(--obsidian-accent)]" />
                    Grooming direction
                  </div>

                  <div className="absolute right-5 top-5 rounded-[24px] border border-white/12 bg-[rgba(10,13,18,0.52)] p-4 backdrop-blur-2xl sm:right-6 sm:top-6">
                    <div className="flex items-center gap-3">
                      <Star className="h-4 w-4 fill-current text-[color:var(--obsidian-accent)]" />
                      <div>
                        <p className="text-[10px] uppercase tracking-[0.26em] text-white/58">Rating</p>
                        <p className="mt-1 text-sm text-white/90">4.9 from 420+ reviews</p>
                      </div>
                    </div>
                  </div>

                  <motion.div
                    animate={reduceMotion ? undefined : { y: [0, -8, 0] }}
                    className="absolute inset-x-5 bottom-5 sm:inset-x-6 sm:bottom-6"
                    transition={reduceMotion ? undefined : { duration: 8, repeat: Number.POSITIVE_INFINITY, ease: "easeInOut" }}
                  >
                    <Surface className="p-5" strong>
                      <div className="grid gap-5 lg:grid-cols-[1fr_auto] lg:items-end">
                        <div>
                          <p className="text-[10px] uppercase tracking-[0.3em] text-[color:var(--obsidian-muted)]">Foco de reserva</p>
                          <h2 className={cn(displayFontClass, "mt-3 text-3xl leading-[0.92] tracking-[-0.05em]")}>
                            Service, time, and confirmation all stay visible above the fold.
                          </h2>
                          <p className="mt-3 max-w-[42ch] text-sm leading-7 text-[color:var(--obsidian-muted)]">
                            The hero keeps brand energy high while still making the next step obvious for appointment-led businesses.
                          </p>
                        </div>
                        <div className="flex flex-wrap gap-2">
                          {["House Ritual", "Thu 12", "16:00"].map((chip) => (
                            <span
                              className="rounded-full border border-white/10 bg-white/[0.04] px-3 py-2 text-[10px] uppercase tracking-[0.24em] text-[color:var(--obsidian-muted)]"
                              key={chip}
                            >
                              {chip}
                            </span>
                          ))}
                        </div>
                      </div>
                    </Surface>
                  </motion.div>
                </div>
              </Surface>

              <div className="grid gap-4">
                <Surface className="p-5">
                  <p className="text-[10px] uppercase tracking-[0.28em] text-[color:var(--obsidian-muted)]">Direct line</p>
                  <div className="mt-4 space-y-3">
                    <div className="flex items-center gap-3 text-sm text-[color:var(--obsidian-ink)]">
                      <MessageCircle className="h-4 w-4 text-[color:var(--obsidian-accent)]" />
                      WhatsApp priority
                    </div>
                    <div className="flex items-center gap-3 text-sm text-[color:var(--obsidian-ink)]">
                      <CalendarDays className="h-4 w-4 text-[color:var(--obsidian-accent)]" />
                      Appointment-led flow
                    </div>
                    <div className="flex items-center gap-3 text-sm text-[color:var(--obsidian-ink)]">
                      <ShieldCheck className="h-4 w-4 text-[color:var(--obsidian-accent)]" />
                      Premium local trust
                    </div>
                  </div>
                </Surface>

                <Surface className="overflow-hidden p-0" strong>
                  <div className="relative min-h-[240px]">
                    <Image
                      alt="Barber portrait detail"
                      className="object-cover transition duration-700 hover:scale-[1.04]"
                      fill
                      sizes="(max-width: 1024px) 100vw, 20vw"
                      src="https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=900&q=80"
                    />
                    <div className="absolute inset-0 bg-[linear-gradient(180deg,rgba(8,10,14,0.08),rgba(8,10,14,0.76))]" />
                    <div className="absolute inset-x-0 bottom-0 p-5">
                      <p className="text-[10px] uppercase tracking-[0.28em] text-white/58">Brand mood</p>
                      <p className="mt-2 text-sm leading-7 text-white/84">Masculine, quiet, precise, and clearly built for a premium local client.</p>
                    </div>
                  </div>
                </Surface>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      <section className="border-y border-white/6 py-8 sm:py-10">
        <div className={shellClass}>
          <div className="grid gap-4 lg:grid-cols-4">
            {[
              "Home, services, gallery, reviews, and contact mirror the benchmark structure.",
              "The visual direction pushes darker, cleaner, and more editorial than a generic salon site.",
              "Booking stays central through hero, service hierarchy, and the final conversion block.",
              "WhatsApp and phone sit alongside form-led booking for local-business realism."
            ].map((item) => (
              <Surface className="p-5" key={item}>
                <p className="text-sm leading-7 text-[color:var(--obsidian-muted)]">{item}</p>
              </Surface>
            ))}
          </div>
        </div>
      </section>

      <section className={sectionClass} id="services">
        <div className={shellClass}>
          <div className="grid gap-10 lg:grid-cols-[minmax(0,0.85fr)_minmax(0,1.15fr)] lg:items-start">
            <div className="lg:sticky lg:top-28">
              <SectionLead eyebrow={demo.services.eyebrow} title={demo.services.title} description={demo.services.description} />
            </div>

            <div className="space-y-6">
              <Reveal preset="card">
                <Surface className="overflow-hidden p-0" strong>
                  <div className="grid gap-0 lg:grid-cols-[minmax(0,1.1fr)_minmax(0,0.9fr)]">
                    <div className="relative min-h-[380px]">
                      <Image
                        alt={demo.services.featured.name}
                        className="object-cover"
                        fill
                        sizes="(max-width: 1024px) 100vw, 34vw"
                        src="https://images.unsplash.com/photo-1517832606299-7ae9b720a186?auto=format&fit=crop&w=1200&q=80"
                      />
                      <div className="absolute inset-0 bg-[linear-gradient(180deg,rgba(8,10,14,0.06),rgba(8,10,14,0.7))]" />
                    </div>
                    <div className="flex flex-col justify-between p-7 sm:p-8">
                      <div>
                        <p className="text-[10px] uppercase tracking-[0.3em] text-[color:var(--obsidian-accent)]">{demo.services.featured.accent}</p>
                        <h3 className={cn(displayFontClass, "mt-4 text-4xl leading-[0.92] tracking-[-0.05em]")}>
                          {demo.services.featured.name}
                        </h3>
                        <p className="mt-5 text-base leading-8 text-[color:var(--obsidian-muted)]">{demo.services.featured.description}</p>
                      </div>

                      <div className="mt-8 flex flex-wrap items-center gap-3">
                        <span className="rounded-full border border-[color:var(--obsidian-line)] bg-white/[0.04] px-4 py-2 text-sm text-[color:var(--obsidian-ink)]">
                          {demo.services.featured.price}
                        </span>
                        <span className="rounded-full border border-[color:var(--obsidian-line)] bg-white/[0.04] px-4 py-2 text-sm text-[color:var(--obsidian-muted)]">
                          {demo.services.featured.duration}
                        </span>
                      </div>
                    </div>
                  </div>
                </Surface>
              </Reveal>

              <AnimatedGrid className="grid gap-6 md:grid-cols-2" preset="card" stagger={0.08}>
                {demo.services.items.map((item) => (
                  <ServiceCard item={item} key={item.name} />
                ))}
              </AnimatedGrid>
            </div>
          </div>
        </div>
      </section>

      <section className={sectionClass} id="about">
        <div className={shellClass}>
          <div className="grid gap-10 lg:grid-cols-[minmax(0,0.95fr)_minmax(0,1.05fr)] lg:items-center">
            <div className="space-y-7">
              <SectionLead eyebrow={demo.about.eyebrow} title={demo.about.title} description={demo.about.narrative} />

              <Reveal className="max-w-2xl text-base leading-8 text-[color:var(--obsidian-muted)]" delay={0.08} preset="text">
                {demo.about.detail}
              </Reveal>

              <AnimatedGrid className="grid gap-4 md:grid-cols-3" preset="card" stagger={0.08}>
                {demo.about.pillars.map((pillar) => (
                  <Surface className="h-full p-5" key={pillar.title}>
                    <p className="text-[10px] uppercase tracking-[0.28em] text-[color:var(--obsidian-accent)]">{pillar.title}</p>
                    <p className="mt-3 text-sm leading-7 text-[color:var(--obsidian-muted)]">{pillar.body}</p>
                  </Surface>
                ))}
              </AnimatedGrid>

              <Reveal preset="card">
                <Surface className="p-6" strong>
                  <p className="text-lg leading-8 text-[color:var(--obsidian-ink)]">“{demo.about.quote}”</p>
                  <p className="mt-4 text-[11px] uppercase tracking-[0.28em] text-[color:var(--obsidian-muted)]">{demo.about.quoteAuthor}</p>
                </Surface>
              </Reveal>
            </div>

            <Reveal className="grid gap-4 sm:grid-cols-[1.1fr_0.9fr]" delay={0.06} preset="image">
              <Surface className="overflow-hidden p-0" strong>
                <div className="relative min-h-[520px]">
                  <Image
                    alt="Obsidian House portrait"
                    className="object-cover"
                    fill
                    sizes="(max-width: 1024px) 100vw, 34vw"
                    src="https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?auto=format&fit=crop&w=1200&q=80"
                  />
                  <div className="absolute inset-0 bg-[linear-gradient(180deg,rgba(8,10,14,0.08),rgba(8,10,14,0.74))]" />
                  <div className="absolute inset-x-0 bottom-0 p-6">
                    <p className="text-[10px] uppercase tracking-[0.28em] text-white/58">Brand story</p>
                    <p className="mt-3 max-w-[30ch] text-sm leading-7 text-white/84">
                      Styled like a flagship local studio rather than a generic service brochure.
                    </p>
                  </div>
                </div>
              </Surface>

              <div className="grid gap-4">
                <Surface className="p-6">
                  <p className="text-[10px] uppercase tracking-[0.28em] text-[color:var(--obsidian-accent)]">Atmosphere</p>
                  <p className="mt-4 text-sm leading-7 text-[color:var(--obsidian-muted)]">
                    Darker surfaces, warm metallic accents, and tighter content rhythm give the concept a more premium local-business read.
                  </p>
                </Surface>
                <Surface className="overflow-hidden p-0" strong>
                  <div className="relative min-h-[250px]">
                    <Image
                      alt="Barber detail"
                      className="object-cover"
                      fill
                      sizes="(max-width: 1024px) 100vw, 22vw"
                      src="https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?auto=format&fit=crop&w=900&q=80"
                    />
                    <div className="absolute inset-0 bg-[linear-gradient(180deg,rgba(8,10,14,0.08),rgba(8,10,14,0.7))]" />
                  </div>
                </Surface>
                <Surface className="p-6">
                  <p className="text-[10px] uppercase tracking-[0.28em] text-[color:var(--obsidian-accent)]">Client expectation</p>
                  <p className="mt-4 text-sm leading-7 text-[color:var(--obsidian-muted)]">
                    The page tells clients they are booking into a premium grooming house, not chasing an available slot on a bargain service page.
                  </p>
                </Surface>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      <section className={sectionClass} id="gallery">
        <div className={shellClass}>
          <SectionLead eyebrow={demo.gallery.eyebrow} title={demo.gallery.title} description={demo.gallery.description} align="center" />

          <div className="mt-12 grid gap-5 lg:grid-cols-12">
            <Reveal className="lg:col-span-5" preset="image">
              <GalleryCard item={leadGallery} className="min-h-[640px]" />
            </Reveal>
            <div className="grid gap-5 lg:col-span-7 lg:grid-cols-7">
              {supportGallery.map((item, index) => (
                <Reveal
                  className={cn(
                    item.span === "wide" ? "lg:col-span-7" : "lg:col-span-3",
                    index === 1 && "lg:col-span-4"
                  )}
                  delay={index * 0.05}
                  key={item.title}
                  preset="image"
                >
                  <GalleryCard item={item} />
                </Reveal>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className={sectionClass} id="booking">
        <div className={shellClass}>
          <Surface className="overflow-hidden p-0" strong>
            <div className="grid gap-0 lg:grid-cols-[minmax(0,1.05fr)_minmax(0,0.95fr)]">
              <div className="relative p-7 sm:p-8 lg:p-10">
                <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_16%_18%,rgba(208,161,106,0.14),transparent_24%)]" />
                <SectionLead eyebrow={demo.booking.eyebrow} title={demo.booking.title} description={demo.booking.description} />

                <div className="mt-8 space-y-4">
                  {demo.booking.flow.map((group, index) => (
                    <Reveal className="space-y-3" delay={index * 0.05} key={group.label} preset="card">
                      <p className="text-[10px] uppercase tracking-[0.3em] text-[color:var(--obsidian-accent)]">{group.label}</p>
                      <div className="flex flex-wrap gap-2.5">
                        {group.items.map((item, itemIndex) => (
                          <span
                            className={cn(
                              "rounded-full border px-4 py-2 text-sm transition duration-300",
                              itemIndex === 0
                                ? "border-transparent bg-[linear-gradient(135deg,var(--obsidian-accent),var(--obsidian-accent-strong))] text-[#140f0b]"
                                : "border-[color:var(--obsidian-line)] bg-white/[0.04] text-[color:var(--obsidian-muted)]"
                            )}
                            key={item}
                          >
                            {item}
                          </span>
                        ))}
                      </div>
                    </Reveal>
                  ))}
                </div>
              </div>

              <div className="border-t border-white/8 p-7 sm:p-8 lg:border-l lg:border-t-0 lg:p-10">
                <p className="text-[10px] uppercase tracking-[0.3em] text-[color:var(--obsidian-muted)]">Conversion block</p>
                <h3 className={cn(displayFontClass, "mt-4 text-4xl leading-[0.92] tracking-[-0.05em]")}>
                  Built for real appointments now, and ready for future scheduler integration later.
                </h3>
                <p className="mt-5 text-base leading-8 text-[color:var(--obsidian-muted)]">
                  If direct booking is not connected yet, this block still sells the flow convincingly while preserving a clean path toward form, WhatsApp, or a real calendar integration.
                </p>

                <div className="mt-8 space-y-3">
                  {demo.booking.assurances.map((item) => (
                    <div className="flex items-center gap-3 text-sm text-[color:var(--obsidian-ink)]" key={item}>
                      <ShieldCheck className="h-4 w-4 text-[color:var(--obsidian-accent)]" />
                      {item}
                    </div>
                  ))}
                </div>

                <Surface className="mt-8 p-5">
                  <div className="grid gap-4 sm:grid-cols-3">
                    <div className="rounded-[22px] border border-white/8 bg-white/[0.03] p-4">
                      <CalendarDays className="h-4 w-4 text-[color:var(--obsidian-accent)]" />
                      <p className="mt-4 text-[10px] uppercase tracking-[0.24em] text-[color:var(--obsidian-muted)]">Date</p>
                      <p className="mt-2 text-sm text-[color:var(--obsidian-ink)]">Thu 12</p>
                    </div>
                    <div className="rounded-[22px] border border-white/8 bg-white/[0.03] p-4">
                      <Clock3 className="h-4 w-4 text-[color:var(--obsidian-accent)]" />
                      <p className="mt-4 text-[10px] uppercase tracking-[0.24em] text-[color:var(--obsidian-muted)]">Time</p>
                      <p className="mt-2 text-sm text-[color:var(--obsidian-ink)]">16:00</p>
                    </div>
                    <div className="rounded-[22px] border border-white/8 bg-white/[0.03] p-4">
                      <Scissors className="h-4 w-4 text-[color:var(--obsidian-accent)]" />
                      <p className="mt-4 text-[10px] uppercase tracking-[0.24em] text-[color:var(--obsidian-muted)]">Service</p>
                      <p className="mt-2 text-sm text-[color:var(--obsidian-ink)]">House Ritual</p>
                    </div>
                  </div>
                </Surface>

                <div className="mt-8 flex flex-wrap gap-3">
                  <ButtonLink href={getSimilarRequestHrefFromQuoteHref(demo.quoteHref)}>Contacto</ButtonLink>
                  <ButtonLink external href={demo.contact.whatsappHref} variant="secondary">
                    WhatsApp
                  </ButtonLink>
                </div>
              </div>
            </div>
          </Surface>
        </div>
      </section>

      <section className={sectionClass} id="reviews">
        <div className={shellClass}>
          <div className="grid gap-10 lg:grid-cols-[minmax(0,0.82fr)_minmax(0,1.18fr)]">
            <div className="space-y-6">
              <SectionLead eyebrow={demo.testimonials.eyebrow} title={demo.testimonials.title} description={demo.testimonials.description} />

              <Surface className="p-6" strong>
                <div className="flex items-center gap-4">
                  <div className="flex items-center gap-1 text-[color:var(--obsidian-accent)]">
                    {Array.from({ length: 5 }).map((_, index) => (
                      <Star className="h-5 w-5 fill-current" key={index} />
                    ))}
                  </div>
                  <p className="text-sm text-[color:var(--obsidian-ink)]">Clients comment on finish quality, atmosphere, and how easy it is to book again.</p>
                </div>
                <div className="mt-6 flex flex-wrap gap-2.5">
                  {demo.testimonials.metrics.map((item) => (
                    <span
                      className="rounded-full border border-[color:var(--obsidian-line)] bg-white/[0.04] px-4 py-2 text-[10px] uppercase tracking-[0.28em] text-[color:var(--obsidian-muted)]"
                      key={item}
                    >
                      {item}
                    </span>
                  ))}
                </div>
              </Surface>
            </div>

            <AnimatedGrid className="grid gap-6 md:grid-cols-3" preset="card" stagger={0.08}>
              {demo.testimonials.items.map((item) => (
                <ReviewCard item={item} key={item.author} />
              ))}
            </AnimatedGrid>
          </div>
        </div>
      </section>

      <section className={sectionClass} id="contact">
        <div className={shellClass}>
          <div className="grid gap-10 lg:grid-cols-[minmax(0,0.9fr)_minmax(0,1.1fr)]">
            <div className="space-y-6">
              <SectionLead eyebrow={demo.contact.eyebrow} title={demo.contact.title} description={demo.contact.description} />

              <Surface className="p-6" strong>
                <div className="space-y-5">
                  <div className="flex items-start gap-3">
                    <MapPin className="mt-1 h-4 w-4 text-[color:var(--obsidian-accent)]" />
                    <div>
                      <p className="text-[10px] uppercase tracking-[0.28em] text-[color:var(--obsidian-muted)]">Address</p>
                      <p className="mt-2 text-sm leading-7 text-[color:var(--obsidian-ink)]">{demo.contact.address}</p>
                    </div>
                  </div>

                  <div className="flex items-start gap-3">
                    <PhoneCall className="mt-1 h-4 w-4 text-[color:var(--obsidian-accent)]" />
                    <div>
                      <p className="text-[10px] uppercase tracking-[0.28em] text-[color:var(--obsidian-muted)]">Phone</p>
                      <a className="mt-2 block text-sm leading-7 text-[color:var(--obsidian-ink)]" href={demo.contact.phoneHref}>
                        {demo.contact.phone}
                      </a>
                    </div>
                  </div>

                  <div className="flex items-start gap-3">
                    <MessageCircle className="mt-1 h-4 w-4 text-[color:var(--obsidian-accent)]" />
                    <div>
                      <p className="text-[10px] uppercase tracking-[0.28em] text-[color:var(--obsidian-muted)]">WhatsApp & email</p>
                      <div className="mt-2 space-y-1 text-sm leading-7 text-[color:var(--obsidian-ink)]">
                        <a href={demo.contact.whatsappHref} rel="noreferrer" target="_blank">
                          Message the studio
                        </a>
                        <p>{demo.contact.email}</p>
                      </div>
                    </div>
                  </div>
                </div>
              </Surface>

              <AnimatedGrid className="grid gap-4 md:grid-cols-3" preset="card" stagger={0.08}>
                {demo.contact.notes.map((note) => (
                  <Surface className="h-full p-5" key={note.title}>
                    <p className="text-[10px] uppercase tracking-[0.28em] text-[color:var(--obsidian-accent)]">{note.title}</p>
                    <p className="mt-3 text-sm leading-7 text-[color:var(--obsidian-muted)]">{note.body}</p>
                  </Surface>
                ))}
              </AnimatedGrid>
            </div>

            <div className="grid gap-5 lg:grid-cols-[minmax(0,1fr)_300px]">
              <Surface className="relative overflow-hidden p-0" strong>
                <div className="relative min-h-[520px]">
                  <Image
                    alt="Obsidian House studio mood"
                    className="object-cover"
                    fill
                    sizes="(max-width: 1024px) 100vw, 36vw"
                    src="https://images.unsplash.com/photo-1492562080023-ab3db95bfbce?auto=format&fit=crop&w=1200&q=80"
                  />
                  <div className="absolute inset-0 bg-[linear-gradient(180deg,rgba(8,10,14,0.18),rgba(8,10,14,0.76))]" />
                  <div className="absolute inset-x-0 bottom-0 p-6 sm:p-7">
                    <p className="text-[10px] uppercase tracking-[0.28em] text-white/60">Studio location</p>
                    <h3 className={cn(displayFontClass, "mt-4 text-4xl leading-[0.92] tracking-[-0.05em] text-white")}>
                      Premium local credibility, without losing urgency.
                    </h3>
                    <p className="mt-4 max-w-[34ch] text-sm leading-7 text-white/80">
                      Address, hours, and direct contact are presented like a real local flagship instead of an afterthought footer block.
                    </p>
                  </div>
                </div>
              </Surface>

              <Surface className="p-6">
                <p className="text-[10px] uppercase tracking-[0.28em] text-[color:var(--obsidian-muted)]">Opening hours</p>
                <div className="mt-5 space-y-3">
                  {demo.contact.hours.map((entry) => (
                    <div className="flex items-center justify-between gap-3 border-b border-white/8 pb-3 text-sm" key={entry.day}>
                      <span className="text-[color:var(--obsidian-ink)]">{entry.day}</span>
                      <span className="text-[color:var(--obsidian-muted)]">{entry.value}</span>
                    </div>
                  ))}
                </div>
                <div className="mt-6 flex flex-col gap-3">
                  <ButtonLink href={demo.contact.phoneHref} variant="secondary">
                    Call the studio
                  </ButtonLink>
                  <ButtonLink external href={demo.contact.whatsappHref}>
                    Start WhatsApp booking
                  </ButtonLink>
                </div>
              </Surface>
            </div>
          </div>
        </div>
      </section>

      <footer className="border-t border-white/8 py-10 sm:py-12">
        <div className={shellClass}>
          <div className="grid gap-8 lg:grid-cols-[minmax(0,1fr)_auto] lg:items-end">
            <div>
              <p className="text-[10px] uppercase tracking-[0.32em] text-[color:var(--obsidian-muted)]">{demo.pageMeta.businessName}</p>
              <p className={cn(displayFontClass, "mt-4 max-w-[18ch] text-4xl leading-[0.92] tracking-[-0.05em] text-[color:var(--obsidian-ink)]")}>
                {demo.footer.tagline}
              </p>
            </div>

            <div className="flex flex-wrap gap-4">
              {demo.footer.links.map((link) => (
                <Link
                  className="text-sm text-[color:var(--obsidian-muted)] transition hover:text-[color:var(--obsidian-ink)]"
                  href={link.href}
                  key={link.href}
                >
                  {link.label}
                </Link>
              ))}
            </div>
          </div>
        </div>
      </footer>
      <CatalogDemoBridge backHref={demo.backHref} businessName={demo.pageMeta.businessName} quoteHref={demo.quoteHref} sector={demo.pageMeta.sector} />
    </main>
  ), { locale: demoLocale });
}
