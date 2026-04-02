"use client";

import type { CSSProperties } from "react";
import type { ReactNode } from "react";
import Image from "next/image";
import Link from "next/link";
import { motion, useReducedMotion } from "framer-motion";
import {
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  Check,
  Minus,
  Plus,
  Search,
  ShieldCheck,
  ShoppingBag,
  Sparkles
} from "lucide-react";

import { CatalogDemoBridge } from "@/components/demo/catalog-demo-bridge";
import { Reveal, RevealText } from "@/components/motion/reveal";
import { toteBagStoreDemo, type ToteBagProduct, type ToteBagStoreDemoDefinition } from "@/lib/demo/tote-bag-store-demo";
import {
  getSimilarRequestHrefFromQuoteHref,
  shouldUseDocumentNavigationHref
} from "@/lib/marketing/similar-request";
import { cn } from "@/lib/utils";
import { useLocale } from "@/components/i18n/locale-provider";
import { localizeDemoNode } from "@/lib/i18n/demo-translations";

type ToteBagStoreDemoPageProps = {
  demo?: ToteBagStoreDemoDefinition;
};

const containerClass = "mx-auto w-full max-w-[1560px] px-4 sm:px-6 lg:px-8";
const panelClass =
  "rounded-[30px] border border-[color:var(--tote-line)] bg-[color:var(--tote-panel)] shadow-[0_18px_52px_rgba(22,19,15,0.06)] backdrop-blur-2xl";
const strongPanelClass =
  "rounded-[34px] border border-[color:var(--tote-line-strong)] bg-[color:var(--tote-panel-strong)] shadow-[0_28px_72px_rgba(22,19,15,0.09)] backdrop-blur-2xl";
const pillClass =
  "inline-flex items-center gap-2 rounded-full border border-[color:var(--tote-line)] bg-white/70 px-3 py-1.5 text-[10px] uppercase tracking-[0.24em] text-[color:var(--tote-muted)]";
const displayFontClass = "[font-family:var(--tote-font-display)]";
const bodyFontClass = "[font-family:var(--tote-font-body)]";

type ToteToneStyle = {
  body: string;
  bodySoft: string;
  handle: string;
  accent: string;
  plate: string;
  text: string;
};

const toteToneStyles: Record<ToteBagProduct["tone"], ToteToneStyle> = {
  ivory: {
    body: "#f3efe6",
    bodySoft: "#fbf8f1",
    handle: "#6d5a48",
    accent: "#dad1c1",
    plate: "#ece5d7",
    text: "#494037"
  },
  olive: {
    body: "#70805f",
    bodySoft: "#89977a",
    handle: "#45533a",
    accent: "#9aa58a",
    plate: "#dbe3d0",
    text: "#24301d"
  },
  espresso: {
    body: "#715242",
    bodySoft: "#8b6654",
    handle: "#3d281f",
    accent: "#b99f92",
    plate: "#ead7cb",
    text: "#2d1a13"
  },
  sand: {
    body: "#ccb69a",
    bodySoft: "#dccab2",
    handle: "#7b644f",
    accent: "#e7d8c5",
    plate: "#faf1e5",
    text: "#4c3c2c"
  },
  sage: {
    body: "#94a184",
    bodySoft: "#adb8a0",
    handle: "#596551",
    accent: "#d2dbcb",
    plate: "#edf2e7",
    text: "#32412a"
  },
  charcoal: {
    body: "#4e5358",
    bodySoft: "#686d73",
    handle: "#23272b",
    accent: "#bfc3c8",
    plate: "#edf0f3",
    text: "#1d2226"
  }
};

function getThemeStyle(demo: ToteBagStoreDemoDefinition): CSSProperties {
  return {
    ["--tote-bg" as string]: demo.palette.bg,
    ["--tote-bg-soft" as string]: demo.palette.bgSoft,
    ["--tote-panel" as string]: demo.palette.panel,
    ["--tote-panel-strong" as string]: demo.palette.panelStrong,
    ["--tote-line" as string]: demo.palette.line,
    ["--tote-line-strong" as string]: demo.palette.lineStrong,
    ["--tote-ink" as string]: demo.palette.ink,
    ["--tote-muted" as string]: demo.palette.muted,
    ["--tote-accent" as string]: demo.palette.accent,
    ["--tote-accent-strong" as string]: demo.palette.accentStrong,
    ["--tote-accent-soft" as string]: demo.palette.accentSoft,
    ["--tote-cta-ink" as string]: demo.palette.ctaInk,
    ["--tote-font-display" as string]: "\"Iowan Old Style\", \"Palatino Linotype\", Georgia, serif",
    ["--tote-font-body" as string]: "\"Avenir Next\", \"Segoe UI\", sans-serif",
    colorScheme: "light"
  };
}

