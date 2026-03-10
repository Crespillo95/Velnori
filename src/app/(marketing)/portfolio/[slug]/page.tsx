import Image from "next/image";
import { notFound } from "next/navigation";

import { PageHero } from "@/components/marketing/page-hero";
import { Card } from "@/components/ui/card";
import { getProjectBySlug } from "@/lib/data/queries";

export default async function ProjectDetailPage({
  params
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const project = await getProjectBySlug(slug);

  if (!project) {
    notFound();
  }

  return (
    <>
      <PageHero
        eyebrow={`${project.category} · ${project.year}`}
        title={project.title}
        description={project.story}
      />
      <section className="section-space pt-0">
        <div className="container-shell space-y-8">
          <div className="grid gap-6 lg:grid-cols-[1.1fr_0.9fr]">
            <Card>
              <p className="text-xs uppercase tracking-[0.24em] text-black/45">Reto</p>
              <p className="mt-4 text-sm leading-7 text-black/70">{project.challenge}</p>
            </Card>
            <Card>
              <p className="text-xs uppercase tracking-[0.24em] text-black/45">Solucion</p>
              <p className="mt-4 text-sm leading-7 text-black/70">{project.solution}</p>
            </Card>
          </div>
          <div className="grid gap-6 lg:grid-cols-2">
            {project.gallery.map((image) => (
              <div className="relative aspect-[5/4] overflow-hidden rounded-[28px]" key={image}>
                <Image alt={project.title} className="object-cover" fill sizes="(min-width: 1024px) 48vw, 100vw" src={image} />
              </div>
            ))}
          </div>
          <Card>
            <p className="text-xs uppercase tracking-[0.24em] text-black/45">Resultados</p>
            <div className="mt-4 grid gap-3 sm:grid-cols-3">
              {project.results.map((item) => (
                <div className="rounded-[20px] border border-black/10 px-4 py-4 text-sm text-black/70" key={item}>
                  {item}
                </div>
              ))}
            </div>
          </Card>
        </div>
      </section>
    </>
  );
}
