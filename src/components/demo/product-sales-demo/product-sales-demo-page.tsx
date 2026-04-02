"use client";

import Link from "next/link";
import { useState, type CSSProperties, type ReactNode } from "react";
import { AnimatePresence, motion, useReducedMotion, useScroll, useSpring, useTransform } from "framer-motion";
import {
  ArrowLeft,
  ArrowUpRight,
  Check,
  ChevronDown,
  Gauge,
  Package,
  ShieldCheck,
  ShoppingBag,
  Sparkles,
  Star,
  Truck,
  Zap
} from "lucide-react";

import { CatalogDemoBridge } from "@/components/demo/catalog-demo-bridge";
import { Magnetic } from "@/components/motion/magnetic";
import { Reveal, RevealCta, RevealText, premiumEase } from "@/components/motion/reveal";
import { AnimatedGrid } from "@/components/motion/stagger";
import { productSalesDemo, type ProductSalesDemoDefinition } from "@/lib/demo/product-sales-demo";
import {
  getSimilarRequestHrefFromQuoteHref,
  shouldUseDocumentNavigationHref
} from "@/lib/marketing/similar-request";
import { cn } from "@/lib/utils";
import { useLocale } from "@/components/i18n/locale-provider";
import { localizeDemoNode } from "@/lib/i18n/demo-translations";

type ProductSalesDemoPageProps = {
  demo?: ProductSalesDemoDefinition;
};

const panelClassName =
  "rounded-[32px] border border-[var(--product-line)] bg-[linear-gradient(180deg,var(--product-panel),rgba(6,8,12,0.92))] shadow-[0_34px_120px_rgba(0,0,0,0.42)] backdrop-blur-2xl";

const softPanelClassName =
  "rounded-[28px] border border-[var(--product-line)] bg-[linear-gradient(180deg,var(--product-panel-soft),rgba(8,10,14,0.64))] backdrop-blur-2xl";

const pillClassName =
  "inline-flex items-center gap-2 rounded-full border border-[var(--product-line)] bg-white/5 px-3.5 py-2 text-[10px] font-medium uppercase tracking-[0.28em] text-[var(--product-muted)] backdrop-blur-xl";

function getThemeStyle(demo: ProductSalesDemoDefinition): CSSProperties {
  const palette = demo.themePresets[demo.activeTheme].palette;

  return {
    ["--product-bg" as string]: palette.bg,
    ["--product-bg-strong" as string]: palette.bgStrong,
    ["--product-panel" as string]: palette.panel,
    ["--product-panel-soft" as string]: palette.panelSoft,
    ["--product-line" as string]: palette.line,
    ["--product-ink" as string]: palette.ink,
    ["--product-muted" as string]: palette.muted,
    ["--product-accent" as string]: palette.accent,
    ["--product-accent-strong" as string]: palette.accentStrong,
    ["--product-accent-soft" as string]: palette.accentSoft,
    ["--product-highlight" as string]: palette.highlight,
    ["--product-glow" as string]: palette.glow,
    ["--product-cta-ink" as string]: palette.ctaInk
  };
}

