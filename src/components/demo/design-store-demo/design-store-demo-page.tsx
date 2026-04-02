"use client";

import type { CSSProperties, ReactNode } from "react";
import {
  useDeferredValue,
  useEffect,
  useState,
  useTransition
} from "react";
import Link from "next/link";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import {
  ArrowLeft,
  Search,
  ShoppingBag,
  Sparkles,
  X
} from "lucide-react";

import { CatalogDemoBridge } from "@/components/demo/catalog-demo-bridge";
import {
  designStoreDemo,
  type DesignStoreDemoDefinition,
  type DesignStoreFilter,
  type DesignStoreProduct,
  type DesignStoreTone
} from "@/lib/demo/design-store-demo";
import {
  getSimilarRequestHrefFromQuoteHref,
  shouldUseDocumentNavigationHref
} from "@/lib/marketing/similar-request";
import { cn } from "@/lib/utils";
import { useLocale } from "@/components/i18n/locale-provider";
import { localizeDemoNode } from "@/lib/i18n/demo-translations";

type DesignStoreDemoPageProps = {
  demo?: DesignStoreDemoDefinition;
};

type ToneStyle = {
  base: string;
  soft: string;
  strong: string;
  ink: string;
  glow: string;
  line: string;
};

const shellClass = "mx-auto w-full max-w-[1680px] px-3 py-3 sm:px-6 sm:py-6";
const bodyFontClass = "[font-family:var(--aster-font-body)]";
const displayFontClass = "[font-family:var(--aster-font-display)]";

const toneMap: Record<DesignStoreTone, ToneStyle> = {
  bone: {
    base: "#F3EFE5",
    soft: "#FCFAF5",
    strong: "#DED3BF",
    ink: "#4A443B",
    glow: "rgba(227,217,198,0.35)",
    line: "rgba(74,68,59,0.12)"
  },
  ink: {
    base: "#181818",
    soft: "#303030",
    strong: "#080808",
    ink: "#F4F0E8",
    glow: "rgba(17,17,17,0.18)",
    line: "rgba(255,255,255,0.12)"
  },
  fog: {
    base: "#CCD2D8",
    soft: "#E7EBF0",
    strong: "#9AA6B2",
    ink: "#3B4650",
    glow: "rgba(153,166,178,0.22)",
    line: "rgba(59,70,80,0.12)"
  },
  ice: {
    base: "#C8DCF5",
    soft: "#EEF4FF",
    strong: "#7CA7FF",
    ink: "#2F4D73",
    glow: "rgba(124,167,255,0.24)",
    line: "rgba(47,77,115,0.12)"
  },
  sage: {
    base: "#A8B59B",
    soft: "#DCE4D5",
    strong: "#6A775F",
    ink: "#33412B",
    glow: "rgba(106,119,95,0.22)",
    line: "rgba(51,65,43,0.12)"
  },
  ember: {
    base: "#E17D59",
    soft: "#F3B69A",
    strong: "#A94422",
    ink: "#FFF6F2",
    glow: "rgba(225,125,89,0.24)",
    line: "rgba(169,68,34,0.12)"
  },
  sand: {
    base: "#D8C6AB",
    soft: "#EEE3D0",
    strong: "#A58C6A",
    ink: "#4C3D2B",
    glow: "rgba(165,140,106,0.18)",
    line: "rgba(76,61,43,0.12)"
  },
  cobalt: {
    base: "#5A88F5",
    soft: "#AFC8FF",
    strong: "#214AA5",
    ink: "#F8FBFF",
    glow: "rgba(90,136,245,0.22)",
    line: "rgba(33,74,165,0.12)"
  },
  moss: {
    base: "#687759",
    soft: "#A3AF97",
    strong: "#455039",
    ink: "#F3F7EE",
    glow: "rgba(69,80,57,0.2)",
    line: "rgba(243,247,238,0.12)"
  },
  rose: {
    base: "#DECFD2",
    soft: "#F5EDEF",
    strong: "#A46A72",
    ink: "#5D3A40",
    glow: "rgba(164,106,114,0.18)",
    line: "rgba(93,58,64,0.12)"
  }
};

function getThemeStyle(demo: DesignStoreDemoDefinition): CSSProperties {
  return {
    ["--aster-bg" as string]: demo.palette.bg,
    ["--aster-canvas" as string]: demo.palette.canvas,
    ["--aster-canvas-soft" as string]: demo.palette.canvasSoft,
    ["--aster-line" as string]: demo.palette.line,
    ["--aster-line-strong" as string]: demo.palette.lineStrong,
    ["--aster-ink" as string]: demo.palette.ink,
    ["--aster-muted" as string]: demo.palette.muted,
    ["--aster-accent" as string]: demo.palette.accent,
    ["--aster-accent-soft" as string]: demo.palette.accentSoft,
    ["--aster-accent-strong" as string]: demo.palette.accentStrong,
    ["--aster-shadow" as string]: demo.palette.shadow,
    ["--aster-cta-ink" as string]: demo.palette.ctaInk,
    ["--aster-font-display" as string]: "\"Helvetica Neue\", \"Neue Haas Grotesk Text Pro\", \"Avenir Next\", sans-serif",
    ["--aster-font-body" as string]: "\"Avenir Next\", \"Helvetica Neue\", sans-serif",
    colorScheme: "light"
  };
}

