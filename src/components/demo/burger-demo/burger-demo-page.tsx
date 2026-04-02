"use client";

import Image from "next/image";
import Link from "next/link";
import { motion, useReducedMotion } from "framer-motion";
import type { CSSProperties, ReactNode } from "react";
import {
  ArrowLeft,
  ArrowUpRight,
  Bike,
  CalendarRange,
  Flame,
  MapPin,
  Mail,
  PhoneCall,
  ShoppingBag,
  Sparkles,
  Star
} from "lucide-react";

import { CatalogDemoBridge } from "@/components/demo/catalog-demo-bridge";
import { Reveal, RevealCta, RevealImage, RevealText, premiumEase } from "@/components/motion/reveal";
import { burgerRestaurantDemo, type BurgerDemoDefinition } from "@/lib/demo/burger-demo";
import {
  getSimilarRequestHrefFromQuoteHref,
  shouldUseDocumentNavigationHref
} from "@/lib/marketing/similar-request";
import { cn } from "@/lib/utils";
import { useLocale } from "@/components/i18n/locale-provider";
import { localizeDemoNode } from "@/lib/i18n/demo-translations";

type BurgerDemoPageProps = {
  demo?: BurgerDemoDefinition;
};

const panelClassName =
  "rounded-[30px] border border-[var(--burger-line)] bg-[linear-gradient(180deg,var(--burger-panel),rgba(10,7,8,0.78))] shadow-[0_28px_90px_rgba(0,0,0,0.42)] backdrop-blur-2xl";

const softPanelClassName =
  "rounded-[26px] border border-[var(--burger-line)] bg-[linear-gradient(180deg,var(--burger-panel-soft),rgba(10,7,8,0.5))] backdrop-blur-2xl";

const pillClassName =
  "inline-flex items-center gap-2 rounded-full border border-[var(--burger-line)] bg-white/5 px-3.5 py-2 text-[10px] font-medium uppercase tracking-[0.28em] text-[var(--burger-muted)] backdrop-blur-xl";

const heroParticles = [
  "left-[14%] top-[16%]",
  "left-[25%] top-[8%]",
  "left-[82%] top-[18%]",
  "left-[74%] top-[10%]",
  "left-[8%] top-[52%]",
  "left-[88%] top-[48%]",
  "left-[16%] top-[78%]",
  "left-[82%] top-[78%]",
  "left-[48%] top-[6%]",
  "left-[52%] top-[92%]"
];

function getThemeStyle(demo: BurgerDemoDefinition): CSSProperties {
  const palette = demo.themeVariants[demo.activeTheme].palette;

  return {
    ["--burger-bg" as string]: palette.bg,
    ["--burger-panel" as string]: palette.panel,
    ["--burger-panel-soft" as string]: palette.panelSoft,
    ["--burger-line" as string]: palette.line,
    ["--burger-ink" as string]: palette.ink,
    ["--burger-muted" as string]: palette.muted,
    ["--burger-accent" as string]: palette.accent,
    ["--burger-accent-strong" as string]: palette.accentStrong,
    ["--burger-accent-soft" as string]: palette.accentSoft,
    ["--burger-ember" as string]: palette.ember,
    ["--burger-cream" as string]: palette.cream,
    ["--burger-brown" as string]: palette.brown
  };
}