function ProductDemoLinkButton({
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
      ? "border-transparent text-[var(--product-cta-ink)] shadow-[0_20px_60px_var(--product-glow)] hover:-translate-y-0.5 hover:brightness-105"
      : variant === "secondary"
        ? "border border-[var(--product-line)] bg-white/6 text-[var(--product-ink)] hover:-translate-y-0.5 hover:bg-white/10"
        : "border border-transparent bg-transparent text-[var(--product-muted)] hover:bg-white/6 hover:text-[var(--product-ink)]";

  const primaryStyle =
    variant === "primary"
      ? {
          background:
            "linear-gradient(135deg,var(--product-accent),var(--product-accent-strong))"
        }
      : undefined;

  const classes = cn(
    "inline-flex min-h-12 items-center justify-center gap-2 rounded-full px-6 text-sm font-semibold uppercase tracking-[0.08em] transition duration-300",
    variantClassName,
    className
  );

  if (shouldUseDocumentNavigationHref(href)) {
    return (
      <a className={classes} href={href} style={primaryStyle}>
        {children}
      </a>
    );
  }

  return (
    <Link className={classes} href={href} style={primaryStyle}>
      {children}
    </Link>
  );
}

function ProductSectionIntro({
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
        <div className={cn(pillClassName, align === "center" ? "justify-center" : "")}>
          <Sparkles className="h-3.5 w-3.5 text-[var(--product-accent)]" />
          {eyebrow}
        </div>
      </Reveal>
      <RevealText
        as="h2"
        className={cn(
          "mt-5 text-safe font-display text-[clamp(2.45rem,5vw,4.8rem)] leading-[0.9] tracking-[-0.055em] text-[var(--product-ink)]",
          align === "center" ? "mx-auto max-w-[13ch]" : "max-w-[13ch]"
        )}
        delay={0.04}
      >
        {title}
      </RevealText>
      <Reveal as="p" className="mt-5 text-base leading-8 text-[var(--product-muted)] sm:text-lg" delay={0.08} preset="text">
        {body}
      </Reveal>
    </div>
  );
}

function ProductPackshot({
  variant,
  size = "hero",
  animated = false
}: {
  variant: ProductSalesDemoDefinition["variants"]["items"][number];
  size?: "hero" | "compact";
  animated?: boolean;
}) {
  const reduceMotion = useReducedMotion();
  const isHero = size === "hero";

  return (
    <motion.div
      animate={
        reduceMotion || !animated
          ? undefined
          : {
              y: [0, -12, 0],
              rotate: [-1.4, 1.4, -1.4]
            }
      }
      className={cn("relative mx-auto w-full", isHero ? "max-w-[18.5rem] sm:max-w-[22rem]" : "max-w-[12rem] sm:max-w-[13.5rem]")}
      transition={{ duration: 8.5, ease: "easeInOut", repeat: Infinity }}
    >
      <div
        className={cn(
          "relative aspect-[0.72/1.22] overflow-visible",
          isHero ? "rounded-[38px] p-3 sm:rounded-[46px]" : "rounded-[30px] p-2.5"
        )}
        style={{ filter: `drop-shadow(0 32px 72px ${variant.glow})` }}
      >
        <div className="absolute inset-0 rounded-[inherit] bg-[radial-gradient(circle_at_50%_0%,rgba(255,255,255,0.18),transparent_42%),linear-gradient(180deg,rgba(255,255,255,0.02),transparent)]" />
        <div
          className={cn(
            "relative h-full overflow-hidden border border-white/10 bg-[#05070b]",
            isHero ? "rounded-[34px]" : "rounded-[26px]"
          )}
          style={{
            background: `linear-gradient(180deg, ${variant.glow}, rgba(8, 10, 15, 0.96) 34%, rgba(5, 7, 11, 0.98) 100%)`,
            boxShadow: `inset 0 1px 0 rgba(255,255,255,0.08), 0 36px 90px ${variant.glow}`
          }}
        >
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_0%,rgba(255,255,255,0.16),transparent_26%),linear-gradient(180deg,transparent,rgba(0,0,0,0.28)_42%,rgba(0,0,0,0.34)_100%)]" />
          <div
            className={cn(
              "absolute left-1/2 top-0 -translate-x-1/2 rounded-b-[26px] border border-white/10 bg-white/7 backdrop-blur-xl",
              isHero ? "h-8 w-[36%] sm:h-9" : "h-7 w-[38%]"
            )}
          />
          <div
            className="absolute inset-x-[12%] top-[19%] h-px"
            style={{ background: `linear-gradient(90deg, transparent, ${variant.tone}, transparent)` }}
          />
          <div
            className="absolute inset-x-[16%] top-[24%] h-[16%] rounded-full opacity-70 blur-3xl"
            style={{ backgroundColor: variant.tone }}
          />

          <div className={cn("relative flex h-full flex-col justify-between", isHero ? "p-6 sm:p-7" : "p-5")}>
            <div>
              <p className="text-[10px] uppercase tracking-[0.34em] text-white/58">{productSalesDemo.model.name}</p>
              <h3
                className={cn(
                  "mt-4 font-display leading-[0.9] tracking-[-0.06em] text-white",
                  isHero ? "text-[clamp(3.2rem,7vw,4.8rem)]" : "text-[2.35rem]"
                )}
              >
                PULSE
              </h3>
              <p className={cn("text-[var(--product-accent)]", isHero ? "text-base" : "text-sm")}>{variant.name}</p>
            </div>

            <div className="space-y-4">
              <div
                className="inline-flex rounded-full border border-white/10 px-3 py-1.5 text-[10px] uppercase tracking-[0.28em] text-white/76"
                style={{ backgroundColor: variant.glow }}
              >
                {variant.badge}
              </div>
              <div className="space-y-1">
                <p className="text-[10px] uppercase tracking-[0.28em] text-white/44">Perfil</p>
                <p className={cn("text-white/86", isHero ? "text-sm" : "text-xs")}>{variant.profile}</p>
              </div>
              <div className="flex items-end justify-between gap-4 border-t border-white/10 pt-4">
                <div>
                  <p className="text-[10px] uppercase tracking-[0.28em] text-white/44">Demo pack</p>
                  <p className={cn("text-white/64", isHero ? "text-xs" : "text-[11px]")}>Listo para checkout</p>
                </div>
                <p className={cn("font-semibold text-white", isHero ? "text-sm" : "text-xs")}>{variant.price}</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </motion.div>
  );
}

function StatCard({ label, value }: { label: string; value: string }) {
  return (
    <div className={cn(softPanelClassName, "px-4 py-4 sm:px-5")}>
      <p className="text-[10px] uppercase tracking-[0.28em] text-[var(--product-muted)]">{label}</p>
      <p className="mt-3 font-display text-[2rem] leading-[0.92] tracking-[-0.05em] text-[var(--product-ink)]">{value}</p>
    </div>
  );
}

function SpotlightCard({
  item,
  index
}: {
  item: ProductSalesDemoDefinition["hero"]["spotlight"][number];
  index: number;
}) {
  return (
    <motion.div
      className={cn(
        "rounded-[22px] border border-white/10 bg-white/6 px-4 py-4 text-left backdrop-blur-xl",
        index === 1 ? "md:-translate-y-4" : undefined
      )}
      transition={{ duration: 0.3, ease: premiumEase }}
      whileHover={{ y: -4 }}
    >
      <p className="text-[10px] uppercase tracking-[0.28em] text-white/44">{item.label}</p>
      <p className="mt-3 text-sm font-medium text-white/84">{item.value}</p>
    </motion.div>
  );
}

function VariantCard({
  variant,
  isActive,
  onSelect
}: {
  variant: ProductSalesDemoDefinition["variants"]["items"][number];
  isActive: boolean;
  onSelect: () => void;
}) {
  return (
    <motion.button
      aria-pressed={isActive}
      className={cn(
        "w-full rounded-[28px] border p-5 text-left transition duration-300 sm:p-6",
        isActive
          ? "border-white/16 bg-[linear-gradient(180deg,rgba(255,255,255,0.08),rgba(255,255,255,0.04))] shadow-[0_28px_80px_rgba(0,0,0,0.26)]"
          : "border-[var(--product-line)] bg-[linear-gradient(180deg,var(--product-panel-soft),rgba(8,10,14,0.46))] hover:-translate-y-1 hover:bg-white/7"
      )}
      onClick={onSelect}
      type="button"
      whileHover={{ y: isActive ? 0 : -4 }}
    >
      <div className="flex flex-wrap items-start justify-between gap-4">
        <div>
          <div className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/6 px-3 py-1.5 text-[10px] uppercase tracking-[0.28em] text-white/66">
            <span className="h-2 w-2 rounded-full" style={{ backgroundColor: variant.tone }} />
            {variant.badge}
          </div>
          <h3 className="mt-4 text-safe font-display text-[clamp(2rem,4vw,2.7rem)] leading-[0.92] tracking-[-0.05em] text-[var(--product-ink)]">
            {variant.name}
          </h3>
          <p className="mt-2 text-sm uppercase tracking-[0.24em] text-[var(--product-muted)]">{variant.profile}</p>
        </div>
        <div className="shrink-0 rounded-full border border-white/10 bg-white/6 px-4 py-2 text-sm font-semibold text-[var(--product-ink)]">
          {variant.price}
        </div>
      </div>

      <p className="mt-5 text-base leading-8 text-[var(--product-muted)]">{variant.description}</p>
      <p className="mt-3 text-sm leading-7 text-white/72">{variant.summary}</p>

      <div className="mt-5 flex flex-wrap gap-2">
        {variant.details.map((detail) => (
          <span
            className="rounded-full border border-white/10 bg-white/6 px-3 py-1.5 text-[11px] uppercase tracking-[0.22em] text-white/68"
            key={detail}
          >
            {detail}
          </span>
        ))}
      </div>
    </motion.button>
  );
}