function StoreLink({
  href,
  className,
  children
}: {
  href: string;
  className: string;
  children: ReactNode;
}) {
  if (href.startsWith("#")) {
    return (
      <a className={className} href={href}>
        {children}
      </a>
    );
  }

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
    <StoreLink
      className={cn(
        bodyFontClass,
        "inline-flex min-h-11 items-center justify-center gap-2 rounded-full bg-[color:var(--aster-accent-strong)] px-5 text-sm font-medium text-[color:var(--aster-cta-ink)] transition duration-300 hover:-translate-y-0.5",
        className
      )}
      href={href}
    >
      {children}
    </StoreLink>
  );
}

function FilterButton({
  active,
  onClick,
  children
}: {
  active: boolean;
  onClick: () => void;
  children: ReactNode;
}) {
  return (
    <button
      className={cn(
        bodyFontClass,
        "rounded-full border px-4 py-2 text-sm transition duration-300",
        active
          ? "border-[color:var(--aster-accent-strong)] bg-[color:var(--aster-accent-strong)] text-[color:var(--aster-cta-ink)]"
          : "border-[color:var(--aster-line)] bg-white/86 text-[color:var(--aster-muted)] hover:border-[color:var(--aster-line-strong)] hover:text-[color:var(--aster-ink)]"
      )}
      onClick={onClick}
      type="button"
    >
      {children}
    </button>
  );
}

