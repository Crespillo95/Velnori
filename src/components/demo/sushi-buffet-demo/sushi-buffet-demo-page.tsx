"use client";

import Image from "next/image";
import Link from "next/link";
import { useState, type CSSProperties, type ReactNode } from "react";
import { useReducedMotion } from "framer-motion";
import {
  ArrowLeft,
  ArrowUpRight,
  CalendarDays,
  Clock3,
  MapPin,
  Mail,
  PhoneCall,
  Sparkles,
  Star,
  Users
} from "lucide-react";

import { CatalogDemoBridge } from "@/components/demo/catalog-demo-bridge";
import { Reveal, RevealCta, RevealImage, RevealText } from "@/components/motion/reveal";
import { SushiBuffetNumberedMenu } from "@/components/demo/sushi-buffet-demo/sushi-buffet-numbered-menu";
import type { SushiBuffetDemoDefinition, SushiBuffetMenuCategoryId } from "@/lib/demo/sushi-buffet-demo";
import { sushiBuffetDemo } from "@/lib/demo/sushi-buffet-demo";
import {
  getSimilarRequestHrefFromQuoteHref,
  shouldUseDocumentNavigationHref
} from "@/lib/marketing/similar-request";
import { cn } from "@/lib/utils";
import { useLocale } from "@/components/i18n/locale-provider";
import { localizeDemoNode } from "@/lib/i18n/demo-translations";

type SushiBuffetDemoPageProps = {
  demo?: SushiBuffetDemoDefinition;
};

const sushiThemeStyle: CSSProperties = {
  ["--sushi-bg" as string]: "#efe4d6",
  ["--sushi-bg-strong" as string]: "#e3d5c3",
  ["--sushi-surface" as string]: "rgba(255,250,242,0.86)",
  ["--sushi-surface-strong" as string]: "#fffaf2",
  ["--sushi-surface-soft" as string]: "rgba(246,238,227,0.94)",
  ["--sushi-border" as string]: "rgba(30,30,27,0.1)",
  ["--sushi-border-strong" as string]: "rgba(30,30,27,0.18)",
  ["--sushi-text" as string]: "#181a1b",
  ["--sushi-muted" as string]: "#62605b",
  ["--sushi-accent" as string]: "#b26138",
  ["--sushi-accent-soft" as string]: "rgba(178,97,56,0.12)",
  ["--sushi-jade" as string]: "#667260",
  ["--sushi-shadow" as string]: "0 28px 80px rgba(26,22,16,0.08)"
};

function Surface({
  children,
  className,
  dark = false
}: {
  children: ReactNode;
  className?: string;
  dark?: boolean;
}) {
  return (
    <div
      className={cn(
        "rounded-[32px] border shadow-[var(--sushi-shadow)] backdrop-blur-xl",
        dark
          ? "border-white/10 bg-[linear-gradient(180deg,rgba(17,20,22,0.92),rgba(12,14,16,0.96))] text-[#f8f1e7]"
          : "border-[var(--sushi-border)] bg-[var(--sushi-surface)]",
        className
      )}
    >
      {children}
    </div>
  );
}

