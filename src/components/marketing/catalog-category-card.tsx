"use client";

import Image from "next/image";
import { ArrowUpRight } from "lucide-react";
import { motion } from "framer-motion";

import { premiumEase, premiumViewport } from "@/components/motion/reveal";
import { cn } from "@/lib/utils";

type CatalogCategoryCardProps = {
  category: {
    slug: string;
    name: string;
    description: string;
    shortDescription?: string | null;
    coverImage: string;
    _count?: { models: number };
  };
  variant?: "featured" | "wide" | "standard" | "compact";
  className?: string;
};

const accentMap: Record<
  string,
  {
    glow: string;
    dotTone: string;
    ctaTone: string;
    imageTone?: string;
  }
> = {
  restaurante: {
    glow: "from-[#159db0]/28 via-transparent to-[#0d1f2a]/46",
    dotTone: "bg-[#cdeef5]",
    ctaTone: "bg-[#159db0]/18 text-[#effcff]",
    imageTone: "brightness-[0.78] contrast-[1.08] saturate-[0.92]"
  },
  dentista: {
    glow: "from-[#7ab5c9]/28 via-transparent to-[#10212d]/42",
    dotTone: "bg-[#d5eef6]",
    ctaTone: "bg-[#7ab5c9]/18 text-[#f2fbff]",
    imageTone: "brightness-[0.56] contrast-[1.12] saturate-[0.82]"
  },
  electricista: {
    glow: "from-[#5db7d4]/30 via-transparent to-[#131d28]/48",
    dotTone: "bg-[#dcf5fb]",
    ctaTone: "bg-[#5db7d4]/18 text-[#f2fdff]",
    imageTone: "brightness-[0.76] contrast-[1.06] saturate-[0.92]"
  },
  abogado: {
    glow: "from-[#6f95d4]/24 via-transparent to-[#101318]/54",
    dotTone: "bg-[#d9e8ff]",
    ctaTone: "bg-[#6f95d4]/18 text-[#f3f8ff]",
    imageTone: "brightness-[0.74] contrast-[1.08] saturate-[0.9]"
  },
  "clinica-estetica": {
    glow: "from-[#73bfd0]/24 via-transparent to-[#111a23]/44",
    dotTone: "bg-[#dff6fb]",
    ctaTone: "bg-[#73bfd0]/18 text-[#f4fdff]",
    imageTone: "brightness-[0.6] contrast-[1.12] saturate-[0.86]"
  },
  peluqueria: {
    glow: "from-[#86c6d6]/24 via-transparent to-[#111a23]/44",
    dotTone: "bg-[#e2f7fb]",
    ctaTone: "bg-[#86c6d6]/18 text-[#f4fdff]",
    imageTone: "brightness-[0.68] contrast-[1.08] saturate-[0.9]"
  },
  interiorismo: {
    glow: "from-[#4d7fb9]/24 via-transparent to-[#14202a]/44",
    dotTone: "bg-[#dce8f8]",
    ctaTone: "bg-[#4d7fb9]/18 text-[#f2f8ff]",
    imageTone: "brightness-[0.76] contrast-[1.06] saturate-[0.9]"
  },
  "producto-ecommerce": {
    glow: "from-[#3de2ff]/28 via-transparent to-[#130f22]/46",
    dotTone: "bg-[#dbf8ff]",
    ctaTone: "bg-[#3de2ff]/18 text-[#f2feff]",
    imageTone: "brightness-[0.92] contrast-[1.04] saturate-[1.02]"
  },
  inmobiliaria: {
    glow: "from-[#4f7ea8]/24 via-transparent to-[#131922]/44",
    dotTone: "bg-[#dce9f5]",
    ctaTone: "bg-[#4f7ea8]/18 text-[#f4f9ff]",
    imageTone: "brightness-[0.72] contrast-[1.08] saturate-[0.9]"
  }
};

const frameMap = {
  featured: "aspect-[5/6.15] min-h-[25rem] sm:aspect-[5/5.25] sm:min-h-[34rem] lg:min-h-[36rem] xl:min-h-[39rem]",
  wide: "aspect-[5/6] min-h-[23rem] sm:aspect-[16/11.2] sm:min-h-[25rem] lg:min-h-[22rem] xl:min-h-[23rem]",
  standard: "aspect-[5/6] min-h-[22.5rem] sm:aspect-[4/4.9] sm:min-h-[28rem] xl:aspect-[4/5.05]",
  compact: "aspect-[5/5.55] min-h-[21rem] sm:aspect-[4/4.7] sm:min-h-[24rem] xl:aspect-[3/4.2] xl:min-h-[23rem]"
} as const;

