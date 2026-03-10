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

import { Reveal, RevealCta, RevealImage, RevealText } from "@/components/motion/reveal";
import { SushiBuffetNumberedMenu } from "@/components/demo/sushi-buffet-demo/sushi-buffet-numbered-menu";
import type { SushiBuffetDemoDefinition, SushiBuffetMenuCategoryId } from "@/lib/demo/sushi-buffet-demo";
import { sushiBuffetDemo } from "@/lib/demo/sushi-buffet-demo";
import { cn } from "@/lib/utils";

type SushiBuffetDemoPageProps = {
  demo?: SushiBuffetDemoDefinition;
};

const sushiThemeStyle: CSSProperties = {
  ["--sushi-bg" as string]: "#f4eee6",
  ["--sushi-bg-strong" as string]: "#ede5dc",
  ["--sushi-surface" as string]: "rgba(255,255,255,0.84)",
  ["--sushi-surface-strong" as string]: "#fffdf8",
  ["--sushi-surface-soft" as string]: "rgba(247,242,236,0.94)",
  ["--sushi-border" as string]: "rgba(18,31,42,0.1)",
  ["--sushi-border-strong" as string]: "rgba(18,31,42,0.18)",
  ["--sushi-text" as string]: "#19222b",
  ["--sushi-muted" as string]: "#5f6b76",
  ["--sushi-accent" as string]: "#b24e43",
  ["--sushi-accent-soft" as string]: "rgba(178,78,67,0.12)",
  ["--sushi-jade" as string]: "#627d72",
  ["--sushi-shadow" as string]: "0 28px 80px rgba(18,22,26,0.08)"
};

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

  return (
    <Link
      className={cn(
        "inline-flex min-h-12 items-center justify-center gap-2 rounded-full px-6 text-sm font-medium transition duration-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--sushi-accent)]",
        variantClassName,
        className
      )}
      href={href}
    >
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
        <div className={cn("inline-flex items-center gap-2 rounded-full border border-[var(--sushi-border)] bg-[var(--sushi-surface-soft)] px-4 py-2 text-[11px] uppercase tracking-[0.26em] text-[var(--sushi-muted)]", align === "center" ? "justify-center" : "")}>
          <span className="h-2 w-2 rounded-full bg-[var(--sushi-accent)]" />
          {eyebrow}
        </div>
      </Reveal>
      <RevealText
        as="h2"
        className={cn(
          "mt-5 text-safe font-display text-[clamp(2.5rem,4vw,4.6rem)] leading-[0.92] tracking-[-0.055em] text-[var(--sushi-text)]",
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

export function SushiBuffetDemoPage({ demo = sushiBuffetDemo }: SushiBuffetDemoPageProps) {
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

  return (
    <main
      className="min-h-screen overflow-x-clip bg-[var(--sushi-bg)] text-[var(--sushi-text)] [background-image:radial-gradient(circle_at_top_left,rgba(178,78,67,0.08),transparent_24%),radial-gradient(circle_at_88%_16%,rgba(98,125,114,0.1),transparent_20%),linear-gradient(180deg,var(--sushi-bg),var(--sushi-bg-strong))]"
      style={sushiThemeStyle}
    >
      <div className="pointer-events-none absolute inset-0 bg-[linear-gradient(to_right,rgba(25,34,43,0.028)_1px,transparent_1px),linear-gradient(to_bottom,rgba(25,34,43,0.024)_1px,transparent_1px)] bg-[size:120px_120px] opacity-50" />

      <header className="sticky top-0 z-40 px-4 py-4 sm:px-6 lg:px-8">
        <div className="mx-auto flex max-w-[1380px] items-center justify-between gap-3 rounded-full border border-[var(--sushi-border)] bg-[rgba(250,247,242,0.82)] px-4 py-3 shadow-[0_18px_40px_rgba(17,23,30,0.06)] backdrop-blur-xl sm:px-5">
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
            <SushiLinkButton className="hidden md:inline-flex" href={demo.quoteHref} variant="secondary">
              Solicitar demo
            </SushiLinkButton>
            <SushiLinkButton href="#reservas">Reservar mesa</SushiLinkButton>
          </div>
        </div>
      </header>

      <section className="relative px-4 pb-20 pt-8 sm:px-6 lg:px-8 lg:pb-24 lg:pt-10">
        <div className="mx-auto grid max-w-[1380px] gap-10 lg:grid-cols-[minmax(0,0.9fr)_minmax(0,0.92fr)] lg:items-center xl:gap-14">
          <div className="relative z-10">
            <Reveal>
              <div className="inline-flex items-center gap-2 rounded-full border border-[var(--sushi-border)] bg-[var(--sushi-surface-soft)] px-4 py-2 text-[11px] uppercase tracking-[0.24em] text-[var(--sushi-muted)]">
                <Sparkles className="h-3.5 w-3.5 text-[var(--sushi-accent)]" />
                {demo.hero.eyebrow}
              </div>
            </Reveal>

            <RevealText
              as="h1"
              className="mt-6 max-w-[11ch] text-safe font-display text-[clamp(3.6rem,8vw,7rem)] leading-[0.84] tracking-[-0.07em] text-[var(--sushi-text)]"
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
                Ver menú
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
            <div className="relative overflow-hidden rounded-[34px] border border-[var(--sushi-border)] bg-[var(--sushi-surface)] p-3 shadow-[var(--sushi-shadow)]">
              <div className="relative aspect-[1.03/1] overflow-hidden rounded-[28px]">
                <Image
                  alt={`Hero placeholder de ${demo.pageMeta.businessName}`}
                  className="object-cover"
                  fill
                  sizes="(min-width: 1024px) 44vw, 100vw"
                  src={demo.pageMeta.heroImage}
                />
                <div className="absolute inset-0 bg-[linear-gradient(180deg,rgba(9,14,18,0.04),rgba(9,14,18,0.12)_40%,rgba(9,14,18,0.44)_100%)]" />
              </div>

              <div className="absolute inset-x-7 bottom-7">
                <div className="grid gap-4 rounded-[26px] border border-white/14 bg-[rgba(15,22,28,0.58)] p-5 backdrop-blur-xl sm:grid-cols-[minmax(0,1fr)_auto] sm:items-end">
                  <div>
                    <p className="text-[11px] uppercase tracking-[0.24em] text-white/70">Selección rápida</p>
                    <p className="mt-3 max-w-lg text-sm leading-7 text-white/82">
                      Toca un número destacado y salta directamente a la pieza dentro de la carta interactiva.
                    </p>
                  </div>
                  <div className="grid gap-2">
                    {spotlightItems.map((item) => (
                      <button
                        className="flex items-center gap-3 rounded-full border border-white/14 bg-white/10 px-4 py-3 text-left text-sm text-white transition hover:bg-white/16"
                        key={item.id}
                        onClick={() => handleJumpToMenu(item.id)}
                        type="button"
                      >
                        <span className="inline-flex h-10 w-10 items-center justify-center rounded-full bg-white text-[13px] font-semibold tracking-[0.18em] text-[var(--sushi-text)]">
                          {item.number}
                        </span>
                        <span className="min-w-0 flex-1">
                          <span className="block font-semibold">{item.name}</span>
                          <span className="block truncate text-xs text-white/68">{item.portionNote}</span>
                        </span>
                      </button>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </RevealImage>
        </div>
      </section>

      <section className="px-4 py-8 sm:px-6 lg:px-8" id="como-funciona">
        <div className="mx-auto max-w-[1380px] rounded-[36px] border border-[var(--sushi-border)] bg-[var(--sushi-surface)] px-5 py-8 shadow-[var(--sushi-shadow)] sm:px-8 lg:px-10 lg:py-10">
          <SushiSectionIntro
            body="Tres pasos muy claros para que el sistema buffet se entienda rápido, tanto para primera visita como para mesas grandes."
            eyebrow="Cómo funciona"
            title="Buffet fácil de escanear, pedir y disfrutar."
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
        <div className="mx-auto max-w-[1380px] space-y-8">
          <SushiSectionIntro
            body={demo.menu.body}
            eyebrow="Carta principal"
            title={demo.menu.heading}
          />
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
        <div className="mx-auto max-w-[1380px]">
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
                  <div className="relative aspect-[1.1/1]">
                    <Image
                      alt={`Foto placeholder de ${item.name}`}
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
                      House selection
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

      <section className="px-4 py-10 sm:px-6 lg:px-8 lg:py-14">
        <div className="mx-auto grid max-w-[1380px] gap-8 lg:grid-cols-[minmax(0,0.86fr)_minmax(0,1fr)] lg:items-center">
          <RevealImage>
            <div className="overflow-hidden rounded-[34px] border border-[var(--sushi-border)] bg-[var(--sushi-surface)] p-3 shadow-[var(--sushi-shadow)]">
              <div className="relative aspect-[0.98/1] overflow-hidden rounded-[28px]">
                <Image
                  alt={`Foto editorial placeholder de ${demo.pageMeta.businessName}`}
                  className="object-cover"
                  fill
                  sizes="(min-width: 1024px) 42vw, 100vw"
                  src={demo.story.image}
                />
                <div className="absolute inset-0 bg-[linear-gradient(180deg,rgba(10,15,18,0.08),rgba(10,15,18,0.38)_100%)]" />
              </div>
            </div>
          </RevealImage>

          <div>
            <SushiSectionIntro
              body={demo.story.body}
              eyebrow="Experiencia buffet"
              title={demo.story.heading}
            />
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
        <div className="mx-auto max-w-[1380px]">
          <SushiSectionIntro
            body={demo.gallery.body}
            eyebrow="Galería"
            title={demo.gallery.heading}
          />
          <div className="mt-10 grid gap-5 lg:grid-cols-12">
            {demo.gallery.items.map((item, index) => (
              <Reveal className={cn("overflow-hidden rounded-[30px] border border-[var(--sushi-border)] bg-[var(--sushi-surface)] shadow-[var(--sushi-shadow)]", item.span)} delay={index * 0.05} key={item.title}>
                <div className="relative aspect-[1.26/1]">
                  <Image
                    alt={`Foto placeholder de ${item.title}`}
                    className="object-cover"
                    fill
                    sizes="(min-width: 1024px) 40vw, 100vw"
                    src={item.image}
                  />
                  <div className="absolute inset-0 bg-[linear-gradient(180deg,rgba(10,14,18,0.06),rgba(10,14,18,0.42)_100%)]" />
                  <div className="absolute inset-x-4 bottom-4 rounded-[24px] border border-white/14 bg-[rgba(14,19,24,0.54)] p-4 backdrop-blur-md">
                    <p className="text-lg font-semibold tracking-[-0.03em] text-white">{item.title}</p>
                    <p className="mt-2 text-sm leading-6 text-white/74">{item.caption}</p>
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="px-4 py-10 sm:px-6 lg:px-8 lg:py-14">
        <div className="mx-auto max-w-[1380px]">
          <SushiSectionIntro
            align="center"
            body={demo.reviews.body}
            eyebrow="Reviews"
            title={demo.reviews.heading}
          />
          <div className="mt-10 grid gap-5 lg:grid-cols-3">
            {demo.reviews.items.map((review, index) => (
              <Reveal className="h-full" delay={index * 0.05} key={review.name}>
                <article className="flex h-full flex-col rounded-[30px] border border-[var(--sushi-border)] bg-[var(--sushi-surface)] p-6 shadow-[var(--sushi-shadow)]">
                  <div className="flex items-center gap-1 text-[var(--sushi-accent)]">
                    {Array.from({ length: 5 }).map((_, starIndex) => (
                      <Star className="h-4 w-4 fill-current" key={starIndex} />
                    ))}
                  </div>
                  <p className="mt-5 text-base leading-8 text-[var(--sushi-text)]">“{review.quote}”</p>
                  <div className="mt-6 border-t border-[var(--sushi-border)] pt-4">
                    <p className="font-semibold text-[var(--sushi-text)]">{review.name}</p>
                    <p className="mt-1 text-sm text-[var(--sushi-muted)]">{review.role}</p>
                  </div>
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="px-4 py-10 sm:px-6 lg:px-8" id="reservas">
        <div className="mx-auto max-w-[1380px]">
          <RevealCta>
            <div className="grid gap-6 rounded-[36px] border border-[var(--sushi-border)] bg-[var(--sushi-surface)] p-6 shadow-[var(--sushi-shadow)] lg:grid-cols-[minmax(0,0.95fr)_minmax(340px,0.75fr)] lg:p-8">
              <div>
                <div className="inline-flex items-center gap-2 rounded-full border border-[var(--sushi-border)] bg-[var(--sushi-surface-soft)] px-4 py-2 text-[11px] uppercase tracking-[0.24em] text-[var(--sushi-muted)]">
                  <CalendarDays className="h-3.5 w-3.5 text-[var(--sushi-accent)]" />
                  Reserva / CTA
                </div>
                <h2 className="mt-6 max-w-[12ch] text-safe font-display text-[clamp(2.5rem,4vw,4.3rem)] leading-[0.92] tracking-[-0.055em] text-[var(--sushi-text)]">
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
                  <SushiLinkButton href={demo.quoteHref} variant="secondary">
                    Solicitar este demo
                  </SushiLinkButton>
                </div>
              </div>

              <div className="rounded-[30px] border border-[var(--sushi-border)] bg-[var(--sushi-surface-soft)] p-5">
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
              </div>
            </div>
          </RevealCta>
        </div>
      </section>

      <section className="px-4 py-10 sm:px-6 lg:px-8 lg:py-14" id="contacto">
        <div className="mx-auto max-w-[1380px]">
          <SushiSectionIntro
            body={demo.contact.body}
            eyebrow="Contacto"
            title={demo.contact.heading}
          />
          <div className="mt-10 grid gap-6 lg:grid-cols-[minmax(0,0.82fr)_minmax(0,1fr)]">
            <Reveal className="rounded-[32px] border border-[var(--sushi-border)] bg-[var(--sushi-surface)] p-6 shadow-[var(--sushi-shadow)]">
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

                <div className="rounded-[24px] border border-[var(--sushi-border)] bg-[var(--sushi-surface-soft)] p-5">
                  <div className="flex items-center gap-3">
                    <Clock3 className="h-5 w-5 text-[var(--sushi-accent)]" />
                    <p className="text-[11px] uppercase tracking-[0.22em] text-[var(--sushi-muted)]">Horario</p>
                  </div>
                  <div className="mt-4 grid gap-3">
                    {demo.contact.hours.map((item) => (
                      <div className="flex items-center justify-between gap-4 rounded-[18px] border border-[var(--sushi-border)] bg-white px-4 py-3" key={item.day}>
                        <p className="text-sm font-medium text-[var(--sushi-text)]">{item.day}</p>
                        <p className="text-sm text-[var(--sushi-muted)]">{item.value}</p>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="flex flex-wrap gap-2">
                  {demo.contact.socialLinks.map((link) => (
                    <Link
                      className="rounded-full border border-[var(--sushi-border)] bg-white/78 px-4 py-2 text-[11px] uppercase tracking-[0.22em] text-[var(--sushi-muted)] transition hover:text-[var(--sushi-text)]"
                      href={link.href}
                      key={link.label}
                    >
                      {link.label}
                    </Link>
                  ))}
                </div>
              </div>
            </Reveal>

            <RevealImage className="rounded-[32px] border border-[var(--sushi-border)] bg-[var(--sushi-surface)] p-4 shadow-[var(--sushi-shadow)]">
              <div className="relative flex h-full min-h-[420px] flex-col overflow-hidden rounded-[28px] border border-[var(--sushi-border)] bg-[linear-gradient(180deg,rgba(98,125,114,0.08),rgba(25,34,43,0.08))] p-6">
                <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_top_right,rgba(178,78,67,0.18),transparent_24%),radial-gradient(circle_at_20%_75%,rgba(98,125,114,0.2),transparent_24%)]" />
                <div className="relative z-10 max-w-md">
                  <p className="text-[11px] uppercase tracking-[0.24em] text-[var(--sushi-muted)]">{demo.contact.mapLabel}</p>
                  <h3 className="mt-4 text-safe font-display text-[clamp(2.2rem,3vw,3.2rem)] leading-[0.94] tracking-[-0.05em] text-[var(--sushi-text)]">
                    Ubicación preparada para mapa real y ficha local.
                  </h3>
                  <p className="mt-4 text-base leading-8 text-[var(--sushi-muted)]">
                    Este bloque queda listo para conectar un mapa interactivo, enlaces a navegación, ficha de Google y reservas geolocalizadas sin rehacer el diseño.
                  </p>
                </div>
                <div className="relative z-10 mt-auto grid gap-4 sm:grid-cols-2">
                  <div className="rounded-[22px] border border-[var(--sushi-border)] bg-white/82 p-4">
                    <p className="text-[11px] uppercase tracking-[0.22em] text-[var(--sushi-muted)]">Zona</p>
                    <p className="mt-2 text-lg font-semibold text-[var(--sushi-text)]">Centro / Marina</p>
                  </div>
                  <div className="rounded-[22px] border border-[var(--sushi-border)] bg-white/82 p-4">
                    <p className="text-[11px] uppercase tracking-[0.22em] text-[var(--sushi-muted)]">Parking</p>
                    <p className="mt-2 text-lg font-semibold text-[var(--sushi-text)]">A 2 min a pie</p>
                  </div>
                </div>
              </div>
            </RevealImage>
          </div>
        </div>
      </section>

      <footer className="px-4 pb-8 pt-6 sm:px-6 lg:px-8">
        <div className="mx-auto flex max-w-[1380px] flex-col gap-5 rounded-[30px] border border-[var(--sushi-border)] bg-[var(--sushi-surface)] px-5 py-5 shadow-[var(--sushi-shadow)] sm:flex-row sm:items-center sm:justify-between">
          <div>
            <p className="text-[11px] uppercase tracking-[0.24em] text-[var(--sushi-muted)]">{demo.demoTitle}</p>
            <p className="mt-2 text-lg font-semibold tracking-[-0.03em] text-[var(--sushi-text)]">{demo.pageMeta.businessName}</p>
            <p className="mt-2 max-w-2xl text-sm leading-7 text-[var(--sushi-muted)]">{demo.demoDescription}</p>
          </div>
          <div className="flex flex-wrap gap-3">
            <SushiLinkButton href={demo.quoteHref} variant="secondary">
              Solicitar este demo
            </SushiLinkButton>
            <SushiLinkButton href={demo.backHref} variant="ghost">
              Volver al catálogo
            </SushiLinkButton>
          </div>
        </div>
      </footer>
    </main>
  );
}