function FaqItem({
  answer,
  isOpen,
  onToggle,
  question
}: {
  answer: string;
  isOpen: boolean;
  onToggle: () => void;
  question: string;
}) {
  return (
    <div className={cn(softPanelClassName, "overflow-hidden p-0")}>
      <button
        aria-expanded={isOpen}
        className="flex w-full items-center justify-between gap-4 px-5 py-5 text-left sm:px-6"
        onClick={onToggle}
        type="button"
      >
        <span className="max-w-[44rem] text-base font-medium leading-7 text-[var(--product-ink)] sm:text-lg">{question}</span>
        <span
          className={cn(
            "inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-white/10 bg-white/6 text-[var(--product-ink)] transition duration-300",
            isOpen ? "rotate-180" : undefined
          )}
        >
          <ChevronDown className="h-4 w-4" />
        </span>
      </button>
      <AnimatePresence initial={false}>
        {isOpen ? (
          <motion.div
            animate={{ height: "auto", opacity: 1 }}
            className="overflow-hidden"
            exit={{ height: 0, opacity: 0 }}
            initial={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.28, ease: premiumEase }}
          >
            <div className="px-5 pb-5 text-sm leading-7 text-[var(--product-muted)] sm:px-6 sm:pb-6 sm:text-base">{answer}</div>
          </motion.div>
        ) : null}
      </AnimatePresence>
    </div>
  );
}