function ShopLink({
  href,
  className,
  children
}: {
  href: string;
  className: string;
  children: ReactNode;
}) {
  if (shouldUseDocumentNavigationHref(href)) {
    return (
      <a className={className} href={href}>
        {children}
      </a>
    );
  }

  return (
    <Link className={className} href={href}>
      {children}
    </Link>
  );
}

function PrimaryButton({
  href,
  children,
  className
}: {
  href: string;
  children: ReactNode;
  className?: string;
}) {
  return (
    <ShopLink
      className={cn(
        "inline-flex min-h-11 items-center justify-center gap-2 rounded-full bg-[linear-gradient(135deg,var(--tote-accent-strong),#2f3c29)] px-5 text-sm font-medium text-[color:var(--tote-cta-ink)] shadow-[0_16px_34px_rgba(47,60,41,0.18)] transition hover:-translate-y-0.5",
        className
      )}
      href={href}
    >
      {children}
    </ShopLink>
  );
}

function SecondaryButton({
  href,
  children,
  className
}: {
  href: string;
  children: ReactNode;
  className?: string;
}) {
  return (
    <ShopLink
      className={cn(
        "inline-flex min-h-11 items-center justify-center gap-2 rounded-full border border-[color:var(--tote-line-strong)] bg-white/78 px-5 text-sm font-medium text-[color:var(--tote-ink)] transition hover:-translate-y-0.5 hover:bg-white",
        className
      )}
      href={href}
    >
      {children}
    </ShopLink>
  );
}

function getProduct(demo: ToteBagStoreDemoDefinition, productId: string) {
  return demo.products.find((product) => product.id === productId) ?? demo.products[0];
}

function ToteVisual({
  product,
  size = "card",
  float = false
}: {
  product: ToteBagProduct;
  size?: "hero" | "card" | "compact";
  float?: boolean;
}) {
  const tone = toteToneStyles[product.tone];
  const reduceMotion = useReducedMotion();
  const compact = size === "compact";
  const hero = size === "hero";

  return (
    <motion.div
      animate={float && !reduceMotion ? { y: [0, -8, 0], rotate: [0, -1.5, 0] } : undefined}
      className={cn(
        "relative mx-auto",
        hero ? "w-full max-w-[16rem] sm:max-w-[18rem]" : compact ? "w-full max-w-[7.5rem]" : "w-full max-w-[10.5rem]"
      )}
      transition={{ duration: 7.2, ease: "easeInOut", repeat: Infinity }}
    >
      <div className={cn("relative", hero ? "aspect-[0.88/1]" : compact ? "aspect-[0.84/1]" : "aspect-[0.86/1]")}>
        <div
          className="absolute bottom-[6%] left-1/2 h-[8%] w-[66%] -translate-x-1/2 rounded-full blur-2xl"
          style={{ backgroundColor: tone.accent }}
        />
        <div
          className="absolute left-[26%] top-[10%] h-[23%] w-[18%] rounded-t-full border-[5px] border-b-0"
          style={{ borderColor: tone.handle, transform: "rotate(-7deg)" }}
        />
        <div
          className="absolute right-[26%] top-[10%] h-[23%] w-[18%] rounded-t-full border-[5px] border-b-0"
          style={{ borderColor: tone.handle, transform: "rotate(7deg)" }}
        />
        <div
          className="absolute left-[18%] top-[23%] h-[62%] w-[64%] overflow-hidden rounded-[18%_18%_12%_12%] border border-white/60 shadow-[inset_0_1px_0_rgba(255,255,255,0.5)]"
          style={{ background: `linear-gradient(180deg, ${tone.bodySoft}, ${tone.body})` }}
        >
          <div className="absolute inset-x-[10%] top-[14%] h-[2px] rounded-full bg-white/20" />
          <div
            className="absolute inset-x-[18%] top-[32%] rounded-[18px] border border-black/5 px-3 py-2 text-center text-[10px] font-medium uppercase tracking-[0.2em]"
            style={{ backgroundColor: tone.plate, color: tone.text }}
          >
            {product.monogram}
          </div>
          <div className="absolute inset-x-[16%] bottom-[20%] h-[2px] rounded-full bg-white/20" />
          <div className="absolute inset-x-[22%] bottom-[14%] h-[2px] rounded-full bg-white/15" />
        </div>
      </div>
    </motion.div>
  );
}

