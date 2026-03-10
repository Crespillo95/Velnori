import { PageHero } from "@/components/marketing/page-hero";
import { FinalCta } from "@/components/marketing/final-cta";
import { ProjectCard } from "@/components/marketing/project-card";
import { getProjects } from "@/lib/data/queries";

export default async function PortfolioPage() {
  const projects = await getProjects();

  return (
    <>
      <PageHero
        eyebrow="Portfolio"
        title="Casos seleccionados donde la ejecución web sostiene la percepción de marca."
        description="El portfolio no es un contenedor de capturas. Es una prueba de criterio, estructura y resultados."
      />
      <section className="section-space pt-0">
        <div className="container-shell grid gap-6 lg:grid-cols-2">
          {projects.map((project) => (
            <ProjectCard key={project.id} project={project} />
          ))}
        </div>
      </section>
      <FinalCta />
    </>
  );
}
