"use client";

import type { CSSProperties, ReactNode } from "react";
import { useActionState } from "react";
import Image from "next/image";
import Link from "next/link";
import { motion, useReducedMotion, useScroll, useTransform } from "framer-motion";
import { useFormStatus } from "react-dom";
import {
  ArrowLeft,
  ArrowUpRight,
  Check,
  Leaf,
  Package,
  RefreshCcw,
  ShieldCheck,
  Sparkles,
  Star,
  Truck
} from "lucide-react";

import { CatalogDemoBridge } from "@/components/demo/catalog-demo-bridge";
import { FormRuntimeMetadataFields } from "@/components/marketing/form-runtime-metadata-fields";
import { AnimatedGrid } from "@/components/motion/stagger";
import { Reveal, RevealCta, RevealText, premiumEase } from "@/components/motion/reveal";
import { submitNewsletterLeadAction } from "@/lib/actions/forms";
import { idleActionState } from "@/lib/actions/shared";
import { minimalShopDemo, type MinimalShopDemoDefinition } from "@/lib/demo/minimal-shop-demo";
import { legalRoutes } from "@/lib/legal/config";
import {
  getSimilarRequestHrefFromQuoteHref,
  shouldUseDocumentNavigationHref
} from "@/lib/marketing/similar-request";
import { cn } from "@/lib/utils";
import { useLocale } from "@/components/i18n/locale-provider";
import { localizeDemoNode } from "@/lib/i18n/demo-translations";

type MinimalShopDemoPageProps = {
  demo?: MinimalShopDemoDefinition;
};

const containerClass = "mx-auto w-full max-w-[1560px] px-4 sm:px-6 lg:px-8";
const sectionClass = "relative py-16 sm:py-20 lg:py-28";
const displayFontClass = "[font-family:var(--shop-font-display)]";
const bodyFontClass = "[font-family:var(--shop-font-body)]";
const softPanelClass =
  "rounded-[30px] border border-[color:var(--shop-line)] bg-[color:var(--shop-panel)] shadow-[0_22px_72px_rgba(61,47,32,0.08)] backdrop-blur-2xl";
const strongPanelClass =
  "rounded-[36px] border border-[color:var(--shop-line-strong)] bg-[linear-gradient(180deg,var(--shop-panel),rgba(255,252,247,0.96))] shadow-[0_34px_110px_rgba(61,47,32,0.12)] backdrop-blur-2xl";
const darkPanelClass =
  "rounded-[38px] border border-white/10 bg-[linear-gradient(180deg,rgba(22,18,16,0.94),rgba(14,11,10,0.96))] text-[#f6efe7] shadow-[0_38px_120px_rgba(14,9,7,0.34)]";
const pillClass =
  "inline-flex items-center gap-2 rounded-full border border-[color:var(--shop-line)] bg-white/76 px-4 py-2 text-[10px] font-medium uppercase tracking-[0.3em] text-[color:var(--shop-muted)]";

function getThemeStyle(demo: MinimalShopDemoDefinition): CSSProperties {
  const palette = demo.palette;

  return {
    ["--shop-bg" as string]: palette.bg,
    ["--shop-bg-soft" as string]: palette.bgSoft,
    ["--shop-bg-strong" as string]: palette.bgStrong,
    ["--shop-panel" as string]: palette.panel,
    ["--shop-panel-soft" as string]: palette.panelSoft,
    ["--shop-line" as string]: palette.line,
    ["--shop-line-strong" as string]: palette.lineStrong,
    ["--shop-ink" as string]: palette.ink,
    ["--shop-muted" as string]: palette.muted,
    ["--shop-accent" as string]: palette.accent,
    ["--shop-accent-soft" as string]: palette.accentSoft,
    ["--shop-accent-strong" as string]: palette.accentStrong,
    ["--shop-sage" as string]: palette.sage,
    ["--shop-sand" as string]: palette.sand,
    ["--shop-cocoa" as string]: palette.cocoa,
    ["--shop-cta-ink" as string]: palette.ctaInk,
    ["--shop-font-display" as string]: "\"Iowan Old Style\", \"Palatino Linotype\", \"Book Antiqua\", Georgia, serif",
    ["--shop-font-body" as string]: "\"Avenir Next\", \"Plus Jakarta Sans\", \"Segoe UI\", sans-serif",
    colorScheme: "light"
  };
}

