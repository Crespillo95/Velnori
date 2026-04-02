"use client";

import Image from "next/image";
import { ArrowUpRight } from "lucide-react";

import { useLocale } from "@/components/i18n/locale-provider";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import type { DemoShowcaseItem } from "@/lib/marketing/demo-showcase";

type DemoShowcaseCardProps = {
  item: DemoShowcaseItem;
  priority?: boolean;
  className?: string;
};

const sectorToneMap: Record<
  string,
  {
    glow: string;
    badge: string;
    chip: string;
    imagePosition?: string;
  }
> = {
  restaurantes: {
    glow: "from-[#18afc4]/24 via-transparent to-[#07111b]/68",
    badge: "bg-[#18afc4]/16 text-[#e7fcff]",
    chip: "border-[#62d8e6]/26 bg-[#62d8e6]/12 text-[#ebfcff]",
    imagePosition: "object-[center_58%]"
  },
  "clinicas-dentales": {
    glow: "from-[#84bfd2]/24 via-transparent to-[#08131d]/70",
    badge: "bg-[#84bfd2]/16 text-[#edfaff]",
    chip: "border-[#9ad7e8]/24 bg-[#9ad7e8]/10 text-[#effcff]",
    imagePosition: "object-[center_38%]"
  },
  "despachos-de-abogados": {
    glow: "from-[#7f9edc]/22 via-transparent to-[#09111a]/72",
    badge: "bg-[#7f9edc]/16 text-[#f0f5ff]",
    chip: "border-[#a8bff0]/22 bg-[#a8bff0]/10 text-[#f1f6ff]",
    imagePosition: "object-[center_18%]"
  },
  barberias: {
    glow: "from-[#a5d2de]/22 via-transparent to-[#08121a]/70",
    badge: "bg-[#a5d2de]/16 text-[#f0fdff]",
    chip: "border-[#d2eef5]/22 bg-[#d2eef5]/10 text-[#f4fdff]",
    imagePosition: "object-[center_30%]"
  },
  "interiorismo-arquitectura": {
    glow: "from-[#698fc1]/22 via-transparent to-[#08111c]/72",
    badge: "bg-[#698fc1]/16 text-[#f0f6ff]",
    chip: "border-[#9ebde4]/24 bg-[#9ebde4]/10 text-[#f3f8ff]",
    imagePosition: "object-[center_48%]"
  },
  inmobiliarias: {
    glow: "from-[#7399c7]/22 via-transparent to-[#08111c]/72",
    badge: "bg-[#7399c7]/16 text-[#eff7ff]",
    chip: "border-[#a8c2e4]/24 bg-[#a8c2e4]/10 text-[#f3f8ff]",
    imagePosition: "object-[center_44%]"
  },
  "gimnasios-fitness": {
    glow: "from-[#3cc2d8]/24 via-transparent to-[#07111a]/70",
    badge: "bg-[#3cc2d8]/16 text-[#e6fdff]",
    chip: "border-[#79dceb]/24 bg-[#79dceb]/12 text-[#effeff]",
    imagePosition: "object-[center_36%]"
  },
  "tiendas-online": {
    glow: "from-[#b7bea8]/20 via-transparent to-[#100f12]/72",
    badge: "bg-[#d5dcc8]/14 text-[#f7faef]",
    chip: "border-[#dbe4cb]/22 bg-[#dbe4cb]/10 text-[#fbfff3]",
    imagePosition: "object-[center_44%]"
  },
  "clinicas-veterinarias": {
    glow: "from-[#80b59d]/20 via-transparent to-[#0f1416]/72",
    badge: "bg-[#9fd4b7]/14 text-[#f4fff8]",
    chip: "border-[#bfe7d1]/22 bg-[#bfe7d1]/10 text-[#f4fff9]",
    imagePosition: "object-[center_42%]"
  }
};

const clampTwoLines = "overflow-hidden [display:-webkit-box] [-webkit-box-orient:vertical] [-webkit-line-clamp:2]";