function StoreSidebar({ demo }: { demo: ToteBagStoreDemoDefinition }) {
  return (
    <aside className={cn(panelClass, "flex h-full flex-col justify-between p-4 sm:p-5 lg:min-h-[48rem]")}>
      <div>
        <p className={cn(displayFontClass, "text-[2.1rem] leading-none tracking-[-0.07em] text-[color:var(--tote-ink)]")}>
          {demo.pageMeta.businessName}
        </p>
        <p className="mt-2 text-sm leading-6 text-[color:var(--tote-muted)]">{demo.hero.announcement}</p>

        <nav aria-label="Store sections" className="mt-8 grid gap-2">
          {demo.navigation.map((item, index) => (
            <ShopLink
              className={cn(
                "flex items-center justify-between rounded-[18px] px-4 py-3 text-sm transition",
                index === 0
                  ? "bg-[color:var(--tote-accent-soft)] text-[color:var(--tote-accent-strong)]"
                  : "text-[color:var(--tote-muted)] hover:bg-white/72 hover:text-[color:var(--tote-ink)]"
              )}
              href={item.href}
              key={item.href}
            >
              <span>{item.label}</span>
              <ArrowRight className="h-4 w-4" />
            </ShopLink>
          ))}
        </nav>
      </div>

      <div className="mt-8 rounded-[22px] border border-[color:var(--tote-line)] bg-white/60 p-4">
        <p className="text-[10px] uppercase tracking-[0.24em] text-[color:var(--tote-accent-strong)]">Brand note</p>
        <p className="mt-3 text-sm leading-7 text-[color:var(--tote-muted)]">
          Calm typography, neutral canvas tones, and useful product details make the store feel ready for real conversion.
        </p>
      </div>
    </aside>
  );
}

function PromoCard({
  demo,
  eyebrow,
  title,
  body,
  ctaLabel,
  href,
  metric,
  tone,
  productId
}: ToteBagStoreDemoDefinition["hero"]["promoCards"][number] & { demo: ToteBagStoreDemoDefinition }) {
  const product = productId ? getProduct(demo, productId) : demo.products[0];

  return (
    <Reveal preset="card">
      <div
        className={cn(
          "relative overflow-hidden rounded-[30px] border p-5 sm:p-6",
          tone === "soft"
            ? "border-[color:var(--tote-line)] bg-[linear-gradient(180deg,rgba(233,238,221,0.92),rgba(223,230,210,0.7))]"
            : "border-[color:var(--tote-line)] bg-[linear-gradient(180deg,rgba(238,230,221,0.92),rgba(232,220,206,0.78))]"
        )}
      >
        <div className={cn(productId ? "max-w-[52%]" : "max-w-[14rem]")}>
          <p className="text-[10px] uppercase tracking-[0.24em] text-[color:var(--tote-accent-strong)]">{eyebrow}</p>
          <h2 className={cn(displayFontClass, "mt-3 text-[clamp(2rem,3vw,2.8rem)] leading-[0.92] tracking-[-0.05em] text-[color:var(--tote-ink)]")}>
            {title}
          </h2>
          <p className="mt-3 text-sm leading-7 text-[color:var(--tote-muted)]">{body}</p>
          <div className="mt-5 flex items-center gap-3">
            <PrimaryButton className="min-h-10 px-4 text-sm" href={href}>
              {ctaLabel}
            </PrimaryButton>
            <span className="text-[11px] uppercase tracking-[0.24em] text-[color:var(--tote-muted)]">{metric}</span>
          </div>
        </div>

        {productId ? (
          <div className="absolute right-2 top-2 h-[calc(100%-1rem)] w-[44%] rounded-[26px] bg-white/34">
            <div className="absolute inset-0 bg-[radial-gradient(circle_at_top,rgba(255,255,255,0.7),transparent_44%)]" />
            <div className="absolute inset-0 flex items-center justify-center">
              <ToteVisual float product={product} size="hero" />
            </div>
          </div>
        ) : null}
      </div>
    </Reveal>
  );
}