const titleMap = {
  featured: "text-[clamp(2.5rem,6vw,3.65rem)] max-w-[10ch]",
  wide: "text-[clamp(2.2rem,5vw,3rem)] max-w-[11ch]",
  standard: "text-[clamp(2.25rem,6vw,3.15rem)] max-w-[9ch]",
  compact: "text-[clamp(1.75rem,3.3vw,2.2rem)] max-w-[6ch]"
} as const;

const panelMap = {
  featured:
    "rounded-[24px] sm:rounded-[30px] border-white/12 bg-[linear-gradient(180deg,rgba(17,22,28,0.14),rgba(10,13,18,0.38))] shadow-[0_24px_64px_rgba(0,0,0,0.2)]",
  wide:
    "rounded-[23px] sm:rounded-[28px] border-white/12 bg-[linear-gradient(180deg,rgba(17,22,28,0.18),rgba(10,13,18,0.46))] shadow-[0_22px_58px_rgba(0,0,0,0.2)]",
  standard:
    "rounded-[23px] sm:rounded-[28px] border-white/12 bg-[linear-gradient(180deg,rgba(17,22,28,0.18),rgba(10,13,18,0.48))] shadow-[0_22px_58px_rgba(0,0,0,0.2)]",
  compact:
    "rounded-[22px] sm:rounded-[26px] border-white/12 bg-[linear-gradient(180deg,rgba(17,22,28,0.2),rgba(10,13,18,0.5))] shadow-[0_18px_46px_rgba(0,0,0,0.2)]"
} as const;

const overlayMap = {
  featured: {
    base: "bg-[linear-gradient(180deg,rgba(8,11,15,0.22),rgba(8,11,15,0.3)_24%,rgba(8,11,15,0.56)_68%,rgba(8,11,15,0.78)_100%)]",
    bottom: "h-[58%] bg-[linear-gradient(180deg,transparent,rgba(8,11,15,0.18)_18%,rgba(8,11,15,0.56)_56%,rgba(8,11,15,0.82)_100%)]",
    focus: "bg-[radial-gradient(circle_at_28%_72%,rgba(7,10,14,0.12),rgba(7,10,14,0.5)_44%,transparent_74%)]"
  },
  wide: {
    base: "bg-[linear-gradient(180deg,rgba(8,11,15,0.22),rgba(8,11,15,0.3)_28%,rgba(8,11,15,0.6)_72%,rgba(8,11,15,0.82)_100%)]",
    bottom: "h-[62%] bg-[linear-gradient(180deg,transparent,rgba(8,11,15,0.18)_18%,rgba(8,11,15,0.52)_52%,rgba(8,11,15,0.84)_100%)]",
    focus: "bg-[radial-gradient(circle_at_24%_76%,rgba(7,10,14,0.12),rgba(7,10,14,0.48)_40%,transparent_72%)]"
  },
  standard: {
    base: "bg-[linear-gradient(180deg,rgba(8,11,15,0.24),rgba(8,11,15,0.34)_28%,rgba(8,11,15,0.64)_72%,rgba(8,11,15,0.86)_100%)]",
    bottom: "h-[66%] bg-[linear-gradient(180deg,transparent,rgba(8,11,15,0.2)_18%,rgba(8,11,15,0.56)_50%,rgba(8,11,15,0.86)_100%)]",
    focus: "bg-[radial-gradient(circle_at_26%_78%,rgba(7,10,14,0.14),rgba(7,10,14,0.52)_42%,transparent_72%)]"
  },
  compact: {
    base: "bg-[linear-gradient(180deg,rgba(8,11,15,0.26),rgba(8,11,15,0.36)_28%,rgba(8,11,15,0.68)_72%,rgba(8,11,15,0.88)_100%)]",
    bottom: "h-[68%] bg-[linear-gradient(180deg,transparent,rgba(8,11,15,0.22)_18%,rgba(8,11,15,0.58)_50%,rgba(8,11,15,0.88)_100%)]",
    focus: "bg-[radial-gradient(circle_at_26%_78%,rgba(7,10,14,0.16),rgba(7,10,14,0.56)_42%,transparent_72%)]"
  }
} as const;

