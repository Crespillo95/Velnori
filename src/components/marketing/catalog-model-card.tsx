"use client";

import Image from "next/image";
import { ArrowUpRight } from "lucide-react";
import { motion } from "framer-motion";

import { useLocale } from "@/components/i18n/locale-provider";
import { buildCatalogQuoteHref } from "@/lib/marketing/quote-entry-context";
import { premiumEase, premiumViewport } from "@/components/motion/reveal";
import { Button } from "@/components/ui/button";
import { buildCanonicalDemoPath } from "@/lib/seo/demo-routes";
import { cn } from "@/lib/utils";

type CatalogModelCardProps = {
  sectorSlug: string;
  model: {
    slug: string;
    name: string;
    subtitle: string;
    visualStyle: string;
    thumbnailImage: string;
    features: string[];
    demoPage?: { slug: string } | null;
  };
  className?: string;
};

export function CatalogModelCard({ sectorSlug, model, className }: CatalogModelCardProps) {
  const { locale } = useLocale();
  const hasDemo = Boolean(model.demoPage?.slug);
  const sectorLabel = sectorSlug.replace(/-/g, " ");
  const primaryHref = hasDemo
    ? buildCanonicalDemoPath(model.demoPage?.slug ?? "", {
        categorySlug: sectorSlug
      })
    : buildCatalogQuoteHref({
        modelDescription: `Referencia de catálogo: ${model.name}. ${model.subtitle}`,
        modelName: model.name,
        modelSlug: model.slug,
        sectorSlug
      });
  const primaryLabel = hasDemo
    ? locale === "en"
      ? "Open demo"
      : "Explorar demo"
    : locale === "en"
      ? "Request proposal"
      : "Pedir propuesta";
  const primaryAriaLabel = hasDemo
    ? locale === "en"
      ? `Open demo for ${sectorLabel}: ${model.name}`
      : `Explorar demo para ${sectorLabel}: ${model.name}`
    : locale === "en"
      ? `Request proposal for ${model.name}`
      : `Pedir propuesta para ${model.name}`;
  const primaryFeatures =
    locale === "en"
      ? [
          hasDemo ? "Interactive demo" : "Proposal-ready",
          "Sector direction",
          "Commercial structure",
          model.visualStyle
        ].slice(0, 4)
      : model.features.slice(0, 4);
  const subtitle =
    locale === "en"
      ? hasDemo
        ? `A polished sector direction for ${sectorLabel} with a clearer next step and a cleaner visual structure.`
        : `A commercial reference for ${sectorLabel} that can be adapted to your real case through the proposal route.`
      : model.subtitle;
  const footerKicker =
    locale === "en"
      ? hasDemo
        ? "Model / isolated demo"
        : "Model / next step"
      : hasDemo
        ? "Modelo / demo aislada"
        : "Modelo / siguiente paso";
  const footerBody =
    locale === "en"
      ? hasDemo
        ? "Open this sector reference and, if the direction fits, move next to a proposal or a call."
        : "If there is no public demo, use this model as the reference point to request a proposal without hitting a dead end."
      : hasDemo
        ? "Abre esta referencia sectorial y, si el enfoque encaja, pasa despues a propuesta o llamada."
        : "Si no hay demo publica, usa este modelo como referencia para pedir propuesta sin caer en un punto muerto.";

  return (
    <motion.article
      className={cn("group premium-panel hover-lift relative overflow-hidden p-0 xl:col-span-6", className)}
      initial={{ opacity: 0, y: 18, scale: 0.986, filter: "blur(8px)" }}
      transition={{ duration: 0.68, ease: premiumEase }}
      viewport={premiumViewport}
      whileHover={{ y: -6 }}
      whileInView={{ opacity: 1, y: 0, scale: 1, filter: "blur(0px)" }}
    >
      <div className="relative aspect-[16/12.4] overflow-hidden">
        <Image
          alt={model.name}
          className="object-cover transition duration-700 group-hover:scale-[1.05]"
          fill
          sizes="(min-width: 1280px) 42vw, (min-width: 768px) 48vw, 100vw"
          src={model.thumbnailImage}
        />
        <div className="absolute inset-0 bg-[linear-gradient(180deg,rgba(8,11,15,0.08),rgba(8,11,15,0.18)_24%,rgba(8,11,15,0.5)_72%,rgba(8,11,15,0.82)_100%)]" />
        <div className="absolute inset-x-0 top-0 h-28 bg-[linear-gradient(180deg,rgba(8,11,15,0.38),rgba(8,11,15,0.1),transparent)]" />

        <div className="absolute inset-x-5 top-5 z-10 sm:inset-x-6 sm:top-6">
          <div className="inline-flex items-center gap-2 rounded-full border border-white/14 bg-[rgba(10,14,19,0.42)] px-3.5 py-2 text-[10px] font-medium uppercase tracking-[0.28em] text-[#f5efe6]/82 shadow-[0_10px_30px_rgba(0,0,0,0.18)] backdrop-blur-xl">
            <span className="h-1.5 w-1.5 rounded-full bg-white/72" />
            {model.visualStyle}
          </div>
        </div>

        <div className="absolute inset-x-4 bottom-4 z-10 sm:inset-x-5 sm:bottom-5">
          <div className="overflow-hidden rounded-[26px] border border-white/12 bg-[linear-gradient(180deg,rgba(17,22,28,0.2),rgba(10,13,18,0.52))] p-4 backdrop-blur-xl sm:p-5 lg:p-6">
            <div className="grid gap-5 lg:grid-cols-[1fr_auto] lg:items-end">
              <div className="min-w-0">
                <h3 className="text-safe font-display text-[clamp(2rem,5vw,2.85rem)] leading-[0.94] tracking-[-0.05em] text-[#fffdf9] [text-shadow:0_10px_28px_rgba(0,0,0,0.26)]">
                  {model.name}
                </h3>
                <p className="mt-3 max-w-xl text-sm leading-7 text-[#f7f2ea]/88 [text-shadow:0_8px_20px_rgba(0,0,0,0.18)]">
                  {subtitle}
                </p>
              </div>

              <Button
                aria-label={primaryAriaLabel}
                className="min-h-[3.35rem] gap-3.5 whitespace-nowrap px-6 py-3.5"
                href={primaryHref}
                variant="secondary"
              >
                <span className="translate-y-[0.01em]">{primaryLabel}</span>
                <span className="inline-flex h-7 w-7 items-center justify-center rounded-full border border-white/12 bg-white/10 transition duration-300 group-hover:bg-white/14">
                  <ArrowUpRight className="h-3.5 w-3.5" />
                </span>
              </Button>
            </div>

            <div className="mt-5 flex flex-wrap items-center justify-between gap-4 border-t border-white/12 pt-4">
              <div className="space-y-1">
                <div className="text-[11px] uppercase tracking-[0.24em] text-[#f3ece2]/74 [text-shadow:0_8px_18px_rgba(0,0,0,0.14)]">
                  {footerKicker}
                </div>
                <div className="text-xs leading-6 text-[#efe7dc]/64 [text-shadow:0_8px_18px_rgba(0,0,0,0.14)]">
                  {footerBody}
                </div>
              </div>
              <div className="flex flex-wrap gap-2">
                {primaryFeatures.map((feature) => (
                  <span
                    className="rounded-full border border-white/12 bg-white/8 px-3 py-1.5 text-[11px] uppercase tracking-[0.24em] text-[#efe8de]/68"
                    key={feature}
                  >
                    {feature}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </motion.article>
  );
}