function ShopButton({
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
  const classes =
    variant === "primary"
      ? "border-transparent bg-[linear-gradient(135deg,var(--shop-accent-strong),var(--shop-cocoa))] text-[color:var(--shop-cta-ink)] shadow-[0_18px_42px_rgba(109,91,76,0.18)] hover:-translate-y-0.5 hover:brightness-[1.03]"
      : variant === "secondary"
        ? "border border-[color:var(--shop-line-strong)] bg-white/78 text-[color:var(--shop-ink)] hover:-translate-y-0.5 hover:bg-white"
        : "border border-transparent bg-transparent text-[color:var(--shop-muted)] hover:bg-white/72 hover:text-[color:var(--shop-ink)]";

  const classNames = cn(
    "inline-flex min-h-12 items-center justify-center gap-2 rounded-full px-6 text-sm font-medium tracking-[0.02em] transition duration-300",
    classes,
    className
  );

  if (shouldUseDocumentNavigationHref(href)) {
    return (
      <a className={classNames} href={href}>
        {children}
      </a>
    );
  }

  return (
    <Link className={classNames} href={href}>
      {children}
    </Link>
  );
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
  return <div className={cn(strong ? strongPanelClass : softPanelClass, className)}>{children}</div>;
}

function SectionIntro({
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
        <span className={cn(pillClass, align === "center" ? "justify-center" : undefined)}>
          <Sparkles className="h-3.5 w-3.5 text-[color:var(--shop-accent-strong)]" />
          {eyebrow}
        </span>
      </Reveal>
      <RevealText
        as="h2"
        className={cn(
          displayFontClass,
          "mt-5 text-[clamp(2.8rem,5vw,5rem)] leading-[0.9] tracking-[-0.055em] text-[color:var(--shop-ink)]",
          align === "center" ? "mx-auto max-w-[12ch]" : "max-w-[12ch]"
        )}
      >
        {title}
      </RevealText>
      <Reveal as="p" className="mt-5 text-base leading-8 text-[color:var(--shop-muted)] sm:text-lg" delay={0.08} preset="text">
        {body}
      </Reveal>
    </div>
  );
}

function TopBar({ demo }: { demo: MinimalShopDemoDefinition }) {
  return (
    <div className="sticky top-0 z-40 px-3 pt-3 sm:px-6 sm:pt-5 lg:px-8">
      <div className={containerClass}>
        <div className="flex items-center justify-between gap-3 rounded-full border border-[color:var(--shop-line)] bg-[rgba(251,248,244,0.8)] px-3 py-3 shadow-[0_18px_40px_rgba(61,47,32,0.06)] backdrop-blur-2xl sm:px-4">
          <Link
            className="inline-flex min-h-10 items-center gap-2 rounded-full px-3 text-sm text-[color:var(--shop-muted)] transition duration-300 hover:bg-white/80 hover:text-[color:var(--shop-ink)]"
            href={demo.backHref}
          >
            <ArrowLeft className="h-4 w-4" />
            Volver al catalogo
          </Link>

          <div className="hidden items-center gap-6 lg:flex">
            {demo.navigation.map((item, index) => (
              <Link
                className="text-sm text-[color:var(--shop-muted)] transition duration-300 hover:text-[color:var(--shop-ink)]"
                href={item.href}
                key={`${item.href}-${item.label}-${index}`}
              >
                {item.label}
              </Link>
            ))}
          </div>

          <ShopButton
            className="min-h-10 px-4 text-xs sm:px-5 sm:text-sm"
            href={getSimilarRequestHrefFromQuoteHref(demo.quoteHref)}
            variant="secondary"
          >
            Contacto
          </ShopButton>
        </div>
      </div>
    </div>
  );
}

function StatCard({ label, value }: { label: string; value: string }) {
  return (
    <Surface className="px-4 py-4 sm:px-5">
      <p className="text-[10px] uppercase tracking-[0.28em] text-[color:var(--shop-muted)]">{label}</p>
      <p className={cn(displayFontClass, "mt-3 text-[2rem] leading-[0.92] tracking-[-0.05em] text-[color:var(--shop-ink)]")}>{value}</p>
    </Surface>
  );
}

function Packshot({
  product,
  size = "card"
}: {
  product: MinimalShopDemoDefinition["featuredProducts"]["items"][number];
  size?: "hero" | "card" | "compact";
}) {
  const isHero = size === "hero";
  const isCompact = size === "compact";
  const bodyRadius =
    product.packshot.kind === "jar" ? "rounded-[2rem]" : product.packshot.kind === "dropper" ? "rounded-[2.25rem]" : "rounded-[3rem]";
  const shellWidth =
    product.packshot.kind === "jar"
      ? isHero
        ? "w-[66%]"
        : isCompact
          ? "w-[68%]"
          : "w-[72%]"
      : product.packshot.kind === "dropper"
        ? isHero
          ? "w-[34%]"
          : "w-[38%]"
        : product.packshot.kind === "pump"
          ? isHero
            ? "w-[44%]"
            : "w-[48%]"
          : isHero
            ? "w-[38%]"
            : "w-[42%]";
  const shellHeight =
    product.packshot.kind === "jar"
      ? isHero
        ? "h-[32%]"
        : "h-[28%]"
      : product.packshot.kind === "dropper"
        ? isHero
          ? "h-[58%]"
          : "h-[54%]"
        : product.packshot.kind === "pump"
          ? isHero
            ? "h-[64%]"
            : "h-[58%]"
          : isHero
            ? "h-[62%]"
            : "h-[58%]";

  return (
    <div
      aria-hidden="true"
      className={cn(
        "relative mx-auto w-full",
        isHero ? "max-w-[17rem] sm:max-w-[20rem]" : isCompact ? "max-w-[7.8rem]" : "max-w-[10rem] sm:max-w-[11rem]"
      )}
    >
      <div className={cn("relative", isHero ? "aspect-[0.86/1]" : "aspect-[0.9/1]")}>
        <div
          className="absolute bottom-[5%] left-1/2 h-[10%] w-[74%] -translate-x-1/2 rounded-full blur-2xl"
          style={{ background: product.packshot.glow }}
        />
        <div className={cn("absolute left-1/2 top-[12%] -translate-x-1/2", shellWidth, shellHeight)}>
          {product.packshot.kind === "dropper" ? (
            <>
              <div className="absolute left-1/2 top-[-20%] h-[28%] w-[16%] -translate-x-1/2 rounded-full bg-[color:var(--shop-cocoa)]" />
              <div className="absolute left-1/2 top-[-8%] h-[16%] w-[42%] -translate-x-1/2 rounded-[999px]" style={{ backgroundColor: product.packshot.cap }} />
            </>
          ) : null}

          {product.packshot.kind === "pump" ? (
            <>
              <div className="absolute left-1/2 top-[-14%] h-[16%] w-[34%] -translate-x-1/2 rounded-t-[999px]" style={{ backgroundColor: product.packshot.cap }} />
              <div className="absolute left-1/2 top-[-22%] h-[10%] w-[10%] -translate-x-1/2 rounded-full" style={{ backgroundColor: product.packshot.cap }} />
              <div className="absolute left-[52%] top-[-24%] h-[6%] w-[24%] rounded-full" style={{ backgroundColor: product.packshot.cap }} />
            </>
          ) : null}

          {product.packshot.kind === "bottle" ? (
            <div className="absolute left-1/2 top-[-12%] h-[18%] w-[28%] -translate-x-1/2 rounded-[1.2rem]" style={{ backgroundColor: product.packshot.cap }} />
          ) : null}

          {product.packshot.kind === "jar" ? (
            <div className="absolute left-1/2 top-[-20%] h-[34%] w-[88%] -translate-x-1/2 rounded-[1.6rem]" style={{ backgroundColor: product.packshot.cap }} />
          ) : null}

          <div
            className={cn("absolute inset-0 overflow-hidden border border-white/50 shadow-[inset_0_1px_0_rgba(255,255,255,0.8)]", bodyRadius)}
            style={{
              background: `linear-gradient(180deg, ${product.packshot.shellSoft}, ${product.packshot.shell})`
            }}
          >
            <div className="absolute inset-x-[14%] top-[32%] bottom-[16%] rounded-[1.2rem] bg-white/70" />
            <div className="absolute inset-x-[18%] top-[44%] h-[2px] rounded-full" style={{ backgroundColor: product.packshot.label }} />
            <div className="absolute inset-x-[18%] top-[54%] h-[2px] rounded-full opacity-60" style={{ backgroundColor: product.packshot.label }} />
            <div className="absolute inset-x-[24%] top-[62%] h-[2px] rounded-full opacity-40" style={{ backgroundColor: product.packshot.label }} />
          </div>
        </div>
      </div>
    </div>
  );
}

function HeroMarquee({ items }: { items: string[] }) {
  const reduceMotion = useReducedMotion();
  const repeated = [...items, ...items, ...items];

  return (
    <div className="overflow-hidden rounded-full border border-[color:var(--shop-line)] bg-white/72 px-2 py-2">
      <motion.div
        animate={reduceMotion ? undefined : { x: [0, -220] }}
        className="flex w-max items-center gap-2"
        transition={{ duration: 16, ease: "linear", repeat: Infinity }}
      >
        {repeated.map((item, index) => (
          <span
            className="inline-flex items-center gap-2 rounded-full border border-[color:var(--shop-line)] bg-white/82 px-3 py-1.5 text-[10px] uppercase tracking-[0.24em] text-[color:var(--shop-muted)]"
            key={`${item}-${index}`}
          >
            <span className="h-1.5 w-1.5 rounded-full bg-[color:var(--shop-accent-strong)]" />
            {item}
          </span>
        ))}
      </motion.div>
    </div>
  );
}

function HeroSpotlightCard({
  product
}: {
  product: MinimalShopDemoDefinition["featuredProducts"]["items"][number];
}) {
  return (
    <Surface className="p-5 sm:p-6">
      <div className="flex items-start justify-between gap-4">
        <div>
          <p className="text-[10px] uppercase tracking-[0.28em] text-[color:var(--shop-muted)]">Spotlight product</p>
          <h2 className={cn(displayFontClass, "mt-3 text-[2rem] leading-[0.94] tracking-[-0.05em] text-[color:var(--shop-ink)]")}>{product.name}</h2>
        </div>
        <span className="rounded-full bg-[color:var(--shop-accent-soft)] px-3 py-1.5 text-[10px] uppercase tracking-[0.24em] text-[color:var(--shop-accent-strong)]">
          {product.badge}
        </span>
      </div>
      <p className="mt-4 text-sm leading-7 text-[color:var(--shop-muted)]">{product.description}</p>
      <div className="mt-5 flex items-center justify-between gap-3 border-t border-[color:var(--shop-line)] pt-4">
        <span className="text-sm text-[color:var(--shop-cocoa)]">{product.note}</span>
        <span className="text-base font-medium text-[color:var(--shop-ink)]">{product.price}</span>
      </div>
    </Surface>
  );
}

function ProductTile({
  product,
  imageSrc,
  variant = "feature"
}: {
  product: MinimalShopDemoDefinition["featuredProducts"]["items"][number];
  imageSrc: string;
  variant?: "feature" | "portrait" | "band";
}) {
  const isFeature = variant === "feature";
  const isBand = variant === "band";

  return (
    <motion.article className={cn(strongPanelClass, "group overflow-hidden p-0")} transition={{ duration: 0.32, ease: premiumEase }} whileHover={{ y: -6 }}>
      <div className={cn("grid h-full gap-4 p-4 sm:p-5", isFeature ? "lg:grid-cols-[0.95fr_1.05fr] lg:items-end" : isBand ? "lg:grid-cols-[0.9fr_1.1fr] lg:items-center" : "")}>
        <div className={cn("relative overflow-hidden rounded-[28px] border border-white/70", isFeature ? "min-h-[24rem] lg:min-h-[33rem]" : isBand ? "min-h-[20rem]" : "min-h-[18rem]")}>
          <Image
            alt={product.name}
            className="object-cover transition duration-700 group-hover:scale-[1.05]"
            fill
            sizes={
              isFeature
                ? "(max-width: 1024px) 100vw, 44vw"
                : isBand
                  ? "(max-width: 1024px) 100vw, 46vw"
                  : "(max-width: 1024px) 100vw, 32vw"
            }
            src={imageSrc}
          />
          <div className="absolute inset-0 bg-[linear-gradient(180deg,rgba(12,10,8,0.04),rgba(12,10,8,0.24)_36%,rgba(12,10,8,0.62)_100%)]" />
          <div className="absolute left-4 top-4 rounded-full border border-white/20 bg-[rgba(255,255,255,0.18)] px-3 py-1.5 text-[10px] uppercase tracking-[0.24em] text-white backdrop-blur-xl sm:left-5 sm:top-5">
            {product.badge}
          </div>
          <div className="absolute inset-x-0 bottom-0 p-4 sm:p-5">
            <div className="rounded-[24px] border border-white/14 bg-[rgba(20,16,13,0.26)] p-4 backdrop-blur-xl">
              <div className={cn("relative mx-auto", isFeature ? "max-w-[12rem] sm:max-w-[13rem]" : isBand ? "max-w-[10rem]" : "max-w-[8.5rem]")}>
                <motion.div transition={{ duration: 0.35 }} whileHover={{ y: -4, rotate: -1.6 }}>
                  <Packshot product={product} size={isFeature ? "hero" : "card"} />
                </motion.div>
              </div>
            </div>
          </div>
        </div>

        <div className={cn("flex h-full flex-col justify-between px-1 py-2", isFeature ? "lg:px-4 lg:py-4" : isBand ? "lg:px-4" : "")}>
          <div>
            <div className="flex items-start justify-between gap-4">
              <div>
                <p className="text-[11px] uppercase tracking-[0.28em] text-[color:var(--shop-muted)]">{product.category}</p>
                <h3
                  className={cn(
                    displayFontClass,
                    "mt-3 leading-[0.94] tracking-[-0.05em] text-[color:var(--shop-ink)]",
                    isFeature ? "text-[clamp(2.6rem,4vw,4rem)]" : isBand ? "text-[clamp(2.2rem,3.4vw,3.1rem)]" : "text-[2.2rem]"
                  )}
                >
                  {product.name}
                </h3>
              </div>
              <p className="text-base font-medium text-[color:var(--shop-ink)]">{product.price}</p>
            </div>
            <p className="mt-4 max-w-[34rem] text-sm leading-7 text-[color:var(--shop-muted)]">{product.description}</p>
          </div>

          <div className="mt-6 flex items-center justify-between gap-4 border-t border-[color:var(--shop-line)] pt-4">
            <span className="text-sm text-[color:var(--shop-cocoa)]">{product.note}</span>
            <span className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-[color:var(--shop-line-strong)] bg-white/78 text-[color:var(--shop-ink)] transition duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5">
              <ArrowUpRight className="h-4 w-4" />
            </span>
          </div>
        </div>
      </div>
    </motion.article>
  );
}

function CollectionCard({
  item,
  product,
  variant = "landscape"
}: {
  item: MinimalShopDemoDefinition["collections"]["items"][number];
  product: MinimalShopDemoDefinition["featuredProducts"]["items"][number];
  variant?: "landscape" | "portrait" | "split";
}) {
  const isPortrait = variant === "portrait";
  const isSplit = variant === "split";

  return (
    <motion.article className={cn(strongPanelClass, "group overflow-hidden p-0")} transition={{ duration: 0.32, ease: premiumEase }} whileHover={{ y: -6 }}>
      <div className={cn("grid h-full", isPortrait ? "md:grid-rows-[1.1fr_0.9fr]" : isSplit ? "lg:grid-cols-[0.92fr_1.08fr]" : "lg:grid-cols-[1.08fr_0.92fr]")}>
        <div className={cn("relative overflow-hidden", isPortrait ? "min-h-[22rem]" : "min-h-[24rem] lg:min-h-[26rem]")}>
          <Image
            alt={item.title}
            className="object-cover transition duration-700 group-hover:scale-[1.05]"
            fill
            sizes={isPortrait ? "(max-width: 1024px) 100vw, 38vw" : "(max-width: 1024px) 100vw, 50vw"}
            src={item.image}
          />
          <div className="absolute inset-0 bg-[linear-gradient(180deg,rgba(10,8,7,0.12),rgba(10,8,7,0.32)_46%,rgba(10,8,7,0.72)_100%)]" />
          <div className="absolute inset-x-4 top-4 flex items-center justify-between gap-3 sm:inset-x-5 sm:top-5">
            <span className="rounded-full border border-white/18 bg-[rgba(255,255,255,0.18)] px-3 py-1.5 text-[10px] uppercase tracking-[0.24em] text-white backdrop-blur-xl">
              {item.eyebrow}
            </span>
            <span className="rounded-full bg-[rgba(15,12,10,0.32)] px-3 py-1.5 text-[10px] uppercase tracking-[0.24em] text-white/82 backdrop-blur-xl">
              {item.note}
            </span>
          </div>
          <div className="absolute inset-x-0 bottom-0 p-4 sm:p-5">
            <div className="rounded-[24px] border border-white/14 bg-[rgba(20,16,13,0.24)] p-4 backdrop-blur-xl">
              <div className="max-w-[8.4rem]">
                <motion.div transition={{ duration: 0.32 }} whileHover={{ y: -3, rotate: -1.2 }}>
                  <Packshot product={product} size="compact" />
                </motion.div>
              </div>
            </div>
          </div>
        </div>

        <div className="flex h-full flex-col justify-between p-5 sm:p-6 lg:p-7">
          <div>
            <h3 className={cn(displayFontClass, "max-w-[9ch] text-[clamp(2.4rem,4vw,4rem)] leading-[0.92] tracking-[-0.05em] text-[color:var(--shop-ink)]")}>
              {item.title}
            </h3>
            <p className="mt-4 max-w-xl text-sm leading-7 text-[color:var(--shop-muted)]">{item.body}</p>
          </div>
          <div className="mt-6 flex flex-wrap gap-2">
            {item.tags.map((tag) => (
              <span className="rounded-full border border-[color:var(--shop-line)] bg-white/78 px-3 py-1.5 text-[11px] uppercase tracking-[0.22em] text-[color:var(--shop-muted)]" key={tag}>
                {tag}
              </span>
            ))}
          </div>
        </div>
      </div>
    </motion.article>
  );
}

function ValueRow({
  item
}: {
  item: MinimalShopDemoDefinition["valueProps"]["items"][number];
}) {
  const iconMap = {
    materials: Leaf,
    shipping: Truck,
    returns: RefreshCcw,
    refill: Package
  } as const;
  const Icon = iconMap[item.id];

  return (
    <motion.div className={cn(softPanelClass, "grid gap-4 px-5 py-5 sm:grid-cols-[auto_1fr_auto] sm:items-center sm:px-6")} transition={{ duration: 0.3, ease: premiumEase }} whileHover={{ y: -4 }}>
      <div className="inline-flex h-12 w-12 items-center justify-center rounded-full bg-[color:var(--shop-accent-soft)] text-[color:var(--shop-accent-strong)]">
        <Icon className="h-5 w-5" />
      </div>
      <div>
        <h3 className="text-[1.1rem] leading-tight text-[color:var(--shop-ink)]">{item.title}</h3>
        <p className="mt-2 text-sm leading-7 text-[color:var(--shop-muted)]">{item.body}</p>
      </div>
      <div className="justify-self-start rounded-full bg-white/72 px-3 py-1.5 text-[10px] uppercase tracking-[0.24em] text-[color:var(--shop-muted)] sm:justify-self-end">
        {item.metric}
      </div>
    </motion.div>
  );
}

function CampaignStrip({
  demo
}: {
  demo: MinimalShopDemoDefinition;
}) {
  const reduceMotion = useReducedMotion();
  const repeatedTicker = [...demo.campaign.ticker, ...demo.campaign.ticker, ...demo.campaign.ticker];

  return (
    <section className={sectionClass} id="campaign">
      <div className={containerClass}>
        <Reveal preset="card">
          <div className={cn(darkPanelClass, "relative overflow-hidden")}>
            <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_right,rgba(157,165,143,0.18),transparent_24%),radial-gradient(circle_at_bottom_left,rgba(227,211,197,0.14),transparent_22%)]" />

            <div className="overflow-hidden border-b border-white/8 px-4 py-3 sm:px-6">
              <motion.div
                animate={reduceMotion ? undefined : { x: [0, -260] }}
                className="flex w-max items-center gap-3"
                transition={{ duration: 16, ease: "linear", repeat: Infinity }}
              >
                {repeatedTicker.map((item, index) => (
                  <span className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/6 px-3 py-1.5 text-[10px] uppercase tracking-[0.24em] text-white/72" key={`${item}-${index}`}>
                    <span className="h-1.5 w-1.5 rounded-full bg-[color:var(--shop-accent)]" />
                    {item}
                  </span>
                ))}
              </motion.div>
            </div>

            <div className="grid gap-8 px-6 py-8 sm:px-8 sm:py-10 lg:grid-cols-[0.92fr_1.08fr] lg:items-center lg:px-10 lg:py-12">
              <div className="space-y-6">
                <span className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/6 px-4 py-2 text-[10px] uppercase tracking-[0.28em] text-white/64">
                  <Sparkles className="h-3.5 w-3.5 text-[color:var(--shop-accent)]" />
                  {demo.campaign.eyebrow}
                </span>
                <h2 className={cn(displayFontClass, "max-w-[10ch] text-[clamp(3rem,6vw,5.4rem)] leading-[0.9] tracking-[-0.055em] text-white")}>
                  {demo.campaign.title}
                </h2>
                <p className="max-w-[34rem] text-base leading-8 text-white/72 sm:text-lg">{demo.campaign.body}</p>
                <RevealCta className="flex flex-col gap-3 sm:flex-row">
                  <ShopButton
                    className="bg-white text-[#17120f] shadow-none"
                    href={getSimilarRequestHrefFromQuoteHref(demo.quoteHref)}
                    variant="secondary"
                  >
                    Contacto
                  </ShopButton>
                  <ShopButton className="text-white/72 hover:bg-white/8 hover:text-white" href="#reviews" variant="ghost">
                    See the proof
                  </ShopButton>
                </RevealCta>
              </div>

              <div className="grid gap-4 lg:grid-cols-[0.84fr_1.16fr] lg:items-end">
                <div className="relative overflow-hidden rounded-[28px] border border-white/10 bg-[rgba(255,255,255,0.05)] p-4">
                  <div className="absolute inset-0 bg-[radial-gradient(circle_at_top,rgba(255,255,255,0.12),transparent_42%)]" />
                  <div className="relative">
                    <Packshot product={demo.featuredProducts.items[3]} size="hero" />
                  </div>
                </div>

                <div className="relative overflow-hidden rounded-[30px] border border-white/10 bg-[rgba(255,255,255,0.06)]">
                  <div className="relative aspect-[1/1.06]">
                    <Image
                      alt={`${demo.pageMeta.businessName} campaign close-up`}
                      className="object-cover"
                      fill
                      sizes="(max-width: 1024px) 100vw, 34vw"
                      src={demo.hero.detailImage}
                    />
                  </div>
                  <div className="absolute inset-0 bg-[linear-gradient(180deg,rgba(12,10,8,0.04),rgba(12,10,8,0.18)_36%,rgba(12,10,8,0.62)_100%)]" />
                </div>
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}