const ctaBaseClassName =
  "inline-flex min-h-11 items-center justify-center gap-2.5 rounded-full border border-white/16 px-4.5 py-2.5 text-[15px] font-medium whitespace-nowrap shadow-[0_10px_28px_rgba(0,0,0,0.14)] transition duration-300 ease-out focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/40 focus-visible:ring-offset-2 focus-visible:ring-offset-black/30 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 sm:min-h-14 sm:gap-3.5 sm:px-6.5 sm:py-3.5 sm:text-sm";
const ctaIconWrapClassName =
  "inline-flex h-6 w-6 items-center justify-center rounded-full border border-white/12 bg-white/10 transition duration-300 group-hover:bg-white/14 sm:h-7 sm:w-7";

const toneMap = {
  title: "text-white",
  description: "text-white/90",
  label: "text-white/92",
  meta: "text-white/88",
  minor: "text-white/82"
} as const;

export function CatalogCategoryCard({
  category,
  variant = "standard",
  className
}: CatalogCategoryCardProps) {
  const description = category.shortDescription ?? category.description;
  const conciseDescription = description.length > 88 ? `${description.slice(0, 85).trimEnd()}...` : description;
  const modelCount = category._count?.models ?? 0;
  const modelLabel = modelCount === 1 ? "1 modelo" : `${modelCount} modelos`;
  const accent = accentMap[category.slug] ?? {
    glow: "from-[#8ca8c5]/24 via-transparent to-[#171b22]/42",
    dotTone: "bg-[#dce8f5]",
    ctaTone: "bg-[#8ca8c5]/18 text-[#f3f9ff]",
    imageTone: "brightness-[0.74] contrast-[1.08] saturate-[0.9]"
  };
  const panelTone = panelMap[variant];
  const overlays = overlayMap[variant];
  const isFeatured = variant === "featured";
  const isWide = variant === "wide";
  const isCompact = variant === "compact";
  const cardDescription = isCompact ? conciseDescription : description;

  return (
    <motion.a
      className={cn("group premium-panel hover-lift relative block self-start overflow-hidden p-0", className)}
      href={`/catalogo/${category.slug}`}
      initial={{ opacity: 0, y: 18, scale: 0.985, filter: "blur(8px)" }}
      transition={{ duration: 0.68, ease: premiumEase }}
      viewport={premiumViewport}
      whileHover={{ y: -6 }}
      whileInView={{ opacity: 1, y: 0, scale: 1, filter: "blur(0px)" }}
    >
      <div className={cn("relative overflow-hidden bg-[#0b1016]", frameMap[variant])}>
        <Image
          alt={category.name}
          className={cn("object-cover transition duration-700 group-hover:scale-[1.05]", accent.imageTone)}
          fill
          sizes={variant === "featured" ? "(min-width: 1280px) 58vw, 100vw" : "(min-width: 1280px) 31vw, (min-width: 768px) 48vw, 100vw"}
          src={category.coverImage}
        />

        <div className={cn("absolute inset-0", overlays.base)} />
        <div className={cn("absolute inset-0 bg-gradient-to-br", accent.glow)} />
        <div className={cn("absolute inset-0", overlays.focus)} />
        <div className="absolute inset-x-0 top-0 h-24 bg-[linear-gradient(180deg,rgba(8,11,15,0.36),rgba(8,11,15,0.12),transparent)] sm:h-32" />
        <div className={cn("absolute inset-x-0 bottom-0", overlays.bottom)} />

        <div className="absolute inset-x-3 top-3 z-10 sm:inset-x-6 sm:top-6">
          <div className="inline-flex max-w-full items-center gap-2 rounded-full border border-white/16 bg-[rgba(10,14,19,0.52)] px-3 py-1.5 text-[9px] font-medium uppercase tracking-[0.22em] text-[#fffdf9] shadow-[0_10px_32px_rgba(0,0,0,0.18)] backdrop-blur-xl sm:px-3.5 sm:py-2 sm:text-[10px] sm:tracking-[0.28em]">
            <span className={cn("h-1.5 w-1.5 rounded-full opacity-90", accent.dotTone)} />
            <span className="truncate sm:hidden">{modelLabel}</span>
            <span className="hidden sm:inline">{modelCount} modelos disponibles</span>
          </div>
        </div>

        <div className="absolute inset-x-3 bottom-3 z-10 sm:inset-x-5 sm:bottom-5">
          <div className={cn("overflow-hidden border p-3.5 backdrop-blur-xl sm:p-5 lg:p-6", panelTone)}>
            {isFeatured ? (
              <>
                <div className="sm:hidden">
                  <p className="mb-2 inline-flex max-w-full rounded-full border border-white/14 bg-black/44 px-3 py-1.5 text-[10px] uppercase tracking-[0.18em] text-white">
                    Sector destacado
                  </p>
                  <h3 className={cn("max-w-[8ch] text-safe font-display text-[clamp(2.2rem,10vw,3.1rem)] leading-[0.92] tracking-[-0.05em] [text-shadow:0_10px_28px_rgba(0,0,0,0.26)]", toneMap.title)}>
                    {category.name}
                  </h3>
                  <p className={cn("mt-2.5 max-w-[24rem] break-words text-[14px] leading-[1.58] [text-shadow:0_8px_22px_rgba(0,0,0,0.2)]", toneMap.description)}>
                    {conciseDescription}
                  </p>
                  <div className="mt-3 overflow-hidden rounded-[20px] border border-white/12 bg-[linear-gradient(180deg,rgba(10,14,19,0.72),rgba(10,14,19,0.42))] px-3.5 py-3.5 shadow-[inset_0_1px_0_rgba(255,255,255,0.05)]">
                    <p className="inline-flex max-w-full rounded-full border border-white/14 bg-black/44 px-3 py-1.5 text-[10px] uppercase tracking-[0.18em] text-white">
                      Qué encontrarás
                    </p>
                    <p className={cn("mt-2.5 max-w-full break-words text-[14px] leading-[1.58] [text-shadow:0_8px_20px_rgba(0,0,0,0.16)]", toneMap.description)}>
                      Modelos por sector, estilos distintos y acceso directo a demos aisladas.
                    </p>
                    <p className="mt-3 inline-flex max-w-full rounded-full border border-white/14 bg-black/44 px-3 py-1.5 text-[10px] uppercase tracking-[0.18em] text-white">
                      Ver estilos y estructura
                    </p>
                    <div className={cn("mt-4 w-full", ctaBaseClassName, accent.ctaTone)}>
                      <span className="translate-y-[0.01em]">Ver modelos</span>
                      <span className={ctaIconWrapClassName}>
                        <ArrowUpRight className="h-3.5 w-3.5" />
                      </span>
                    </div>
                  </div>
                </div>

                <div className="hidden gap-5 sm:grid lg:grid-cols-[1.1fr_0.7fr] lg:items-end lg:gap-6">
                  <div className="min-w-0 max-w-[34rem]">
                    <p className="mb-3 inline-flex max-w-full rounded-full border border-white/14 bg-black/40 px-3 py-1.5 text-[11px] uppercase tracking-[0.28em] text-white">
                      Sector destacado
                    </p>
                    <h3
                      className={cn(
                        "text-safe font-display leading-[0.92] tracking-[-0.05em] [text-shadow:0_10px_28px_rgba(0,0,0,0.26)]",
                        toneMap.title,
                        titleMap[variant]
                      )}
                    >
                      {category.name}
                    </h3>
                    <p className={cn("mt-3 max-w-[32rem] text-[15px] leading-[1.74] [text-shadow:0_8px_22px_rgba(0,0,0,0.2)] sm:text-base", toneMap.description)}>
                      {description}
                    </p>
                    <p className="mt-4 inline-flex max-w-full rounded-full border border-white/14 bg-black/40 px-3 py-1.5 text-[11px] uppercase tracking-[0.24em] text-white">
                      {modelCount} modelos listos para revisar
                    </p>
                  </div>

                  <div className="min-w-0 overflow-hidden rounded-[22px] border border-white/12 bg-[linear-gradient(180deg,rgba(10,14,19,0.64),rgba(10,14,19,0.34))] px-4 py-4 shadow-[inset_0_1px_0_rgba(255,255,255,0.05)]">
                    <p className="inline-flex max-w-full rounded-full border border-white/14 bg-black/40 px-3 py-1.5 text-[11px] uppercase tracking-[0.24em] text-white">
                      Qué encontrarás
                    </p>
                    <p className={cn("mt-3 max-w-full break-words text-sm leading-7", toneMap.description)}>
                      Modelos pensados para este tipo de negocio, con estilos distintos y acceso directo a demos aisladas.
                    </p>
                    <p className="mt-4 inline-flex max-w-full rounded-full border border-white/14 bg-black/40 px-3 py-1.5 text-[11px] uppercase tracking-[0.24em] text-white">
                      Ver estilos y estructura
                    </p>
                    <div className={cn("mt-5 w-full sm:w-auto", ctaBaseClassName, accent.ctaTone)}>
                      <span className="translate-y-[0.01em]">Ver modelos</span>
                      <span className={ctaIconWrapClassName}>
                        <ArrowUpRight className="h-3.5 w-3.5" />
                      </span>
                    </div>
                  </div>
                </div>
              </>
            ) : (
              <>
                <div className={cn("min-w-0 max-w-[28rem]", isWide ? "xl:max-w-[34rem]" : "")}>
                  <h3
                    className={cn(
                      "text-safe font-display leading-[0.92] tracking-[-0.05em] [text-shadow:0_10px_28px_rgba(0,0,0,0.26)]",
                      toneMap.title,
                      titleMap[variant]
                    )}
                  >
                    {category.name}
                  </h3>
                  <p
                    className={cn(
                      "mt-2.5 max-w-[30rem] break-words text-[13.5px] leading-[1.58] [text-shadow:0_8px_20px_rgba(0,0,0,0.18)] sm:mt-3 sm:text-[14px] sm:leading-[1.74] sm:text-[15px]",
                      toneMap.description,
                      isWide ? "max-w-[34rem]" : "",
                      isCompact ? "max-w-[18rem] text-[13px] leading-[1.62] sm:text-[13.5px]" : ""
                    )}
                  >
                    <span className="sm:hidden">{conciseDescription}</span>
                    <span className={cn(isCompact ? "hidden" : "hidden sm:inline")}>{cardDescription}</span>
                    {isCompact ? <span className="hidden sm:inline">{cardDescription}</span> : null}
                  </p>
                </div>

                <div
                  className={cn(
                    "mt-4 flex flex-wrap items-start justify-between gap-3 border-t border-white/12 pt-3 sm:mt-5 sm:gap-4 sm:pt-4",
                    isCompact ? "gap-4 pt-4" : ""
                  )}
                >
                  <div className={cn("min-w-0 flex-1 basis-full space-y-1 text-white", isCompact ? "" : "sm:basis-auto")}>
                    <div className={cn("text-[10px] uppercase tracking-[0.18em] sm:text-[11px] sm:tracking-[0.24em]", toneMap.meta)}>
                      {isCompact ? "Sector premium" : "Tipo de negocio"}
                    </div>
                    <div className={cn("max-w-full break-words text-[12px] leading-5 sm:text-xs sm:leading-6", toneMap.minor)}>
                      {isCompact ? (
                        <>
                          <span className="sm:hidden">Autoridad visual y demo aislada.</span>
                          <span className="hidden sm:inline">Showroom más sobrio, mejor jerarquizado y con CTA directo a modelos.</span>
                        </>
                      ) : (
                        <>
                          <span className="sm:hidden">Modelos y demos para elegir mejor antes de pedir propuesta.</span>
                          <span className="hidden sm:inline">Modelos visuales pensados para elegir dirección antes de pedir propuesta.</span>
                        </>
                      )}
                    </div>
                  </div>
                  <div
                    className={cn(
                      isCompact ? "w-full justify-between sm:w-full" : "w-full justify-center sm:w-auto",
                      ctaBaseClassName,
                      accent.ctaTone
                    )}
                  >
                    <span className="translate-y-[0.01em]">Ver modelos</span>
                    <span className={ctaIconWrapClassName}>
                      <ArrowUpRight className="h-3.5 w-3.5" />
                    </span>
                  </div>
                </div>
              </>
            )}
          </div>
        </div>
      </div>
    </motion.a>
  );
}