function ProductCard({ product }: { product: ToteBagProduct }) {
  return (
    <Reveal preset="card">
      <article className={cn(panelClass, "overflow-hidden p-4")}>
        <div className="rounded-[24px] bg-[linear-gradient(180deg,rgba(255,255,255,0.72),rgba(239,235,228,0.78))] p-4">
          <ToteVisual product={product} />
        </div>
        <div className="mt-4 flex items-start justify-between gap-4">
          <div>
            <p className="text-[10px] uppercase tracking-[0.24em] text-[color:var(--tote-accent-strong)]">{product.badge}</p>
            <h3 className="mt-2 text-lg font-medium text-[color:var(--tote-ink)]">{product.name}</h3>
            <p className="mt-1 text-xs uppercase tracking-[0.2em] text-[color:var(--tote-muted)]">
              {product.category} / size {product.size}
            </p>
          </div>
          <p className="text-sm font-medium text-[color:var(--tote-ink)]">{product.price}</p>
        </div>
        <p className="mt-3 text-sm leading-7 text-[color:var(--tote-muted)]">{product.body}</p>
      </article>
    </Reveal>
  );
}

function CartPanel({ demo }: { demo: ToteBagStoreDemoDefinition }) {
  return (
    <aside className={cn(strongPanelClass, "flex h-full flex-col p-4 sm:p-5 lg:sticky lg:top-6 lg:min-h-[48rem]")} id="checkout">
      <div className="flex items-center justify-between">
        <div>
          <p className={cn(displayFontClass, "text-[2rem] leading-none tracking-[-0.05em] text-[color:var(--tote-ink)]")}>{demo.cart.title}</p>
          <p className="mt-2 max-w-[20rem] text-sm leading-6 text-[color:var(--tote-muted)]">{demo.cart.body}</p>
        </div>
        <div className="flex h-10 w-10 items-center justify-center rounded-full border border-[color:var(--tote-line)] bg-white/76">
          <ShoppingBag className="h-4 w-4 text-[color:var(--tote-accent-strong)]" />
        </div>
      </div>

      <div className="mt-6 grid gap-4">
        {demo.cart.items.map((item) => {
          const product = getProduct(demo, item.productId);

          return (
            <div className="rounded-[24px] border border-[color:var(--tote-line)] bg-white/74 p-4" key={item.productId}>
              <div className="grid grid-cols-[5.25rem_1fr] gap-4">
                <div className="rounded-[20px] bg-[linear-gradient(180deg,rgba(255,255,255,0.8),rgba(239,235,228,0.82))] p-2">
                  <ToteVisual product={product} size="compact" />
                </div>
                <div>
                  <div className="flex items-start justify-between gap-3">
                    <div>
                      <h3 className="text-base font-medium text-[color:var(--tote-ink)]">{product.name}</h3>
                      <p className="mt-1 text-xs uppercase tracking-[0.2em] text-[color:var(--tote-muted)]">
                        size {product.size}
                      </p>
                    </div>
                    <p className="text-sm font-medium text-[color:var(--tote-ink)]">{product.price}</p>
                  </div>
                  <div className="mt-5 inline-flex items-center gap-4 rounded-full border border-[color:var(--tote-line)] bg-[color:var(--tote-bg-soft)] px-4 py-2 text-sm text-[color:var(--tote-muted)]">
                    <Minus className="h-3.5 w-3.5" />
                    <span>{item.quantity}</span>
                    <Plus className="h-3.5 w-3.5" />
                  </div>
                </div>
              </div>
            </div>
          );
        })}
      </div>

      <div className="mt-6 rounded-[24px] border border-[color:var(--tote-line)] bg-white/74 p-4">
        <div className="grid gap-3">
          {demo.cart.summary.map((row) => (
            <div className="flex items-center justify-between gap-3 text-sm" key={row.label}>
              <span className="text-[color:var(--tote-muted)]">{row.label}</span>
              <span className="font-medium text-[color:var(--tote-ink)]">{row.value}</span>
            </div>
          ))}
        </div>
        <PrimaryButton className="mt-5 w-full" href={demo.quoteHref}>
          {demo.cart.ctaLabel}
        </PrimaryButton>
        <p className="mt-4 text-sm leading-7 text-[color:var(--tote-muted)]">{demo.cart.note}</p>
      </div>
    </aside>
  );
}