function TestimonialCard({
  item
}: {
  item: MinimalShopDemoDefinition["proof"]["testimonials"][number];
}) {
  return (
    <motion.article className={cn(strongPanelClass, "h-full p-6 sm:p-7")} transition={{ duration: 0.3, ease: premiumEase }} whileHover={{ y: -4 }}>
      <div className="flex items-center gap-1 text-[color:var(--shop-cocoa)]">
        {Array.from({ length: 5 }).map((_, index) => (
          <Star className="h-4 w-4 fill-current" key={index} />
        ))}
      </div>
      <p className={cn(displayFontClass, "mt-5 text-[1.85rem] leading-[1.05] tracking-[-0.04em] text-[color:var(--shop-ink)]")}>“{item.quote}”</p>
      <div className="mt-6 border-t border-[color:var(--shop-line)] pt-5">
        <p className="text-base font-medium text-[color:var(--shop-ink)]">{item.name}</p>
        <p className="mt-1 text-sm text-[color:var(--shop-muted)]">{item.role}</p>
      </div>
    </motion.article>
  );
}

function FooterLink({ item }: { item: MinimalShopDemoDefinition["footer"]["links"][number] }) {
  const className = "text-sm text-[color:var(--shop-muted)] transition duration-300 hover:text-[color:var(--shop-ink)]";

  return shouldUseDocumentNavigationHref(item.href) ? (
    <a className={className} href={item.href}>
      {item.label}
    </a>
  ) : (
    <Link className={className} href={item.href}>
      {item.label}
    </Link>
  );
}