export function ProductSalesDemoPage({ demo = productSalesDemo }: ProductSalesDemoPageProps) {
    const { locale: demoLocale } = useLocale();
const reduceMotion = useReducedMotion();
  const themeStyle = getThemeStyle(demo);
  const [selectedVariantId, setSelectedVariantId] = useState(demo.variants.items[0]?.id ?? "");
  const [openFaq, setOpenFaq] = useState(demo.faqs[0]?.question ?? "");
  const selectedVariant =
    demo.variants.items.find((item) => item.id === selectedVariantId) ?? demo.variants.items[0];

  const { scrollYProgress } = useScroll();
  const progress = useSpring(scrollYProgress, { stiffness: 160, damping: 30, mass: 0.22 });
  const stageY = useTransform(scrollYProgress, [0, 0.24], [0, 56]);
  const haloY = useTransform(scrollYProgress, [0, 0.24], [0, -28]);
  const stageRotate = useTransform(scrollYProgress, [0, 0.24], [0, -4]);

  return localizeDemoNode( (
    <main
      className="relative min-h-screen overflow-x-clip bg-[var(--product-bg)] text-[var(--product-ink)] [background-image:radial-gradient(circle_at_top,rgba(61,226,255,0.12),transparent_24%),radial-gradient(circle_at_82%_16%,rgba(125,92,255,0.14),transparent_22%),radial-gradient(circle_at_50%_100%,rgba(255,107,87,0.14),transparent_32%),linear-gradient(180deg,var(--product-bg),var(--product-bg-strong))]"
      style={themeStyle}
    >
      <motion.div
        className="fixed left-0 right-0 top-0 z-[70] h-[2px] origin-left bg-[linear-gradient(90deg,var(--product-accent),var(--product-accent-strong),var(--product-highlight))]"
        style={{ scaleX: progress }}
      />
      <div className="pointer-events-none absolute inset-0 bg-[linear-gradient(to_right,rgba(255,255,255,0.03)_1px,transparent_1px),linear-gradient(to_bottom,rgba(255,255,255,0.02)_1px,transparent_1px)] bg-[size:128px_128px] opacity-20" />
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_50%_0%,rgba(255,255,255,0.08),transparent_32%)] opacity-70" />

      <header className="sticky top-0 z-50 px-4 py-4 sm:px-6 lg:px-8">
        <div className="mx-auto flex max-w-[1780px] items-center justify-between gap-3 rounded-full border border-[var(--product-line)] bg-[rgba(6,8,12,0.72)] px-4 py-3 shadow-[0_18px_50px_rgba(0,0,0,0.28)] backdrop-blur-2xl sm:px-5">
          <div className="flex min-w-0 items-center gap-3">
            <Link className={cn(pillClassName, "shrink-0")} href={demo.backHref}>
              <ArrowLeft className="h-3.5 w-3.5" />
              Volver
            </Link>
            <div className="min-w-0">
              <p className="truncate text-[11px] uppercase tracking-[0.28em] text-[var(--product-muted)]">Demo producto</p>
              <p className="truncate text-sm font-semibold text-[var(--product-ink)]">{demo.model.name}</p>
            </div>
          </div>

          <nav className="hidden items-center gap-2 xl:flex">
            {demo.navigation.map((item) => (
              <Link
                className="rounded-full px-4 py-2 text-xs uppercase tracking-[0.24em] text-[var(--product-muted)] transition hover:bg-white/6 hover:text-[var(--product-ink)]"
                href={item.href}
                key={item.href}
              >
                {item.label}
              </Link>
            ))}
          </nav>

          <div className="flex items-center gap-2">
            <ProductDemoLinkButton
              className="hidden md:inline-flex"
              href={getSimilarRequestHrefFromQuoteHref(demo.quoteHref)}
              variant="secondary"
            >
              Contacto
            </ProductDemoLinkButton>
            <ProductDemoLinkButton href="#purchase">Comprar ahora</ProductDemoLinkButton>
          </div>
        </div>
      </header>

      <section className="relative px-4 pb-18 pt-8 sm:px-6 lg:px-8 lg:pb-24 lg:pt-10">
        <div className="mx-auto grid max-w-[1780px] gap-12 lg:grid-cols-[minmax(0,0.86fr)_minmax(0,1.14fr)] lg:items-center xl:gap-16">
          <div className="relative z-10">
            <Reveal preset="metric">
              <div className={pillClassName}>
                <Sparkles className="h-3.5 w-3.5 text-[var(--product-accent)]" />
                {demo.hero.eyebrow}
              </div>
            </Reveal>

            <RevealText
              as="h1"
              className="mt-6 max-w-[9ch] text-safe font-display text-[clamp(3.4rem,9vw,7.3rem)] leading-[0.84] tracking-[-0.065em] text-[var(--product-ink)]"
              delay={0.04}
            >
              {demo.hero.title}
            </RevealText>

            <Reveal as="p" className="mt-6 max-w-2xl text-xl leading-8 text-white/90 sm:text-2xl" delay={0.08} preset="text">
              {demo.hero.statement}
            </Reveal>

            <Reveal as="p" className="mt-5 max-w-2xl text-base leading-8 text-[var(--product-muted)] sm:text-lg" delay={0.12} preset="text">
              {demo.hero.description}
            </Reveal>

            <Reveal className="mt-6 flex flex-wrap gap-2" delay={0.16}>
              {demo.hero.badges.map((badge) => (
                <span
                  className="rounded-full border border-[var(--product-line)] bg-white/6 px-4 py-2 text-[10px] uppercase tracking-[0.26em] text-white/72"
                  key={badge}
                >
                  {badge}
                </span>
              ))}
            </Reveal>

            <RevealCta className="mt-8 flex flex-wrap gap-3" delay={0.2}>
              <Magnetic className="inline-flex">
                <ProductDemoLinkButton href="#purchase">
                  Shop now
                  <ArrowUpRight className="h-4 w-4" />
                </ProductDemoLinkButton>
              </Magnetic>
              <Magnetic className="inline-flex">
                <ProductDemoLinkButton href="#variants" variant="secondary">
                  Explore product
                </ProductDemoLinkButton>
              </Magnetic>
                <ProductDemoLinkButton href="#benefits" variant="ghost">
                  Ver beneficios
                </ProductDemoLinkButton>
            </RevealCta>

            <Reveal className="mt-10 grid gap-3 sm:grid-cols-3" delay={0.24}>
              {demo.hero.stats.map((stat) => (
                <StatCard key={stat.label} label={stat.label} value={stat.value} />
              ))}
            </Reveal>

            <Reveal className={cn(panelClassName, "mt-10 p-5 sm:p-6")} delay={0.28} preset="card">
              <div className="grid gap-6 lg:grid-cols-[0.9fr_1.1fr] lg:items-start">
                <div>
                  <p className="text-[10px] uppercase tracking-[0.28em] text-[var(--product-muted)]">{demo.demoMeta.title}</p>
                  <p className="mt-4 text-sm leading-7 text-white/80 sm:text-base">{demo.demoMeta.description}</p>
                </div>
                <div className="grid gap-4 sm:grid-cols-2">
                  <div>
                    <p className="text-[10px] uppercase tracking-[0.28em] text-[var(--product-muted)]">Adaptable a</p>
                    <div className="mt-3 flex flex-wrap gap-2">
                      {demo.demoMeta.adaptableTo.map((item) => (
                        <span
                          className="rounded-full border border-white/10 bg-white/6 px-3 py-1.5 text-[11px] uppercase tracking-[0.22em] text-white/68"
                          key={item}
                        >
                          {item}
                        </span>
                      ))}
                    </div>
                  </div>
                  <div>
                    <p className="text-[10px] uppercase tracking-[0.28em] text-[var(--product-muted)]">Preparada para</p>
                    <div className="mt-3 grid gap-2">
                      {demo.demoMeta.integrations.map((item) => (
                        <div className="flex items-center gap-2 text-sm text-white/72" key={item}>
                          <Check className="h-4 w-4 text-[var(--product-accent)]" />
                          {item}
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            </Reveal>
          </div>

          <div className="relative lg:min-h-[48rem]">
            <motion.div
              className={cn(panelClassName, "relative overflow-hidden px-4 py-5 sm:px-6 sm:py-6 lg:px-8 lg:py-8")}
              style={reduceMotion ? undefined : { y: stageY, rotate: stageRotate }}
            >
              <motion.div
                className="absolute inset-x-[14%] top-[4%] h-36 rounded-full opacity-70 blur-3xl"
                style={
                  reduceMotion
                    ? { backgroundColor: selectedVariant.tone }
                    : {
                        y: haloY,
                        backgroundColor: selectedVariant.tone
                      }
                }
              />
              <div className="relative flex flex-wrap items-center justify-between gap-3">
                <div className={pillClassName}>
                  <ShieldCheck className="h-3.5 w-3.5 text-[var(--product-accent)]" />
                  Premium showcase
                </div>
                <div className="inline-flex rounded-full border border-white/10 bg-white/6 px-4 py-2 text-[10px] uppercase tracking-[0.28em] text-white/72">
                  {selectedVariant.name} · {selectedVariant.price}
                </div>
              </div>

              <div className="relative flex min-h-[26rem] items-center justify-center py-10 sm:min-h-[34rem]">
                <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_40%,rgba(255,255,255,0.06),transparent_30%)]" />
                <div className="absolute inset-x-[10%] top-[14%] hidden h-48 rounded-full border border-white/8 sm:block" />
                <div className="absolute inset-x-[18%] top-[22%] hidden h-32 rounded-full border border-white/6 sm:block" />

                <div className="absolute left-0 top-10 hidden max-w-[12rem] rounded-[24px] border border-white/10 bg-[rgba(7,10,15,0.72)] p-4 backdrop-blur-xl sm:block">
                  <p className="text-[10px] uppercase tracking-[0.28em] text-white/44">Top signal</p>
                  <p className="mt-3 text-sm leading-7 text-white/80">Hero de producto con foco inmediato y lectura limpia de valor.</p>
                </div>

                <div className="absolute right-0 top-16 hidden max-w-[12rem] rounded-[24px] border border-white/10 bg-[rgba(7,10,15,0.72)] p-4 backdrop-blur-xl md:block">
                  <p className="text-[10px] uppercase tracking-[0.28em] text-white/44">Selected drop</p>
                  <p className="mt-3 text-sm font-medium text-white/84">{selectedVariant.badge}</p>
                  <p className="mt-2 text-sm leading-7 text-white/68">{selectedVariant.ctaNote}</p>
                </div>

                <ProductPackshot animated size="hero" variant={selectedVariant} />
              </div>

              <div className="grid gap-3 md:grid-cols-3">
                {demo.hero.spotlight.map((item, index) => (
                  <SpotlightCard index={index} item={item} key={item.label} />
                ))}
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      <section className="px-4 py-18 sm:px-6 lg:px-8" id="benefits">
        <div className="mx-auto max-w-[1780px] space-y-10">
          <ProductSectionIntro
            body={demo.valueProps.body}
            eyebrow="Why this product"
            title={demo.valueProps.heading}
          />

          <AnimatedGrid className="grid gap-4 md:grid-cols-2 2xl:grid-cols-4" delay={0.06} stagger={0.06}>
            {demo.valueProps.items.map((item, index) => (
              <article className={cn(softPanelClassName, "flex h-full flex-col p-5 sm:p-6")} key={item.title}>
                <div className="flex items-start justify-between gap-4">
                  <div className={pillClassName}>{item.eyebrow}</div>
                  <div className="font-display text-[2rem] leading-none tracking-[-0.04em] text-white/18">{item.metric}</div>
                </div>
                <h3 className="mt-6 max-w-[14ch] text-safe font-display text-[clamp(2rem,3vw,2.65rem)] leading-[0.94] tracking-[-0.05em] text-[var(--product-ink)]">
                  {item.title}
                </h3>
                <p className="mt-4 text-sm leading-7 text-[var(--product-muted)] sm:text-base">{item.body}</p>
                <div className="mt-auto pt-8">
                  <div className="h-px bg-[linear-gradient(90deg,var(--product-accent),transparent)]" />
                </div>
              </article>
            ))}
          </AnimatedGrid>
        </div>
      </section>

      <section className="px-4 py-18 sm:px-6 lg:px-8" id="highlights">
        <div className="mx-auto max-w-[1780px] space-y-10">
          <ProductSectionIntro
            body={demo.highlights.body}
            eyebrow="Product highlights"
            title={demo.highlights.heading}
          />

          <div className="grid gap-6 xl:grid-cols-[1.08fr_0.92fr]">
            <Reveal className={cn(panelClassName, "overflow-hidden p-6 sm:p-8")} preset="card">
              <div className="absolute inset-0 bg-[radial-gradient(circle_at_10%_0%,rgba(61,226,255,0.1),transparent_26%),radial-gradient(circle_at_100%_0%,rgba(255,107,87,0.08),transparent_28%)]" />
              <div className="relative grid gap-8 xl:grid-cols-[1fr_auto] xl:items-end">
                <div>
                  <div className={pillClassName}>{demo.highlights.editorial.eyebrow}</div>
                  <h3 className="mt-6 max-w-[12ch] text-safe font-display text-[clamp(2.6rem,5vw,4.5rem)] leading-[0.9] tracking-[-0.055em] text-[var(--product-ink)]">
                    {demo.highlights.editorial.title}
                  </h3>
                  <p className="mt-5 max-w-2xl text-base leading-8 text-[var(--product-muted)] sm:text-lg">{demo.highlights.editorial.body}</p>
                </div>
                <div className="rounded-[26px] border border-white/10 bg-white/6 p-5 backdrop-blur-xl xl:max-w-[22rem]">
                  <p className="text-[10px] uppercase tracking-[0.28em] text-white/44">Editorial block</p>
                  <p className="mt-4 text-sm leading-7 text-white/74">
                    Usa este espacio para ingredientes, materiales, origen, proceso o diferenciadores clave.
                  </p>
                </div>
              </div>

              <div className="mt-8 grid gap-3 md:grid-cols-3">
                {demo.highlights.editorial.bullets.map((bullet) => (
                  <div className="rounded-[22px] border border-white/10 bg-white/6 px-4 py-4 text-sm leading-7 text-white/74" key={bullet}>
                    <div className="flex items-start gap-2">
                      <Check className="mt-1 h-4 w-4 shrink-0 text-[var(--product-accent)]" />
                      <span>{bullet}</span>
                    </div>
                  </div>
                ))}
              </div>
            </Reveal>

            <AnimatedGrid className="grid gap-4" delay={0.08} stagger={0.06}>
              {demo.highlights.cards.map((card) => (
                <article className={cn(softPanelClassName, "flex h-full flex-col p-5 sm:p-6")} key={card.title}>
                  <div className="flex items-center justify-between gap-4">
                    <div className={pillClassName}>{card.eyebrow}</div>
                    <div className="rounded-full border border-white/10 bg-white/6 px-3 py-1.5 text-[11px] uppercase tracking-[0.24em] text-white/70">
                      {card.stat}
                    </div>
                  </div>
                  <h3 className="mt-6 max-w-[14ch] text-safe font-display text-[clamp(2rem,4vw,2.9rem)] leading-[0.94] tracking-[-0.05em] text-[var(--product-ink)]">
                    {card.title}
                  </h3>
                  <p className="mt-4 text-sm leading-7 text-[var(--product-muted)] sm:text-base">{card.body}</p>
                </article>
              ))}
            </AnimatedGrid>
          </div>
        </div>
      </section>

      <section className="px-4 py-18 sm:px-6 lg:px-8" id="variants">
        <div className="mx-auto max-w-[1780px] space-y-10">
          <ProductSectionIntro
            body={demo.variants.body}
            eyebrow="Product showcase"
            title={demo.variants.heading}
          />

          <div className="grid gap-6 xl:grid-cols-[0.9fr_1.1fr] xl:items-start">
            <Reveal className="xl:sticky xl:top-24" preset="card">
              <div className={cn(panelClassName, "p-5 sm:p-6 lg:p-8")}>
                <AnimatePresence mode="wait">
                  <motion.div
                    animate={{ opacity: 1, y: 0 }}
                    className="space-y-6"
                    exit={{ opacity: 0, y: 12 }}
                    initial={{ opacity: 0, y: 12 }}
                    key={selectedVariant.id}
                    transition={{ duration: 0.28, ease: premiumEase }}
                  >
                    <div className="flex flex-wrap items-start justify-between gap-4">
                      <div>
                        <p className="text-[10px] uppercase tracking-[0.28em] text-[var(--product-muted)]">Selected variant</p>
                        <h3 className="mt-4 text-safe font-display text-[clamp(2.6rem,5vw,4.1rem)] leading-[0.9] tracking-[-0.055em] text-[var(--product-ink)]">
                          {selectedVariant.name}
                        </h3>
                        <p className="mt-3 text-sm uppercase tracking-[0.24em] text-white/66">{selectedVariant.profile}</p>
                      </div>
                      <div className="rounded-full border border-white/10 bg-white/6 px-4 py-2 text-sm font-semibold text-[var(--product-ink)]">
                        {selectedVariant.price}
                      </div>
                    </div>

                    <div className="grid gap-5 lg:grid-cols-[auto_1fr] lg:items-center">
                      <ProductPackshot size="compact" variant={selectedVariant} />
                      <div className="space-y-4">
                        <p className="text-base leading-8 text-[var(--product-muted)]">{selectedVariant.description}</p>
                        <p className="text-sm leading-7 text-white/74">{selectedVariant.summary}</p>
                        <div className="grid gap-2">
                          {selectedVariant.details.map((detail) => (
                            <div className="flex items-start gap-2 text-sm text-white/76" key={detail}>
                              <Check className="mt-1 h-4 w-4 shrink-0 text-[var(--product-accent)]" />
                              {detail}
                            </div>
                          ))}
                        </div>
                      </div>
                    </div>

                    <div className="grid gap-3 sm:grid-cols-2">
                      <ProductDemoLinkButton href="#purchase">Add to starter panel</ProductDemoLinkButton>
                      <ProductDemoLinkButton href={demo.quoteHref} variant="secondary">
                        Adapt this demo
                      </ProductDemoLinkButton>
                    </div>
                  </motion.div>
                </AnimatePresence>
              </div>
            </Reveal>

            <AnimatedGrid className="grid gap-4" delay={0.08} stagger={0.05}>
              {demo.variants.items.map((variant) => (
                <VariantCard
                  isActive={variant.id === selectedVariant.id}
                  key={variant.id}
                  onSelect={() => setSelectedVariantId(variant.id)}
                  variant={variant}
                />
              ))}
            </AnimatedGrid>
          </div>
        </div>
      </section>

      <section className="px-4 py-18 sm:px-6 lg:px-8" id="how-it-works">
        <div className="mx-auto max-w-[1780px] space-y-10">
          <ProductSectionIntro
            body={demo.usage.body}
            eyebrow="How it works"
            title={demo.usage.heading}
            align="center"
          />

          <AnimatedGrid className="grid gap-4 lg:grid-cols-3" delay={0.08} stagger={0.06}>
            {demo.usage.steps.map((step, index) => (
              <article className={cn(softPanelClassName, "relative h-full p-5 sm:p-6")} key={step.title}>
                <div className="absolute right-5 top-5 font-display text-[2.4rem] leading-none tracking-[-0.05em] text-white/12">
                  0{index + 1}
                </div>
                <div className={pillClassName}>{step.title}</div>
                <p className="mt-6 max-w-[14ch] text-safe font-display text-[clamp(2rem,4vw,2.8rem)] leading-[0.94] tracking-[-0.05em] text-[var(--product-ink)]">
                  {step.body}
                </p>
                <p className="mt-4 text-sm leading-7 text-[var(--product-muted)] sm:text-base">{step.detail}</p>
              </article>
            ))}
          </AnimatedGrid>
        </div>
      </section>

      <section className="px-4 py-18 sm:px-6 lg:px-8" id="reviews">
        <div className="mx-auto max-w-[1780px] space-y-10">
          <ProductSectionIntro
            body={demo.proof.body}
            eyebrow="Social proof"
            title={demo.proof.heading}
          />

          <Reveal className={cn(panelClassName, "p-5 sm:p-6 lg:p-8")} preset="card">
            <div className="grid gap-4 lg:grid-cols-[0.9fr_1.1fr] lg:items-start">
              <div className="grid gap-4 sm:grid-cols-3 lg:grid-cols-1">
                {demo.proof.stats.map((stat, index) => (
                  <div className={cn(softPanelClassName, "p-4 sm:p-5")} key={stat.label}>
                    <div className="flex items-center justify-between gap-3">
                      <p className="text-[10px] uppercase tracking-[0.28em] text-[var(--product-muted)]">{stat.label}</p>
                      {index === 0 ? <Star className="h-4 w-4 text-[var(--product-highlight)]" /> : null}
                      {index === 1 ? <Zap className="h-4 w-4 text-[var(--product-accent)]" /> : null}
                      {index === 2 ? <Truck className="h-4 w-4 text-[var(--product-highlight)]" /> : null}
                    </div>
                    <p className="mt-4 font-display text-[2.5rem] leading-[0.92] tracking-[-0.05em] text-[var(--product-ink)]">{stat.value}</p>
                  </div>
                ))}
              </div>

              <div className="grid gap-4 lg:grid-cols-3">
                {demo.proof.reviews.map((review) => (
                  <motion.article
                    className={cn(softPanelClassName, "h-full p-5 sm:p-6")}
                    key={review.name}
                    transition={{ duration: 0.3, ease: premiumEase }}
                    whileHover={{ y: -4 }}
                  >
                    <div className="flex items-center gap-1 text-[var(--product-highlight)]">
                      <Star className="h-4 w-4 fill-current" />
                      <Star className="h-4 w-4 fill-current" />
                      <Star className="h-4 w-4 fill-current" />
                      <Star className="h-4 w-4 fill-current" />
                      <Star className="h-4 w-4 fill-current" />
                    </div>
                    <p className="mt-5 text-sm leading-7 text-white/82 sm:text-base">"{review.quote}"</p>
                    <div className="mt-6 border-t border-white/10 pt-4">
                      <p className="font-medium text-[var(--product-ink)]">{review.name}</p>
                      <p className="text-sm text-[var(--product-muted)]">{review.role}</p>
                    </div>
                  </motion.article>
                ))}
              </div>
            </div>

            <div className="mt-6 flex flex-wrap gap-2 border-t border-white/10 pt-6">
              {demo.proof.trustMarks.map((item) => (
                <span
                  className="rounded-full border border-white/10 bg-white/6 px-3 py-1.5 text-[11px] uppercase tracking-[0.22em] text-white/68"
                  key={item}
                >
                  {item}
                </span>
              ))}
            </div>
          </Reveal>
        </div>
      </section>

      <section className="px-4 py-18 sm:px-6 lg:px-8" id="brand">
        <div className="mx-auto max-w-[1780px]">
          <div className="grid gap-6 xl:grid-cols-[0.92fr_1.08fr]">
            <Reveal className={cn(panelClassName, "p-6 sm:p-8")} preset="card">
              <div className={pillClassName}>{demo.brandStory.eyebrow}</div>
              <h2 className="mt-6 max-w-[12ch] text-safe font-display text-[clamp(2.7rem,5vw,4.8rem)] leading-[0.9] tracking-[-0.055em] text-[var(--product-ink)]">
                {demo.brandStory.title}
              </h2>
              <p className="mt-5 max-w-2xl text-base leading-8 text-[var(--product-muted)] sm:text-lg">{demo.brandStory.body}</p>

              <div className="mt-8 grid gap-4">
                {demo.brandStory.pillars.map((pillar, index) => (
                  <div className={cn(softPanelClassName, "p-5")} key={pillar.title}>
                    <div className="flex items-start justify-between gap-4">
                      <div>
                        <p className="text-[10px] uppercase tracking-[0.28em] text-white/44">0{index + 1}</p>
                        <h3 className="mt-3 text-xl font-medium text-[var(--product-ink)]">{pillar.title}</h3>
                        <p className="mt-3 text-sm leading-7 text-[var(--product-muted)]">{pillar.body}</p>
                      </div>
                      {index === 0 ? <Sparkles className="h-5 w-5 text-[var(--product-accent)]" /> : null}
                      {index === 1 ? <Package className="h-5 w-5 text-[var(--product-accent)]" /> : null}
                      {index === 2 ? <ShoppingBag className="h-5 w-5 text-[var(--product-accent)]" /> : null}
                    </div>
                  </div>
                ))}
              </div>
            </Reveal>

            <Reveal className={cn(panelClassName, "p-6 sm:p-8")} preset="card">
              <div className="grid gap-6 lg:grid-cols-[1fr_auto] lg:items-end">
                <div>
                  <div className={pillClassName}>Direcciones de marca</div>
                  <h2 className="mt-6 max-w-[12ch] text-safe font-display text-[clamp(2.6rem,5vw,4.2rem)] leading-[0.9] tracking-[-0.055em] text-[var(--product-ink)]">
                    Un mismo sistema visual para varias categorias de producto.
                  </h2>
                </div>
                <div className="rounded-[22px] border border-white/10 bg-white/6 px-4 py-4 text-sm leading-7 text-white/72">
                  Ajusta colores, copy, claims y packshot sin rehacer la estructura.
                </div>
              </div>

              <div className="mt-8 grid gap-4 md:grid-cols-2">
                {demo.brandStory.presets.map((preset) => (
                  <article className={cn(softPanelClassName, "p-5")} key={preset.key}>
                    <div className="flex items-center justify-between gap-3">
                      <div>
                        <p className="text-[10px] uppercase tracking-[0.28em] text-white/44">{preset.category}</p>
                        <h3 className="mt-3 text-xl font-medium text-[var(--product-ink)]">{preset.label}</h3>
                      </div>
                      <span className="h-10 w-10 rounded-full border border-white/10" style={{ backgroundColor: preset.accent }} />
                    </div>
                    <p className="mt-4 text-sm leading-7 text-[var(--product-muted)]">{preset.note}</p>
                  </article>
                ))}
              </div>

              <div className="mt-8 grid gap-3 sm:grid-cols-2">
                {demo.demoMeta.integrations.map((item) => (
                  <div className="flex items-center gap-2 rounded-[18px] border border-white/10 bg-white/6 px-4 py-3 text-sm text-white/74" key={item}>
                    <Gauge className="h-4 w-4 text-[var(--product-accent)]" />
                    {item}
                  </div>
                ))}
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      <section className="px-4 py-18 sm:px-6 lg:px-8" id="faq">
        <div className="mx-auto max-w-[1180px] space-y-10">
          <ProductSectionIntro
            align="center"
            body="Shipping, materiales, ingredientes, suscripcion, devoluciones o compatibilidad pueden vivir aqui con un formato limpio y facil de recorrer."
            eyebrow="FAQ"
            title="Preguntas frecuentes preparadas para objeciones reales de e-commerce."
          />

          <div className="grid gap-4">
            {demo.faqs.map((faq) => (
              <FaqItem
                answer={faq.answer}
                isOpen={openFaq === faq.question}
                key={faq.question}
                onToggle={() => setOpenFaq((current) => (current === faq.question ? "" : faq.question))}
                question={faq.question}
              />
            ))}
          </div>
        </div>
      </section>

      <section className="px-4 pb-28 pt-18 sm:px-6 lg:px-8" id="purchase">
        <div className="mx-auto max-w-[1780px]">
          <div className={cn(panelClassName, "overflow-hidden p-6 sm:p-8 lg:p-10")}>
            <div className="grid gap-8 xl:grid-cols-[1fr_0.86fr] xl:items-end">
              <div>
                <div className={pillClassName}>Final CTA</div>
                <h2 className="mt-6 max-w-[10ch] text-safe font-display text-[clamp(3rem,6vw,5.6rem)] leading-[0.88] tracking-[-0.06em] text-[var(--product-ink)]">
                  {demo.finalCta.heading}
                </h2>
                <p className="mt-6 max-w-2xl text-base leading-8 text-[var(--product-muted)] sm:text-lg">{demo.finalCta.body}</p>

                <div className="mt-6 flex flex-wrap gap-2">
                  {demo.finalCta.chips.map((chip) => (
                    <span
                      className="rounded-full border border-white/10 bg-white/6 px-3 py-1.5 text-[11px] uppercase tracking-[0.22em] text-white/68"
                      key={chip}
                    >
                      {chip}
                    </span>
                  ))}
                </div>

                <RevealCta className="mt-8 flex flex-wrap gap-3">
                  <ProductDemoLinkButton href="#variants">
                    Shop now
                    <ArrowUpRight className="h-4 w-4" />
                  </ProductDemoLinkButton>
                  <ProductDemoLinkButton href={demo.quoteHref} variant="secondary">
                    Solicitar esta demo
                  </ProductDemoLinkButton>
                </RevealCta>

                <p className="mt-6 text-sm leading-7 text-white/68">{demo.finalCta.note}</p>
              </div>

              <div className={cn(softPanelClassName, "p-5 sm:p-6")}>
                <div className="flex flex-wrap items-start justify-between gap-4">
                  <div>
                    <p className="text-[10px] uppercase tracking-[0.28em] text-[var(--product-muted)]">Purchase panel</p>
                    <h3 className="mt-4 text-safe font-display text-[clamp(2.4rem,4vw,3.5rem)] leading-[0.92] tracking-[-0.055em] text-[var(--product-ink)]">
                      {selectedVariant.name}
                    </h3>
                    <p className="mt-2 text-sm uppercase tracking-[0.24em] text-white/66">{selectedVariant.profile}</p>
                  </div>
                  <div className="rounded-full border border-white/10 bg-white/6 px-4 py-2 text-sm font-semibold text-[var(--product-ink)]">
                    {selectedVariant.price}
                  </div>
                </div>

                <div className="mt-6 grid gap-4 lg:grid-cols-[auto_1fr] lg:items-center">
                  <ProductPackshot size="compact" variant={selectedVariant} />
                  <div className="space-y-4">
                    {demo.finalCta.included.map((item) => (
                      <div className="flex items-start gap-2 text-sm text-white/76" key={item}>
                        <Check className="mt-1 h-4 w-4 shrink-0 text-[var(--product-accent)]" />
                        {item}
                      </div>
                    ))}
                  </div>
                </div>

                <div className="mt-6 grid gap-3 sm:grid-cols-2">
                  <div className="rounded-[22px] border border-white/10 bg-white/6 p-4">
                    <p className="text-[10px] uppercase tracking-[0.28em] text-white/44">Referencia</p>
                    <p className="mt-3 text-sm leading-7 text-white/74">{demo.demoMeta.title}</p>
                  </div>
                  <div className="rounded-[22px] border border-white/10 bg-white/6 p-4">
                    <p className="text-[10px] uppercase tracking-[0.28em] text-white/44">Siguiente paso</p>
                    <p className="mt-3 text-sm leading-7 text-white/74">Cart, checkout, inventario, bundles y suscripcion.</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <footer className="border-t border-white/8 px-4 pb-24 pt-8 text-white/62 sm:px-6 lg:px-8 lg:pb-10">
        <div className="mx-auto flex max-w-[1780px] flex-col gap-6 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <p className="text-[10px] uppercase tracking-[0.28em] text-white/42">{demo.pageMeta.businessName}</p>
            <p className="mt-3 max-w-2xl text-sm leading-7">{demo.footer.tagline}</p>
          </div>
          <div className="flex flex-wrap gap-4 text-sm">
            {demo.footer.links.map((link) => (
              <Link className="transition hover:text-white" href={link.href} key={link.href}>
                {link.label}
              </Link>
            ))}
          </div>
        </div>
      </footer>

      <RevealCta className="fixed inset-x-3 bottom-[max(0.85rem,env(safe-area-inset-bottom))] z-40 md:hidden" delay={0.22}>
        <div className="mx-auto flex max-w-md items-center justify-between gap-4 rounded-full border border-[var(--product-line)] bg-[rgba(7,9,13,0.88)] px-4 py-3 shadow-[0_24px_60px_rgba(0,0,0,0.32)] backdrop-blur-2xl">
          <div className="min-w-0">
            <p className="text-[10px] uppercase tracking-[0.24em] text-[var(--product-muted)]">Seleccion</p>
            <p className="truncate text-sm font-medium text-[var(--product-ink)]">
              {selectedVariant.name} · {selectedVariant.price}
            </p>
          </div>
          <ProductDemoLinkButton className="shrink-0 px-5 py-2.5 text-xs" href="#purchase">
            Comprar
          </ProductDemoLinkButton>
        </div>
      </RevealCta>
      <CatalogDemoBridge backHref={demo.backHref} businessName={demo.pageMeta.businessName} quoteHref={demo.quoteHref} sector={demo.pageMeta.sector} />
    </main>
  ), { locale: demoLocale });
}