function FooterLink({ href, label }: { href: string; label: string }) {
  return (
    <ShopLink className="text-sm leading-7 text-[color:var(--tote-muted)] transition hover:text-[color:var(--tote-ink)]" href={href}>
      {label}
    </ShopLink>
  );
}

export function ToteBagStoreDemoPage({ demo = toteBagStoreDemo }: ToteBagStoreDemoPageProps) {
    const { locale: demoLocale } = useLocale();
const featuredProduct = getProduct(demo, demo.productSpotlight.productId);
  const similarRequestHref = getSimilarRequestHrefFromQuoteHref(demo.quoteHref, {
    modelName: demo.model.name
  });

  return localizeDemoNode( (
    <main
      className={cn(bodyFontClass, "min-h-screen bg-[color:var(--tote-bg)] text-[color:var(--tote-ink)]")}
      style={getThemeStyle(demo)}
    >
      <div className="absolute inset-x-0 top-0 h-[34rem] bg-[radial-gradient(circle_at_top_left,rgba(143,156,115,0.16),transparent_34%),radial-gradient(circle_at_top_right,rgba(224,214,202,0.9),transparent_24%)]" />

      <section className="relative px-4 pt-4 sm:px-6 lg:px-8 lg:pt-6">
        <div className={containerClass}>
          <div className="flex flex-wrap items-center justify-between gap-3 rounded-full border border-[color:var(--tote-line)] bg-white/74 px-3 py-3 shadow-[0_16px_40px_rgba(22,19,15,0.05)] backdrop-blur-2xl">
            <ShopLink
              className="inline-flex items-center gap-2 rounded-full px-3 py-2 text-sm text-[color:var(--tote-muted)] transition hover:bg-white hover:text-[color:var(--tote-ink)]"
              href={demo.backHref}
            >
              <ArrowLeft className="h-4 w-4" />
              {demo.backHref === "/catalogo" ? "Volver al catalogo" : "Volver"}
            </ShopLink>
            <div className="hidden items-center gap-5 lg:flex">
              {demo.navigation.map((item) => (
                <ShopLink className="text-sm text-[color:var(--tote-muted)] transition hover:text-[color:var(--tote-ink)]" href={item.href} key={item.href}>
                  {item.label}
                </ShopLink>
              ))}
            </div>
            <SecondaryButton className="min-h-10 px-4 text-sm" href={similarRequestHref}>
              Contacto
            </SecondaryButton>
          </div>
        </div>
      </section>

      <section className="relative pb-14 pt-8 sm:pb-16 sm:pt-10 lg:pb-24" id="overview">
        <div className={containerClass}>
          <div className="grid gap-6 lg:grid-cols-[220px,minmax(0,1fr),340px] xl:grid-cols-[230px,minmax(0,1fr),360px]">
            <Reveal className="hidden lg:block" preset="card">
              <StoreSidebar demo={demo} />
            </Reveal>

              <div className="grid gap-5">
                <div className={cn(strongPanelClass, "p-5 sm:p-6")}>
                <div className="flex flex-col gap-5 xl:flex-row xl:items-start xl:justify-between">
                  <div className="max-w-[42rem]">
                    <span className={pillClass}>
                      <Sparkles className="h-3.5 w-3.5 text-[color:var(--tote-accent-strong)]" />
                      {demo.hero.eyebrow}
                    </span>
                    <RevealText
                      as="h1"
                      className={cn(displayFontClass, "mt-5 max-w-[10ch] text-[clamp(3rem,7vw,5.6rem)] leading-[0.86] tracking-[-0.065em] text-[color:var(--tote-ink)]")}
                    >
                      {demo.hero.title}
                    </RevealText>
                    <p className="mt-4 max-w-[45rem] text-base leading-8 text-[color:var(--tote-muted)] sm:text-lg">{demo.hero.body}</p>
                  </div>

                  <div className="grid gap-3 xl:min-w-[18rem]">
                    <div className="flex items-center gap-3 rounded-full border border-[color:var(--tote-line)] bg-[color:var(--tote-bg-soft)] px-4 py-3">
                      <Search className="h-4 w-4 text-[color:var(--tote-muted)]" />
                      <span className="text-sm text-[color:var(--tote-muted)]">{demo.hero.searchPlaceholder}</span>
                    </div>
                    <div className="rounded-[20px] border border-[color:var(--tote-line)] bg-white/76 px-4 py-4 text-sm leading-7 text-[color:var(--tote-muted)]">
                      {demo.pageMeta.tagline}
                    </div>
                  </div>
                </div>

                <div className="mt-5 flex flex-wrap gap-2">
                  {demo.hero.quickPills.map((pill) => (
                    <span className={pillClass} key={pill}>
                      {pill}
                    </span>
                  ))}
                </div>
                </div>

                <div className="flex gap-2 overflow-x-auto pb-1 lg:hidden">
                  {demo.navigation.map((item) => (
                    <ShopLink
                      className="whitespace-nowrap rounded-full border border-[color:var(--tote-line)] bg-white/76 px-4 py-2 text-sm text-[color:var(--tote-muted)]"
                      href={item.href}
                      key={item.href}
                    >
                      {item.label}
                    </ShopLink>
                  ))}
                </div>

                <div className="grid gap-5 xl:grid-cols-[0.92fr_1.08fr]">
                  <PromoCard demo={demo} {...demo.hero.promoCards[0]} />
                  <PromoCard demo={demo} {...demo.hero.promoCards[1]} />
              </div>

              <section className={cn(strongPanelClass, "p-5 sm:p-6")} id="collection">
                <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
                  <div>
                    <p className="text-[10px] uppercase tracking-[0.24em] text-[color:var(--tote-accent-strong)]">Collection</p>
                    <h2 className={cn(displayFontClass, "mt-3 text-[clamp(2rem,4vw,3rem)] leading-[0.92] tracking-[-0.05em] text-[color:var(--tote-ink)]")}>
                      {demo.productsHeading.title}
                    </h2>
                    <p className="mt-3 max-w-[42rem] text-sm leading-7 text-[color:var(--tote-muted)] sm:text-base">{demo.productsHeading.body}</p>
                  </div>
                  <SecondaryButton className="min-h-10 px-4 text-sm" href="#product">
                    See hero tote
                  </SecondaryButton>
                </div>

                <div className="mt-6 grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
                  {demo.products.slice(0, 6).map((product) => (
                    <ProductCard key={product.id} product={product} />
                  ))}
                </div>
              </section>
            </div>

            <Reveal preset="card">
              <CartPanel demo={demo} />
            </Reveal>
          </div>
        </div>
      </section>

      <section className="relative py-16 sm:py-20" id="collection-story">
        <div className={containerClass}>
          <div className="mb-6 max-w-[44rem]">
            <p className="text-[10px] uppercase tracking-[0.24em] text-[color:var(--tote-accent-strong)]">Collection flow</p>
            <h2 className={cn(displayFontClass, "mt-3 text-[clamp(2.4rem,4vw,3.6rem)] leading-[0.92] tracking-[-0.05em] text-[color:var(--tote-ink)]")}>
              {demo.collections.heading}
            </h2>
            <p className="mt-3 text-sm leading-7 text-[color:var(--tote-muted)] sm:text-base">{demo.collections.body}</p>
          </div>
          <div className="grid gap-5 lg:grid-cols-3">
            {demo.collections.items.map((item) => (
              <Reveal key={item.title} preset="card">
                <article className={cn(panelClass, "h-full p-6 sm:p-7")}>
                  <p className="text-[10px] uppercase tracking-[0.24em] text-[color:var(--tote-accent-strong)]">{item.note}</p>
                  <h2 className={cn(displayFontClass, "mt-4 text-[2.4rem] leading-[0.92] tracking-[-0.05em] text-[color:var(--tote-ink)]")}>{item.title}</h2>
                  <p className="mt-4 text-sm leading-7 text-[color:var(--tote-muted)] sm:text-base">{item.body}</p>
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="relative py-16 sm:py-20 lg:py-24" id="product">
        <div className={containerClass}>
          <div className="grid gap-6 lg:grid-cols-[0.98fr_1.02fr] lg:items-center">
            <Reveal preset="card">
              <div className={cn(strongPanelClass, "relative overflow-hidden p-6 sm:p-8")}>
                <div className="absolute inset-0 bg-[radial-gradient(circle_at_top,rgba(255,255,255,0.9),transparent_42%),radial-gradient(circle_at_bottom,rgba(143,156,115,0.16),transparent_30%)]" />
                <div className="relative flex min-h-[24rem] items-center justify-center rounded-[28px] bg-[linear-gradient(180deg,rgba(255,255,255,0.72),rgba(241,236,228,0.88))] p-4 sm:min-h-[32rem]">
                  <ToteVisual float product={featuredProduct} size="hero" />
                </div>
              </div>
            </Reveal>

            <div className="space-y-5">
              <Reveal preset="metric">
                <span className={pillClass}>{demo.productSpotlight.eyebrow}</span>
              </Reveal>
              <RevealText
                as="h2"
                className={cn(displayFontClass, "max-w-[11ch] text-[clamp(2.8rem,5vw,4.9rem)] leading-[0.9] tracking-[-0.06em] text-[color:var(--tote-ink)]")}
              >
                {demo.productSpotlight.title}
              </RevealText>
              <p className="max-w-[40rem] text-base leading-8 text-[color:var(--tote-muted)] sm:text-lg">{demo.productSpotlight.body}</p>

              <div className={cn(panelClass, "p-5 sm:p-6")}>
                <div className="flex flex-wrap items-end justify-between gap-4">
                  <div>
                    <p className="text-[10px] uppercase tracking-[0.24em] text-[color:var(--tote-accent-strong)]">{featuredProduct.material}</p>
                    <p className="mt-3 text-2xl font-medium text-[color:var(--tote-ink)]">{demo.productSpotlight.price}</p>
                  </div>
                  <PrimaryButton href={demo.quoteHref}>{demo.productSpotlight.ctaLabel}</PrimaryButton>
                </div>

                <div className="mt-6 grid gap-3">
                  {demo.productSpotlight.bullets.map((bullet) => (
                    <div className="flex items-start gap-3 rounded-[20px] border border-[color:var(--tote-line)] bg-white/72 px-4 py-4" key={bullet}>
                      <span className="mt-0.5 inline-flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-[color:var(--tote-accent-soft)] text-[color:var(--tote-accent-strong)]">
                        <Check className="h-4 w-4" />
                      </span>
                      <p className="text-sm leading-7 text-[color:var(--tote-muted)]">{bullet}</p>
                    </div>
                  ))}
                </div>

                <div className="mt-6 grid gap-3 sm:grid-cols-2">
                  {demo.productSpotlight.specs.map((spec) => (
                    <div className="rounded-[18px] border border-[color:var(--tote-line)] bg-[color:var(--tote-bg-soft)] px-4 py-4" key={spec.label}>
                      <p className="text-[10px] uppercase tracking-[0.24em] text-[color:var(--tote-muted)]">{spec.label}</p>
                      <p className="mt-2 text-sm font-medium text-[color:var(--tote-ink)]">{spec.value}</p>
                    </div>
                  ))}
                </div>

                <div className="mt-6 flex flex-wrap gap-2">
                  {demo.productSpotlight.chips.map((chip) => (
                    <span className={pillClass} key={chip}>
                      {chip}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="relative py-16 sm:py-20 lg:py-24" id="materials">
        <div className={containerClass}>
          <div className="grid gap-6 lg:grid-cols-[0.92fr_1.08fr] lg:items-start">
            <Reveal preset="card">
              <div className={cn(strongPanelClass, "h-full p-6 sm:p-8")}>
                <span className={pillClass}>{demo.philosophy.eyebrow}</span>
                <h2 className={cn(displayFontClass, "mt-5 max-w-[10ch] text-[clamp(2.8rem,5vw,4.8rem)] leading-[0.9] tracking-[-0.06em] text-[color:var(--tote-ink)]")}>
                  {demo.philosophy.title}
                </h2>
                <p className="mt-5 max-w-[36rem] text-base leading-8 text-[color:var(--tote-muted)] sm:text-lg">{demo.philosophy.body}</p>

                <div className="mt-8 grid gap-4 sm:grid-cols-3">
                  {demo.philosophy.metrics.map((metric) => (
                    <div className="rounded-[22px] border border-[color:var(--tote-line)] bg-white/72 px-4 py-4" key={metric.label}>
                      <p className="text-[10px] uppercase tracking-[0.24em] text-[color:var(--tote-muted)]">{metric.label}</p>
                      <p className={cn(displayFontClass, "mt-3 text-[2rem] leading-[0.9] tracking-[-0.05em] text-[color:var(--tote-ink)]")}>{metric.value}</p>
                    </div>
                  ))}
                </div>
              </div>
            </Reveal>

            <div className="grid gap-4">
              {demo.philosophy.points.map((point) => (
                <Reveal key={point.title} preset="card">
                  <article className={cn(panelClass, "p-5 sm:p-6")}>
                    <div className="flex items-start gap-4">
                      <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-[color:var(--tote-accent-soft)] text-[color:var(--tote-accent-strong)]">
                        <ShieldCheck className="h-5 w-5" />
                      </div>
                      <div>
                        <h3 className="text-lg font-medium text-[color:var(--tote-ink)]">{point.title}</h3>
                        <p className="mt-2 text-sm leading-7 text-[color:var(--tote-muted)] sm:text-base">{point.body}</p>
                      </div>
                    </div>
                  </article>
                </Reveal>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="relative py-16 sm:py-20 lg:py-24">
        <div className={containerClass}>
          <Reveal preset="card">
            <div className={cn(strongPanelClass, "overflow-hidden p-6 sm:p-8 lg:p-10")}>
              <div className="grid gap-8 lg:grid-cols-[1.02fr_0.98fr] lg:items-center">
                <div>
                  <span className={pillClass}>{demo.finalCta.eyebrow}</span>
                  <h2 className={cn(displayFontClass, "mt-5 max-w-[11ch] text-[clamp(2.8rem,5vw,4.8rem)] leading-[0.9] tracking-[-0.06em] text-[color:var(--tote-ink)]")}>
                    {demo.finalCta.title}
                  </h2>
                  <p className="mt-5 max-w-[38rem] text-base leading-8 text-[color:var(--tote-muted)] sm:text-lg">{demo.finalCta.body}</p>
                  <div className="mt-5 flex flex-wrap gap-2">
                    {demo.finalCta.chips.map((chip) => (
                      <span className={pillClass} key={chip}>
                        {chip}
                      </span>
                    ))}
                  </div>
                </div>

                <div className="grid gap-4 lg:grid-cols-[0.9fr_1.1fr]">
                  <div className="relative overflow-hidden rounded-[28px] border border-[color:var(--tote-line)] bg-[linear-gradient(180deg,rgba(255,255,255,0.84),rgba(240,236,229,0.88))] p-4">
                    <Image
                      alt={`${demo.pageMeta.businessName} store preview`}
                      className="rounded-[22px] object-cover"
                      height={640}
                      src={demo.pageMeta.heroImage}
                      width={900}
                    />
                  </div>
                  <div className={cn(panelClass, "flex flex-col justify-center p-5 sm:p-6")}>
                    <PrimaryButton className="w-full" href={demo.quoteHref}>
                      {demo.finalCta.primaryLabel}
                      <ArrowUpRight className="h-4 w-4" />
                    </PrimaryButton>
                    <SecondaryButton className="mt-3 w-full" href="#product">
                      {demo.finalCta.secondaryLabel}
                    </SecondaryButton>
                    <p className="mt-4 text-sm leading-7 text-[color:var(--tote-muted)]">
                      The benchmark influence stays in the layout rhythm and shopping flow, while the brand, copy, and product system are original to this demo.
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      <footer className="border-t border-[color:var(--tote-line)] py-10 sm:py-12">
        <div className={containerClass}>
          <div className="grid gap-8 lg:grid-cols-[1.2fr_1fr] lg:items-start">
            <div>
              <p className={cn(displayFontClass, "text-[2.3rem] leading-none tracking-[-0.06em] text-[color:var(--tote-ink)]")}>{demo.pageMeta.businessName}</p>
              <p className="mt-4 max-w-[42rem] text-sm leading-7 text-[color:var(--tote-muted)]">{demo.footer.tagline}</p>
            </div>

            <div className="grid gap-6 sm:grid-cols-3">
              {demo.footer.columns.map((column) => (
                <div key={column.title}>
                  <p className="text-[10px] uppercase tracking-[0.24em] text-[color:var(--tote-accent-strong)]">{column.title}</p>
                  <div className="mt-3 grid gap-2">
                    {column.links.map((link) => (
                      <FooterLink href={link.href} key={`${column.title}-${link.href}`} label={link.label} />
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </footer>

      <CatalogDemoBridge backHref={demo.backHref} businessName={demo.pageMeta.businessName} quoteHref={demo.quoteHref} sector={demo.pageMeta.sector} />
    </main>
  ), { locale: demoLocale });
}
