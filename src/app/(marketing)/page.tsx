import { ArrowUpRight } from "lucide-react";

import { CatalogCategoryCard } from "@/components/marketing/catalog-category-card";
import { CinematicHero } from "@/components/marketing/cinematic-hero";
import { FaqList } from "@/components/marketing/faq-list";
import { FinalCta } from "@/components/marketing/final-cta";
import { HomeCatalogShowcase } from "@/components/marketing/home-catalog-showcase";
import { ProcessWalkthrough } from "@/components/marketing/process-walkthrough";
import { ServicesImmersive } from "@/components/marketing/services-immersive";
import { TechnicalCredibility } from "@/components/marketing/technical-credibility";
import { Reveal } from "@/components/motion/reveal";
import { Stagger, StaggerItem } from "@/components/motion/stagger";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { SectionHeading } from "@/components/ui/section-heading";
import { getCatalogCategories, getFeaturedFaqs, getHomePageData, getServices } from "@/lib/data/queries";
import { cn } from "@/lib/utils";

const productHighlights = [
  {
    title: "Qué hacemos",
    body: "Diseñamos y desarrollamos páginas web profesionales para negocios que necesitan una imagen sólida, una web rápida y una estructura comercial clara."
  },
  {
    title: "Para quién",
    body: "Restaurantes, dentistas, electricistas, abogados, clínicas, interiorismo, negocios locales, marcas personales y servicios profesionales."
  },
  {
    title: "Qué entregamos",
    body: "Una web de alta calidad, visualmente potente, bien construida y acompañada por catálogo de demos para elegir estilo antes de contratar."
  }
];

const processSteps = [
  {
    phase: "Paso 01",
    title: "Briefing y reunión inicial",
    body: "Revisamos el negocio, el tipo de cliente, los objetivos y el tipo de web que necesitas antes de plantear una dirección.",
    support: "Ordenamos prioridades, resolvemos dudas y detectamos qué partes de la web tienen más peso comercial.",
    deliverable: "Una base clara para enfocar bien el proyecto desde el principio."
  },
  {
    phase: "Paso 02",
    title: "Propuesta de enfoque",
    body: "Definimos el tipo de solución, la dirección visual y la estructura general que mejor encaja con el negocio.",
    support: "Aquí se decide si conviene una web corporativa, una landing, una web por sector o una estructura más completa.",
    deliverable: "Un enfoque claro para avanzar sin improvisación."
  },
  {
    phase: "Paso 03",
    title: "Diseño y estructura",
    body: "Organizamos páginas, jerarquía, mensajes y llamadas a la acción para que la web se entienda rápido y proyecte profesionalidad.",
    support: "Se define la interfaz, el ritmo visual y la arquitectura de contenido que tendrá la web.",
    deliverable: "Una base visual y estructural lista para construir."
  },
  {
    phase: "Paso 04",
    title: "Desarrollo y contenido",
    body: "Construimos la web con una base técnica sólida, conectamos formularios o módulos útiles y dejamos el contenido bien integrado.",
    support: "Responsive, rendimiento, interacción y partes funcionales resueltas dentro del mismo sistema.",
    deliverable: "La web operativa y preparada para revisión."
  },
  {
    phase: "Paso 05",
    title: "Revisión final",
    body: "Revisamos detalles visuales, textos, responsive y funcionamiento general antes de publicar.",
    support: "Pulimos lo necesario para que la entrega salga limpia, ordenada y coherente.",
    deliverable: "Versión final validada y lista para salir."
  },
  {
    phase: "Paso 06",
    title: "Entrega y publicación",
    body: "Publicamos la web y la dejamos lista para trabajar en serio, ya sea captando contactos, mostrando catálogo o presentando la marca.",
    support: "La salida no es solo visual: dejamos una base clara para usar, mantener y ampliar.",
    deliverable: "Proyecto publicado y listo para funcionar."
  }
];

export default async function HomePage() {
  const [home, services, categories, faqs] = await Promise.all([
    getHomePageData(),
    getServices(),
    getCatalogCategories(),
    getFeaturedFaqs()
  ]);

  const featuredCategories = categories.slice(0, 4);

  return (
    <>
      <CinematicHero stats={home.stats} subtitle={home.subtitle} title={home.title} />

      <section className="section-space ambient-divider pt-6">
        <div className="container-shell grid gap-10 lg:grid-cols-[0.92fr_1.08fr]">
          <Reveal>
            <SectionHeading
              eyebrow="Propuesta"
              title="VELNORI-WEB hace páginas web profesionales para negocios que quieren verse bien y funcionar mejor."
              description="Diseño potente, desarrollo serio, tiempos claros y un catálogo visual por sectores para que puedas elegir mejor antes de contratar."
            />
          </Reveal>
          <Stagger className="grid gap-5 md:grid-cols-3" delay={0.08}>
            {productHighlights.map((item) => (
              <StaggerItem key={item.title}>
                <Card className="h-full">
                  <p className="section-kicker">VELNORI-WEB</p>
                  <h3 className="mt-5 font-display text-[2.2rem] leading-[0.96] tracking-[-0.04em]">{item.title}</h3>
                  <p className="mt-4 text-sm leading-7 text-black/62">{item.body}</p>
                </Card>
              </StaggerItem>
            ))}
          </Stagger>
        </div>
      </section>

      <section className="section-space pt-0">
        <div className="container-shell space-y-10">
          <HomeCatalogShowcase
            categoryCount={categories.length}
            modelCount={categories.reduce((acc, category) => acc + (category._count?.models ?? 0), 0)}
            sectors={categories.map((category) => category.name)}
          />

          <div className="grid gap-5 md:grid-cols-2 xl:grid-cols-12 xl:gap-6">
            {featuredCategories.map((category, index) => (
              <CatalogCategoryCard
                category={category}
                className={cn(
                  index === 0 ? "md:col-span-2 xl:col-span-7" : "xl:col-span-5",
                  index === 3 ? "xl:col-span-12" : ""
                )}
                key={category.id}
                variant={index === 0 ? "featured" : index === 3 ? "wide" : "standard"}
              />
            ))}
          </div>

          <Reveal className="flex flex-wrap gap-3" preset="card">
            <Button href="/catalogo">Explorar sectores</Button>
            <Button href="/quote" variant="secondary">
              Pedir presupuesto
            </Button>
          </Reveal>
        </div>
      </section>

      <ServicesImmersive services={services.slice(0, 5)} />
      <TechnicalCredibility />
      <ProcessWalkthrough steps={processSteps} />

      <section className="section-space ambient-divider">
        <div className="container-shell grid gap-8 lg:grid-cols-[0.95fr_1.05fr]">
          <Reveal className="space-y-6">
            <SectionHeading
              eyebrow="FAQ breve"
              title="Resuelve las dudas clave antes de elegir sector, modelo o pedir propuesta."
              description="Esta FAQ breve cubre lo importante: tipo de webs, sectores, tiempos, demos adaptables, funcionalidades y forma de contratación."
            />
            <div className="flex flex-wrap gap-3">
              <Button href="/book">Reservar llamada</Button>
              <Button href="/quote" variant="secondary">
                Pedir presupuesto
              </Button>
            </div>
            <div className="inline-flex items-center gap-2 text-sm text-black/54">
              <ArrowUpRight className="h-4 w-4" />
              Revisamos proyecto, sector y plazo para proponerte la mejor solución web.
            </div>
          </Reveal>
          <FaqList faqs={faqs} />
        </div>
      </section>

      <FinalCta />
    </>
  );
}
