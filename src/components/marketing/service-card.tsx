"use client";

import Image from "next/image";
import { ArrowUpRight } from "lucide-react";
import { motion } from "framer-motion";

import { premiumEase, premiumViewport } from "@/components/motion/reveal";
import { getServiceTypeDemoHref } from "@/lib/demo/service-type-demos";
import { getServiceMeta } from "@/lib/marketing/service-meta";
import { cn } from "@/lib/utils";

type ServiceCardProps = {
  service: {
    slug: string;
    name: string;
    shortDescription: string;
    coverImage: string;
    category?: { name: string };
  };
};

const accentMap: Record<string, string> = {
  "Brand & Commerce": "from-[#7ab5c9]/18 via-transparent to-[#10212d]/36",
  "Editorial & Portfolio": "from-[#5d8bc6]/18 via-transparent to-[#13202b]/34",
  "Vertical Solutions": "from-[#159db0]/18 via-transparent to-[#13202a]/36"
};

export function ServiceCard({ service }: ServiceCardProps) {
  const accent = accentMap[service.category?.name ?? ""] ?? "from-[#8ca8c5]/18 via-transparent to-[#111821]/34";
  const meta = getServiceMeta(service.slug, service.category?.name);
  const primaryHref = getServiceTypeDemoHref(service.slug);

  return (
    <motion.a
      className="group premium-panel hover-lift relative block overflow-hidden p-0"
      href={primaryHref}
      initial={{ opacity: 0, y: 20, scale: 0.985, filter: "blur(8px)" }}
      transition={{ duration: 0.68, ease: premiumEase }}
      viewport={premiumViewport}
      whileHover={{ y: -4 }}
      whileInView={{ opacity: 1, y: 0, scale: 1, filter: "blur(0px)" }}
    >
      <div className="relative aspect-[5/5.8] overflow-hidden sm:aspect-[4/4.45] xl:aspect-[4/4.6]">
        <Image
          alt={service.name}
          className="object-cover transition duration-700 ease-out group-hover:scale-[1.06] group-hover:rotate-[0.3deg]"
          fill
          sizes="(min-width: 1280px) 30vw, (min-width: 768px) 48vw, 100vw"
          src={service.coverImage}
        />

        <div className="absolute inset-0 bg-[linear-gradient(180deg,rgba(8,11,15,0.12),rgba(8,11,15,0.18)_28%,rgba(8,11,15,0.46)_72%,rgba(8,11,15,0.76)_100%)]" />
        <div className={cn("absolute inset-0 bg-gradient-to-br", accent)} />
        <div className="absolute inset-x-0 top-0 h-24 bg-[linear-gradient(180deg,rgba(8,11,15,0.34),rgba(8,11,15,0.12),transparent)]" />
        <div className="absolute inset-x-0 bottom-0 h-[54%] bg-[linear-gradient(180deg,transparent,rgba(8,11,15,0.14)_16%,rgba(8,11,15,0.44)_52%,rgba(8,11,15,0.8)_100%)]" />

        <div className="absolute inset-x-4 top-4 z-10 sm:inset-x-5 sm:top-5">
          <div className="flex items-center justify-between gap-3 rounded-full border border-white/16 bg-[rgba(12,16,21,0.34)] px-3.5 py-2 shadow-[0_10px_32px_rgba(0,0,0,0.16)] backdrop-blur-xl">
            <span className="truncate text-[10px] font-medium uppercase tracking-[0.28em] text-[#f5f2ec]/78">
              {meta.typeLabel}
            </span>
            <span className="shrink-0 rounded-full border border-white/12 bg-white/10 px-3 py-1 text-[10px] font-medium uppercase tracking-[0.24em] text-[#f7f4ef]/78">
              {meta.supportLabel}
            </span>
          </div>
        </div>

        <div className="absolute inset-x-4 bottom-4 z-10 sm:inset-x-5 sm:bottom-5">
          <div className="rounded-[26px] border border-white/14 bg-[linear-gradient(180deg,rgba(17,22,28,0.18),rgba(10,13,18,0.46))] p-4 shadow-[0_22px_58px_rgba(0,0,0,0.2)] backdrop-blur-xl sm:rounded-[28px] sm:p-5">
            <div className="flex items-start justify-between gap-4">
              <div className="min-w-0">
                <h3 className="text-safe font-display text-[clamp(2rem,5vw,2.65rem)] leading-[0.94] tracking-[-0.045em] text-[#fffdf9] [text-shadow:0_8px_24px_rgba(0,0,0,0.24)]">
                  {service.name}
                </h3>
                <p className="mt-3 max-w-[28rem] text-[14px] leading-[1.72] text-[#f6f2eb]/86 sm:text-[15px]">
                  {service.shortDescription}
                </p>
              </div>

              <span className="mt-1 flex h-11 w-11 shrink-0 items-center justify-center rounded-full border border-white/16 bg-white/14 text-[#fffdf9] shadow-[0_10px_28px_rgba(0,0,0,0.14)] backdrop-blur-xl transition duration-300 group-hover:-translate-y-1 group-hover:translate-x-1 group-hover:border-white/22 group-hover:bg-white/22">
                <ArrowUpRight className="h-4 w-4" />
              </span>
            </div>

            <div className="mt-5 flex items-center justify-between gap-4 border-t border-white/12 pt-3">
              <span className="text-[11px] uppercase tracking-[0.24em] text-[#f3eee6]/62">{meta.objectiveLabel}</span>
              <span className="text-sm font-medium text-[#fffdf9]/92 transition duration-300 group-hover:text-white">Explorar demo SEO</span>
            </div>
          </div>
        </div>
      </div>
    </motion.a>
  );
}
