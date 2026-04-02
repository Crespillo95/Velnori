"use client";

import { useState, type CSSProperties, type ReactNode } from "react";
import Link from "next/link";
import { motion, useReducedMotion } from "framer-motion";
import {
  ArrowLeft,
  ArrowUpRight,
  Check,
  ChevronRight,
  Minus,
  Plus,
  RefreshCcw,
  ShieldCheck,
  ShoppingBag,
  Sparkles,
  Truck
} from "lucide-react";

import { Reveal, RevealText } from "@/components/motion/reveal";
import {
  shopifyPremiumEcommerceDemo,
  type ShopifyPremiumEcommerceDemoDefinition,
  type ShopifyPremiumFurnitureKind,
  type ShopifyPremiumProduct,
  type ShopifyPremiumTone
} from "@/lib/demo/shopify-premium-ecommerce-demo";
import {
  getSimilarRequestHrefFromQuoteHref,
  shouldUseDocumentNavigationHref
} from "@/lib/marketing/similar-request";
import { cn } from "@/lib/utils";
import { useLocale } from "@/components/i18n/locale-provider";
import { localizeDemoNode } from "@/lib/i18n/demo-translations";

type ShopifyPremiumEcommerceDemoPageProps = {
  demo?: ShopifyPremiumEcommerceDemoDefinition;
  view?: "home" | "collection" | "product" | "about";
  basePath?: string;
};

const shellClass = "mx-auto w-full max-w-[1680px] px-3 sm:px-6 lg:px-8";
const displayFontClass = "[font-family:var(--liora-font-display)]";
const bodyFontClass = "[font-family:var(--liora-font-body)]";
const panelClass =
  "rounded-[28px] border border-[color:var(--liora-line)] bg-[color:var(--liora-panel)] shadow-[0_24px_90px_rgba(27,20,15,0.08)] backdrop-blur-2xl";
const strongPanelClass =
  "rounded-[32px] border border-[color:var(--liora-line-strong)] bg-[linear-gradient(180deg,rgba(255,255,255,0.88),rgba(248,243,237,0.94))] shadow-[0_30px_110px_rgba(27,20,15,0.11)] backdrop-blur-2xl";
const stagePanelClass =
  "rounded-[34px] border border-[color:var(--liora-line)] bg-[linear-gradient(180deg,var(--liora-stage-soft),var(--liora-stage))] shadow-[inset_0_1px_0_rgba(255,255,255,0.44),0_28px_100px_rgba(27,20,15,0.09)]";
const pillClass =
  "inline-flex items-center gap-2 rounded-full border border-[color:var(--liora-line)] bg-white/76 px-4 py-2 text-[10px] font-medium uppercase tracking-[0.3em] text-[color:var(--liora-muted)]";

const toneMap: Record<
  ShopifyPremiumTone,
  { base: string; mid: string; light: string; shadow: string; glow: string }
> = {
  olive: {
    base: "#556248",
    mid: "#6d7a5d",
    light: "#879479",
    shadow: "#2b3125",
    glow: "rgba(121,136,102,0.28)"
  },
  walnut: {
    base: "#6c4d38",
    mid: "#87614a",
    light: "#a57e65",
    shadow: "#3a281d",
    glow: "rgba(135,97,74,0.28)"
  },
  stone: {
    base: "#a8a39a",
    mid: "#c0bbb1",
    light: "#d7d1c6",
    shadow: "#64605a",
    glow: "rgba(168,163,154,0.26)"
  },
  sand: {
    base: "#b5987b",
    mid: "#c9ad8f",
    light: "#dec7ae",
    shadow: "#6e5b48",
    glow: "rgba(201,173,143,0.28)"
  },
  charcoal: {
    base: "#4d4a47",
    mid: "#66615c",
    light: "#807972",
    shadow: "#272524",
    glow: "rgba(102,97,92,0.22)"
  },
  clay: {
    base: "#8d6758",
    mid: "#a87f6e",
    light: "#c29b89",
    shadow: "#4e392f",
    glow: "rgba(168,127,110,0.24)"
  }
};

function getThemeStyle(demo: ShopifyPremiumEcommerceDemoDefinition): CSSProperties {
  const palette = demo.palette;

  return {
    ["--liora-bg" as string]: palette.bg,
    ["--liora-bg-soft" as string]: palette.bgSoft,
    ["--liora-bg-strong" as string]: palette.bgStrong,
    ["--liora-panel" as string]: palette.panel,
    ["--liora-panel-soft" as string]: palette.panelSoft,
    ["--liora-line" as string]: palette.line,
    ["--liora-line-strong" as string]: palette.lineStrong,
    ["--liora-ink" as string]: palette.ink,
    ["--liora-muted" as string]: palette.muted,
    ["--liora-accent" as string]: palette.accent,
    ["--liora-accent-soft" as string]: palette.accentSoft,
    ["--liora-accent-strong" as string]: palette.accentStrong,
    ["--liora-stage" as string]: palette.stage,
    ["--liora-stage-soft" as string]: palette.stageSoft,
    ["--liora-cta-ink" as string]: palette.ctaInk,
    ["--liora-font-display" as string]: "\"Avenir Next Condensed\", \"Avenir Next\", \"Segoe UI\", sans-serif",
    ["--liora-font-body" as string]: "\"Avenir Next\", \"Plus Jakarta Sans\", \"Segoe UI\", sans-serif",
    colorScheme: "light"
  };
}

function resolveHref(basePath: string, href: string) {
  if (href === "") {
    return basePath;
  }

  if (href.startsWith("/collection") || href.startsWith("/product") || href.startsWith("/about")) {
    return `${basePath}${href}`;
  }

  return href;
}