function SushiLinkButton({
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
  const variantClassName =
    variant === "primary"
      ? "bg-[var(--sushi-text)] text-[var(--sushi-surface-strong)] shadow-[0_22px_60px_rgba(17,23,30,0.14)] hover:-translate-y-0.5"
      : variant === "secondary"
        ? "border border-[var(--sushi-border)] bg-white/72 text-[var(--sushi-text)] hover:-translate-y-0.5 hover:bg-white"
        : "text-[var(--sushi-muted)] hover:bg-white/70 hover:text-[var(--sushi-text)]";

  const classes = cn(
    "inline-flex min-h-12 items-center justify-center gap-2 rounded-full px-6 text-sm font-medium transition duration-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--sushi-accent)]",
    variantClassName,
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

function SushiSectionIntro({
  eyebrow,
  title,
  body,
  align = "left"
}: {
  eyebrow: string;
  title: string;
  body: string;
  align?: "left" | "center";
}) {
  return (
    <div className={cn("max-w-3xl", align === "center" ? "mx-auto text-center" : "")}>
      <Reveal>
        <div
          className={cn(
            "inline-flex items-center gap-2 rounded-full border border-[var(--sushi-border)] bg-[var(--sushi-surface-soft)] px-4 py-2 text-[11px] uppercase tracking-[0.26em] text-[var(--sushi-muted)]",
            align === "center" ? "justify-center" : ""
          )}
        >
          <span className="h-2 w-2 rounded-full bg-[var(--sushi-accent)]" />
          {eyebrow}
        </div>
      </Reveal>
      <RevealText
        as="h2"
        className={cn(
          "mt-5 text-safe font-display text-[clamp(2.6rem,4vw,4.8rem)] leading-[0.92] tracking-[-0.055em] text-[var(--sushi-text)]",
          align === "center" ? "mx-auto max-w-[13ch]" : "max-w-[13ch]"
        )}
        delay={0.04}
      >
        {title}
      </RevealText>
      <Reveal as="p" className="mt-5 text-base leading-8 text-[var(--sushi-muted)] sm:text-lg" delay={0.08}>
        {body}
      </Reveal>
    </div>
  );
}

function HeroInfoCard({
  label,
  title,
  body
}: {
  label: string;
  title: string;
  body: string;
}) {
  return (
    <Surface className="p-5 sm:p-6" dark>
      <p className="text-[10px] uppercase tracking-[0.28em] text-[#d8b08c]">{label}</p>
      <h3 className="mt-3 text-lg leading-tight text-white">{title}</h3>
      <p className="mt-3 text-sm leading-7 text-white/68">{body}</p>
    </Surface>
  );
}

function ReviewCard({
  quote,
  name,
  role
}: {
  quote: string;
  name: string;
  role: string;
}) {
  return (
    <Surface className="h-full p-6">
      <div className="flex items-center gap-1 text-[var(--sushi-accent)]">
        {Array.from({ length: 5 }).map((_, starIndex) => (
          <Star className="h-4 w-4 fill-current" key={starIndex} />
        ))}
      </div>
      <p className="mt-5 text-base leading-8 text-[var(--sushi-text)]">“{quote}”</p>
      <div className="mt-6 border-t border-[var(--sushi-border)] pt-4">
        <p className="font-semibold text-[var(--sushi-text)]">{name}</p>
        <p className="mt-1 text-sm text-[var(--sushi-muted)]">{role}</p>
      </div>
    </Surface>
  );
}

export function SushiBuffetDemoPage({ demo = sushiBuffetDemo }: SushiBuffetDemoPageProps) {
    const { locale: demoLocale } = useLocale();
const initialCategory = demo.menu.categories[0]?.id ?? "nigiri";
  const initialItem = demo.menu.items.find((item) => item.category === initialCategory) ?? demo.menu.items[0];
  const [selectedCategory, setSelectedCategory] = useState<SushiBuffetMenuCategoryId>(initialCategory);
  const [selectedItemId, setSelectedItemId] = useState(initialItem.id);
  const [isMobilePreviewOpen, setIsMobilePreviewOpen] = useState(false);
  const reduceMotion = useReducedMotion();

  const selectedCategoryItems = demo.menu.items.filter((item) => item.category === selectedCategory);
  const selectedItem = selectedCategoryItems.find((item) => item.id === selectedItemId) ?? selectedCategoryItems[0] ?? demo.menu.items[0];
  const spotlightItems = demo.hero.spotlightNumbers
    .map((number) => demo.menu.items.find((item) => item.number === number))
    .filter((item): item is NonNullable<typeof item> => Boolean(item));
  const featuredItems = demo.houseSelection.featuredIds
    .map((id) => demo.menu.items.find((item) => item.id === id))
    .filter((item): item is NonNullable<typeof item> => Boolean(item));

  const handleCategoryChange = (category: SushiBuffetMenuCategoryId) => {
    setSelectedCategory(category);
    const nextItem = demo.menu.items.find((item) => item.category === category);

    if (nextItem) {
      setSelectedItemId(nextItem.id);
    }
  };

  const handleItemSelect = (itemId: string) => {
    const item = demo.menu.items.find((entry) => entry.id === itemId);

    if (!item) {
      return;
    }

    setSelectedCategory(item.category);
    setSelectedItemId(item.id);

    if (typeof window !== "undefined" && window.innerWidth < 1024) {
      setIsMobilePreviewOpen(true);
    }
  };

  const handleJumpToMenu = (itemId: string) => {
    handleItemSelect(itemId);
    const menuSection = document.getElementById("carta");

    if (menuSection) {
      menuSection.scrollIntoView({ behavior: reduceMotion ? "auto" : "smooth", block: "start" });
    }
  };

  return localizeDemoNode( (
    <main
      className="min-h-screen overflow-x-clip bg-[var(--sushi-bg)] text-[var(--sushi-text)] [background-image:radial-gradient(circle_at_top_left,rgba(178,97,56,0.08),transparent_22%),radial-gradient(circle_at_88%_12%,rgba(102,114,96,0.1),transparent_22%),linear-gradient(180deg,var(--sushi-bg),var(--sushi-bg-strong))]"
      style={sushiThemeStyle}
    >
      <div className="pointer-events-none absolute inset-0 bg-[linear-gradient(to_right,rgba(24,26,27,0.028)_1px,transparent_1px),linear-gradient(to_bottom,rgba(24,26,27,0.022)_1px,transparent_1px)] bg-[size:120px_120px] opacity-40" />

      <header className="sticky top-0 z-40 px-4 py-4 sm:px-6 lg:px-8">
        <div className="mx-auto flex max-w-[1460px] items-center justify-between gap-3 rounded-full border border-[var(--sushi-border)] bg-[rgba(253,247,238,0.8)] px-4 py-3 shadow-[0_18px_40px_rgba(17,23,30,0.06)] backdrop-blur-xl sm:px-5">
          <div className="flex min-w-0 items-center gap-3">
            <Link
              className="inline-flex h-11 items-center gap-2 rounded-full border border-[var(--sushi-border)] bg-white/70 px-4 text-[11px] uppercase tracking-[0.22em] text-[var(--sushi-text)] transition hover:bg-white"
              href={demo.backHref}
            >
              <ArrowLeft className="h-3.5 w-3.5" />
              Volver
            </Link>
            <div className="min-w-0">
              <p className="truncate text-[11px] uppercase tracking-[0.24em] text-[var(--sushi-muted)]">Demo restaurante</p>
              <p className="truncate text-sm font-semibold text-[var(--sushi-text)]">{demo.model.name}</p>
            </div>
          </div>

          <nav className="hidden items-center gap-1 lg:flex">
            {demo.navigation.map((item) => (
              <Link
                className="rounded-full px-4 py-2 text-xs font-medium tracking-[0.04em] text-[var(--sushi-muted)] transition hover:bg-white/80 hover:text-[var(--sushi-text)]"
                href={item.href}
                key={item.href}
              >
                {item.label}
              </Link>
            ))}
          </nav>

          <div className="flex items-center gap-2">
            <SushiLinkButton
              className="hidden md:inline-flex"
              href={getSimilarRequestHrefFromQuoteHref(demo.quoteHref)}
              variant="secondary"
            >
              Contacto
            </SushiLinkButton>
            <SushiLinkButton href="#reservas">{demo.pageMeta.primaryCta}</SushiLinkButton>
          </div>
        </div>
      </header>

      <section className="relative px-4 pb-18 pt-8 sm:px-6 lg:px-8 lg:pb-24 lg:pt-10">
        <div className="mx-auto grid max-w-[1460px] gap-8 lg:grid-cols-[minmax(0,0.84fr)_minmax(0,1fr)] lg:items-end xl:gap-12">
          <div className="relative z-10">
            <Reveal>
              <div className="inline-flex items-center gap-2 rounded-full border border-[var(--sushi-border)] bg-[var(--sushi-surface-soft)] px-4 py-2 text-[11px] uppercase tracking-[0.24em] text-[var(--sushi-muted)]">
                <Sparkles className="h-3.5 w-3.5 text-[var(--sushi-accent)]" />
                {demo.hero.eyebrow}
              </div>
            </Reveal>

            <RevealText
              as="h1"
              className="mt-6 max-w-[11ch] text-safe font-display text-[clamp(3.7rem,8vw,7.1rem)] leading-[0.84] tracking-[-0.07em] text-[var(--sushi-text)]"
              delay={0.04}
            >
              {demo.hero.title}
            </RevealText>

            <Reveal as="p" className="mt-6 max-w-2xl text-xl leading-8 text-[var(--sushi-text)] sm:text-2xl" delay={0.08}>
              {demo.hero.statement}
            </Reveal>

            <Reveal as="p" className="mt-5 max-w-2xl text-base leading-8 text-[var(--sushi-muted)] sm:text-lg" delay={0.12}>
              {demo.hero.description}
            </Reveal>

            <Reveal className="mt-6 flex flex-wrap gap-2" delay={0.16}>
              {demo.hero.badges.map((badge) => (
                <span
                  className="rounded-full border border-[var(--sushi-border)] bg-white/76 px-4 py-2 text-[11px] uppercase tracking-[0.22em] text-[var(--sushi-muted)]"
                  key={badge}
                >
                  {badge}
                </span>
              ))}
            </Reveal>

            <Reveal className="mt-8 flex flex-wrap gap-3" delay={0.2}>
              <SushiLinkButton href="#carta">
                Ver menu
                <ArrowUpRight className="h-4 w-4" />
              </SushiLinkButton>
              <SushiLinkButton href="#reservas" variant="secondary">
                Reservar mesa
              </SushiLinkButton>
            </Reveal>

            <Reveal className="mt-10 grid gap-3 sm:grid-cols-3" delay={0.24}>
              {demo.hero.stats.map((stat) => (
                <div
                  className="rounded-[26px] border border-[var(--sushi-border)] bg-[var(--sushi-surface)] p-4 shadow-[var(--sushi-shadow)]"
                  key={stat.label}
                >
                  <p className="text-[11px] uppercase tracking-[0.22em] text-[var(--sushi-muted)]">{stat.label}</p>
                  <p className="mt-3 text-2xl font-semibold tracking-[-0.03em] text-[var(--sushi-text)]">{stat.value}</p>
                </div>
              ))}
            </Reveal>
          </div>

          <RevealImage className="relative" delay={0.08}>
            <Surface className="overflow-hidden p-3" dark>
              <div className="grid gap-4 lg:grid-cols-[1.08fr_0.58fr]">
                <div className="relative aspect-[0.96/1.02] overflow-hidden rounded-[28px]">
                  <Image
                    alt={`Hero de ${demo.pageMeta.businessName}`}
                    className="object-cover"
                    fill
                    sizes="(min-width: 1024px) 44vw, 100vw"
                    src={demo.pageMeta.heroImage}
                  />
                  <div className="absolute inset-0 bg-[linear-gradient(180deg,rgba(10,13,14,0.08),rgba(10,13,14,0.12)_28%,rgba(10,13,14,0.72)_100%)]" />
                  <div className="absolute inset-x-5 bottom-5 rounded-[24px] border border-white/18 bg-[rgba(17,20,22,0.72)] p-5 shadow-[0_10px_28px_rgba(0,0,0,0.22)] backdrop-blur-xl">
                    <p className="text-[11px] uppercase tracking-[0.22em] text-white">Selección rápida</p>
                    <p className="mt-3 text-sm leading-7 text-white">
                      Toca una pieza destacada y salta directamente a la carta interactiva sin perder el hilo visual de la demo.
                    </p>
                    <div className="mt-4 grid gap-2">
                      {spotlightItems.map((item) => (
                        <button
                          className="flex items-center gap-3 rounded-full border border-white/14 bg-white/10 px-4 py-3 text-left text-sm text-white transition hover:bg-white/16"
                          key={item.id}
                          onClick={() => handleJumpToMenu(item.id)}
                          type="button"
                        >
                          <span className="inline-flex h-10 w-10 items-center justify-center rounded-full bg-white text-[13px] font-semibold tracking-[0.18em] text-[#181a1b]">
                            {item.number}
                          </span>
                          <span className="min-w-0 flex-1">
                            <span className="block font-semibold">{item.name}</span>
                            <span className="block truncate text-xs text-white">{item.portionNote}</span>
                          </span>
                        </button>
                      ))}
                    </div>
                  </div>
                </div>

                <div className="grid gap-4">
                  <HeroInfoCard label="Posicionamiento" title="Un buffet que parece mas actual y mejor resuelto." body="La demo ya no depende solo del menu. Vende sala, orden de pedido y reserva en una misma lectura." />
                  <HeroInfoCard label="Sistema" title="Numerado, visual y facil de recomendar." body="La carta sigue siendo el motor principal, pero ahora trabaja dentro de una capa hospitality mas cuidada." />
                </div>
              </div>
            </Surface>
          </RevealImage>
        </div>
      </section>

      <section className="px-4 py-8 sm:px-6 lg:px-8" id="concepto">
        <div className="mx-auto max-w-[1460px] rounded-[36px] border border-[var(--sushi-border)] bg-[var(--sushi-surface)] px-5 py-8 shadow-[var(--sushi-shadow)] sm:px-8 lg:px-10 lg:py-10">
          <SushiSectionIntro
            body="Tres pasos muy claros para sostener la promesa de la demo: pedir sin friccion, ver el producto con claridad y sentir que la experiencia esta mas cuidada que en un buffet generico."
            eyebrow="Concepto"
            title="Una logica de pedido util, envuelta en una direccion mas premium."
          />
          <div className="mt-10 grid gap-4 lg:grid-cols-3">
            {demo.orderingSteps.map((step, index) => (
              <Reveal className="h-full" delay={index * 0.06} key={step.step}>
                <article className="flex h-full flex-col rounded-[28px] border border-[var(--sushi-border)] bg-[var(--sushi-surface-soft)] p-6">
                  <div className="inline-flex h-12 w-12 items-center justify-center rounded-[18px] bg-[var(--sushi-text)] text-sm font-semibold tracking-[0.18em] text-[var(--sushi-surface-strong)]">
                    {step.step}
                  </div>
                  <h3 className="mt-5 text-2xl font-semibold tracking-[-0.03em] text-[var(--sushi-text)]">{step.title}</h3>
                  <p className="mt-4 text-sm leading-7 text-[var(--sushi-muted)]">{step.body}</p>
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="px-4 py-10 sm:px-6 lg:px-8 lg:py-14" id="carta">
        <div className="mx-auto max-w-[1460px] space-y-8">
          <div className="grid gap-6 lg:grid-cols-[minmax(0,1fr)_340px] lg:items-end">
            <SushiSectionIntro body={demo.menu.body} eyebrow="Carta principal" title={demo.menu.heading} />
            <Reveal>
              <Surface className="p-5 sm:p-6">
                <p className="text-[11px] uppercase tracking-[0.22em] text-[var(--sushi-muted)]">Por qué vende</p>
                <p className="mt-3 text-sm leading-7 text-[var(--sushi-muted)]">
                  La carta resuelve el principal dolor de este tipo de negocios: demasiadas opciones y poca claridad. Aqui la variedad no rompe la lectura.
                </p>
              </Surface>
            </Reveal>
          </div>

          <SushiBuffetNumberedMenu
            demo={demo}
            isMobilePreviewOpen={isMobilePreviewOpen}
            onCategoryChange={handleCategoryChange}
            onClosePreview={() => setIsMobilePreviewOpen(false)}
            onItemSelect={(item) => handleItemSelect(item.id)}
            selectedCategory={selectedCategory}
            selectedItem={selectedItem}
            selectedItemId={selectedItem.id}
          />
        </div>
      </section>

      <section className="px-4 py-10 sm:px-6 lg:px-8" id="seleccion">
        <div className="mx-auto max-w-[1460px]">
          <SushiSectionIntro
            align="center"
            body={demo.houseSelection.body}
            eyebrow="Favoritos"
            title={demo.houseSelection.heading}
          />
          <div className="mt-10 grid gap-5 lg:grid-cols-4">
            {featuredItems.map((item, index) => (
              <Reveal className="h-full" delay={index * 0.06} key={item.id}>
                <article className="flex h-full flex-col overflow-hidden rounded-[30px] border border-[var(--sushi-border)] bg-[var(--sushi-surface)] shadow-[var(--sushi-shadow)]">
                  <div className="relative aspect-[1.08/1]">
                    <Image
                      alt={item.name}
                      className="object-cover"
                      fill
                      sizes="(min-width: 1024px) 24vw, 100vw"
                      src={item.image}
                    />
                    <div className="absolute inset-0 bg-[linear-gradient(180deg,rgba(9,14,18,0.06),rgba(9,14,18,0.46)_100%)]" />
                    <div className="absolute left-4 top-4 inline-flex h-12 w-12 items-center justify-center rounded-[18px] bg-white text-sm font-semibold tracking-[0.18em] text-[var(--sushi-text)]">
                      {item.number}
                    </div>
                  </div>
                  <div className="flex flex-1 flex-col p-5">
                    <div className="flex items-center gap-2 text-[11px] uppercase tracking-[0.22em] text-[var(--sushi-accent)]">
                      <Star className="h-3.5 w-3.5 fill-current" />
                      Primera ronda
                    </div>
                    <h3 className="mt-3 text-safe text-2xl font-semibold tracking-[-0.04em] text-[var(--sushi-text)]">{item.name}</h3>
                    <p className="mt-3 text-sm leading-7 text-[var(--sushi-muted)]">{item.description}</p>
                    <div className="mt-4 flex flex-wrap gap-2">
                      {item.tags.slice(0, 3).map((tag) => (
                        <span
                          className="rounded-full border border-[var(--sushi-border)] bg-[var(--sushi-surface-soft)] px-3 py-1.5 text-[11px] uppercase tracking-[0.2em] text-[var(--sushi-muted)]"
                          key={tag}
                        >
                          {tag}
                        </span>
                      ))}
                    </div>
                    <button
                      className="mt-6 inline-flex items-center gap-2 text-sm font-semibold text-[var(--sushi-text)] transition hover:text-[var(--sushi-accent)]"
                      onClick={() => handleJumpToMenu(item.id)}
                      type="button"
                    >
                      Ver en la carta
                      <ArrowUpRight className="h-4 w-4" />
                    </button>
                  </div>
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="px-4 py-10 sm:px-6 lg:px-8 lg:py-14" id="atmosfera">
        <div className="mx-auto grid max-w-[1460px] gap-8 lg:grid-cols-[minmax(0,0.82fr)_minmax(0,1fr)] lg:items-center">
          <RevealImage>
            <Surface className="overflow-hidden p-3" dark>
              <div className="relative aspect-[0.98/1] overflow-hidden rounded-[28px]">
                <Image
                  alt={demo.story.heading}
                  className="object-cover"
                  fill
                  sizes="(min-width: 1024px) 42vw, 100vw"
                  src={demo.story.image}
                />
                <div className="absolute inset-0 bg-[linear-gradient(180deg,rgba(10,15,18,0.08),rgba(10,15,18,0.5)_100%)]" />
              </div>
            </Surface>
          </RevealImage>

          <div>
            <SushiSectionIntro body={demo.story.body} eyebrow="Hospitality" title={demo.story.heading} />
            <div className="mt-8 space-y-3">
              {demo.story.highlights.map((highlight, index) => (
                <Reveal className="rounded-[24px] border border-[var(--sushi-border)] bg-[var(--sushi-surface)] p-5 shadow-[var(--sushi-shadow)]" delay={index * 0.05} key={highlight}>
                  <div className="flex items-start gap-3">
                    <span className="mt-1 inline-flex h-8 w-8 items-center justify-center rounded-full bg-[var(--sushi-accent-soft)] text-[var(--sushi-accent)]">
                      <Sparkles className="h-4 w-4" />
                    </span>
                    <p className="text-sm leading-7 text-[var(--sushi-muted)]">{highlight}</p>
                  </div>
                </Reveal>
              ))}
            </div>
            <div className="mt-8 grid gap-3 sm:grid-cols-3">
              {demo.story.metrics.map((metric, index) => (
                <Reveal className="rounded-[24px] border border-[var(--sushi-border)] bg-[var(--sushi-surface-soft)] p-4" delay={index * 0.05} key={metric.label}>
                  <p className="text-[11px] uppercase tracking-[0.22em] text-[var(--sushi-muted)]">{metric.label}</p>
                  <p className="mt-3 text-2xl font-semibold tracking-[-0.03em] text-[var(--sushi-text)]">{metric.value}</p>
                </Reveal>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="px-4 py-10 sm:px-6 lg:px-8" aria-label="Galería y ambiente">
        <div className="mx-auto max-w-[1460px]">
          <SushiSectionIntro body={demo.gallery.body} eyebrow="Galería" title={demo.gallery.heading} />
          <div className="mt-10 grid gap-5 lg:grid-cols-12">
            {demo.gallery.items.map((item, index) => (
              <Reveal
                className={cn(
                  "overflow-hidden rounded-[30px] border border-[var(--sushi-border)] bg-[var(--sushi-surface)] shadow-[var(--sushi-shadow)]",
                  item.span
                )}
                delay={index * 0.05}
                key={item.title}
              >
                <div className="relative aspect-[1.26/1]">
                  <Image alt={item.title} className="object-cover" fill sizes="(min-width: 1024px) 40vw, 100vw" src={item.image} />
                  <div className="absolute inset-0 bg-[linear-gradient(180deg,rgba(10,14,18,0.08),rgba(10,14,18,0.48)_100%)]" />
                  <div className="absolute inset-x-4 bottom-4 rounded-[24px] border border-white/18 bg-[rgba(14,19,24,0.74)] p-4 shadow-[0_10px_28px_rgba(0,0,0,0.22)] backdrop-blur-xl">
                    <p className="text-lg font-semibold tracking-[-0.03em] text-white">{item.title}</p>
                    <p className="mt-2 text-sm leading-6 text-white">{item.caption}</p>
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="px-4 py-10 sm:px-6 lg:px-8 lg:py-14">
        <div className="mx-auto max-w-[1460px]">
          <SushiSectionIntro align="center" body={demo.reviews.body} eyebrow="Reviews" title={demo.reviews.heading} />
          <div className="mt-10 grid gap-5 lg:grid-cols-3">
            {demo.reviews.items.map((review, index) => (
              <Reveal className="h-full" delay={index * 0.05} key={review.name}>
                <ReviewCard name={review.name} quote={review.quote} role={review.role} />
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="px-4 py-10 sm:px-6 lg:px-8" id="reservas">
        <div className="mx-auto max-w-[1460px]">
          <RevealCta>
            <div className="grid gap-6 rounded-[36px] border border-[var(--sushi-border)] bg-[var(--sushi-surface)] p-6 shadow-[var(--sushi-shadow)] lg:grid-cols-[minmax(0,0.95fr)_minmax(340px,0.75fr)] lg:p-8">
              <div>
                <div className="inline-flex items-center gap-2 rounded-full border border-[var(--sushi-border)] bg-[var(--sushi-surface-soft)] px-4 py-2 text-[11px] uppercase tracking-[0.24em] text-[var(--sushi-muted)]">
                  <CalendarDays className="h-3.5 w-3.5 text-[var(--sushi-accent)]" />
                  Reserva / CTA
                </div>
                <h2 className="mt-6 max-w-[12ch] text-safe font-display text-[clamp(2.6rem,4vw,4.5rem)] leading-[0.92] tracking-[-0.055em] text-[var(--sushi-text)]">
                  {demo.booking.heading}
                </h2>
                <p className="mt-5 max-w-2xl text-base leading-8 text-[var(--sushi-muted)]">{demo.booking.body}</p>
                <div className="mt-6 flex flex-wrap gap-2">
                  {demo.booking.chips.map((chip) => (
                    <span
                      className="rounded-full border border-[var(--sushi-border)] bg-[var(--sushi-surface-soft)] px-4 py-2 text-[11px] uppercase tracking-[0.2em] text-[var(--sushi-muted)]"
                      key={chip}
                    >
                      {chip}
                    </span>
                  ))}
                </div>
                <div className="mt-8 flex flex-wrap gap-3">
                  <SushiLinkButton href="#contacto">Reservar ahora</SushiLinkButton>
                  <SushiLinkButton href={getSimilarRequestHrefFromQuoteHref(demo.quoteHref)} variant="secondary">
                    Contacto
                  </SushiLinkButton>
                </div>
              </div>

              <Surface className="p-5">
                <div className="flex items-center justify-between gap-3">
                  <div>
                    <p className="text-[11px] uppercase tracking-[0.24em] text-[var(--sushi-muted)]">Preview de reserva</p>
                    <p className="mt-2 text-xl font-semibold tracking-[-0.03em] text-[var(--sushi-text)]">Mesa buffet</p>
                  </div>
                  <div className="rounded-full bg-[var(--sushi-accent-soft)] px-3 py-1.5 text-[11px] uppercase tracking-[0.22em] text-[var(--sushi-accent)]">
                    Ready for backend
                  </div>
                </div>
                <div className="mt-5 grid gap-3">
                  {demo.booking.fields.map((field) => (
                    <div className="rounded-[22px] border border-[var(--sushi-border)] bg-white px-4 py-4" key={field.label}>
                      <p className="text-[11px] uppercase tracking-[0.22em] text-[var(--sushi-muted)]">{field.label}</p>
                      <p className="mt-2 text-base font-semibold text-[var(--sushi-text)]">{field.value}</p>
                    </div>
                  ))}
                </div>
                <div className="mt-5 flex items-center justify-between gap-3 rounded-[22px] border border-[var(--sushi-border)] bg-white px-4 py-4">
                  <div className="flex items-center gap-3">
                    <Users className="h-5 w-5 text-[var(--sushi-accent)]" />
                    <div>
                      <p className="text-sm font-semibold text-[var(--sushi-text)]">Confirmación instantánea</p>
                      <p className="text-sm text-[var(--sushi-muted)]">Lista para integrarse con calendario o reservas.</p>
                    </div>
                  </div>
                </div>
              </Surface>
            </div>
          </RevealCta>
        </div>
      </section>

      <section className="px-4 py-10 sm:px-6 lg:px-8 lg:py-14" id="contacto">
        <div className="mx-auto max-w-[1460px]">
          <SushiSectionIntro body={demo.contact.body} eyebrow="Contacto" title={demo.contact.heading} />
          <div className="mt-10 grid gap-6 lg:grid-cols-[minmax(0,0.82fr)_minmax(0,1fr)]">
            <Reveal>
              <Surface className="p-6">
                <div className="grid gap-4">
                  <div className="rounded-[24px] border border-[var(--sushi-border)] bg-[var(--sushi-surface-soft)] p-5">
                    <div className="flex items-start gap-3">
                      <MapPin className="mt-1 h-5 w-5 text-[var(--sushi-accent)]" />
                      <div>
                        <p className="text-[11px] uppercase tracking-[0.22em] text-[var(--sushi-muted)]">Dirección</p>
                        <p className="mt-3 text-base leading-7 text-[var(--sushi-text)]">{demo.contact.address}</p>
                      </div>
                    </div>
                  </div>
                  <div className="grid gap-4 sm:grid-cols-2">
                    <div className="rounded-[24px] border border-[var(--sushi-border)] bg-[var(--sushi-surface-soft)] p-5">
                      <div className="flex items-start gap-3">
                        <PhoneCall className="mt-1 h-5 w-5 text-[var(--sushi-accent)]" />
                        <div>
                          <p className="text-[11px] uppercase tracking-[0.22em] text-[var(--sushi-muted)]">Teléfono</p>
                          <p className="mt-3 text-base font-semibold text-[var(--sushi-text)]">{demo.contact.phone}</p>
                        </div>
                      </div>
                    </div>
                    <div className="rounded-[24px] border border-[var(--sushi-border)] bg-[var(--sushi-surface-soft)] p-5">
                      <div className="flex items-start gap-3">
                        <Mail className="mt-1 h-5 w-5 text-[var(--sushi-accent)]" />
                        <div className="min-w-0">
                          <p className="text-[11px] uppercase tracking-[0.22em] text-[var(--sushi-muted)]">Email</p>
                          <p className="mt-3 break-words text-base font-semibold text-[var(--sushi-text)]">{demo.contact.email}</p>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </Surface>
            </Reveal>

            <Reveal>
              <Surface className="p-6" dark>
                <div className="grid gap-5">
                  <div className="rounded-[24px] border border-white/10 bg-white/6 p-5">
                    <div className="flex items-start gap-3">
                      <Clock3 className="mt-1 h-5 w-5 text-[#d8b08c]" />
                      <div>
                        <p className="text-[11px] uppercase tracking-[0.22em] text-white/56">Horario</p>
                        <div className="mt-4 space-y-3">
                          {demo.contact.hours.map((slot) => (
                            <div className="flex items-start justify-between gap-4 text-sm text-white/78" key={slot.day}>
                              <span>{slot.day}</span>
                              <span className="text-right">{slot.value}</span>
                            </div>
                          ))}
                        </div>
                      </div>
                    </div>
                  </div>

                  <div className="rounded-[24px] border border-white/10 bg-white/6 p-5">
                    <p className="text-[11px] uppercase tracking-[0.22em] text-white/56">Canales</p>
                    <div className="mt-4 flex flex-wrap gap-2">
                      {demo.contact.socialLinks.map((social) => (
                        <Link
                          className="rounded-full border border-white/10 bg-white/8 px-4 py-2 text-sm text-white/78 transition hover:bg-white/14 hover:text-white"
                          href={social.href}
                          key={social.label}
                        >
                          {social.label}
                        </Link>
                      ))}
                    </div>
                    <div className="mt-5 rounded-[20px] border border-white/10 bg-white/6 px-4 py-4 text-sm text-white/72">
                      {demo.contact.mapLabel}
                    </div>
                  </div>
                </div>
              </Surface>
            </Reveal>
          </div>
        </div>
      </section>
      <CatalogDemoBridge backHref={demo.backHref} businessName={demo.pageMeta.businessName} quoteHref={demo.quoteHref} sector={demo.pageMeta.sector} />
    </main>
  ), { locale: demoLocale });
}
