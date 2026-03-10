"use client";

import { ArrowUpRight } from "lucide-react";

import { Reveal } from "@/components/motion/reveal";
import { ProjectCard } from "@/components/marketing/project-card";
import { Button } from "@/components/ui/button";

type Project = {
  id: string;
  slug: string;
  title: string;
  clientName: string;
  excerpt: string;
  category: string;
  year: number;
  coverImage: string;
};

export function PortfolioEditorial({ projects }: { projects: Project[] }) {
  const [lead, ...rest] = projects;

  if (!lead) {
    return null;
  }

  return (
    <section className="section-space ambient-divider">
      <div className="container-shell space-y-10">
        <Reveal className="eyebrow">Portfolio</Reveal>
        <div className="grid gap-8 lg:grid-cols-[1.08fr_0.92fr]">
          <Reveal className="space-y-6">
            <h2 className="section-title max-w-[10ch] text-balance text-safe">
              Casos mostrados como piezas editoriales vivas.
            </h2>
            <p className="body-large max-w-xl">
              El portfolio gana ritmo con un lead visual dominante y casos secundarios que funcionan como navegación curada de estudio creativo.
            </p>
            <Button href="/portfolio" variant="secondary">
              Explorar todos los casos
            </Button>
          </Reveal>
          <Reveal className="premium-panel overflow-hidden p-3" delay={0.1}>
            <div className="group relative aspect-[6/6.7] overflow-hidden rounded-[30px]">
              <img alt={lead.title} className="h-full w-full object-cover transition duration-700 group-hover:scale-[1.05]" src={lead.coverImage} />
              <div className="absolute inset-0 bg-[linear-gradient(180deg,rgba(9,9,11,0.04),rgba(9,9,11,0.7))]" />
              <div className="absolute inset-x-0 bottom-0 p-7">
                <div className="flex items-center justify-between text-[11px] uppercase tracking-[0.28em] text-white/45">
                  <span>{lead.category}</span>
                  <span>{lead.year}</span>
                </div>
                <div className="mt-5 flex items-end justify-between gap-6">
                  <div>
                    <h3 className="text-safe font-display text-[clamp(2.2rem,6vw,2.8rem)] leading-[0.94] tracking-[-0.05em] text-white">{lead.title}</h3>
                    <p className="mt-2 text-sm text-white/56">{lead.clientName}</p>
                    <p className="mt-4 max-w-lg text-sm leading-7 text-white/72">{lead.excerpt}</p>
                  </div>
                  <a
                    className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full border border-white/12 bg-white/10 text-white backdrop-blur-xl"
                    href={`/portfolio/${lead.slug}`}
                  >
                    <ArrowUpRight className="h-4 w-4" />
                  </a>
                </div>
              </div>
            </div>
          </Reveal>
        </div>
        <div className="grid gap-6 lg:grid-cols-2">
          {rest.slice(0, 2).map((project) => (
            <ProjectCard key={project.id} project={project} />
          ))}
        </div>
      </div>
    </section>
  );
}
