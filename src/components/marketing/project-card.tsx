"use client";

import Image from "next/image";
import { motion } from "framer-motion";

import { premiumEase, premiumViewport } from "@/components/motion/reveal";

export function ProjectCard({
  project
}: {
  project: {
    slug: string;
    title: string;
    clientName: string;
    excerpt: string;
    category: string;
    year: number;
    coverImage: string;
  };
}) {
  return (
    <motion.a
      className="group relative block overflow-hidden rounded-[28px] sm:rounded-[34px]"
      href={`/portfolio/${project.slug}`}
      initial={{ opacity: 0, y: 20, scale: 0.986, filter: "blur(8px)" }}
      transition={{ duration: 0.68, ease: premiumEase }}
      viewport={premiumViewport}
      whileHover={{ y: -5 }}
      whileInView={{ opacity: 1, y: 0, scale: 1, filter: "blur(0px)" }}
    >
      <div className="relative aspect-[5/4] overflow-hidden rounded-[28px] sm:rounded-[34px]">
        <Image
          alt={project.title}
          className="object-cover transition duration-700 ease-out group-hover:scale-[1.06]"
          fill
          sizes="(min-width: 1024px) 48vw, 100vw"
          src={project.coverImage}
        />
        <div className="absolute inset-0 bg-[linear-gradient(180deg,rgba(9,12,17,0.02),rgba(9,12,17,0.68))]" />
        <div className="absolute inset-x-0 bottom-0 p-4 sm:p-6">
          <div className="translate-y-0 rounded-[22px] border border-white/12 bg-black/24 p-4 backdrop-blur-xl transition duration-500 group-hover:-translate-y-1 sm:rounded-[26px] sm:p-5">
            <div className="flex flex-wrap items-center justify-between gap-3 text-[11px] uppercase tracking-[0.28em] text-white/55">
              <span>{project.category}</span>
              <span>{project.year}</span>
            </div>
            <h3 className="mt-4 text-safe font-display text-[clamp(2rem,6vw,2.45rem)] leading-[0.94] tracking-[-0.045em] text-white">
              {project.title}
            </h3>
            <p className="mt-2 text-sm text-white/55">{project.clientName}</p>
            <p className="mt-4 max-w-lg text-sm leading-7 text-white/72">{project.excerpt}</p>
          </div>
        </div>
      </div>
    </motion.a>
  );
}