function ProductArtifact({
  product,
  size = "grid"
}: {
  product: DesignStoreProduct;
  size?: "grid" | "modal" | "related";
}) {
  const tone = toneMap[product.tone];
  const large = size === "modal";
  const compact = size === "related";

  return (
    <div
      className={cn(
        "relative mx-auto w-full",
        large ? "max-w-[20rem]" : compact ? "max-w-[7rem]" : "max-w-[9.5rem]"
      )}
    >
      <div className={cn("relative", large ? "aspect-[0.92/1]" : compact ? "aspect-square" : "aspect-[0.94/1]")}>
        <div
          className="absolute left-1/2 top-[68%] h-[20%] w-[60%] -translate-x-1/2 rounded-full blur-2xl"
          style={{ backgroundColor: tone.glow }}
        />

        {product.artifact === "notebook" ? (
          <div className="absolute inset-x-[28%] top-[12%] h-[74%] rounded-[14px] border shadow-[0_10px_30px_rgba(0,0,0,0.04)]" style={{ background: `linear-gradient(180deg, ${tone.soft}, ${tone.base})`, borderColor: tone.line }}>
            <div className="absolute inset-x-[14%] top-[18%] h-[8px] rounded-full" style={{ backgroundColor: tone.line }} />
            <div className="absolute left-[18%] top-[10%] h-[76%] w-[6px] rounded-full" style={{ backgroundColor: tone.strong }} />
          </div>
        ) : null}

        {product.artifact === "poster" ? (
          <div className="absolute inset-x-[26%] top-[10%] h-[78%] rounded-[10px] border bg-white shadow-[0_10px_30px_rgba(0,0,0,0.05)]" style={{ borderColor: tone.line }}>
            <div className="absolute inset-[12%] rounded-[6px]" style={{ background: `linear-gradient(135deg, ${tone.soft}, ${tone.base} 45%, ${tone.strong})` }} />
            <div className="absolute left-[22%] top-[26%] h-[22%] w-[56%] rounded-full border" style={{ borderColor: "rgba(255,255,255,0.55)" }} />
            <div className="absolute left-[28%] top-[56%] h-[10%] w-[44%] rounded-full bg-white/60" />
          </div>
        ) : null}

        {product.artifact === "lamp" ? (
          <>
            <div className="absolute left-1/2 top-[18%] h-[28%] w-[42%] -translate-x-1/2 rounded-[999px_999px_18px_18px]" style={{ background: `linear-gradient(180deg, ${tone.soft}, ${tone.base})` }} />
            <div className="absolute left-1/2 top-[44%] h-[18%] w-[4%] -translate-x-1/2 rounded-full" style={{ backgroundColor: tone.strong }} />
            <div className="absolute left-1/2 top-[60%] h-[8%] w-[24%] -translate-x-1/2 rounded-full" style={{ backgroundColor: tone.strong }} />
          </>
        ) : null}

        {product.artifact === "sling" ? (
          <>
            <div className="absolute left-[28%] top-[24%] h-[24%] w-[44%] rounded-t-[999px] border-[4px] border-b-0" style={{ borderColor: tone.strong }} />
            <div className="absolute inset-x-[20%] top-[38%] h-[34%] rounded-[28px]" style={{ background: `linear-gradient(180deg, ${tone.soft}, ${tone.base})` }} />
            <div className="absolute left-[28%] top-[44%] h-[8%] w-[44%] rounded-full" style={{ backgroundColor: tone.line }} />
          </>
        ) : null}

        {product.artifact === "tee" ? (
          <>
            <div className="absolute left-1/2 top-[18%] h-[52%] w-[42%] -translate-x-1/2 rounded-[16px_16px_22px_22px]" style={{ background: `linear-gradient(180deg, ${tone.soft}, ${tone.base})` }} />
            <div className="absolute left-[22%] top-[22%] h-[18%] w-[18%] rotate-[28deg] rounded-[12px]" style={{ backgroundColor: tone.base }} />
            <div className="absolute right-[22%] top-[22%] h-[18%] w-[18%] -rotate-[28deg] rounded-[12px]" style={{ backgroundColor: tone.base }} />
            <div className="absolute left-1/2 top-[28%] h-[8%] w-[16%] -translate-x-1/2 rounded-full border-2 bg-transparent" style={{ borderColor: tone.line }} />
          </>
        ) : null}

        {product.artifact === "hoodie" ? (
          <>
            <div className="absolute left-1/2 top-[14%] h-[18%] w-[26%] -translate-x-1/2 rounded-[999px_999px_14px_14px]" style={{ backgroundColor: tone.soft }} />
            <div className="absolute left-1/2 top-[24%] h-[52%] w-[44%] -translate-x-1/2 rounded-[18px_18px_24px_24px]" style={{ background: `linear-gradient(180deg, ${tone.soft}, ${tone.base})` }} />
            <div className="absolute left-[18%] top-[28%] h-[20%] w-[18%] rotate-[24deg] rounded-[14px]" style={{ backgroundColor: tone.base }} />
            <div className="absolute right-[18%] top-[28%] h-[20%] w-[18%] -rotate-[24deg] rounded-[14px]" style={{ backgroundColor: tone.base }} />
            <div className="absolute left-1/2 top-[54%] h-[12%] w-[10%] -translate-x-1/2 rounded-[999px]" style={{ backgroundColor: tone.line }} />
          </>
        ) : null}

        {product.artifact === "tray" ? (
          <div className="absolute inset-x-[16%] top-[34%] h-[28%] rounded-[22px] border shadow-[inset_0_1px_0_rgba(255,255,255,0.4)]" style={{ background: `linear-gradient(180deg, ${tone.soft}, ${tone.base})`, borderColor: tone.line }}>
            <div className="absolute left-[16%] top-[28%] h-[28%] w-[18%] rounded-full" style={{ backgroundColor: tone.strong }} />
            <div className="absolute left-[42%] top-[26%] h-[30%] w-[28%] rounded-[12px]" style={{ backgroundColor: tone.line }} />
            <div className="absolute right-[12%] top-[20%] h-[36%] w-[14%] rounded-full" style={{ backgroundColor: tone.base }} />
          </div>
        ) : null}

        {product.artifact === "mug" ? (
          <>
            <div className="absolute inset-x-[28%] top-[34%] h-[30%] rounded-[16px_16px_20px_20px] border" style={{ background: `linear-gradient(180deg, ${tone.soft}, ${tone.base})`, borderColor: tone.line }} />
            <div className="absolute left-[66%] top-[38%] h-[18%] w-[14%] rounded-[999px] border-[4px] bg-transparent" style={{ borderColor: tone.strong }} />
            <div className="absolute left-1/2 top-[44%] h-[12%] w-[10%] -translate-x-1/2 rounded-full" style={{ backgroundColor: tone.strong }} />
          </>
        ) : null}

        {product.artifact === "charger" ? (
          <>
            <div className="absolute inset-x-[28%] top-[34%] h-[22%] rounded-[999px]" style={{ background: `linear-gradient(180deg, ${tone.soft}, ${tone.base})` }} />
            <div className="absolute left-1/2 top-[37%] h-[16%] w-[16%] -translate-x-1/2 rounded-full bg-white/70" />
            <div className="absolute left-[58%] top-[46%] h-[18%] w-[4px] rounded-full" style={{ backgroundColor: tone.strong }} />
            <div className="absolute left-[61%] top-[60%] h-[12%] w-[20%] rounded-full" style={{ backgroundColor: tone.strong }} />
          </>
        ) : null}

        {product.artifact === "pen-set" ? (
          <>
            <div className="absolute inset-x-[20%] top-[48%] h-[18%] rounded-[16px]" style={{ background: `linear-gradient(180deg, ${tone.soft}, ${tone.base})` }} />
            <div className="absolute left-[30%] top-[28%] h-[34%] w-[4%] rounded-full" style={{ backgroundColor: tone.strong }} />
            <div className="absolute left-[44%] top-[24%] h-[38%] w-[4%] rounded-full" style={{ backgroundColor: tone.strong }} />
            <div className="absolute left-[58%] top-[30%] h-[32%] w-[4%] rounded-full" style={{ backgroundColor: tone.strong }} />
          </>
        ) : null}

        {product.artifact === "tote" ? (
          <>
            <div className="absolute left-[32%] top-[18%] h-[22%] w-[12%] rounded-t-[999px] border-[4px] border-b-0" style={{ borderColor: tone.strong }} />
            <div className="absolute right-[32%] top-[18%] h-[22%] w-[12%] rounded-t-[999px] border-[4px] border-b-0" style={{ borderColor: tone.strong }} />
            <div className="absolute inset-x-[22%] top-[34%] h-[42%] rounded-[18px_18px_20px_20px]" style={{ background: `linear-gradient(180deg, ${tone.soft}, ${tone.base})` }} />
            <div className="absolute left-1/2 top-[48%] h-[12%] w-[16%] -translate-x-1/2 rounded-full" style={{ backgroundColor: tone.line }} />
          </>
        ) : null}

        {product.artifact === "wallet" ? (
          <>
            <div className="absolute inset-x-[24%] top-[38%] h-[24%] rounded-[18px]" style={{ background: `linear-gradient(180deg, ${tone.soft}, ${tone.base})` }} />
            <div className="absolute inset-x-[28%] top-[46%] h-[4px] rounded-full" style={{ backgroundColor: tone.strong }} />
            <div className="absolute right-[28%] top-[30%] h-[14%] w-[8%] rounded-[999px]" style={{ backgroundColor: tone.strong }} />
          </>
        ) : null}

        {product.artifact === "speaker" ? (
          <>
            <div className="absolute left-1/2 top-[22%] h-[48%] w-[48%] -translate-x-1/2 rounded-full" style={{ background: `radial-gradient(circle at 35% 30%, ${tone.soft}, ${tone.base} 58%, ${tone.strong})` }} />
            <div className="absolute left-1/2 top-[36%] h-[20%] w-[20%] -translate-x-1/2 rounded-full bg-white/65" />
          </>
        ) : null}

        {product.artifact === "journal-stack" ? (
          <>
            <div className="absolute left-[24%] top-[40%] h-[20%] w-[40%] rounded-[10px] border" style={{ background: `linear-gradient(180deg, ${tone.soft}, ${tone.base})`, borderColor: tone.line }} />
            <div className="absolute left-[34%] top-[26%] h-[22%] w-[40%] rounded-[10px] border" style={{ background: `linear-gradient(180deg, #fff, ${tone.soft})`, borderColor: tone.line }} />
          </>
        ) : null}

        {product.artifact === "stand" ? (
          <>
            <div className="absolute left-1/2 top-[26%] h-[30%] w-[32%] -translate-x-1/2 rounded-[18px] border" style={{ borderColor: tone.strong }} />
            <div className="absolute left-1/2 top-[54%] h-[12%] w-[36%] -translate-x-1/2 rounded-full" style={{ backgroundColor: tone.strong }} />
            <div className="absolute left-1/2 top-[46%] h-[18%] w-[4%] -translate-x-1/2 rounded-full" style={{ backgroundColor: tone.strong }} />
          </>
        ) : null}

        {product.artifact === "cap" ? (
          <>
            <div className="absolute left-1/2 top-[32%] h-[22%] w-[42%] -translate-x-1/2 rounded-[999px_999px_18px_18px]" style={{ background: `linear-gradient(180deg, ${tone.soft}, ${tone.base})` }} />
            <div className="absolute left-[32%] top-[48%] h-[10%] w-[36%] rounded-[999px_999px_28px_28px]" style={{ backgroundColor: tone.strong }} />
          </>
        ) : null}

        {product.artifact === "keyring" ? (
          <>
            <div className="absolute left-[34%] top-[30%] h-[24%] w-[24%] rounded-full border-[5px]" style={{ borderColor: tone.strong }} />
            <div className="absolute left-[52%] top-[40%] h-[18%] w-[18%] rounded-full border-[5px]" style={{ borderColor: tone.strong }} />
            <div className="absolute left-[44%] top-[52%] h-[6%] w-[24%] rounded-full" style={{ backgroundColor: tone.strong }} />
          </>
        ) : null}

        {product.artifact === "sticker-sheet" ? (
          <div className="absolute inset-x-[28%] top-[16%] h-[68%] rounded-[12px] border bg-white shadow-[0_10px_30px_rgba(0,0,0,0.04)]" style={{ borderColor: tone.line }}>
            <div className="absolute left-[18%] top-[22%] h-[14%] w-[54%] rounded-[999px]" style={{ backgroundColor: tone.soft }} />
            <div className="absolute left-[22%] top-[42%] h-[16%] w-[26%] rounded-full" style={{ backgroundColor: tone.base }} />
            <div className="absolute right-[18%] top-[50%] h-[12%] w-[22%] rounded-[10px]" style={{ backgroundColor: tone.strong }} />
            <div className="absolute left-[26%] bottom-[18%] h-[8%] w-[48%] rounded-full" style={{ backgroundColor: tone.line }} />
          </div>
        ) : null}
      </div>
    </div>
  );
}