export function DemoShowcaseCard({ item, priority = false, className }: DemoShowcaseCardProps) {
  const { locale } = useLocale();
  const tone = sectorToneMap[item.sectorSlug] ?? {
    glow: "from-[#87a9cb]/22 via-transparent to-[#08111c]/72",
    badge: "bg-white/10 text-white",
    chip: "border-white/16 bg-white/10 text-white/88",
    imagePosition: "object-center"
  };

  return (
    <article
      className={cn(
        "group relative h-full overflow-hidden rounded-[28px] border border-white/10 bg-[#07111b] shadow-[0_28px_70px_rgba(0,0,0,0.34)] transition duration-500 ease-out hover:-translate-y-1 hover:border-white/16",
        className
      )}
    >
      <div className="relative aspect-[5/6] min-h-[23rem] w-full overflow-hidden sm:min-h-[24rem]">
        <Image
          alt={item.title}
          className={cn(
            "object-cover transition duration-700 ease-out group-hover:scale-[1.04]",
            tone.imagePosition
          )}
          fill
          priority={priority}
          sizes="(min-width: 1280px) 30vw, (min-width: 768px) 48vw, 100vw"
          src={item.image}
        />

        <div className="absolute inset-0 bg-[linear-gradient(180deg,rgba(5,10,15,0.04),rgba(5,10,15,0.18)_24%,rgba(5,10,15,0.62)_72%,rgba(5,10,15,0.92)_100%)]" />
        <div className={cn("absolute inset-0 bg-gradient-to-br", tone.glow)} />
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_left,rgba(255,255,255,0.09),transparent_34%)]" />

        <div className="absolute inset-x-3 top-3 flex items-center justify-between gap-2 sm:inset-x-4 sm:top-4">
          <span className="inline-flex items-center gap-2 rounded-full border border-white/14 bg-black/34 px-3 py-1.5 text-[10px] uppercase tracking-[0.26em] text-white/82 backdrop-blur-xl">
            <span className="h-1.5 w-1.5 rounded-full bg-[#8ee8f4]" />
            Demo indexable
          </span>
          <span className={cn("inline-flex rounded-full border px-3 py-1.5 text-[10px] uppercase tracking-[0.22em] backdrop-blur-xl", tone.chip)}>
            {item.sector}
          </span>
        </div>

        <div className="absolute inset-x-3 bottom-3 sm:inset-x-4 sm:bottom-4">
          <div className="rounded-[24px] border border-white/12 bg-[linear-gradient(180deg,rgba(10,15,21,0.74),rgba(8,12,18,0.88))] p-4 backdrop-blur-2xl sm:p-5">
            <div className="min-w-0">
              <p className="text-[11px] uppercase tracking-[0.28em] text-white/52">
                {item.sector}
              </p>
              <h3 className="mt-2 text-balance font-display text-[clamp(1.7rem,2.8vw,2.4rem)] leading-[0.92] tracking-[-0.05em] text-white">
                {item.title}
              </h3>
            </div>

            <p className={cn("mt-3 text-sm leading-6 text-white/72", clampTwoLines)}>{item.description}</p>

            <div className="mt-4 flex items-center justify-between gap-3 border-t border-white/10 pt-4">
              <div className="min-w-0">
                {item.badge ? (
                  <span className={cn("inline-flex max-w-full truncate rounded-full border px-3 py-1.5 text-[10px] uppercase tracking-[0.24em]", tone.badge)}>
                    {item.badge}
                  </span>
                ) : (
                  <span className="text-[11px] uppercase tracking-[0.24em] text-white/52">
                    {locale === "en" ? "Real showcase" : "Showcase real"}
                  </span>
                )}
              </div>
              <Button
                aria-label={
                  locale === "en"
                    ? `Open demo for ${item.sector.toLowerCase()}: ${item.title}`
                    : `Explorar demo para ${item.sector.toLowerCase()}: ${item.title}`
                }
                className="shrink-0 gap-2 px-4"
                href={item.href}
                variant="secondary"
              >
                {locale === "en" ? "Open demo" : "Explorar demo"}
                <ArrowUpRight className="h-4 w-4" />
              </Button>
            </div>
          </div>
        </div>
      </div>
    </article>
  );
}