function NewsletterSubmitButton({ label }: { label: string }) {
  const { pending } = useFormStatus();

  return (
    <button
      className="inline-flex min-h-12 w-full items-center justify-center rounded-full bg-[linear-gradient(135deg,var(--shop-accent-strong),var(--shop-cocoa))] px-6 text-sm font-medium text-[color:var(--shop-cta-ink)] shadow-[0_18px_40px_rgba(109,91,76,0.18)] transition duration-300 hover:-translate-y-0.5 disabled:cursor-not-allowed disabled:opacity-70"
      disabled={pending}
      type="submit"
    >
      {pending ? "Enviando..." : label}
    </button>
  );
}

export function MinimalShopDemoPage({ demo = minimalShopDemo }: MinimalShopDemoPageProps) {
    const { locale: demoLocale } = useLocale();
const reduceMotion = useReducedMotion();
  const { scrollYProgress } = useScroll();
  const heroSceneY = useTransform(scrollYProgress, [0, 0.24], [0, reduceMotion ? 0 : -34]);
  const heroDetailY = useTransform(scrollYProgress, [0, 0.24], [0, reduceMotion ? 0 : 22]);
  const storyImageY = useTransform(scrollYProgress, [0, 0.5], [0, reduceMotion ? 0 : -26]);
  const [state, formAction] = useActionState(submitNewsletterLeadAction, idleActionState);
  const emailError = state.fieldErrors?.email?.[0];
  const privacyConsentError = state.fieldErrors?.privacyConsent?.[0];

  return localizeDemoNode( (
    <main
      className={cn(bodyFontClass, "relative min-h-screen overflow-hidden bg-[color:var(--shop-bg)] text-[color:var(--shop-ink)]")}
      style={getThemeStyle(demo)}
    >
      <div className="pointer-events-none absolute inset-0 bg-[linear-gradient(180deg,rgba(255,255,255,0.28),transparent_16%),radial-gradient(circle_at_top_right,rgba(207,215,193,0.28),transparent_22%),radial-gradient(circle_at_bottom_left,rgba(227,211,197,0.24),transparent_20%)]" />
      <div className="pointer-events-none absolute inset-0 opacity-70 [background-image:linear-gradient(to_right,rgba(82,66,52,0.03)_1px,transparent_1px),linear-gradient(to_bottom,rgba(82,66,52,0.025)_1px,transparent_1px)] [background-size:112px_112px]" />

      <TopBar demo={demo} />

      <section className="relative overflow-hidden pb-14 pt-10 sm:pb-16 sm:pt-12 lg:pb-24 lg:pt-16">
        <div className={containerClass}>
          <div className="grid gap-10 lg:grid-cols-12 lg:items-start lg:gap-8 xl:gap-12">
            <div className="space-y-8 lg:col-span-5 lg:pt-8">
              <Reveal preset="metric">
                <span className={pillClass}>{demo.hero.eyebrow}</span>
              </Reveal>
              <RevealText
                as="h1"
                className={cn(displayFontClass, "max-w-[10ch] text-[clamp(3.4rem,8vw,7.1rem)] leading-[0.86] tracking-[-0.065em] text-[color:var(--shop-ink)]")}
                delay={0.04}
              >
                {demo.hero.title}
              </RevealText>
              <Reveal as="p" className="max-w-[36rem] text-lg leading-8 text-[color:var(--shop-ink)] opacity-80 sm:text-[1.15rem]" delay={0.08} preset="text">
                {demo.hero.statement}
              </Reveal>
              <Reveal as="p" className="max-w-[38rem] text-base leading-8 text-[color:var(--shop-muted)]" delay={0.12} preset="text">
                {demo.hero.description}
              </Reveal>

              <RevealCta className="flex flex-col gap-3 sm:flex-row" delay={0.16}>
                <ShopButton href={demo.quoteHref}>{demo.pageMeta.primaryCta}</ShopButton>
                <ShopButton href="#campaign" variant="secondary">
                  {demo.pageMeta.secondaryCta}
                </ShopButton>
              </RevealCta>

              <AnimatedGrid className="grid gap-4 sm:grid-cols-3" delay={0.22} preset="metric">
                {demo.hero.stats.map((item) => (
                  <StatCard key={item.label} label={item.label} value={item.value} />
                ))}
              </AnimatedGrid>
            </div>

            <div className="relative lg:col-span-7 lg:min-h-[48rem]">
              <motion.div className="absolute inset-x-0 top-0 h-[86%] rounded-[42px] bg-[radial-gradient(circle_at_top_right,rgba(207,215,193,0.42),transparent_34%),radial-gradient(circle_at_bottom_left,rgba(227,211,197,0.36),transparent_30%)]" style={{ y: heroSceneY }} />

              <motion.div className="relative ml-auto w-full max-w-[48rem] lg:absolute lg:right-0 lg:top-0 lg:w-[92%]" style={{ y: heroSceneY }}>
                <Surface className="overflow-hidden p-4 sm:p-5 lg:p-6" strong>
                  <div className="relative overflow-hidden rounded-[32px] border border-white/70">
                    <div className="relative aspect-[0.95/1.08] sm:aspect-[1.04/1] lg:aspect-[1.05/1.08]">
                      <Image
                        alt={`${demo.pageMeta.businessName} hero world`}
                        className="object-cover"
                        fill
                        priority
                        sizes="(max-width: 1024px) 100vw, 52vw"
                        src={demo.hero.sceneImage}
                      />
                    </div>
                    <div className="absolute inset-0 bg-[linear-gradient(180deg,rgba(10,8,7,0.02),rgba(10,8,7,0.18)_32%,rgba(10,8,7,0.52)_100%)]" />
                  </div>
                </Surface>
              </motion.div>

              <motion.div
                animate={reduceMotion ? undefined : { y: [0, -12, 0] }}
                className="relative z-10 mt-4 ml-auto w-[72%] max-w-[18rem] lg:absolute lg:left-0 lg:top-[11%] lg:mt-0 lg:w-[38%] lg:max-w-none"
                style={{ y: heroDetailY }}
                transition={{ duration: 8.5, ease: "easeInOut", repeat: Infinity }}
              >
                <div className={cn(softPanelClass, "overflow-hidden p-3 sm:p-4")}>
                  <div className="relative overflow-hidden rounded-[26px] border border-white/70">
                    <div className="relative aspect-[0.82/1]">
                      <Image
                        alt={`${demo.pageMeta.businessName} close-up`}
                        className="object-cover"
                        fill
                        sizes="(max-width: 1024px) 72vw, 20vw"
                        src={demo.hero.detailImage}
                      />
                    </div>
                    <div className="absolute inset-0 bg-[linear-gradient(180deg,rgba(12,10,8,0.04),rgba(12,10,8,0.38)_100%)]" />
                  </div>
                </div>
              </motion.div>

              <div className="relative z-10 mt-5 grid gap-5 lg:absolute lg:bottom-[6%] lg:left-[4%] lg:w-[48%]">
                <Reveal className="lg:delay-150" preset="card">
                  <HeroSpotlightCard product={demo.featuredProducts.items[1]} />
                </Reveal>
              </div>

              <motion.div
                className="relative z-10 mt-5 ml-auto w-[72%] max-w-[18rem] lg:absolute lg:bottom-[7%] lg:right-[2%] lg:mt-0 lg:w-[33%] lg:max-w-none"
                style={{ y: heroDetailY }}
              >
                <div className="relative overflow-hidden rounded-[30px] border border-[color:var(--shop-line-strong)] bg-[linear-gradient(180deg,rgba(255,255,255,0.86),rgba(241,235,226,0.92))] p-5 shadow-[0_24px_70px_rgba(61,47,32,0.1)]">
                  <div className="absolute inset-0 bg-[radial-gradient(circle_at_top,rgba(255,255,255,0.8),transparent_42%)]" />
                  <div className="relative">
                    <Packshot product={demo.featuredProducts.items[0]} size="hero" />
                  </div>
                </div>
              </motion.div>
            </div>
          </div>

          <Reveal className="mt-8" delay={0.2} preset="metric">
            <HeroMarquee items={demo.hero.badges} />
          </Reveal>
        </div>
      </section>

      <section className={sectionClass} id="featured">
        <div className={containerClass}>
          <SectionIntro eyebrow="Featured products" title={demo.featuredProducts.heading} body={demo.featuredProducts.body} />
          <div className="mt-10 grid gap-5 lg:grid-cols-12">
            <Reveal className="lg:col-span-7 lg:row-span-2" preset="card">
              <ProductTile imageSrc={demo.hero.detailImage} product={demo.featuredProducts.items[0]} variant="feature" />
            </Reveal>
            <Reveal className="lg:col-span-5" delay={0.06} preset="card">
              <ProductTile imageSrc={demo.hero.sceneImage} product={demo.featuredProducts.items[1]} variant="portrait" />
            </Reveal>
            <Reveal className="lg:col-span-5" delay={0.1} preset="card">
              <ProductTile imageSrc={demo.hero.detailImage} product={demo.featuredProducts.items[2]} variant="portrait" />
            </Reveal>
            <Reveal className="lg:col-span-12" delay={0.14} preset="card">
              <ProductTile imageSrc={demo.hero.sceneImage} product={demo.featuredProducts.items[3]} variant="band" />
            </Reveal>
          </div>
        </div>
      </section>

      <section className={sectionClass} id="collections">
        <div className={containerClass}>
          <SectionIntro align="center" eyebrow="Collections" title={demo.collections.heading} body={demo.collections.body} />
          <div className="mt-10 grid gap-5 lg:grid-cols-12">
            <Reveal className="lg:col-span-12" preset="card">
              <CollectionCard item={demo.collections.items[0]} product={demo.featuredProducts.items[0]} variant="landscape" />
            </Reveal>
            <Reveal className="lg:col-span-4" delay={0.06} preset="card">
              <CollectionCard item={demo.collections.items[1]} product={demo.featuredProducts.items[1]} variant="portrait" />
            </Reveal>
            <Reveal className="lg:col-span-8" delay={0.1} preset="card">
              <CollectionCard item={demo.collections.items[2]} product={demo.featuredProducts.items[3]} variant="split" />
            </Reveal>
          </div>
        </div>
      </section>

      <section className={sectionClass}>
        <div className={containerClass}>
          <div className="grid gap-5 lg:grid-cols-12 lg:items-start">
            <Reveal className="lg:col-span-5" preset="card">
              <Surface className="relative overflow-hidden p-6 sm:p-8" strong>
                <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_right,rgba(207,215,193,0.26),transparent_28%),linear-gradient(135deg,rgba(227,211,197,0.12),transparent_52%)]" />
                <div className="relative">
                  <span className={pillClass}>Brand values</span>
                  <h2 className={cn(displayFontClass, "mt-5 max-w-[10ch] text-[clamp(2.8rem,5vw,4.6rem)] leading-[0.9] tracking-[-0.055em] text-[color:var(--shop-ink)]")}>
                    {demo.valueProps.heading}
                  </h2>
                  <p className="mt-5 max-w-[32rem] text-base leading-8 text-[color:var(--shop-muted)] sm:text-lg">{demo.valueProps.body}</p>
                  <div className="mt-8 flex flex-wrap gap-2">
                    {demo.proof.trustMarks.slice(0, 3).map((item) => (
                      <span className="rounded-full border border-[color:var(--shop-line)] bg-white/76 px-3 py-1.5 text-[11px] uppercase tracking-[0.22em] text-[color:var(--shop-muted)]" key={item}>
                        {item}
                      </span>
                    ))}
                  </div>
                </div>
              </Surface>
            </Reveal>

            <div className="grid gap-4 lg:col-span-7">
              <AnimatedGrid className="grid gap-4" delay={0.08} preset="card">
                {demo.valueProps.items.map((item) => (
                  <ValueRow item={item} key={item.id} />
                ))}
              </AnimatedGrid>
            </div>
          </div>
        </div>
      </section>

      <section className={sectionClass} id="story">
        <div className={containerClass}>
          <div className="grid gap-6 lg:grid-cols-[1.02fr_0.98fr] lg:items-center lg:gap-10">
            <motion.div style={{ y: storyImageY }}>
              <Reveal preset="image">
                <Surface className="overflow-hidden p-4 sm:p-5" strong>
                  <div className="relative overflow-hidden rounded-[30px] border border-white/70 bg-[color:var(--shop-bg-soft)]">
                    <div className="relative aspect-[0.92/1.04] sm:aspect-[1.04/1]">
                      <Image
                        alt={`${demo.pageMeta.businessName} editorial scene`}
                        className="object-cover"
                        fill
                        sizes="(max-width: 1024px) 100vw, 48vw"
                        src={demo.story.image}
                      />
                    </div>
                    <div className="absolute inset-0 bg-[linear-gradient(180deg,rgba(12,10,8,0.04),rgba(12,10,8,0.3)_44%,rgba(12,10,8,0.58)_100%)]" />
                  </div>
                </Surface>
              </Reveal>
            </motion.div>

            <div className="space-y-6">
              <SectionIntro eyebrow={demo.story.eyebrow} title={demo.story.title} body={demo.story.body} />
              <AnimatedGrid className="grid gap-3" delay={0.06} preset="card">
                {demo.story.points.map((point) => (
                  <div className={cn(softPanelClass, "flex items-start gap-3 px-4 py-4")} key={point}>
                    <span className="mt-0.5 inline-flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-[color:var(--shop-accent-soft)] text-[color:var(--shop-accent-strong)]">
                      <Check className="h-4 w-4" />
                    </span>
                    <p className="text-sm leading-7 text-[color:var(--shop-muted)]">{point}</p>
                  </div>
                ))}
              </AnimatedGrid>
              <Reveal className={cn(strongPanelClass, "p-6 sm:p-7")} delay={0.12} preset="card">
                <p className={cn(displayFontClass, "text-[1.95rem] leading-[1.04] tracking-[-0.04em] text-[color:var(--shop-ink)]")}>“{demo.story.quote.body}”</p>
                <p className="mt-5 text-base font-medium text-[color:var(--shop-ink)]">{demo.story.quote.name}</p>
                <p className="mt-1 text-sm text-[color:var(--shop-muted)]">{demo.story.quote.role}</p>
              </Reveal>
            </div>
          </div>
        </div>
      </section>

      <CampaignStrip demo={demo} />

      <section className={sectionClass} id="reviews">
        <div className={containerClass}>
          <SectionIntro align="center" eyebrow="Social proof" title={demo.proof.heading} body={demo.proof.body} />
          <div className="mt-10 grid gap-5 lg:grid-cols-12">
            <Reveal className="lg:col-span-4" preset="card">
              <Surface className="h-full p-6 sm:p-7" strong>
                <p className="text-[11px] uppercase tracking-[0.28em] text-[color:var(--shop-muted)]">Proof points</p>
                <AnimatedGrid className="mt-5 grid gap-4" delay={0.04} preset="metric">
                  {demo.proof.stats.map((item) => (
                    <StatCard key={item.label} label={item.label} value={item.value} />
                  ))}
                </AnimatedGrid>
              </Surface>
            </Reveal>

            <div className="grid gap-5 lg:col-span-8 lg:grid-cols-2">
              <Reveal preset="card">
                <TestimonialCard item={demo.proof.testimonials[0]} />
              </Reveal>
              <Reveal delay={0.08} preset="card">
                <TestimonialCard item={demo.proof.testimonials[1]} />
              </Reveal>
            </div>
          </div>

          <Reveal className={cn(softPanelClass, "mt-6 p-5 sm:p-6")} delay={0.16} preset="card">
            <div className="flex flex-wrap gap-2">
              {demo.proof.trustMarks.map((item) => (
                <span className="inline-flex items-center gap-2 rounded-full border border-[color:var(--shop-line)] bg-white/76 px-3 py-1.5 text-[11px] uppercase tracking-[0.22em] text-[color:var(--shop-muted)]" key={item}>
                  <ShieldCheck className="h-3.5 w-3.5 text-[color:var(--shop-accent-strong)]" />
                  {item}
                </span>
              ))}
            </div>
          </Reveal>
        </div>
      </section>

      <section className={sectionClass}>
        <div className={containerClass}>
          <Reveal preset="card">
            <Surface className="overflow-hidden p-6 sm:p-8 lg:p-10" strong>
              <div className="grid gap-8 lg:grid-cols-[1.02fr_0.98fr] lg:items-center">
                <div>
                  <span className={pillClass}>{demo.newsletter.eyebrow ?? "Newsletter / CTA"}</span>
                  <h2 className={cn(displayFontClass, "mt-5 max-w-[10ch] text-[clamp(2.9rem,5vw,4.9rem)] leading-[0.9] tracking-[-0.055em] text-[color:var(--shop-ink)]")}>
                    {demo.newsletter.heading}
                  </h2>
                  <p className="mt-5 max-w-[36rem] text-base leading-8 text-[color:var(--shop-muted)] sm:text-lg">{demo.newsletter.body}</p>
                  <div className="mt-5 flex flex-wrap gap-2">
                    {demo.newsletter.chips.map((chip) => (
                      <span className="rounded-full border border-[color:var(--shop-line)] bg-white/74 px-3 py-1.5 text-[11px] uppercase tracking-[0.22em] text-[color:var(--shop-muted)]" key={chip}>
                        {chip}
                      </span>
                    ))}
                  </div>
                </div>

                <div className="grid gap-4 lg:grid-cols-[0.9fr_1.1fr] lg:items-stretch">
                  <div className="relative overflow-hidden rounded-[30px] border border-white/70">
                    <div className="relative h-full min-h-[20rem]">
                      <Image
                        alt={`${demo.pageMeta.businessName} newsletter image`}
                        className="object-cover"
                        fill
                        sizes="(max-width: 1024px) 100vw, 22vw"
                        src={demo.hero.detailImage}
                      />
                    </div>
                    <div className="absolute inset-0 bg-[linear-gradient(180deg,rgba(12,10,8,0.04),rgba(12,10,8,0.42)_100%)]" />
                  </div>

                  <div className={cn(softPanelClass, "p-5 sm:p-6")}>
                    {demo.newsletter.ctaHref ? (
                      <div className="space-y-4">
                        <ShopButton className="w-full" href={demo.newsletter.ctaHref}>
                          {demo.newsletter.buttonLabel}
                        </ShopButton>
                        <p className="text-sm leading-7 text-[color:var(--shop-muted)]">
                          {demo.newsletter.placeholder}
                        </p>
                      </div>
                    ) : (
                      <div className="space-y-4">
                        <div className="rounded-[22px] border border-[color:var(--shop-line)] bg-white/70 px-4 py-4 text-sm leading-7 text-[color:var(--shop-muted)]">
                          <p className="text-[11px] uppercase tracking-[0.24em] text-[color:var(--shop-accent-strong)]">Captación operativa</p>
                          <p className="mt-2">
                            Esta newsletter ya envía el lead real por email. Después puede
                            conectarse a la herramienta de newsletter o CRM que necesite el
                            proyecto sin cambiar el bloque visual.
                          </p>
                        </div>
                        <form action={formAction} className="space-y-4">
                          <FormRuntimeMetadataFields source="demo-newsletter" />
                          <input autoComplete="off" className="hidden" name="website" tabIndex={-1} type="text" />
                          <label className="block text-[11px] uppercase tracking-[0.26em] text-[color:var(--shop-muted)]" htmlFor="minimal-shop-email">
                            Email
                          </label>
                          <input
                            aria-invalid={Boolean(emailError)}
                            className="min-h-12 w-full rounded-full border border-[color:var(--shop-line-strong)] bg-white/88 px-5 text-sm text-[color:var(--shop-ink)] outline-none transition duration-300 placeholder:text-[color:var(--shop-muted)] focus:border-[color:var(--shop-accent-strong)]"
                            id="minimal-shop-email"
                            name="email"
                            placeholder={demo.newsletter.placeholder}
                            required
                            type="email"
                          />
                          {emailError ? (
                            <p className="text-sm text-[#8c4c4c]">{emailError}</p>
                          ) : null}
                          <div className="rounded-[22px] border border-[color:var(--shop-line)] bg-white/78 px-4 py-4 text-sm leading-7 text-[color:var(--shop-muted)]">
                            <label className="flex items-start gap-3" htmlFor="minimal-shop-privacy-consent">
                              <input
                                aria-invalid={Boolean(privacyConsentError)}
                                className="consent-checkbox mt-1"
                                id="minimal-shop-privacy-consent"
                                name="privacyConsent"
                                required
                                type="checkbox"
                                value="accepted"
                              />
                              <span>
                                He leído y acepto la{" "}
                                <Link
                                  className="font-medium text-[color:var(--shop-accent-strong)] underline underline-offset-4"
                                  href={legalRoutes.privacy}
                                  rel="noopener noreferrer"
                                  target="_blank"
                                >
                                  Política de Privacidad
                                </Link>
                                .
                              </span>
                            </label>
                            <p className="mt-2 text-xs leading-6 text-[color:var(--shop-muted)]">
                              Necesario para gestionar tu alta y responderte por la vía correcta.
                            </p>
                            {privacyConsentError ? (
                              <p className="mt-2 text-sm text-[#8c4c4c]">{privacyConsentError}</p>
                            ) : null}
                          </div>
                          <NewsletterSubmitButton label={demo.newsletter.buttonLabel} />
                        </form>
                        {state.status === "success" ? (
                          <div
                            aria-live="polite"
                            className="rounded-[22px] border border-[color:var(--shop-accent-strong)]/25 bg-[color:var(--shop-accent-soft)]/55 px-4 py-4 text-sm leading-7 text-[color:var(--shop-ink)]"
                            role="status"
                          >
                            <p className="text-[11px] uppercase tracking-[0.24em] text-[color:var(--shop-accent-strong)]">Lead captado</p>
                            <p className="mt-2">{state.message}</p>
                          </div>
                        ) : null}
                        {state.status === "error" && state.message ? (
                          <div
                            aria-live="polite"
                            className="rounded-[22px] border border-[#8c4c4c]/25 bg-[#fff3f0] px-4 py-4 text-sm leading-7 text-[#59302b]"
                            role="status"
                          >
                            <p className="text-[11px] uppercase tracking-[0.24em] text-[#8c4c4c]">Error de envío</p>
                            <p className="mt-2">{state.message}</p>
                          </div>
                        ) : null}
                      </div>
                    )}
                    <p className="mt-4 text-sm leading-7 text-[color:var(--shop-muted)]">{demo.newsletter.disclaimer}</p>
                  </div>
                </div>
              </div>
            </Surface>
          </Reveal>
        </div>
      </section>

      <footer className="relative border-t border-[color:var(--shop-line)] py-10 sm:py-12">
        <div className={containerClass}>
          <div className="grid gap-8 lg:grid-cols-[1fr_auto] lg:items-end">
            <div>
              <p className={cn(displayFontClass, "text-[2rem] leading-[0.95] tracking-[-0.05em] text-[color:var(--shop-ink)]")}>{demo.pageMeta.businessName}</p>
              <p className="mt-4 max-w-3xl text-sm leading-7 text-[color:var(--shop-muted)]">{demo.footer.tagline}</p>
            </div>

            <div className="flex flex-wrap gap-x-6 gap-y-3">
              {demo.footer.links.map((item, index) => (
                <FooterLink item={item} key={`${item.href}-${item.label}-${index}`} />
              ))}
            </div>
          </div>
        </div>
      </footer>
      <CatalogDemoBridge backHref={demo.backHref} businessName={demo.pageMeta.businessName} quoteHref={demo.quoteHref} sector={demo.pageMeta.sector} />
    </main>
  ), { locale: demoLocale });
}