function ProductCard({
  active,
  onOpen,
  product,
  shaken
}: {
  active: boolean;
  onOpen: () => void;
  product: DesignStoreProduct;
  shaken: boolean;
}) {
  const reduceMotion = useReducedMotion();

  return (
    <li>
      <motion.button
        className={cn(
          bodyFontClass,
          "group flex w-full flex-col gap-3 text-left transition duration-300",
          active ? "opacity-100" : "opacity-[0.22]"
        )}
        onClick={onOpen}
        type="button"
        whileHover={!reduceMotion && active ? { y: -6 } : undefined}
      >
        <div className="relative isolate flex min-h-[13rem] items-center justify-center overflow-hidden rounded-[26px] border border-transparent bg-transparent px-3 py-3 sm:min-h-[14.5rem]">
          <div className="absolute inset-0 rounded-[26px] bg-[radial-gradient(circle_at_center,rgba(17,17,17,0.035),transparent_64%)] opacity-0 transition duration-300 group-hover:opacity-100" />
          <div className="absolute left-0 top-0 rounded-full bg-white/90 px-3 py-1 text-[10px] uppercase tracking-[0.24em] text-[color:var(--aster-muted)]">
            {product.badge}
          </div>
          <motion.div
            animate={
              shaken && !reduceMotion
                ? {
                    rotate: [0, -1.8, 1.6, -1, 0],
                    x: [0, -2, 2, -1, 0]
                  }
                : { rotate: 0, x: 0, y: 0, scale: 1 }
            }
            transition={
              shaken && !reduceMotion
                ? { duration: 0.52, ease: [0.2, 0.8, 0.2, 1] }
                : { duration: 0.24, ease: [0.2, 0.8, 0.2, 1] }
            }
            whileHover={!reduceMotion && active ? { y: -4, scale: 1.02 } : undefined}
          >
            <ProductArtifact product={product} />
          </motion.div>
          <div className="absolute bottom-3 right-3 rounded-full border border-[color:var(--aster-line)] bg-white/92 px-3 py-1 text-[10px] uppercase tracking-[0.24em] text-[color:var(--aster-muted)] opacity-0 transition duration-300 group-hover:opacity-100">
            Quick view
          </div>
        </div>

        <div className="flex items-start justify-between gap-4">
          <div>
            <p className="text-[11px] uppercase tracking-[0.22em] text-[color:var(--aster-muted)]">{product.category}</p>
            <h2 className={cn(displayFontClass, "mt-1 text-[1.05rem] tracking-[-0.03em] text-[color:var(--aster-ink)]")}>{product.name}</h2>
          </div>
          <p className="text-sm text-[color:var(--aster-ink)]">{product.price}</p>
        </div>
      </motion.button>
    </li>
  );
}