function DemoLinkButton({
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
      ? "bg-[linear-gradient(135deg,var(--burger-accent),var(--burger-accent-strong))] text-[#120905] shadow-[0_18px_60px_rgba(255,95,46,0.28)] hover:-translate-y-0.5 hover:brightness-105"
      : variant === "secondary"
        ? "border border-[var(--burger-line)] bg-white/6 text-[var(--burger-ink)] backdrop-blur-xl hover:-translate-y-0.5 hover:bg-white/10"
        : "border border-transparent bg-transparent text-[var(--burger-muted)] hover:bg-white/6 hover:text-[var(--burger-ink)]";

  const classes = cn(
    "inline-flex min-h-12 items-center justify-center rounded-full px-6 text-sm font-semibold tracking-[0.08em] uppercase transition duration-300",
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

function SectionHeading({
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
      <Reveal preset="metric">
        <div className={cn(pillClassName, align === "center" ? "justify-center" : "")}>{eyebrow}</div>
      </Reveal>
      <RevealText
        as="h2"
        className={cn(
          "mt-5 text-safe font-display text-[clamp(2.5rem,5vw,4.8rem)] leading-[0.9] tracking-[-0.055em] text-[var(--burger-ink)]",
          align === "center" ? "mx-auto max-w-[13ch]" : "max-w-[13ch]"
        )}
        delay={0.04}
      >
        {title}
      </RevealText>
      <Reveal as="p" className="mt-5 text-base leading-8 text-[var(--burger-muted)] sm:text-lg" delay={0.08} preset="text">
        {body}
      </Reveal>
    </div>
  );
}

function OrbitProductCard({
  index,
  reduceMotion,
  product
}: {
  index: number;
  reduceMotion: boolean;
  product: BurgerDemoDefinition["hero"]["floatingProducts"][number];
}) {
  return (
    <motion.article
      animate={
        reduceMotion
          ? undefined
          : {
              y: [0, -10, 0],
              rotate: index % 2 === 0 ? [-1.2, 1.2, -1.2] : [1.2, -1.2, 1.2]
            }
      }
      className={cn(
        "absolute z-20 overflow-hidden rounded-[24px] border border-[var(--burger-line)] bg-[linear-gradient(180deg,rgba(11,8,8,0.92),rgba(11,8,8,0.78))] p-2 shadow-[0_28px_80px_rgba(0,0,0,0.5)] backdrop-blur-2xl",
        product.position,
        product.mobile === false ? "hidden lg:block" : undefined
      )}
      transition={{
        duration: 7.5 + index,
        ease: "easeInOut",
        repeat: Infinity,
        delay: product.delay
      }}
    >
      <div className="relative aspect-[1.16/0.9] overflow-hidden rounded-[18px]">
        <Image
          alt={product.title}
          className="object-cover"
          fill
          sizes="(min-width: 1024px) 14rem, 10rem"
          src={product.image}
        />
        <div className="absolute inset-0 bg-[linear-gradient(180deg,rgba(10,7,8,0.08),rgba(10,7,8,0.18)_32%,rgba(10,7,8,0.72)_100%)]" />
      </div>
      <div className="space-y-2 px-2 pb-2 pt-3">
        <div className="flex items-center justify-between gap-3">
          <p className="text-[11px] uppercase tracking-[0.24em] text-[var(--burger-accent)]">{product.badge}</p>
          {product.price ? <span className="text-sm font-semibold text-[var(--burger-cream)]">{product.price}</span> : null}
        </div>
        <div>
          <h3 className="text-safe font-display text-[1.4rem] leading-[0.92] tracking-[-0.04em] text-[var(--burger-ink)]">
            {product.title}
          </h3>
          <p className="mt-1 text-xs leading-6 text-[var(--burger-muted)]">{product.subtitle}</p>
        </div>
      </div>
    </motion.article>
  );
}

export function BurgerDemoPage({ demo = burgerRestaurantDemo }: BurgerDemoPageProps) {
    const { locale: demoLocale } = useLocale();
const reduceMotion = useReducedMotion();
  const themeStyle = getThemeStyle(demo);

  return localizeDemoNode( (
    <main
      className="relative min-h-screen overflow-x-clip bg-[var(--burger-bg)] text-[var(--burger-ink)] [background-image:radial-gradient(circle_at_top,rgba(244,165,28,0.16),transparent_22%),radial-gradient(circle_at_80%_14%,rgba(255,95,46,0.12),transparent_22%),radial-gradient(circle_at_50%_100%,rgba(194,54,22,0.2),transparent_32%),linear-gradient(180deg,#09070a,#050507)]"
      style={themeStyle}
    >
      <div className="pointer-events-none absolute inset-0 bg-[linear-gradient(to_right,rgba(255,255,255,0.03)_1px,transparent_1px),linear-gradient(to_bottom,rgba(255,255,255,0.02)_1px,transparent_1px)] bg-[size:140px_140px] opacity-20" />
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_50%_0%,rgba(255,255,255,0.08),transparent_32%)] opacity-60" />

      <header className="sticky top-0 z-50 px-4 py-4 sm:px-6 lg:px-8">
        <div className="mx-auto flex max-w-[1780px] items-center justify-between gap-3 rounded-full border border-[var(--burger-line)] bg-[rgba(8,7,8,0.72)] px-4 py-3 shadow-[0_20px_50px_rgba(0,0,0,0.28)] backdrop-blur-2xl sm:px-5">
          <div className="flex min-w-0 items-center gap-3">
            <Link className={cn(pillClassName, "shrink-0")} href={demo.backHref}>
              <ArrowLeft className="h-3.5 w-3.5" />
              Volver
            </Link>
            <div className="min-w-0">
              <p className="truncate text-[11px] uppercase tracking-[0.28em] text-[var(--burger-muted)]">Demo restaurante</p>
              <p className="truncate text-sm font-semibold text-[var(--burger-ink)]">{demo.model.name}</p>
            </div>
          </div>

          <nav className="hidden items-center gap-2 lg:flex">
            {demo.navigation.map((item) => (
              <Link
                className="rounded-full px-4 py-2 text-xs uppercase tracking-[0.24em] text-[var(--burger-muted)] transition hover:bg-white/6 hover:text-[var(--burger-ink)]"
                href={item.href}
                key={item.href}
              >
                {item.label}
              </Link>
            ))}
          </nav>

          <div className="flex items-center gap-2">
            <DemoLinkButton
              className="hidden md:inline-flex"
              href={getSimilarRequestHrefFromQuoteHref(demo.quoteHref)}
              variant="secondary"
            >
              Contacto
            </DemoLinkButton>
            <DemoLinkButton href="#order">Pedir ahora</DemoLinkButton>
          </div>
        </div>
      </header>

      <section className="relative px-4 pb-16 pt-8 sm:px-6 lg:px-8 lg:pb-24 lg:pt-10">
        <div className="mx-auto grid max-w-[1780px] gap-10 lg:grid-cols-[minmax(0,0.9fr)_minmax(0,1.1fr)] lg:items-center xl:gap-16">
          <div className="relative z-10">
            <Reveal preset="metric">
              <div className={pillClassName}>
                <Flame className="h-3.5 w-3.5 text-[var(--burger-accent)]" />
                {demo.hero.eyebrow}
              </div>
            </Reveal>

            <RevealText
              as="h1"
              className="mt-6 max-w-[10ch] text-safe font-display text-[clamp(3.4rem,9vw,7.2rem)] leading-[0.84] tracking-[-0.065em] text-[var(--burger-ink)]"
              delay={0.04}
            >
              {demo.hero.title}
            </RevealText>

            <Reveal as="p" className="mt-6 max-w-2xl text-xl leading-8 text-[var(--burger-cream)] sm:text-2xl" delay={0.08} preset="text">
              {demo.hero.statement}
            </Reveal>

            <Reveal as="p" className="mt-5 max-w-2xl text-base leading-8 text-[var(--burger-muted)] sm:text-lg" delay={0.12} preset="text">
              {demo.hero.description}
            </Reveal>

            <RevealCta className="mt-8 flex flex-wrap gap-3" delay={0.16}>
              <DemoLinkButton href="#menu">
                {demo.pageMeta.primaryCta}
                <ArrowUpRight className="ml-2 h-4 w-4" />
              </DemoLinkButton>
              <DemoLinkButton href="#order" variant="secondary">
                {demo.pageMeta.secondaryCta}
              </DemoLinkButton>
            </RevealCta>

            <Reveal className="mt-8 flex flex-wrap gap-2.5" delay={0.2} preset="card">
              {demo.hero.badges.map((badge) => (
                <span className={pillClassName} key={badge}>
                  {badge}
                </span>
              ))}
            </Reveal>

            <Reveal className="mt-10 grid gap-3 sm:max-w-2xl sm:grid-cols-3" delay={0.24} preset="card">
              {demo.hero.stats.map((stat) => (
                <div className={softPanelClassName} key={stat.label}>
                  <div className="px-5 py-5">
                    <p className="text-[11px] uppercase tracking-[0.26em] text-[var(--burger-muted)]">{stat.label}</p>
                    <p className="mt-3 text-safe font-display text-[2.1rem] leading-[0.92] tracking-[-0.04em] text-[var(--burger-ink)]">
                      {stat.value}
                    </p>
                  </div>
                </div>
              ))}
            </Reveal>
          </div>

          <RevealImage className="relative" delay={0.1}>
            <div className="relative mx-auto aspect-[1/1.02] w-full max-w-[42rem]">
              <div className="absolute inset-[11%] rounded-full border border-[var(--burger-line)] opacity-80" />
              <div className="absolute inset-[20%] rounded-full border border-[var(--burger-line)] opacity-40" />
              <div className="absolute inset-[26%] rounded-full bg-[radial-gradient(circle,rgba(255,153,31,0.26),transparent_64%)] blur-3xl" />
              <div className="absolute inset-[32%] rounded-full bg-[radial-gradient(circle,rgba(255,79,95,0.2),transparent_62%)] blur-[90px]" />

              {heroParticles.map((position, index) => (
                <motion.span
                  animate={reduceMotion ? undefined : { opacity: [0.35, 1, 0.35], scale: [1, 1.3, 1] }}
                  className={cn(
                    "absolute z-0 h-2 w-2 rounded-full bg-[var(--burger-cream)] shadow-[0_0_20px_rgba(255,255,255,0.18)]",
                    position
                  )}
                  key={position}
                  transition={{ duration: 4.8 + index * 0.4, ease: "easeInOut", repeat: Infinity }}
                />
              ))}

              <motion.div
                animate={
                  reduceMotion
                    ? undefined
                    : {
                        y: [0, -8, 0],
                        rotate: [-0.8, 0.8, -0.8],
                        scale: [1, 1.01, 1]
                      }
                }
                className="absolute inset-[17%] z-10 rounded-[36px] border border-[var(--burger-line)] bg-[linear-gradient(180deg,rgba(12,9,8,0.8),rgba(12,9,8,0.38))] p-3 shadow-[0_40px_140px_rgba(0,0,0,0.55)]"
                transition={{ duration: 10, ease: "easeInOut", repeat: Infinity }}
              >
                <div className="relative h-full overflow-hidden rounded-[30px]">
                  <Image
                    alt={demo.pageMeta.businessName}
                    className="object-cover"
                    fill
                    priority
                    sizes="(min-width: 1280px) 42vw, (min-width: 768px) 52vw, 100vw"
                    src={demo.pageMeta.heroImage}
                  />
                  <div className="absolute inset-0 bg-[linear-gradient(180deg,rgba(10,7,8,0.04),rgba(10,7,8,0.12)_30%,rgba(10,7,8,0.78)_100%)]" />
                  <div className="absolute inset-x-0 top-0 h-28 bg-[linear-gradient(180deg,rgba(10,7,8,0.42),transparent)]" />

                  <div className="absolute left-4 top-4 rounded-full border border-[var(--burger-line)] bg-[rgba(15,10,9,0.72)] px-4 py-2 text-[11px] uppercase tracking-[0.24em] text-[var(--burger-cream)] backdrop-blur-xl sm:left-6 sm:top-6">
                    Limited edition burger
                  </div>

                  <div className="absolute inset-x-4 bottom-4 sm:inset-x-6 sm:bottom-6">
                    <div className="mx-auto max-w-md rounded-[24px] border border-[var(--burger-line)] bg-[rgba(13,10,10,0.72)] p-4 backdrop-blur-2xl sm:p-5">
                      <div className="flex items-center justify-between gap-4">
                        <div>
                          <p className="text-[11px] uppercase tracking-[0.24em] text-[var(--burger-muted)]">
                            Signature stack
                          </p>
                          <p className="mt-2 text-safe font-display text-[2rem] leading-[0.92] tracking-[-0.04em] text-[var(--burger-ink)]">
                            Afterburner
                          </p>
                        </div>
                        <div className="rounded-full bg-[var(--burger-accent-soft)] px-4 py-2 text-sm font-semibold text-[var(--burger-cream)]">
                          desde 16.9€
                        </div>
                      </div>
                      <p className="mt-3 text-sm leading-7 text-[var(--burger-muted)]">
                        Doble smash, cheddar aged, bacon black pepper y ember mayo.
                      </p>
                    </div>
                  </div>
                </div>
              </motion.div>

              {demo.hero.floatingProducts.map((product, index) => (
                <OrbitProductCard index={index} key={product.title} product={product} reduceMotion={Boolean(reduceMotion)} />
              ))}
            </div>
          </RevealImage>
        </div>
      </section>

      <section className="section-space border-t border-white/5" id="experience">
        <div className="container-shell">
          <div className="grid gap-8 xl:grid-cols-[minmax(0,0.8fr)_minmax(0,1.2fr)] xl:items-start xl:gap-10">
            <SectionHeading
              body={demo.experience.body}
              eyebrow="Brand / experience"
              title={demo.experience.heading}
            />

            <div className="space-y-5">
              <div className="grid gap-4 md:grid-cols-2">
                {demo.experience.cards.map((card, index) => (
                  <motion.article
                    className={panelClassName}
                    initial={{ opacity: 0, y: 24, filter: "blur(8px)" }}
                    key={card.title}
                    transition={{ duration: 0.7, ease: premiumEase, delay: index * 0.06 }}
                    viewport={{ once: true, margin: "-8% 0px -8% 0px" }}
                    whileHover={reduceMotion ? undefined : { y: -4 }}
                    whileInView={{ opacity: 1, y: 0, filter: "blur(0px)" }}
                  >
                    <div className="px-6 py-6">
                      <div className="flex items-center justify-between gap-4">
                        <span className={pillClassName}>{card.accent}</span>
                        <Sparkles className="h-5 w-5 text-[var(--burger-accent)]" />
                      </div>
                      <h3 className="mt-6 text-safe font-display text-[2rem] leading-[0.94] tracking-[-0.045em] text-[var(--burger-ink)]">
                        {card.title}
                      </h3>
                      <p className="mt-4 text-sm leading-7 text-[var(--burger-muted)]">{card.body}</p>
                      <p className="mt-6 text-[11px] uppercase tracking-[0.28em] text-[var(--burger-cream)]">{card.metric}</p>
                    </div>
                  </motion.article>
                ))}
              </div>

              <Reveal className={softPanelClassName} delay={0.12} preset="card">
                <div className="grid gap-4 px-6 py-6 lg:grid-cols-[0.9fr_1.1fr]">
                  <div>
                    <p className="text-[11px] uppercase tracking-[0.28em] text-[var(--burger-accent)]">Quality markers</p>
                    <p className="mt-4 text-safe font-display text-[2rem] leading-[0.94] tracking-[-0.04em] text-[var(--burger-ink)]">
                      La demo ya está estructurada para producto, promos y local.
                    </p>
                  </div>
                  <div className="space-y-3">
                    {demo.experience.checklist.map((item) => (
                      <div className="flex items-start gap-3 rounded-[18px] border border-[var(--burger-line)] bg-white/5 px-4 py-4" key={item}>
                        <span className="mt-1 h-2.5 w-2.5 rounded-full bg-[var(--burger-accent)]" />
                        <p className="text-sm leading-7 text-[var(--burger-muted)]">{item}</p>
                      </div>
                    ))}
                  </div>
                </div>
              </Reveal>
            </div>
          </div>
        </div>
      </section>

      <section className="section-space border-t border-white/5" id="menu">
        <div className="container-shell space-y-12">
          <SectionHeading
            align="center"
            body={demo.featuredMenu.body}
            eyebrow="Featured menu"
            title={demo.featuredMenu.heading}
          />

          <div className="grid gap-5 xl:grid-cols-12">
            {demo.featuredMenu.categories.map((category, index) => (
              <Reveal
                className={cn(
                  panelClassName,
                  index === 0 ? "xl:col-span-7" : index === 1 ? "xl:col-span-5" : "xl:col-span-4"
                )}
                delay={index * 0.05}
                key={category.slug}
                preset="card"
              >
                <div className="flex h-full flex-col px-6 py-6 sm:px-7 sm:py-7">
                  <div className="flex items-center justify-between gap-4">
                    <div>
                      <p className="text-[11px] uppercase tracking-[0.28em] text-[var(--burger-accent)]">{category.kicker}</p>
                      <h3 className="mt-3 text-safe font-display text-[2.2rem] leading-[0.92] tracking-[-0.045em] text-[var(--burger-ink)]">
                        {category.title}
                      </h3>
                    </div>
                    <span className={pillClassName}>{category.items.length} items</span>
                  </div>
                  <p className="mt-4 text-sm leading-7 text-[var(--burger-muted)]">{category.summary}</p>

                  <div className="mt-6 space-y-4">
                    {category.items.map((item) => (
                      <div className="rounded-[22px] border border-[var(--burger-line)] bg-white/4 px-4 py-4" key={item.name}>
                        <div className="flex items-start justify-between gap-4">
                          <div>
                            <h4 className="text-base font-semibold text-[var(--burger-ink)]">{item.name}</h4>
                            <p className="mt-2 text-sm leading-7 text-[var(--burger-muted)]">{item.description}</p>
                          </div>
                          <span className="shrink-0 text-sm font-semibold text-[var(--burger-cream)]">{item.price}</span>
                        </div>
                        {item.tags?.length ? (
                          <div className="mt-4 flex flex-wrap gap-2">
                            {item.tags.map((tag) => (
                              <span
                                className="rounded-full border border-[var(--burger-line)] bg-[var(--burger-accent-soft)] px-3 py-1.5 text-[10px] uppercase tracking-[0.24em] text-[var(--burger-cream)]"
                                key={tag}
                              >
                                {tag}
                              </span>
                            ))}
                          </div>
                        ) : null}
                      </div>
                    ))}
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="section-space border-t border-white/5" id="signatures">
        <div className="container-shell space-y-12">
          <SectionHeading
            body={demo.signatures.body}
            eyebrow="Best sellers / signatures"
            title={demo.signatures.heading}
          />

          <div className="grid gap-6 xl:grid-cols-2">
            {demo.signatures.items.map((item, index) => (
              <motion.article
                className={panelClassName}
                initial={{ opacity: 0, y: 28, scale: 0.99, filter: "blur(8px)" }}
                key={item.name}
                transition={{ duration: 0.74, ease: premiumEase, delay: index * 0.06 }}
                viewport={{ once: true, margin: "-8% 0px -8% 0px" }}
                whileHover={reduceMotion ? undefined : { y: -4 }}
                whileInView={{ opacity: 1, y: 0, scale: 1, filter: "blur(0px)" }}
              >
                <div className="grid gap-5 p-4 sm:p-5 lg:grid-cols-[0.95fr_1.05fr] lg:items-center">
                  <div className="relative min-h-[20rem] overflow-hidden rounded-[26px]">
                    <Image
                      alt={item.name}
                      className="object-cover"
                      fill
                      sizes="(min-width: 1280px) 30vw, 100vw"
                      src={item.image}
                    />
                    <div className="absolute inset-0 bg-[linear-gradient(180deg,rgba(10,7,8,0.08),rgba(10,7,8,0.2)_34%,rgba(10,7,8,0.72)_100%)]" />
                    <div className="absolute left-4 top-4 rounded-full bg-[var(--burger-accent-soft)] px-4 py-2 text-[11px] uppercase tracking-[0.24em] text-[var(--burger-cream)]">
                      {item.label}
                    </div>
                    <div className="absolute bottom-4 right-4 rounded-full border border-[var(--burger-line)] bg-[rgba(13,10,10,0.7)] px-4 py-2 text-sm font-semibold text-[var(--burger-cream)] backdrop-blur-xl">
                      {item.price}
                    </div>
                  </div>

                  <div className="px-2 py-2 sm:px-3">
                    <p className="text-[11px] uppercase tracking-[0.28em] text-[var(--burger-accent)]">Signature burger</p>
                    <h3 className="mt-4 text-safe font-display text-[clamp(2.2rem,4vw,3.3rem)] leading-[0.9] tracking-[-0.05em] text-[var(--burger-ink)]">
                      {item.name}
                    </h3>
                    <p className="mt-4 text-base leading-8 text-[var(--burger-muted)]">{item.story}</p>
                    <div className="mt-6 flex flex-wrap gap-2">
                      {item.ingredients.map((ingredient) => (
                        <span className={pillClassName} key={ingredient}>
                          {ingredient}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
              </motion.article>
            ))}
          </div>
        </div>
      </section>

      <section className="section-space border-t border-white/5" id="drops">
        <div className="container-shell space-y-12">
          <SectionHeading align="center" body={demo.offers.body} eyebrow="Offers / combos / limited drops" title={demo.offers.heading} />

          <div className="grid gap-5 lg:grid-cols-3">
            {demo.offers.items.map((offer, index) => (
              <Reveal className={panelClassName} delay={index * 0.06} key={offer.title} preset="card">
                <div className="flex h-full flex-col px-6 py-6">
                  <div className="flex items-center justify-between gap-4">
                    <span className={pillClassName}>{offer.badge}</span>
                    <ArrowUpRight className="h-5 w-5 text-[var(--burger-accent)]" />
                  </div>
                  <h3 className="mt-7 text-safe font-display text-[2.2rem] leading-[0.92] tracking-[-0.05em] text-[var(--burger-ink)]">
                    {offer.title}
                  </h3>
                  <p className="mt-4 flex-1 text-sm leading-7 text-[var(--burger-muted)]">{offer.summary}</p>
                  <div className="mt-8">
                    <DemoLinkButton className="w-full justify-center" href="#order" variant="secondary">
                      {offer.cta}
                    </DemoLinkButton>
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="section-space border-t border-white/5" id="gallery">
        <div className="container-shell space-y-12">
          <SectionHeading body={demo.gallery.body} eyebrow="Gallery / atmosphere" title={demo.gallery.heading} />

          <div className="grid gap-5 lg:grid-cols-12 lg:grid-rows-[repeat(2,minmax(16rem,auto))]">
            {demo.gallery.items.map((item, index) => (
              <RevealImage className={cn(panelClassName, item.span, "overflow-hidden p-3")} delay={index * 0.04} key={item.title}>
                <div className="relative h-full min-h-[18rem] overflow-hidden rounded-[24px]">
                  <Image
                    alt={item.title}
                    className="object-cover transition duration-700 hover:scale-[1.04]"
                    fill
                    sizes="(min-width: 1280px) 30vw, 100vw"
                    src={item.image}
                  />
                  <div className="absolute inset-0 bg-[linear-gradient(180deg,rgba(10,7,8,0.08),rgba(10,7,8,0.18)_32%,rgba(10,7,8,0.76)_100%)]" />
                  <div className="absolute inset-x-0 bottom-0 p-5 sm:p-6">
                    <div className="max-w-sm rounded-[22px] border border-[var(--burger-line)] bg-[rgba(13,10,10,0.62)] p-4 backdrop-blur-2xl">
                      <p className="text-[11px] uppercase tracking-[0.28em] text-[var(--burger-accent)]">{item.title}</p>
                      <p className="mt-3 text-sm leading-7 text-[var(--burger-muted)]">{item.caption}</p>
                    </div>
                  </div>
                </div>
              </RevealImage>
            ))}
          </div>
        </div>
      </section>

      <section className="section-space border-t border-white/5">
        <div className="container-shell space-y-12">
          <SectionHeading align="center" body={demo.reviews.body} eyebrow="Reviews / social proof" title={demo.reviews.heading} />

          <div className="grid gap-5 lg:grid-cols-3">
            {demo.reviews.items.map((review, index) => (
              <Reveal className={panelClassName} delay={index * 0.05} key={review.name} preset="card">
                <div className="flex h-full flex-col px-6 py-6">
                  <div className="flex items-center justify-between gap-4">
                    <div className="flex items-center gap-2 text-[var(--burger-accent)]">
                      <Star className="h-4 w-4 fill-current" />
                      <span className="text-sm font-semibold text-[var(--burger-cream)]">{review.rating}</span>
                    </div>
                    <span className={pillClassName}>{review.role}</span>
                  </div>
                  <p className="mt-7 text-safe font-display text-[2rem] leading-[1] tracking-[-0.04em] text-[var(--burger-ink)]">
                    “{review.quote}”
                  </p>
                  <div className="mt-8 border-t border-[var(--burger-line)] pt-4">
                    <p className="font-semibold text-[var(--burger-ink)]">{review.name}</p>
                    <p className="mt-1 text-sm text-[var(--burger-muted)]">{review.role}</p>
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="section-space border-t border-white/5" id="order">
        <div className="container-shell">
          <div className={cn(panelClassName, "overflow-hidden")}>
            <div className="grid gap-8 px-6 py-8 sm:px-8 sm:py-10 xl:grid-cols-[minmax(0,0.95fr)_minmax(0,0.85fr)] xl:items-center xl:px-10">
              <div>
                <SectionHeading body={demo.orderCta.body} eyebrow="Order / CTA" title={demo.orderCta.heading} />
                <Reveal className="mt-8 flex flex-wrap gap-2.5" delay={0.12} preset="card">
                  {demo.orderCta.chips.map((chip) => (
                    <span className={pillClassName} key={chip}>
                      {chip}
                    </span>
                  ))}
                </Reveal>
                <RevealCta className="mt-8 flex flex-wrap gap-3" delay={0.18}>
                  <DemoLinkButton href="#menu">
                    <ShoppingBag className="mr-2 h-4 w-4" />
                    Order online
                  </DemoLinkButton>
                  <DemoLinkButton href="#contact" variant="secondary">
                    <CalendarRange className="mr-2 h-4 w-4" />
                    Book table
                  </DemoLinkButton>
                  <DemoLinkButton href="#contact" variant="ghost">
                    <MapPin className="mr-2 h-4 w-4" />
                    Find location
                  </DemoLinkButton>
                </RevealCta>
              </div>

              <Reveal className={softPanelClassName} delay={0.16} preset="card">
                <div className="p-6 sm:p-7">
                  <div className="flex items-center justify-between gap-4">
                    <div>
                      <p className="text-[11px] uppercase tracking-[0.28em] text-[var(--burger-accent)]">{demo.orderCta.preview.label}</p>
                      <p className="mt-3 text-safe font-display text-[2rem] leading-[0.94] tracking-[-0.04em] text-[var(--burger-ink)]">
                        Checkout preview
                      </p>
                    </div>
                    <div className="rounded-full border border-[var(--burger-line)] bg-white/5 px-4 py-2 text-sm text-[var(--burger-cream)]">
                      {demo.orderCta.preview.eta}
                    </div>
                  </div>

                  <div className="mt-6 space-y-4">
                    {demo.orderCta.preview.items.map((item) => (
                      <div className="flex items-center justify-between gap-4 rounded-[20px] border border-[var(--burger-line)] bg-white/5 px-4 py-4" key={item.name}>
                        <div>
                          <p className="font-semibold text-[var(--burger-ink)]">
                            {item.qty}x {item.name}
                          </p>
                          <p className="mt-1 text-sm text-[var(--burger-muted)]">Listo para delivery o recogida</p>
                        </div>
                        <span className="text-sm font-semibold text-[var(--burger-cream)]">{item.price}</span>
                      </div>
                    ))}
                  </div>

                  <div className="mt-6 flex items-center justify-between gap-4 border-t border-[var(--burger-line)] pt-5">
                    <div className="flex items-center gap-3 text-sm text-[var(--burger-muted)]">
                      <Bike className="h-4 w-4 text-[var(--burger-accent)]" />
                      Tracking y CTA backend-ready
                    </div>
                    <p className="text-safe font-display text-[2rem] leading-[0.94] tracking-[-0.04em] text-[var(--burger-ink)]">
                      {demo.orderCta.preview.total}
                    </p>
                  </div>
                </div>
              </Reveal>
            </div>
          </div>
        </div>
      </section>

      <section className="section-space border-t border-white/5" id="contact">
        <div className="container-shell space-y-12">
          <SectionHeading body={demo.contact.body} eyebrow="Contacto / ubicacion / horarios" title={demo.contact.heading} />

          <div className="grid gap-5 xl:grid-cols-12">
            <Reveal className={cn(panelClassName, "xl:col-span-5")} preset="card">
              <div className="space-y-6 px-6 py-6 sm:px-7 sm:py-7">
                <div>
                  <p className="text-[11px] uppercase tracking-[0.28em] text-[var(--burger-accent)]">Visit us</p>
                  <p className="mt-4 text-safe font-display text-[2.3rem] leading-[0.92] tracking-[-0.05em] text-[var(--burger-ink)]">
                    {demo.contact.address}
                  </p>
                </div>

                <div className="grid gap-4 sm:grid-cols-2">
                  <div className={softPanelClassName}>
                    <div className="px-5 py-5">
                      <div className="flex items-center gap-3 text-[var(--burger-accent)]">
                        <PhoneCall className="h-4 w-4" />
                        <p className="text-[11px] uppercase tracking-[0.28em]">Phone</p>
                      </div>
                      <p className="mt-4 text-sm font-semibold text-[var(--burger-ink)]">{demo.contact.phone}</p>
                    </div>
                  </div>
                  <div className={softPanelClassName}>
                    <div className="px-5 py-5">
                      <div className="flex items-center gap-3 text-[var(--burger-accent)]">
                        <Mail className="h-4 w-4" />
                        <p className="text-[11px] uppercase tracking-[0.28em]">Email</p>
                      </div>
                      <p className="mt-4 text-sm font-semibold text-[var(--burger-ink)] break-words">{demo.contact.email}</p>
                    </div>
                  </div>
                </div>

                <div className={softPanelClassName}>
                  <div className="px-5 py-5">
                    <p className="text-[11px] uppercase tracking-[0.28em] text-[var(--burger-accent)]">Opening hours</p>
                    <div className="mt-4 space-y-3">
                      {demo.contact.hours.map((item) => (
                        <div className="flex items-center justify-between gap-4 border-b border-[var(--burger-line)] pb-3 last:border-b-0 last:pb-0" key={item.day}>
                          <span className="text-sm text-[var(--burger-muted)]">{item.day}</span>
                          <span className="text-sm font-semibold text-[var(--burger-ink)]">{item.value}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            </Reveal>

            <div className="grid gap-5 xl:col-span-7 xl:grid-cols-[minmax(0,1.1fr)_minmax(0,0.9fr)]">
              <Reveal className={cn(panelClassName, "overflow-hidden")} preset="card">
                <div className="relative min-h-[24rem]">
                  <div className="absolute inset-0 bg-[radial-gradient(circle_at_24%_18%,rgba(255,166,31,0.24),transparent_20%),radial-gradient(circle_at_72%_56%,rgba(255,95,46,0.2),transparent_24%),linear-gradient(180deg,rgba(12,9,8,0.84),rgba(8,6,7,0.96))]" />
                  <div className="absolute inset-0 bg-[linear-gradient(to_right,rgba(255,255,255,0.06)_1px,transparent_1px),linear-gradient(to_bottom,rgba(255,255,255,0.05)_1px,transparent_1px)] bg-[size:72px_72px] opacity-30" />
                  <div className="absolute left-[18%] top-[26%] h-4 w-4 rounded-full bg-[var(--burger-accent)] shadow-[0_0_30px_rgba(255,166,31,0.34)]" />
                  <div className="absolute left-[44%] top-[44%] h-4 w-4 rounded-full bg-[var(--burger-accent-strong)] shadow-[0_0_30px_rgba(255,95,46,0.34)]" />
                  <div className="absolute left-[64%] top-[22%] h-4 w-4 rounded-full bg-[var(--burger-cream)] shadow-[0_0_30px_rgba(255,244,230,0.25)]" />

                  <div className="absolute inset-x-6 top-6 rounded-[22px] border border-[var(--burger-line)] bg-[rgba(13,10,10,0.66)] p-4 backdrop-blur-2xl">
                    <p className="text-[11px] uppercase tracking-[0.28em] text-[var(--burger-accent)]">{demo.contact.mapLabel}</p>
                    <p className="mt-3 text-safe font-display text-[2rem] leading-[0.94] tracking-[-0.04em] text-[var(--burger-ink)]">
                      Madrid / Centro
                    </p>
                    <p className="mt-3 max-w-md text-sm leading-7 text-[var(--burger-muted)]">
                      Placeholder listo para Google Maps, Mapbox, multi-local selector o integración de reparto por radio.
                    </p>
                  </div>

                  <div className="absolute bottom-6 left-6 right-6 grid gap-4 sm:grid-cols-3">
                    {demo.contact.deliveryBadges.map((badge) => (
                      <div className="rounded-[18px] border border-[var(--burger-line)] bg-[rgba(13,10,10,0.62)] px-4 py-4 text-center text-[11px] uppercase tracking-[0.26em] text-[var(--burger-cream)] backdrop-blur-xl" key={badge}>
                        {badge}
                      </div>
                    ))}
                  </div>
                </div>
              </Reveal>

              <Reveal className={cn(panelClassName, "h-full")} preset="card">
                <div className="flex h-full flex-col justify-between px-6 py-6 sm:px-7 sm:py-7">
                  <div>
                    <p className="text-[11px] uppercase tracking-[0.28em] text-[var(--burger-accent)]">Social / direct lines</p>
                    <div className="mt-5 space-y-3">
                      {demo.contact.socialLinks.map((link) => (
                        <Link
                          className="flex items-center justify-between gap-4 rounded-[18px] border border-[var(--burger-line)] bg-white/5 px-4 py-4 text-sm text-[var(--burger-muted)] transition hover:bg-white/8 hover:text-[var(--burger-ink)]"
                          href={link.href}
                          key={link.label}
                        >
                          <span>{link.label}</span>
                          <span className="font-semibold text-[var(--burger-ink)]">{link.value}</span>
                        </Link>
                      ))}
                    </div>
                  </div>

                  <div className={softPanelClassName}>
                    <div className="px-5 py-5">
                      <p className="text-[11px] uppercase tracking-[0.28em] text-[var(--burger-accent)]">Siguiente paso</p>
                      <p className="mt-4 text-sm leading-7 text-[var(--burger-muted)]">
                        Esta demo sirve como referencia para valorar una web burger con promos, locales y una salida comercial más clara si el concepto encaja.
                      </p>
                    </div>
                  </div>
                </div>
              </Reveal>
            </div>
          </div>
        </div>
      </section>

      <footer className="border-t border-white/5 px-4 py-10 sm:px-6 lg:px-8">
        <div className="mx-auto flex max-w-[1780px] flex-col gap-6 rounded-[28px] border border-[var(--burger-line)] bg-[rgba(10,7,8,0.72)] px-6 py-6 backdrop-blur-2xl lg:flex-row lg:items-end lg:justify-between">
          <div className="max-w-3xl">
            <p className="text-[11px] uppercase tracking-[0.28em] text-[var(--burger-accent)]">{demo.demoTitle}</p>
            <p className="mt-4 text-safe font-display text-[clamp(2rem,4vw,3.2rem)] leading-[0.92] tracking-[-0.05em] text-[var(--burger-ink)]">
              {demo.pageMeta.businessName}
            </p>
            <p className="mt-4 text-sm leading-7 text-[var(--burger-muted)]">{demo.demoDescription}</p>
          </div>

          <div className="space-y-4">
            <div className="flex flex-wrap gap-2">
              {Object.entries(demo.themeVariants).map(([key, variant]) => (
                <span className={cn(pillClassName, key === demo.activeTheme ? "bg-[var(--burger-accent-soft)] text-[var(--burger-cream)]" : undefined)} key={key}>
                  {variant.label}
                </span>
              ))}
            </div>
            <div className="flex flex-wrap gap-3">
              <DemoLinkButton href={getSimilarRequestHrefFromQuoteHref(demo.quoteHref)} variant="secondary">
                Contacto
              </DemoLinkButton>
              <DemoLinkButton href={demo.backHref} variant="ghost">
                Volver al catálogo
              </DemoLinkButton>
            </div>
          </div>
        </div>
      </footer>
      <CatalogDemoBridge backHref={demo.backHref} businessName={demo.pageMeta.businessName} quoteHref={demo.quoteHref} sector={demo.pageMeta.sector} />
    </main>
  ), { locale: demoLocale });
}