function StoreButton({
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
      ? "border-transparent bg-[linear-gradient(135deg,var(--liora-accent-strong),var(--liora-accent))] text-[color:var(--liora-cta-ink)] shadow-[0_18px_42px_rgba(36,32,29,0.18)] hover:-translate-y-0.5 hover:brightness-[1.03]"
      : variant === "secondary"
        ? "border border-[color:var(--liora-line-strong)] bg-white/78 text-[color:var(--liora-ink)] hover:-translate-y-0.5 hover:bg-white"
        : "border border-transparent bg-transparent text-[color:var(--liora-muted)] hover:bg-white/72 hover:text-[color:var(--liora-ink)]";

  const classNames = cn(
    bodyFontClass,
    "inline-flex min-h-12 items-center justify-center gap-2 rounded-full px-6 text-sm font-medium tracking-[0.02em] transition duration-300",
    classes,
    className
  );

  if (href.startsWith("#")) {
    return (
      <a className={classNames} href={href}>
        {children}
      </a>
    );
  }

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

function CartActionButton({
  children,
  className
}: {
  children: ReactNode;
  className?: string;
}) {
  return (
    <button
      className={cn(
        bodyFontClass,
        "inline-flex min-h-12 items-center justify-center gap-2 rounded-full border border-transparent bg-[linear-gradient(135deg,var(--liora-accent-strong),var(--liora-accent))] px-6 text-sm font-medium tracking-[0.02em] text-[color:var(--liora-cta-ink)] shadow-[0_18px_42px_rgba(36,32,29,0.18)] transition duration-300 hover:-translate-y-0.5 hover:brightness-[1.03]",
        className
      )}
      type="button"
    >
      {children}
    </button>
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
        <span className={cn(pillClass, align === "center" ? "justify-center" : undefined)}>
          <Sparkles className="h-3.5 w-3.5 text-[color:var(--liora-accent)]" />
          {eyebrow}
        </span>
      </Reveal>
      <RevealText
        as="h2"
        className={cn(
          displayFontClass,
          "mt-5 text-[clamp(2.7rem,5vw,5.6rem)] font-semibold leading-[0.9] tracking-[-0.06em] text-[color:var(--liora-ink)]",
          align === "center" ? "mx-auto max-w-[13ch]" : "max-w-[12ch]"
        )}
      >
        {title}
      </RevealText>
      <Reveal
        as="p"
        className="mt-5 text-base leading-8 text-[color:var(--liora-muted)] sm:text-lg"
        delay={0.06}
        preset="text"
      >
        {body}
      </Reveal>
    </div>
  );
}

function FurnitureArtifact({
  kind,
  tone,
  size = "card",
  scene = "studio",
  className
}: {
  kind: ShopifyPremiumFurnitureKind;
  tone: ShopifyPremiumTone;
  size?: "stage" | "hero-card" | "card" | "compact";
  scene?: "studio" | "warm" | "detail" | "shadow";
  className?: string;
}) {
  const palette = toneMap[tone];
  const reduceMotion = useReducedMotion();
  const isStage = size === "stage";
  const isHeroCard = size === "hero-card";
  const scale =
    size === "stage" ? 1.22 : size === "hero-card" ? 0.86 : size === "compact" ? 0.72 : 0.92;

  const background =
    scene === "warm"
      ? "radial-gradient(circle at 50% 12%, rgba(255,255,255,0.72), transparent 32%), linear-gradient(180deg, #e9dfd2, #d7ccbe)"
      : scene === "detail"
        ? "radial-gradient(circle at 40% 20%, rgba(255,255,255,0.74), transparent 28%), linear-gradient(180deg, #ded6cd, #ccc1b3)"
        : scene === "shadow"
          ? "radial-gradient(circle at 50% 0%, rgba(255,255,255,0.38), transparent 26%), linear-gradient(180deg, #cbc2b7, #bbb1a5)"
          : "radial-gradient(circle at 50% 14%, rgba(255,255,255,0.8), transparent 32%), linear-gradient(180deg, #e5ded5, #d8cfc5)";

  const frameClass =
    scene === "detail"
      ? "aspect-[1.08] sm:aspect-[1.16]"
      : isStage
        ? "aspect-[1.24] min-h-[420px] sm:min-h-[560px] lg:min-h-[760px]"
        : isHeroCard
          ? "aspect-[1.02]"
          : size === "compact"
            ? "aspect-[1.18]"
            : "aspect-[1.06]";

  return (
    <div className={cn("relative overflow-hidden rounded-[30px]", frameClass, className)} style={{ background }}>
      <div className="pointer-events-none absolute inset-x-[10%] bottom-[10%] h-[10%] rounded-full blur-2xl" style={{ background: palette.glow }} />
      <motion.div
        animate={
          reduceMotion
            ? undefined
            : {
                y: [0, -6, 0]
              }
        }
        className="absolute inset-0"
        transition={{ duration: 6.6, repeat: Infinity, ease: "easeInOut" }}
        style={{ scale }}
      >
        {kind === "chair" ? (
          <>
            <div className="absolute inset-x-[32%] bottom-[18%] h-[8%] rounded-full blur-xl" style={{ background: "rgba(0,0,0,0.18)" }} />
            <div
              className="absolute left-[34%] top-[24%] h-[28%] w-[20%] rounded-[42%] shadow-[inset_0_1px_0_rgba(255,255,255,0.3)]"
              style={{ background: `linear-gradient(180deg, ${palette.mid}, ${palette.base})`, transform: "rotate(-18deg)" }}
            />
            <div
              className="absolute right-[30%] top-[22%] h-[30%] w-[30%] rounded-[46%] shadow-[inset_0_1px_0_rgba(255,255,255,0.32)]"
              style={{ background: `linear-gradient(180deg, ${palette.light}, ${palette.base})`, transform: "rotate(8deg)" }}
            />
            <div
              className="absolute left-[30%] right-[24%] top-[44%] h-[15%] rounded-[42px] shadow-[inset_0_1px_0_rgba(255,255,255,0.26)]"
              style={{ background: `linear-gradient(180deg, ${palette.mid}, ${palette.base})` }}
            />
            <div className="absolute left-[35%] top-[59%] h-[4%] w-[28%] rounded-full" style={{ background: palette.shadow }} />
            <div className="absolute left-[38%] top-[61%] h-[18%] w-[3.4%] rounded-full" style={{ background: palette.shadow, transform: "rotate(16deg)" }} />
            <div className="absolute left-[57%] top-[60%] h-[19%] w-[3.4%] rounded-full" style={{ background: palette.shadow, transform: "rotate(-18deg)" }} />
            <div className="absolute left-[52%] top-[61%] h-[18%] w-[3.4%] rounded-full" style={{ background: palette.shadow, transform: "rotate(12deg)" }} />
          </>
        ) : null}

        {kind === "sofa" ? (
          <>
            <div className="absolute inset-x-[18%] bottom-[18%] h-[8%] rounded-full blur-xl" style={{ background: "rgba(0,0,0,0.16)" }} />
            <div className="absolute left-[20%] top-[44%] h-[20%] w-[60%] rounded-[46px]" style={{ background: `linear-gradient(180deg, ${palette.mid}, ${palette.base})` }} />
            <div className="absolute left-[22%] top-[30%] h-[18%] w-[22%] rounded-[36px]" style={{ background: `linear-gradient(180deg, ${palette.light}, ${palette.mid})` }} />
            <div className="absolute left-[42%] top-[30%] h-[18%] w-[22%] rounded-[36px]" style={{ background: `linear-gradient(180deg, ${palette.light}, ${palette.mid})` }} />
            <div className="absolute left-[62%] top-[30%] h-[18%] w-[16%] rounded-[36px]" style={{ background: `linear-gradient(180deg, ${palette.mid}, ${palette.base})` }} />
            <div className="absolute left-[18%] top-[40%] h-[20%] w-[8%] rounded-[28px]" style={{ background: palette.base }} />
            <div className="absolute right-[18%] top-[40%] h-[20%] w-[8%] rounded-[28px]" style={{ background: palette.base }} />
            <div className="absolute left-[24%] top-[64%] h-[12%] w-[4%] rounded-full" style={{ background: palette.shadow }} />
            <div className="absolute right-[24%] top-[64%] h-[12%] w-[4%] rounded-full" style={{ background: palette.shadow }} />
          </>
        ) : null}

        {kind === "bench" ? (
          <>
            <div className="absolute inset-x-[24%] bottom-[22%] h-[7%] rounded-full blur-xl" style={{ background: "rgba(0,0,0,0.15)" }} />
            <div className="absolute left-[24%] top-[44%] h-[14%] w-[52%] rounded-[30px]" style={{ background: `linear-gradient(180deg, ${palette.light}, ${palette.base})` }} />
            <div className="absolute left-[28%] top-[58%] h-[18%] w-[3.4%] rounded-full" style={{ background: palette.shadow }} />
            <div className="absolute left-[68%] top-[58%] h-[18%] w-[3.4%] rounded-full" style={{ background: palette.shadow }} />
            <div className="absolute left-[36%] top-[58%] h-[12%] w-[28%] rounded-full" style={{ background: palette.shadow }} />
          </>
        ) : null}

        {kind === "lamp" ? (
          <>
            <div className="absolute inset-x-[34%] bottom-[20%] h-[8%] rounded-full blur-xl" style={{ background: "rgba(0,0,0,0.14)" }} />
            <div className="absolute left-[34%] top-[26%] h-[18%] w-[32%] rounded-[26px_26px_38px_38px]" style={{ background: `linear-gradient(180deg, ${palette.light}, ${palette.mid})` }} />
            <div className="absolute left-[48%] top-[42%] h-[20%] w-[4.4%] rounded-full" style={{ background: palette.shadow }} />
            <div className="absolute left-[42%] top-[58%] h-[8%] w-[16%] rounded-full" style={{ background: palette.base }} />
            <div className="absolute left-[37%] top-[66%] h-[5%] w-[26%] rounded-full" style={{ background: palette.shadow }} />
          </>
        ) : null}

        {kind === "table" ? (
          <>
            <div className="absolute inset-x-[28%] bottom-[20%] h-[8%] rounded-full blur-xl" style={{ background: "rgba(0,0,0,0.15)" }} />
            <div className="absolute left-[25%] top-[34%] h-[10%] w-[50%] rounded-full" style={{ background: `linear-gradient(180deg, ${palette.light}, ${palette.mid})` }} />
            <div className="absolute left-[47%] top-[42%] h-[22%] w-[6%] rounded-full" style={{ background: palette.shadow }} />
            <div className="absolute left-[38%] top-[60%] h-[8%] w-[24%] rounded-full" style={{ background: palette.base }} />
          </>
        ) : null}

        {kind === "shelf" ? (
          <>
            <div className="absolute inset-x-[26%] bottom-[16%] h-[8%] rounded-full blur-xl" style={{ background: "rgba(0,0,0,0.12)" }} />
            <div className="absolute left-[30%] top-[24%] h-[42%] w-[4%] rounded-full" style={{ background: palette.shadow }} />
            <div className="absolute right-[30%] top-[24%] h-[42%] w-[4%] rounded-full" style={{ background: palette.shadow }} />
            <div className="absolute left-[32%] top-[28%] h-[4%] w-[36%] rounded-full" style={{ background: palette.base }} />
            <div className="absolute left-[32%] top-[42%] h-[4%] w-[36%] rounded-full" style={{ background: palette.base }} />
            <div className="absolute left-[32%] top-[56%] h-[4%] w-[36%] rounded-full" style={{ background: palette.base }} />
            <div className="absolute left-[36%] top-[33%] h-[9%] w-[8%] rounded-[12px]" style={{ background: palette.light }} />
            <div className="absolute left-[48%] top-[33%] h-[9%] w-[6%] rounded-[12px]" style={{ background: palette.mid }} />
            <div className="absolute left-[39%] top-[47%] h-[9%] w-[9%] rounded-[12px]" style={{ background: palette.mid }} />
            <div className="absolute left-[52%] top-[47%] h-[9%] w-[8%] rounded-[12px]" style={{ background: palette.light }} />
          </>
        ) : null}
      </motion.div>
    </div>
  );
}

function ProductCard({
  product,
  href
}: {
  product: ShopifyPremiumProduct;
  href: string;
}) {
  return (
    <Reveal preset="card">
      <Link className="group block h-full" href={href}>
        <article className={cn(panelClass, "flex h-full flex-col overflow-hidden p-3 sm:p-4")}>
          <FurnitureArtifact className="rounded-[24px]" kind={product.kind} scene="studio" tone={product.tone} />
          <div className="flex flex-1 flex-col px-1 pb-2 pt-5">
            <div className="flex items-center justify-between gap-3">
              <div>
                <p className="text-[10px] uppercase tracking-[0.28em] text-[color:var(--liora-muted)]">{product.category}</p>
                <h3 className={cn(displayFontClass, "mt-3 text-[1.55rem] leading-[0.94] tracking-[-0.05em] text-[color:var(--liora-ink)]")}>
                  {product.name}
                </h3>
              </div>
              <span className="rounded-full border border-[color:var(--liora-line)] bg-white/72 px-3 py-1 text-[10px] uppercase tracking-[0.22em] text-[color:var(--liora-muted)]">
                {product.badge}
              </span>
            </div>
            <p className="mt-3 text-sm leading-7 text-[color:var(--liora-muted)]">{product.description}</p>
            <div className="mt-5 flex items-center justify-between gap-3 border-t border-[color:var(--liora-line)] pt-4">
              <div>
                <div className="text-xs uppercase tracking-[0.22em] text-[color:var(--liora-muted)]">{product.note}</div>
                <div className="mt-1 text-sm font-medium text-[color:var(--liora-ink)]">{product.price}</div>
              </div>
              <span className="inline-flex items-center gap-1 text-sm font-medium text-[color:var(--liora-ink)] transition duration-300 group-hover:translate-x-0.5">
                View
                <ArrowUpRight className="h-4 w-4" />
              </span>
            </div>
          </div>
        </article>
      </Link>
    </Reveal>
  );
}

function CategoryCard({
  item,
  href
}: {
  item: ShopifyPremiumEcommerceDemoDefinition["categories"]["items"][number];
  href: string;
}) {
  return (
    <Reveal preset="card">
      <Link className="group block h-full" href={href}>
        <article className={cn(strongPanelClass, "grid h-full gap-5 overflow-hidden p-4 sm:p-5 lg:grid-cols-[0.92fr_1.08fr] lg:items-center")}>
          <FurnitureArtifact kind={item.kind} size="hero-card" tone={item.tone} />
          <div className="px-1 sm:px-2">
            <p className="text-[10px] uppercase tracking-[0.28em] text-[color:var(--liora-muted)]">{item.eyebrow}</p>
            <h3 className={cn(displayFontClass, "mt-4 text-[2rem] leading-[0.95] tracking-[-0.05em] text-[color:var(--liora-ink)]")}>{item.title}</h3>
            <p className="mt-4 text-sm leading-7 text-[color:var(--liora-muted)]">{item.body}</p>
            <div className="mt-6 inline-flex items-center gap-2 text-sm font-medium text-[color:var(--liora-ink)] transition duration-300 group-hover:translate-x-0.5">
              Open collection
              <ChevronRight className="h-4 w-4" />
            </div>
          </div>
        </article>
      </Link>
    </Reveal>
  );
}

function GlobalHeader({
  demo,
  basePath,
  view
}: {
  demo: ShopifyPremiumEcommerceDemoDefinition;
  basePath: string;
  view: NonNullable<ShopifyPremiumEcommerceDemoPageProps["view"]>;
}) {
  const similarHref = getSimilarRequestHrefFromQuoteHref(demo.quoteHref, {
    modelName: demo.model.name,
    modelDescription: demo.pageMeta.intro
  });

  const navItems = [
    { label: "Home", href: basePath, key: "home" },
    { label: "Collection", href: `${basePath}/collection`, key: "collection" },
    { label: "Product", href: `${basePath}/product`, key: "product" },
    { label: "About", href: `${basePath}/about`, key: "about" }
  ] as const;

  return (
    <div className="sticky top-0 z-40 px-3 pt-3 sm:px-6 sm:pt-5 lg:px-8">
      <div className={shellClass}>
        <div className="flex items-center justify-between gap-3 rounded-full border border-[color:var(--liora-line)] bg-[rgba(247,243,236,0.84)] px-3 py-3 shadow-[0_18px_46px_rgba(28,22,18,0.08)] backdrop-blur-2xl sm:px-4">
          <Link
            className="inline-flex min-h-10 items-center gap-2 rounded-full px-3 text-sm text-[color:var(--liora-muted)] transition duration-300 hover:bg-white/80 hover:text-[color:var(--liora-ink)]"
            href={demo.backHref}
          >
            <ArrowLeft className="h-4 w-4" />
            Volver al catalogo
          </Link>

          <div className="hidden items-center gap-2 lg:flex">
            {navItems.map((item) => {
              const isActive = item.key === view;

              return (
                <Link
                  className={cn(
                    bodyFontClass,
                    "rounded-full px-4 py-2 text-sm tracking-[0.08em] transition duration-300",
                    isActive
                      ? "bg-[color:var(--liora-ink)] text-white"
                      : "text-[color:var(--liora-muted)] hover:bg-white/76 hover:text-[color:var(--liora-ink)]"
                  )}
                  href={item.href}
                  key={item.key}
                >
                  {item.label}
                </Link>
              );
            })}
          </div>

          <div className="flex items-center gap-2">
            <StoreButton className="min-h-10 px-4 text-xs sm:px-5 sm:text-sm" href={similarHref} variant="secondary">
              Contacto
            </StoreButton>
            <button
              className="inline-flex min-h-10 items-center justify-center rounded-full bg-[color:var(--liora-ink)] px-4 text-xs font-medium uppercase tracking-[0.16em] text-white"
              type="button"
            >
              Cart (0)
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

function FooterCta({ demo, basePath }: { demo: ShopifyPremiumEcommerceDemoDefinition; basePath: string }) {
  const similarHref = getSimilarRequestHrefFromQuoteHref(demo.quoteHref, {
    modelName: demo.model.name,
    modelDescription: demo.pageMeta.intro
  });

  return (
    <section className="px-3 pb-12 pt-8 sm:px-6 sm:pb-16 lg:px-8 lg:pb-20">
      <div className={shellClass}>
        <div className="relative overflow-hidden rounded-[34px] border border-[color:var(--liora-line)] bg-[linear-gradient(180deg,rgba(28,24,21,0.98),rgba(17,14,12,0.96))] px-6 py-8 text-[#f7f2ea] shadow-[0_38px_120px_rgba(17,14,12,0.34)] sm:px-8 sm:py-10 lg:px-10">
          <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_top_right,rgba(255,255,255,0.08),transparent_22%),radial-gradient(circle_at_bottom_left,rgba(70,81,59,0.22),transparent_24%)]" />
          <div className="relative grid gap-8 lg:grid-cols-[1.08fr_0.92fr] lg:items-end">
            <div>
              <p className="text-[11px] uppercase tracking-[0.3em] text-white/48">Demo del catalogo</p>
              <h2 className={cn(displayFontClass, "mt-5 max-w-[12ch] text-[clamp(2.7rem,5vw,5rem)] font-semibold leading-[0.9] tracking-[-0.06em]")}>
                Need this storefront logic adapted to a real brand?
              </h2>
              <p className="mt-5 max-w-[46rem] text-sm leading-8 text-white/72 sm:text-base">
                This demo is built to feel like a finished premium store, not a moodboard. If the direction fits, the next step is adapting it
                to your own positioning, product catalogue, and operational flow.
              </p>

              <div className="mt-6 flex flex-wrap gap-2.5">
                <span className="rounded-full border border-white/12 bg-white/6 px-4 py-2 text-[11px] uppercase tracking-[0.22em] text-white/62">
                  Split hero inspired by Shopify premium
                </span>
                <span className="rounded-full border border-white/12 bg-white/6 px-4 py-2 text-[11px] uppercase tracking-[0.22em] text-white/62">
                  Collection + PDP + brand pages
                </span>
                <span className="rounded-full border border-white/12 bg-white/6 px-4 py-2 text-[11px] uppercase tracking-[0.22em] text-white/62">
                  Ready for catalogue integration
                </span>
              </div>
            </div>

            <div className="rounded-[28px] border border-white/10 bg-white/[0.05] p-5 backdrop-blur-xl sm:p-6">
              <p className="text-[11px] uppercase tracking-[0.28em] text-white/46">Recommended next step</p>
              <p className="mt-4 text-sm leading-8 text-white/76">
                Ask for a tailored version with your brand identity, real collections, live product structure, and the exact purchase path you
                need to sell.
              </p>
              <div className="mt-6 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
                <StoreButton href={similarHref}>Contacto</StoreButton>
                <StoreButton href={basePath} variant="secondary">
                  Revisar home
                </StoreButton>
              </div>
            </div>
          </div>

          <div className="relative mt-10 border-t border-white/10 pt-6">
            <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
              <div>
                <div className={cn(displayFontClass, "text-2xl font-semibold tracking-[-0.04em]")}>{demo.model.name}</div>
                <p className="mt-2 max-w-2xl text-sm leading-7 text-white/56">{demo.footer.tagline}</p>
              </div>
              <div className="flex flex-wrap gap-3">
                {demo.footer.links.map((link) => (
                  <StoreButton href={resolveHref(basePath, link.href)} key={link.label} variant="ghost">
                    {link.label}
                  </StoreButton>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

function HomeView({ demo, basePath }: { demo: ShopifyPremiumEcommerceDemoDefinition; basePath: string }) {
  const stageProduct = demo.products.find((product) => product.id === demo.home.stageProductId) ?? demo.products[0];
  const collectionHref = `${basePath}/collection`;
  const productHref = `${basePath}/product`;

  return (
    <>
      <section className="px-3 pt-3 sm:px-6 sm:pt-5 lg:px-8">
        <div className={shellClass}>
          <div className="grid min-h-[92vh] overflow-hidden rounded-[36px] border border-[color:var(--liora-line)] bg-[color:var(--liora-bg-soft)] shadow-[0_36px_130px_rgba(27,20,15,0.09)] lg:grid-cols-[336px_minmax(0,1fr)]">
            <aside className="flex flex-col justify-between border-b border-[color:var(--liora-line)] bg-[rgba(255,255,255,0.82)] px-6 py-6 sm:px-8 lg:border-b-0 lg:border-r lg:px-8 lg:py-8">
              <div>
                <Link
                  className="inline-flex items-center gap-2 rounded-full border border-[color:var(--liora-line)] bg-white/72 px-4 py-2 text-[11px] uppercase tracking-[0.24em] text-[color:var(--liora-muted)] transition duration-300 hover:text-[color:var(--liora-ink)]"
                  href={demo.backHref}
                >
                  <ArrowLeft className="h-3.5 w-3.5" />
                  Catalogo
                </Link>
                <div className={cn(displayFontClass, "mt-8 text-[clamp(2.7rem,5vw,4.2rem)] font-semibold leading-none tracking-[-0.07em] text-[color:var(--liora-ink)]")}>
                  {demo.model.name}
                </div>
                <p className="mt-12 text-lg italic leading-8 text-[color:var(--liora-ink)]">{demo.pageMeta.tagline}</p>
                <p className="mt-6 text-sm leading-8 text-[color:var(--liora-muted)]">{demo.home.description}</p>

                <div className="mt-10 grid gap-3">
                  {demo.home.stats.map((item) => (
                    <div className={cn(panelClass, "rounded-[22px] px-4 py-4")} key={item.label}>
                      <div className="text-[10px] uppercase tracking-[0.26em] text-[color:var(--liora-muted)]">{item.label}</div>
                      <div className={cn(displayFontClass, "mt-3 text-[1.6rem] font-semibold leading-[0.95] tracking-[-0.05em] text-[color:var(--liora-ink)]")}>
                        {item.value}
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              <div className="mt-10 lg:mt-16">
                <div className="text-[11px] uppercase tracking-[0.28em] text-[color:var(--liora-muted)]">{demo.home.sidebarLabel}</div>
                <ul className="mt-5 space-y-2 text-[1.02rem] leading-8 text-[color:var(--liora-ink)]">
                  {demo.home.sidebarLinks.map((item) => (
                    <li key={item}>
                      <Link className="transition duration-300 hover:translate-x-1 hover:text-[color:var(--liora-accent)]" href={collectionHref}>
                        {item}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            </aside>

            <div className="relative overflow-hidden">
              <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_18%,rgba(255,255,255,0.72),transparent_24%),linear-gradient(180deg,var(--liora-stage-soft),var(--liora-stage))]" />
              <div className="absolute inset-x-0 top-0 z-10 flex flex-wrap items-center justify-between gap-3 p-4 sm:p-6 lg:p-7">
                <div className="rounded-full border border-[color:var(--liora-line)] bg-white/36 px-4 py-2 text-[10px] uppercase tracking-[0.28em] text-[color:var(--liora-muted)] backdrop-blur-md">
                  {demo.home.stageLabel}
                </div>
                <div className="flex flex-wrap items-center justify-end gap-2 sm:gap-3">
                  <Link className="px-1.5 text-[11px] font-medium uppercase tracking-[0.22em] text-[color:var(--liora-ink)]" href={basePath}>
                    Home
                  </Link>
                  <Link className="px-1.5 text-[11px] font-medium uppercase tracking-[0.22em] text-[color:var(--liora-muted)]" href="#featured">
                    Featured
                  </Link>
                  <Link className="px-1.5 text-[11px] font-medium uppercase tracking-[0.22em] text-[color:var(--liora-muted)]" href={collectionHref}>
                    Shop all
                  </Link>
                  <button
                    className="inline-flex min-h-10 items-center justify-center rounded-[12px] bg-[color:var(--liora-ink)] px-4 text-[11px] font-medium uppercase tracking-[0.18em] text-white"
                    type="button"
                  >
                    Cart (0)
                  </button>
                </div>
              </div>

              <div className="relative min-h-[520px] px-4 pb-40 pt-20 sm:px-6 sm:pb-44 sm:pt-24 lg:min-h-[840px] lg:px-8 lg:pt-16">
                <FurnitureArtifact kind={stageProduct.kind} size="stage" tone={stageProduct.tone} />

                <div className="pointer-events-none absolute inset-x-0 bottom-0 h-40 bg-[linear-gradient(180deg,transparent,rgba(228,220,211,0.6))]" />

                <div className="absolute bottom-4 left-4 right-4 sm:bottom-6 sm:left-auto sm:right-6 sm:w-[72%] lg:bottom-8 lg:w-[56%]">
                  <motion.div
                    className={cn(strongPanelClass, "overflow-hidden rounded-[26px] p-4 shadow-[0_24px_90px_rgba(21,17,14,0.14)] sm:p-5 lg:p-6")}
                    initial={{ opacity: 0, y: 24 }}
                    transition={{ duration: 0.65 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, amount: 0.35 }}
                  >
                    <div className="flex flex-wrap items-start justify-between gap-4">
                      <div>
                        <div className="inline-flex rounded-full bg-[color:var(--liora-ink)] px-3 py-1 text-[10px] uppercase tracking-[0.22em] text-white">
                          {stageProduct.badge}
                        </div>
                        <h1 className={cn(displayFontClass, "mt-4 max-w-[12ch] text-[clamp(2.2rem,4vw,3.8rem)] font-semibold leading-[0.92] tracking-[-0.06em] text-[color:var(--liora-ink)]")}>
                          {stageProduct.name}
                        </h1>
                      </div>
                      <p className="max-w-[28ch] text-sm leading-7 text-[color:var(--liora-muted)]">{stageProduct.description}</p>
                    </div>

                    <div className="mt-6 flex flex-col gap-4 border-t border-[color:var(--liora-line)] pt-5 sm:flex-row sm:items-center sm:justify-between">
                      <div>
                        <div className="text-[11px] uppercase tracking-[0.24em] text-[color:var(--liora-muted)]">{stageProduct.material}</div>
                        <div className={cn(displayFontClass, "mt-2 text-[2.1rem] font-semibold leading-none tracking-[-0.05em] text-[color:var(--liora-ink)]")}>
                          {stageProduct.price}
                        </div>
                      </div>
                      <div className="flex flex-col gap-3 sm:flex-row">
                        <CartActionButton>
                          Add To Cart
                          <ShoppingBag className="h-4 w-4" />
                        </CartActionButton>
                        <StoreButton href={collectionHref} variant="secondary">
                          View collection
                        </StoreButton>
                      </div>
                    </div>
                  </motion.div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="px-3 pb-6 pt-12 sm:px-6 sm:pb-8 sm:pt-16 lg:px-8 lg:pb-12 lg:pt-20" id="featured">
        <div className={shellClass}>
          <SectionHeading eyebrow={demo.home.eyebrow} title={demo.home.title} body={demo.home.statement} />

          <div className="mt-10 grid gap-5 xl:grid-cols-3">
            {demo.categories.items.map((item) => (
              <CategoryCard href={resolveHref(basePath, item.href)} item={item} key={item.title} />
            ))}
          </div>
        </div>
      </section>

      <section className="bg-[color:var(--liora-bg-soft)] px-3 py-12 sm:px-6 sm:py-16 lg:px-8 lg:py-20">
        <div className={shellClass}>
          <div className="grid gap-8 xl:grid-cols-[0.82fr_1.18fr] xl:items-end">
            <SectionHeading eyebrow="Featured products" title="A product grid with premium merchandising logic." body={demo.categories.body} />
            <div className={cn(stagePanelClass, "p-5 sm:p-6")}>
              <div className="grid gap-4 sm:grid-cols-3">
                {demo.benefits.items.map((item) => (
                  <div className={cn(panelClass, "rounded-[22px] px-4 py-4")} key={item.title}>
                    <div className="text-[10px] uppercase tracking-[0.26em] text-[color:var(--liora-muted)]">{item.metric}</div>
                    <h3 className={cn(displayFontClass, "mt-3 text-[1.35rem] leading-[0.96] tracking-[-0.04em] text-[color:var(--liora-ink)]")}>{item.title}</h3>
                    <p className="mt-3 text-sm leading-7 text-[color:var(--liora-muted)]">{item.body}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>

          <div className="mt-10 grid gap-5 md:grid-cols-2 xl:grid-cols-3">
            {demo.products.map((product) => (
              <ProductCard href={productHref} key={product.id} product={product} />
            ))}
          </div>
        </div>
      </section>

      <section className="px-3 py-12 sm:px-6 sm:py-16 lg:px-8 lg:py-20">
        <div className={shellClass}>
          <div className="grid gap-6 xl:grid-cols-[1.02fr_0.98fr]">
            <Reveal className={cn(strongPanelClass, "overflow-hidden p-5 sm:p-6 lg:p-7")} preset="card">
              <FurnitureArtifact className="rounded-[28px]" kind="sofa" scene="warm" tone="charcoal" />
              <div className="mt-6">
                <p className="text-[10px] uppercase tracking-[0.28em] text-[color:var(--liora-muted)]">{demo.story.eyebrow}</p>
                <h2 className={cn(displayFontClass, "mt-4 max-w-[14ch] text-[clamp(2.4rem,4vw,4rem)] font-semibold leading-[0.92] tracking-[-0.06em] text-[color:var(--liora-ink)]")}>
                  {demo.story.title}
                </h2>
                <p className="mt-4 max-w-[44rem] text-sm leading-8 text-[color:var(--liora-muted)] sm:text-base">{demo.story.body}</p>
              </div>
            </Reveal>

            <Reveal className={cn(panelClass, "p-5 sm:p-6 lg:p-7")} delay={0.06} preset="card">
              <div className="space-y-4">
                {demo.story.points.map((point) => (
                  <div className="flex gap-3" key={point}>
                    <span className="mt-1 inline-flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-[color:var(--liora-accent-soft)] text-[color:var(--liora-accent-strong)]">
                      <Check className="h-4 w-4" />
                    </span>
                    <p className="text-sm leading-8 text-[color:var(--liora-muted)]">{point}</p>
                  </div>
                ))}
              </div>

              <div className="mt-8 rounded-[24px] bg-[color:var(--liora-bg-soft)] px-5 py-5">
                <p className={cn(displayFontClass, "text-[1.5rem] leading-[1.02] tracking-[-0.04em] text-[color:var(--liora-ink)]")}>
                  "{demo.story.quote.body}"
                </p>
                <p className="mt-4 text-[11px] uppercase tracking-[0.26em] text-[color:var(--liora-muted)]">
                  {demo.story.quote.name} · {demo.story.quote.role}
                </p>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      <section className="bg-[color:var(--liora-bg-soft)] px-3 py-12 sm:px-6 sm:py-16 lg:px-8 lg:py-20">
        <div className={shellClass}>
          <SectionHeading align="center" eyebrow="Proof and confidence" title={demo.proof.heading} body={demo.proof.body} />

          <div className="mt-10 grid gap-4 sm:grid-cols-3">
            {demo.proof.stats.map((item) => (
              <Reveal className={cn(strongPanelClass, "px-5 py-5 text-center sm:px-6")} key={item.label} preset="metric">
                <div className="text-[10px] uppercase tracking-[0.28em] text-[color:var(--liora-muted)]">{item.label}</div>
                <div className={cn(displayFontClass, "mt-4 text-[2.2rem] font-semibold leading-none tracking-[-0.05em] text-[color:var(--liora-ink)]")}>
                  {item.value}
                </div>
              </Reveal>
            ))}
          </div>

          <div className="mt-6 grid gap-5 xl:grid-cols-3">
            {demo.proof.reviews.map((review) => (
              <Reveal className={cn(panelClass, "p-5 sm:p-6")} key={review.author} preset="card">
                <p className={cn(displayFontClass, "text-[1.5rem] leading-[1.02] tracking-[-0.04em] text-[color:var(--liora-ink)]")}>"{review.quote}"</p>
                <div className="mt-5 border-t border-[color:var(--liora-line)] pt-4 text-[11px] uppercase tracking-[0.24em] text-[color:var(--liora-muted)]">
                  {review.author} · {review.role}
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}

function CollectionView({ demo, basePath }: { demo: ShopifyPremiumEcommerceDemoDefinition; basePath: string }) {
  const [activeFilter, setActiveFilter] = useState(demo.collectionPage.filters[0]);
  const productHref = `${basePath}/product`;

  const visibleProducts =
    activeFilter === "All"
      ? demo.products
      : demo.products.filter((product) => {
          const value = `${product.collection} ${product.category}`.toLowerCase();
          return value.includes(activeFilter.toLowerCase());
        });

  return (
    <>
      <section className="px-3 pb-8 pt-8 sm:px-6 sm:pb-12 sm:pt-12 lg:px-8 lg:pb-16 lg:pt-14">
        <div className={shellClass}>
          <div className="grid gap-6 xl:grid-cols-[0.92fr_1.08fr] xl:items-end">
            <SectionHeading eyebrow={demo.collectionPage.eyebrow} title={demo.collectionPage.title} body={demo.collectionPage.body} />
            <Reveal className={cn(stagePanelClass, "overflow-hidden p-5 sm:p-6 lg:p-7")} preset="card">
              <div className="grid gap-6 lg:grid-cols-[0.98fr_1.02fr] lg:items-center">
                <div>
                  <p className="text-[10px] uppercase tracking-[0.28em] text-[color:var(--liora-muted)]">Seasonal highlight</p>
                  <h2 className={cn(displayFontClass, "mt-4 max-w-[12ch] text-[2.2rem] font-semibold leading-[0.95] tracking-[-0.05em] text-[color:var(--liora-ink)]")}>
                    {demo.collectionPage.highlight.title}
                  </h2>
                  <p className="mt-4 text-sm leading-7 text-[color:var(--liora-muted)]">{demo.collectionPage.highlight.body}</p>
                  <div className="mt-5 flex flex-wrap gap-2">
                    {demo.collectionPage.highlight.chips.map((chip) => (
                      <span
                        className="rounded-full border border-[color:var(--liora-line)] bg-white/72 px-3 py-1.5 text-[11px] uppercase tracking-[0.2em] text-[color:var(--liora-muted)]"
                        key={chip}
                      >
                        {chip}
                      </span>
                    ))}
                  </div>
                </div>
                <FurnitureArtifact kind={demo.collectionPage.highlight.kind} tone={demo.collectionPage.highlight.tone} />
              </div>
            </Reveal>
          </div>

          <div className="mt-8 flex flex-wrap gap-3">
            {demo.collectionPage.filters.map((filter) => {
              const isActive = activeFilter === filter;

              return (
                <button
                  className={cn(
                    bodyFontClass,
                    "rounded-full border px-4 py-2.5 text-sm transition duration-300",
                    isActive
                      ? "border-[color:var(--liora-ink)] bg-[color:var(--liora-ink)] text-white"
                      : "border-[color:var(--liora-line)] bg-white/72 text-[color:var(--liora-muted)] hover:text-[color:var(--liora-ink)]"
                  )}
                  key={filter}
                  onClick={() => setActiveFilter(filter)}
                  type="button"
                >
                  {filter}
                </button>
              );
            })}
          </div>

          <div className="mt-8 grid gap-5 md:grid-cols-2 xl:grid-cols-3">
            {visibleProducts.map((product) => (
              <ProductCard href={productHref} key={product.id} product={product} />
            ))}
          </div>
        </div>
      </section>
    </>
  );
}

function ProductView({ demo, basePath }: { demo: ShopifyPremiumEcommerceDemoDefinition; basePath: string }) {
  const product = demo.products.find((item) => item.id === demo.productPage.productId) ?? demo.products[0];
  const [activeImage, setActiveImage] = useState(0);
  const [quantity, setQuantity] = useState(1);
  const [activeColor, setActiveColor] = useState(product.colors[0] ?? "Default");
  const scene = demo.productPage.gallery[activeImage]?.scene ?? "studio";

  return (
    <section className="px-3 pb-10 pt-8 sm:px-6 sm:pb-14 sm:pt-12 lg:px-8 lg:pb-16 lg:pt-14">
      <div className={shellClass}>
        <div className="grid gap-6 xl:grid-cols-[1.04fr_0.96fr]">
          <div className="space-y-4">
            <Reveal className={cn(strongPanelClass, "overflow-hidden p-4 sm:p-5")} preset="card">
              <FurnitureArtifact kind={product.kind} scene={scene} size="stage" tone={product.tone} />
            </Reveal>

            <div className="grid gap-4 sm:grid-cols-4">
              {demo.productPage.gallery.map((item, index) => {
                const isActive = index === activeImage;

                return (
                  <button
                    className={cn(
                      panelClass,
                      "overflow-hidden p-2 transition duration-300",
                      isActive ? "border-[color:var(--liora-ink)]" : "hover:border-[color:var(--liora-line-strong)]"
                    )}
                    key={item.label}
                    onClick={() => setActiveImage(index)}
                    type="button"
                  >
                    <FurnitureArtifact className="rounded-[18px]" kind={product.kind} scene={item.scene} size="compact" tone={product.tone} />
                    <div className="px-2 pb-2 pt-3 text-left text-[10px] uppercase tracking-[0.22em] text-[color:var(--liora-muted)]">{item.label}</div>
                  </button>
                );
              })}
            </div>
          </div>

          <div className="xl:sticky xl:top-28 xl:self-start">
            <Reveal className={cn(strongPanelClass, "p-5 sm:p-6 lg:p-7")} preset="card">
              <p className="text-[10px] uppercase tracking-[0.28em] text-[color:var(--liora-muted)]">{demo.productPage.eyebrow}</p>
              <h1 className={cn(displayFontClass, "mt-4 text-[clamp(2.6rem,4vw,4.2rem)] font-semibold leading-[0.92] tracking-[-0.06em] text-[color:var(--liora-ink)]")}>
                {product.name}
              </h1>
              <p className="mt-4 text-base leading-8 text-[color:var(--liora-muted)]">{product.description}</p>

              <div className="mt-6 flex flex-wrap items-center gap-2">
                <span className="rounded-full bg-[color:var(--liora-ink)] px-3 py-1 text-[10px] uppercase tracking-[0.22em] text-white">{product.badge}</span>
                <span className="rounded-full border border-[color:var(--liora-line)] bg-white/72 px-3 py-1 text-[10px] uppercase tracking-[0.22em] text-[color:var(--liora-muted)]">
                  {product.category}
                </span>
                <span className="rounded-full border border-[color:var(--liora-line)] bg-white/72 px-3 py-1 text-[10px] uppercase tracking-[0.22em] text-[color:var(--liora-muted)]">
                  {product.shipping}
                </span>
              </div>

              <div className={cn(displayFontClass, "mt-6 text-[2.4rem] font-semibold leading-none tracking-[-0.05em] text-[color:var(--liora-ink)]")}>{product.price}</div>
              <p className="mt-3 text-sm leading-7 text-[color:var(--liora-muted)]">{demo.productPage.body}</p>

              <div className="mt-8 border-t border-[color:var(--liora-line)] pt-6">
                <div className="text-[11px] uppercase tracking-[0.24em] text-[color:var(--liora-muted)]">Color</div>
                <div className="mt-3 flex flex-wrap gap-2">
                  {product.colors.map((color) => {
                    const isActive = color === activeColor;

                    return (
                      <button
                        className={cn(
                          "rounded-full border px-4 py-2 text-sm transition duration-300",
                          isActive
                            ? "border-[color:var(--liora-ink)] bg-[color:var(--liora-ink)] text-white"
                            : "border-[color:var(--liora-line)] bg-white/72 text-[color:var(--liora-muted)] hover:text-[color:var(--liora-ink)]"
                        )}
                        key={color}
                        onClick={() => setActiveColor(color)}
                        type="button"
                      >
                        {color}
                      </button>
                    );
                  })}
                </div>
              </div>

              <div className="mt-6 border-t border-[color:var(--liora-line)] pt-6">
                <div className="text-[11px] uppercase tracking-[0.24em] text-[color:var(--liora-muted)]">Quantity</div>
                <div className="mt-3 inline-flex items-center rounded-full border border-[color:var(--liora-line)] bg-white/72 p-1">
                  <button
                    className="inline-flex h-10 w-10 items-center justify-center rounded-full text-[color:var(--liora-ink)] transition duration-300 hover:bg-[color:var(--liora-bg-soft)]"
                    onClick={() => setQuantity((current) => Math.max(1, current - 1))}
                    type="button"
                  >
                    <Minus className="h-4 w-4" />
                  </button>
                  <span className="inline-flex min-w-12 items-center justify-center text-sm font-medium text-[color:var(--liora-ink)]">{quantity}</span>
                  <button
                    className="inline-flex h-10 w-10 items-center justify-center rounded-full text-[color:var(--liora-ink)] transition duration-300 hover:bg-[color:var(--liora-bg-soft)]"
                    onClick={() => setQuantity((current) => current + 1)}
                    type="button"
                  >
                    <Plus className="h-4 w-4" />
                  </button>
                </div>
              </div>

              <div className="mt-8 flex flex-col gap-3 sm:flex-row">
                <CartActionButton className="sm:flex-1">
                  Add To Cart
                  <ShoppingBag className="h-4 w-4" />
                </CartActionButton>
                <StoreButton className="sm:flex-1" href={`${basePath}/collection`} variant="secondary">
                  View collection
                </StoreButton>
              </div>

              <div className="mt-8 grid gap-3">
                {demo.productPage.details.map((detail) => (
                  <div className={cn(panelClass, "rounded-[22px] px-4 py-4")} key={detail.label}>
                    <div className="text-[10px] uppercase tracking-[0.24em] text-[color:var(--liora-muted)]">{detail.label}</div>
                    <div className="mt-2 text-sm leading-7 text-[color:var(--liora-ink)]">{detail.value}</div>
                  </div>
                ))}
              </div>

              <div className="mt-8 grid gap-3">
                <div className={cn(panelClass, "rounded-[22px] px-4 py-4")}>
                  <div className="flex items-start gap-3">
                    <Truck className="mt-1 h-4 w-4 text-[color:var(--liora-accent)]" />
                    <div>
                      <div className="text-sm font-medium text-[color:var(--liora-ink)]">Delivery</div>
                      <p className="mt-1 text-sm leading-7 text-[color:var(--liora-muted)]">{product.shipping}</p>
                    </div>
                  </div>
                </div>
                <div className={cn(panelClass, "rounded-[22px] px-4 py-4")}>
                  <div className="flex items-start gap-3">
                    <ShieldCheck className="mt-1 h-4 w-4 text-[color:var(--liora-accent)]" />
                    <div>
                      <div className="text-sm font-medium text-[color:var(--liora-ink)]">Craft and quality</div>
                      <p className="mt-1 text-sm leading-7 text-[color:var(--liora-muted)]">{product.material}</p>
                    </div>
                  </div>
                </div>
                <div className={cn(panelClass, "rounded-[22px] px-4 py-4")}>
                  <div className="flex items-start gap-3">
                    <RefreshCcw className="mt-1 h-4 w-4 text-[color:var(--liora-accent)]" />
                    <div>
                      <div className="text-sm font-medium text-[color:var(--liora-ink)]">Returns</div>
                      <p className="mt-1 text-sm leading-7 text-[color:var(--liora-muted)]">30-day returns with original packaging.</p>
                    </div>
                  </div>
                </div>
              </div>
            </Reveal>
          </div>
        </div>

        <div className="mt-10 grid gap-4 lg:grid-cols-3">
          {demo.productPage.notes.map((note) => (
            <Reveal className={cn(panelClass, "rounded-[22px] px-4 py-4 sm:px-5")} key={note} preset="card">
              <div className="flex gap-3">
                <span className="mt-1 inline-flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-[color:var(--liora-accent-soft)] text-[color:var(--liora-accent-strong)]">
                  <Check className="h-4 w-4" />
                </span>
                <p className="text-sm leading-7 text-[color:var(--liora-muted)]">{note}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

function AboutView({ demo }: { demo: ShopifyPremiumEcommerceDemoDefinition }) {
  return (
    <section className="px-3 pb-10 pt-8 sm:px-6 sm:pb-14 sm:pt-12 lg:px-8 lg:pb-16 lg:pt-14">
      <div className={shellClass}>
        <div className="grid gap-6 xl:grid-cols-[0.94fr_1.06fr] xl:items-start">
          <Reveal className={cn(strongPanelClass, "overflow-hidden p-5 sm:p-6 lg:p-7")} preset="card">
            <FurnitureArtifact kind="chair" scene="warm" size="stage" tone="olive" />
            <div className="mt-6">
              <p className="text-[10px] uppercase tracking-[0.28em] text-[color:var(--liora-muted)]">{demo.aboutPage.eyebrow}</p>
              <h1 className={cn(displayFontClass, "mt-4 max-w-[12ch] text-[clamp(2.8rem,4.4vw,4.5rem)] font-semibold leading-[0.92] tracking-[-0.06em] text-[color:var(--liora-ink)]")}>
                {demo.aboutPage.title}
              </h1>
              <p className="mt-5 max-w-[44rem] text-base leading-8 text-[color:var(--liora-muted)]">{demo.aboutPage.body}</p>
            </div>
          </Reveal>

          <div className="space-y-6">
            <Reveal className={cn(panelClass, "p-5 sm:p-6 lg:p-7")} preset="card">
              <div className="grid gap-4">
                {demo.aboutPage.values.map((value) => (
                  <div className="border-b border-[color:var(--liora-line)] pb-4 last:border-b-0 last:pb-0" key={value.title}>
                    <h2 className={cn(displayFontClass, "text-[1.65rem] leading-[0.98] tracking-[-0.04em] text-[color:var(--liora-ink)]")}>{value.title}</h2>
                    <p className="mt-3 text-sm leading-7 text-[color:var(--liora-muted)]">{value.body}</p>
                  </div>
                ))}
              </div>
            </Reveal>

            <Reveal className={cn(strongPanelClass, "p-5 sm:p-6 lg:p-7")} delay={0.06} preset="card">
              <p className="text-[10px] uppercase tracking-[0.28em] text-[color:var(--liora-muted)]">Brand timeline</p>
              <div className="mt-6 space-y-5">
                {demo.aboutPage.timeline.map((item) => (
                  <div className="grid gap-2 border-b border-[color:var(--liora-line)] pb-5 last:border-b-0 last:pb-0 sm:grid-cols-[96px_1fr]" key={item.year}>
                    <div className={cn(displayFontClass, "text-[1.45rem] font-semibold leading-none tracking-[-0.04em] text-[color:var(--liora-accent-strong)]")}>
                      {item.year}
                    </div>
                    <div>
                      <h3 className={cn(displayFontClass, "text-[1.45rem] leading-[0.98] tracking-[-0.04em] text-[color:var(--liora-ink)]")}>{item.title}</h3>
                      <p className="mt-2 text-sm leading-7 text-[color:var(--liora-muted)]">{item.body}</p>
                    </div>
                  </div>
                ))}
              </div>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
}

export function ShopifyPremiumEcommerceDemoPage({
  demo = shopifyPremiumEcommerceDemo,
  view = "home",
  basePath = "/demos/tiendas-online/tienda-online-muebles-premium"
}: ShopifyPremiumEcommerceDemoPageProps) {
    const { locale: demoLocale } = useLocale();
return localizeDemoNode( (
    <main
      className={cn(
        bodyFontClass,
        "min-h-screen overflow-x-hidden bg-[color:var(--liora-bg)] text-[color:var(--liora-ink)] [background-image:radial-gradient(circle_at_top,rgba(255,255,255,0.42),transparent_20%),linear-gradient(180deg,var(--liora-bg),var(--liora-bg-soft))]"
      )}
      style={getThemeStyle(demo)}
    >
      {view !== "home" ? <GlobalHeader basePath={basePath} demo={demo} view={view} /> : null}
      {view === "home" ? <HomeView basePath={basePath} demo={demo} /> : null}
      {view === "collection" ? <CollectionView basePath={basePath} demo={demo} /> : null}
      {view === "product" ? <ProductView basePath={basePath} demo={demo} /> : null}
      {view === "about" ? <AboutView demo={demo} /> : null}
      <FooterCta basePath={basePath} demo={demo} />
    </main>
  ), { locale: demoLocale });
}