function QuickViewModal({
  onClose,
  onSelectRelated,
  product,
  relatedProducts
}: {
  onClose: () => void;
  onSelectRelated: (productId: string) => void;
  product: DesignStoreProduct;
  relatedProducts: DesignStoreProduct[];
}) {
  return (
    <motion.div
      animate={{ opacity: 1 }}
      className="fixed inset-0 z-50 bg-[rgba(17,17,17,0.48)] px-3 py-3 sm:px-6 sm:py-6"
      exit={{ opacity: 0 }}
      initial={{ opacity: 0 }}
      onClick={onClose}
    >
      <div className="flex min-h-full items-end justify-center lg:items-center">
        <motion.div
          animate={{ opacity: 1, y: 0, scale: 1 }}
          className="relative w-full max-w-[1120px] overflow-hidden rounded-[30px] border border-[color:var(--aster-line-strong)] bg-[color:var(--aster-canvas)] shadow-[0_32px_120px_rgba(12,12,12,0.16)]"
          exit={{ opacity: 0, y: 18, scale: 0.98 }}
          initial={{ opacity: 0, y: 18, scale: 0.98 }}
          onClick={(event) => event.stopPropagation()}
          role="dialog"
          transition={{ duration: 0.26, ease: [0.2, 0.8, 0.2, 1] }}
        >
          <button
            aria-label="Close quick view"
            className="absolute right-4 top-4 z-10 inline-flex h-10 w-10 items-center justify-center rounded-full border border-[color:var(--aster-line)] bg-white/86 text-[color:var(--aster-ink)] transition hover:rotate-90"
            onClick={onClose}
            type="button"
          >
            <X className="h-4 w-4" />
          </button>

          <div className="grid gap-8 lg:grid-cols-[0.96fr_1.04fr]">
            <div className="border-b border-[color:var(--aster-line)] px-6 py-10 sm:px-8 lg:border-b-0 lg:border-r lg:px-10 lg:py-12">
              <div className="rounded-[28px] bg-[radial-gradient(circle_at_center,rgba(17,17,17,0.04),transparent_70%)] px-4 py-6 sm:px-8 sm:py-10">
                <ProductArtifact product={product} size="modal" />
              </div>
            </div>

            <div className={cn(bodyFontClass, "px-6 py-10 sm:px-8 lg:px-10 lg:py-12")}>
              <p className="text-[11px] uppercase tracking-[0.26em] text-[color:var(--aster-muted)]">{product.category}</p>
              <div className="mt-4 flex flex-wrap items-start justify-between gap-4">
                <div>
                  <h2 className={cn(displayFontClass, "text-[clamp(2rem,4vw,3.4rem)] leading-[0.94] tracking-[-0.06em] text-[color:var(--aster-ink)]")}>{product.name}</h2>
                  <p className="mt-3 max-w-[34rem] text-base leading-8 text-[color:var(--aster-muted)]">{product.description}</p>
                </div>
                <p className="text-lg text-[color:var(--aster-ink)]">{product.price}</p>
              </div>

              <div className="mt-6 flex flex-wrap gap-2">
                <span className="rounded-full border border-[color:var(--aster-line)] bg-white/84 px-3 py-1 text-[11px] uppercase tracking-[0.22em] text-[color:var(--aster-muted)]">{product.badge}</span>
                <span className="rounded-full border border-[color:var(--aster-line)] bg-white/84 px-3 py-1 text-[11px] uppercase tracking-[0.22em] text-[color:var(--aster-muted)]">{product.accentLabel}</span>
              </div>

              <dl className="mt-8 grid gap-4 sm:grid-cols-3">
                <div className="rounded-[22px] border border-[color:var(--aster-line)] bg-white/76 p-4">
                  <dt className="text-[11px] uppercase tracking-[0.22em] text-[color:var(--aster-muted)]">Material</dt>
                  <dd className="mt-2 text-sm leading-6 text-[color:var(--aster-ink)]">{product.material}</dd>
                </div>
                <div className="rounded-[22px] border border-[color:var(--aster-line)] bg-white/76 p-4">
                  <dt className="text-[11px] uppercase tracking-[0.22em] text-[color:var(--aster-muted)]">Finish</dt>
                  <dd className="mt-2 text-sm leading-6 text-[color:var(--aster-ink)]">{product.finish}</dd>
                </div>
                <div className="rounded-[22px] border border-[color:var(--aster-line)] bg-white/76 p-4">
                  <dt className="text-[11px] uppercase tracking-[0.22em] text-[color:var(--aster-muted)]">Fulfilment</dt>
                  <dd className="mt-2 text-sm leading-6 text-[color:var(--aster-ink)]">{product.shipping}</dd>
                </div>
              </dl>

              <div className="mt-8 flex flex-col gap-3 sm:flex-row">
                <button className="inline-flex min-h-12 items-center justify-center rounded-full bg-[color:var(--aster-accent-strong)] px-6 text-sm font-medium text-[color:var(--aster-cta-ink)] transition hover:-translate-y-0.5" type="button">
                  Add to bag
                </button>
                <button className="inline-flex min-h-12 items-center justify-center rounded-full border border-[color:var(--aster-line-strong)] bg-white/84 px-6 text-sm font-medium text-[color:var(--aster-ink)] transition hover:-translate-y-0.5" type="button">
                  Buy now
                </button>
              </div>

              <div className="mt-10 border-t border-[color:var(--aster-line)] pt-8">
                <div className="flex items-center justify-between gap-4">
                  <p className="text-[11px] uppercase tracking-[0.26em] text-[color:var(--aster-muted)]">Related objects</p>
                  <p className="text-sm text-[color:var(--aster-muted)]">Curated around the same carry and desk rhythm.</p>
                </div>
                <div className="mt-5 grid gap-4 sm:grid-cols-3">
                  {relatedProducts.map((relatedProduct) => (
                    <button
                      className="group rounded-[22px] border border-[color:var(--aster-line)] bg-white/82 p-4 text-left transition duration-300 hover:-translate-y-1"
                      key={relatedProduct.id}
                      onClick={() => onSelectRelated(relatedProduct.id)}
                      type="button"
                    >
                      <ProductArtifact product={relatedProduct} size="related" />
                      <p className={cn(displayFontClass, "mt-4 text-base tracking-[-0.03em] text-[color:var(--aster-ink)]")}>{relatedProduct.name}</p>
                      <p className="mt-1 text-sm text-[color:var(--aster-muted)]">{relatedProduct.price}</p>
                    </button>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </motion.div>
  );
}

function getRelatedProducts(demo: DesignStoreDemoDefinition, product: DesignStoreProduct) {
  const preferred = product.relatedIds
    .map((id) => demo.products.find((item) => item.id === id))
    .filter((item): item is DesignStoreProduct => Boolean(item));

  if (preferred.length >= 3) {
    return preferred.slice(0, 3);
  }

  const fallback = demo.products.filter((item) => item.id !== product.id && item.category === product.category);
  return [...preferred, ...fallback.filter((item) => !preferred.some((candidate) => candidate.id === item.id))].slice(0, 3);
}

export function DesignStoreDemoPage({ demo = designStoreDemo }: DesignStoreDemoPageProps) {
    const { locale: demoLocale } = useLocale();
const reduceMotion = useReducedMotion();
  const [activeFilter, setActiveFilter] = useState<DesignStoreFilter>("All");
  const [selectedProductId, setSelectedProductId] = useState<string | null>(null);
  const [shakenProductId, setShakenProductId] = useState<string | null>(null);
  const [isPending, startTransition] = useTransition();
  const deferredFilter = useDeferredValue(activeFilter);

  const filteredProducts = demo.products.filter(
    (product) => deferredFilter === "All" || product.category === deferredFilter
  );
  const selectedProduct = demo.products.find((product) => product.id === selectedProductId) ?? null;
  const relatedProducts = selectedProduct ? getRelatedProducts(demo, selectedProduct) : [];

  useEffect(() => {
    if (!selectedProductId) {
      return undefined;
    }

    const handleEscape = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setSelectedProductId(null);
      }
    };

    document.addEventListener("keydown", handleEscape);
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    return () => {
      document.removeEventListener("keydown", handleEscape);
      document.body.style.overflow = previousOverflow;
    };
  }, [selectedProductId]);

  useEffect(() => {
    if (reduceMotion) {
      return undefined;
    }

    const intervalId = window.setInterval(() => {
      if (selectedProductId) {
        setShakenProductId(null);
        return;
      }

      const candidates = filteredProducts.length > 0 ? filteredProducts : demo.products;
      const nextProduct = candidates[Math.floor(Math.random() * candidates.length)];

      if (!nextProduct) {
        setShakenProductId(null);
        return;
      }

      setShakenProductId(nextProduct.id);
      window.setTimeout(() => {
        setShakenProductId((current) => (current === nextProduct.id ? null : current));
      }, 640);
    }, 2800);

    return () => window.clearInterval(intervalId);
  }, [demo.products, filteredProducts, reduceMotion, selectedProductId]);

  const handleFilterChange = (filter: DesignStoreFilter) => {
    startTransition(() => {
      setActiveFilter(filter);
      setShakenProductId(null);
    });
  };

  return localizeDemoNode( (
    <div
      className={cn(bodyFontClass, "min-h-screen bg-[color:var(--aster-bg)] text-[color:var(--aster-ink)]")}
      style={getThemeStyle(demo)}
    >
      <div className={shellClass}>
        <div className="overflow-hidden rounded-[32px] border border-[color:var(--aster-line)] bg-[color:var(--aster-canvas)] shadow-[0_28px_90px_var(--aster-shadow)]">
          <div className="grid lg:grid-cols-[248px,minmax(0,1fr)]">
            <aside className="border-b border-[color:var(--aster-line)] px-5 py-5 lg:border-b-0 lg:border-r lg:px-6 lg:py-7">
              <div className="lg:sticky lg:top-7 lg:flex lg:min-h-[calc(100vh-7rem)] lg:flex-col">
                <div>
                  <StoreLink
                    className="inline-flex items-center gap-2 text-sm text-[color:var(--aster-muted)] transition hover:text-[color:var(--aster-ink)]"
                    href={demo.backHref}
                  >
                    <ArrowLeft className="h-4 w-4" />
                    Volver al catalogo
                  </StoreLink>
                  <div className="mt-8">
                    <p className={cn(displayFontClass, "text-[1.9rem] tracking-[-0.06em] text-[color:var(--aster-ink)]")}>
                      {demo.pageMeta.businessName}
                    </p>
                    <p className="mt-2 text-sm text-[color:var(--aster-muted)]">Concept store / member edit</p>
                  </div>

                  <nav className="mt-8 space-y-3">
                    {demo.rail.utilityLinks.map((item) => (
                      <StoreLink
                        className="block text-sm text-[color:var(--aster-muted)] transition hover:text-[color:var(--aster-ink)]"
                        href={item.href}
                        key={item.label}
                      >
                        {item.label}
                      </StoreLink>
                    ))}
                  </nav>

                  <div className="mt-10 hidden lg:block">
                    <p className="text-[11px] uppercase tracking-[0.26em] text-[color:var(--aster-muted)]">Filters</p>
                    <div className="mt-4 flex flex-col gap-2">
                      {demo.filters.map((filter) => (
                        <button
                          className={cn(
                            "rounded-full px-4 py-2 text-left text-sm transition duration-300",
                            activeFilter === filter
                              ? "bg-[color:var(--aster-accent-strong)] text-[color:var(--aster-cta-ink)]"
                              : "text-[color:var(--aster-muted)] hover:bg-[color:var(--aster-accent-soft)] hover:text-[color:var(--aster-ink)]"
                          )}
                          key={filter}
                          onClick={() => handleFilterChange(filter)}
                          type="button"
                        >
                          {filter}
                        </button>
                      ))}
                    </div>
                  </div>
                </div>

                <div className="mt-10 lg:mt-auto">
                  <div className="space-y-2">
                    {demo.rail.serviceNotes.map((note) => (
                      <p className="text-sm leading-7 text-[color:var(--aster-muted)]" key={note}>
                        {note}
                      </p>
                    ))}
                  </div>
                  <PrimaryButton className="mt-6 w-full justify-center" href={getSimilarRequestHrefFromQuoteHref(demo.quoteHref)}>
                    Contacto
                  </PrimaryButton>
                  <p className="mt-6 text-xs leading-6 text-[color:var(--aster-muted)]">Copyright 2026</p>
                </div>
              </div>
            </aside>

            <main>
              <header className="border-b border-[color:var(--aster-line)] px-5 py-5 sm:px-8 sm:py-7 lg:px-10 lg:py-8">
                <div className="flex flex-wrap items-start justify-between gap-6">
                  <div className="max-w-[54rem]">
                    <p className="text-[11px] uppercase tracking-[0.28em] text-[color:var(--aster-muted)]">{demo.hero.eyebrow}</p>
                    <h1 className={cn(displayFontClass, "mt-4 max-w-[14ch] text-[clamp(2.8rem,5vw,5.6rem)] leading-[0.9] tracking-[-0.08em] text-[color:var(--aster-ink)]")}>
                      {demo.hero.title}
                    </h1>
                    <p className="mt-5 max-w-[48rem] text-base leading-8 text-[color:var(--aster-muted)] sm:text-lg">
                      {demo.hero.description}
                    </p>
                    <p className="mt-3 max-w-[56rem] text-sm leading-7 text-[color:var(--aster-muted)]">{demo.hero.note}</p>
                  </div>

                  <div className="flex w-full flex-col gap-3 sm:w-auto sm:min-w-[17rem]">
                    <div className="flex items-center justify-between rounded-full border border-[color:var(--aster-line)] bg-white/84 px-4 py-3 text-sm text-[color:var(--aster-muted)]">
                      <span className="inline-flex items-center gap-2">
                        <Search className="h-4 w-4" />
                        Search archive
                      </span>
                      <span>Cmd K</span>
                    </div>
                    <div className="flex items-center justify-between rounded-full border border-[color:var(--aster-line)] bg-white/84 px-4 py-3 text-sm text-[color:var(--aster-muted)]">
                      <span className="inline-flex items-center gap-2">
                        <ShoppingBag className="h-4 w-4" />
                        Bag
                      </span>
                      <span>03</span>
                    </div>
                  </div>
                </div>

                <div className="mt-8 grid gap-3 sm:grid-cols-3">
                  {demo.assurance.map((item) => (
                    <div className="rounded-[22px] border border-[color:var(--aster-line)] bg-white/72 px-4 py-4" key={item.label}>
                      <p className="text-[10px] uppercase tracking-[0.24em] text-[color:var(--aster-muted)]">{item.label}</p>
                      <p className={cn(displayFontClass, "mt-2 text-[1.5rem] tracking-[-0.05em] text-[color:var(--aster-ink)]")}>{item.value}</p>
                    </div>
                  ))}
                </div>

                <div className="mt-8" id="filters">
                  <div className="flex flex-wrap gap-2 lg:hidden">
                    {demo.filters.map((filter) => (
                      <FilterButton active={activeFilter === filter} key={filter} onClick={() => handleFilterChange(filter)}>
                        {filter}
                      </FilterButton>
                    ))}
                  </div>

                  <div className="mt-6 hidden items-center justify-between gap-6 lg:flex">
                    <div className="flex flex-wrap gap-2">
                      {demo.filters.map((filter) => (
                        <FilterButton active={activeFilter === filter} key={filter} onClick={() => handleFilterChange(filter)}>
                          {filter}
                        </FilterButton>
                      ))}
                    </div>
                    <div className="flex items-center gap-3 text-sm text-[color:var(--aster-muted)]">
                      {isPending ? <span>Updating grid</span> : <span>{filteredProducts.length} focused items</span>}
                      <Sparkles className="h-4 w-4" />
                    </div>
                  </div>
                </div>
              </header>

              <section className="px-5 py-8 sm:px-8 sm:py-10 lg:px-10 lg:py-12" id="store">
                <ul className="grid grid-cols-2 gap-x-4 gap-y-10 sm:grid-cols-3 sm:gap-x-8 lg:grid-cols-4 xl:grid-cols-5">
                  {demo.products.map((product) => {
                    const isActive = deferredFilter === "All" || product.category === deferredFilter;

                    return (
                      <ProductCard
                        active={isActive}
                        key={product.id}
                        onOpen={() => setSelectedProductId(product.id)}
                        product={product}
                        shaken={shakenProductId === product.id}
                      />
                    );
                  })}
                </ul>
              </section>

              <section className="border-t border-[color:var(--aster-line)] px-5 py-8 sm:px-8 sm:py-10 lg:px-10 lg:py-12" id="journal">
                <div className="grid gap-8 xl:grid-cols-[0.9fr,1.1fr]">
                  <div>
                    <p className="text-[11px] uppercase tracking-[0.26em] text-[color:var(--aster-muted)]">{demo.journal.eyebrow}</p>
                    <h2 className={cn(displayFontClass, "mt-4 max-w-[12ch] text-[clamp(2.4rem,4vw,4rem)] leading-[0.92] tracking-[-0.07em] text-[color:var(--aster-ink)]")}>
                      {demo.journal.title}
                    </h2>
                    <p className="mt-5 max-w-[42rem] text-base leading-8 text-[color:var(--aster-muted)]">{demo.journal.body}</p>
                    <div className="mt-6 flex flex-wrap gap-2">
                      <span className="rounded-full border border-[color:var(--aster-line)] bg-white/84 px-3 py-1 text-[11px] uppercase tracking-[0.22em] text-[color:var(--aster-muted)]">
                        Product-first layout
                      </span>
                      <span className="rounded-full border border-[color:var(--aster-line)] bg-white/84 px-3 py-1 text-[11px] uppercase tracking-[0.22em] text-[color:var(--aster-muted)]">
                        Softened filtering
                      </span>
                      <span className="rounded-full border border-[color:var(--aster-line)] bg-white/84 px-3 py-1 text-[11px] uppercase tracking-[0.22em] text-[color:var(--aster-muted)]">
                        Quick view conversion
                      </span>
                    </div>
                  </div>

                  <div className="grid gap-4 sm:grid-cols-3">
                    {demo.journal.notes.map((note) => (
                      <article className="rounded-[24px] border border-[color:var(--aster-line)] bg-white/72 p-5" key={note.title}>
                        <h3 className={cn(displayFontClass, "text-[1.15rem] tracking-[-0.03em] text-[color:var(--aster-ink)]")}>{note.title}</h3>
                        <p className="mt-3 text-sm leading-7 text-[color:var(--aster-muted)]">{note.body}</p>
                      </article>
                    ))}
                  </div>
                </div>
              </section>

              <footer className="border-t border-[color:var(--aster-line)] px-5 py-8 sm:px-8 sm:py-10 lg:px-10 lg:py-12" id="footer">
                <div className="grid gap-8 xl:grid-cols-[1.1fr,0.9fr]">
                  <div>
                    <p className={cn(displayFontClass, "max-w-[18ch] text-[2rem] leading-[0.96] tracking-[-0.06em] text-[color:var(--aster-ink)]")}>{demo.footer.tagline}</p>
                    <p className="mt-5 max-w-[44rem] text-sm leading-7 text-[color:var(--aster-muted)]">{demo.footer.disclaimer}</p>
                  </div>
                  <div className="grid gap-6 sm:grid-cols-3">
                    {demo.footer.groups.map((group) => (
                      <div key={group.title}>
                        <p className="text-[11px] uppercase tracking-[0.24em] text-[color:var(--aster-muted)]">{group.title}</p>
                        <div className="mt-4 flex flex-col gap-3">
                          {group.links.map((link) => (
                            <StoreLink
                              className="text-sm text-[color:var(--aster-ink)] transition hover:text-[color:var(--aster-muted)]"
                              href={link.href}
                              key={link.label}
                            >
                              {link.label}
                            </StoreLink>
                          ))}
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </footer>
            </main>
          </div>
        </div>
      </div>

      <CatalogDemoBridge
        backHref={demo.backHref}
        businessName={demo.pageMeta.businessName}
        className="pt-0"
        quoteHref={demo.quoteHref}
        sector={demo.pageMeta.sector}
      />

      <AnimatePresence>
        {selectedProduct ? (
          <QuickViewModal
            onClose={() => setSelectedProductId(null)}
            onSelectRelated={(productId) => setSelectedProductId(productId)}
            product={selectedProduct}
            relatedProducts={relatedProducts}
          />
        ) : null}
      </AnimatePresence>
    </div>
  ), { locale: demoLocale });
}
