import { ArrowUpRight } from "lucide-react";

import { CatalogCategoryCard } from "@/components/marketing/catalog-category-card";
import { BusinessSystemsShowcase } from "@/components/marketing/business-systems-showcase";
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
    title: "Cara visible",
    body: "Web corporativa, comercial, catálogo digital o e-commerce con una dirección visual premium y una estructura clara para captar y vender."
  },
  {
    title: "Operativa",
    body: "Automatizaciones, agenda, formularios, facturación y flujos internos para que el negocio no dependa de tareas manuales."
  },
  {
    title: "Sistema",
    body: "Chat con IA, base de datos y aplicaciones a medida cuando el proyecto necesita más que una web bien diseñada."
  }
];

const processSteps = [
  {
    phase: "Paso 01",
    title: "Diagnóstico de negocio y operativa",
    body: "Revisamos cómo captas, atiendes, vendes y gestionas hoy para detectar qué parte del sistema hay que construir.",
    support: "Ordenamos objetivos, puntos de fricción y oportunidades antes de hablar solo de diseño o tecnología.",
    deliverable: "Un mapa claro de necesidades reales y prioridades."
  },
  {
    phase: "Paso 02",
    title: "Arquitectura de solución",
    body: "Definimos si el proyecto necesita solo una web, una capa comercial más automatización o un sistema digital más amplio.",
    support: "Aquí se decide la combinación adecuada entre web, IA, procesos, datos, integraciones y herramientas internas.",
    deliverable: "Un enfoque modular y claro para avanzar sin improvisación."
  },
  {
    phase: "Paso 03",
    title: "Diseño de experiencia y flujos",
    body: "Organizamos la parte visible y los recorridos operativos para que todo se entienda rápido y proyecte profesionalidad.",
    support: "Se define interfaz, mensajes, pasos de conversión y cómo se relacionan las piezas internas del sistema.",
    deliverable: "Una base visual y funcional lista para construir."
  },
  {
    phase: "Paso 04",
    title: "Desarrollo e integraciones",
    body: "Construimos la web, automatizaciones, base de datos, chat con IA o módulos que hagan falta dentro de una misma base técnica.",
    support: "Responsive, rendimiento, lógica, integraciones y operativa resueltos sin separar diseño y sistema.",
    deliverable: "La solución operativa y preparada para revisión."
  },
  {
    phase: "Paso 05",
    title: "Validación y ajuste",
    body: "Revisamos experiencia, textos, responsive y comportamiento de cada flujo antes de publicar o activar procesos internos.",
    support: "Pulimos lo necesario para que la entrega salga limpia, ordenada y coherente en la parte visual y operativa.",
    deliverable: "Versión final validada y lista para activarse."
  },
  {
    phase: "Paso 06",
    title: "Entrega y evolución",
    body: "Publicamos la solución y dejamos una base preparada para trabajar en serio, crecer por fases y seguir conectando piezas si hace falta.",
    support: "La salida no es solo visual: dejamos sistema, criterio y margen de evolución.",
    deliverable: "Proyecto activo y listo para funcionar como partner digital real."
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
              title="VELNORI-WEB diseña la parte visible del negocio y también el sistema digital que la sostiene."
              description="Desde una web comercial hasta una solución conectada con IA, automatización, datos y herramientas internas, siempre con una ejecución clara, elegante y pensada para negocio real."
            />
          </Reveal>
          <Stagger className="grid gap-5 md:grid-cols-3" delay={0.08}>
            {productHighlights.map((item) => (
              <StaggerItem key={item.title}>
                <Card className="h-full border-white/10 bg-[linear-gradient(180deg,rgba(11,23,37,0.94),rgba(8,18,30,0.84))]" variant="dark">
                  <p className="section-kicker text-white/44">VELNORI-WEB</p>
                  <h3 className="mt-5 font-display text-[2.2rem] leading-[0.96] tracking-[-0.04em] text-white">{item.title}</h3>
                  <p className="mt-4 text-sm leading-7 text-white/68">{item.body}</p>
                </Card>
              </StaggerItem>
            ))}
          </Stagger>
        </div>
      </section>

      <BusinessSystemsShowcase />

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
            <Button href="/catalogo">Explorar catálogo web</Button>
            <Button href="/quote" variant="secondary">
              Pedir solución personalizada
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
              title="Aclara alcance, tiempos y cómo encaja una solución digital más amplia en tu negocio."
              description="Esta FAQ breve cubre lo importante: tipo de proyecto, sectores, demos, funcionalidades, automatizaciones y forma de contratación."
            />
            <div className="flex flex-wrap gap-3">
              <Button href="/book">Reservar llamada</Button>
              <Button href="/quote" variant="secondary">
                Pedir solución personalizada
              </Button>
            </div>
            <div className="inline-flex items-center gap-2 text-sm text-white/54">
              <ArrowUpRight className="h-4 w-4" />
              Revisamos proyecto, operativa y plazo para proponerte una solución útil, no un paquete genérico.
            </div>
          </Reveal>
          <FaqList faqs={faqs} />
        </div>
      </section>

      <FinalCta />
    </>
  );
}
