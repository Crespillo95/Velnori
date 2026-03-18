import { ArrowUpRight } from "lucide-react";

import { CinematicHero } from "@/components/marketing/cinematic-hero";
import { FaqList } from "@/components/marketing/faq-list";
import { FinalCta } from "@/components/marketing/final-cta";
import { HomeDemoShowcase } from "@/components/marketing/home-demo-showcase";
import { ProposalCtaGroup } from "@/components/marketing/proposal-cta-group";
import { ProcessWalkthrough } from "@/components/marketing/process-walkthrough";
import { TechnicalCredibility } from "@/components/marketing/technical-credibility";
import { Reveal } from "@/components/motion/reveal";
import { SectionHeading } from "@/components/ui/section-heading";
import {
  getCatalogCategories,
  getFeaturedFaqs,
  getHomeDemoShowcaseItems,
  getHomePageData
} from "@/lib/data/queries";
import { buildPageMetadata } from "@/lib/marketing/metadata";
import { buildPublicMetric, hasMeaningfulPublicCount, type PublicMetric } from "@/lib/marketing/public-state";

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
    body: "Definimos qué tipo de web conviene, qué páginas necesita y qué integraciones sí aportan valor al negocio.",
    support: "Primero se ordena la parte comercial y la estructura visible. Después se decide qué conexiones reales merece la pena añadir.",
    deliverable: "Un enfoque claro para avanzar sin inflar el alcance."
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
    body: "Construimos la web, conectamos formularios o módulos necesarios y dejamos una base técnica sólida para crecer.",
    support: "Responsive, rendimiento, estructura comercial y conexiones útiles resueltos dentro de una misma entrega.",
    deliverable: "La web preparada para revisión y salida real."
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
    body: "Publicamos la solución y dejamos una base preparada para seguir mejorando sin rehacerlo todo más adelante.",
    support: "La salida es profesional desde el primer día y suficientemente limpia para evolucionar por fases.",
    deliverable: "Proyecto activo y listo para funcionar."
  }
];

export const metadata = buildPageMetadata({
  title: "Diseño y desarrollo web premium para negocios",
  description:
    "Velnori-Web diseña webs premium para negocios reales, con catálogo por sector, demos aisladas y un siguiente paso claro para pedir propuesta.",
  path: "/"
});

export default async function HomePage() {
  const [home, categories, faqs, showcaseDemos] = await Promise.all([
    getHomePageData(),
    getCatalogCategories(),
    getFeaturedFaqs(),
    getHomeDemoShowcaseItems()
  ]);

  const visibleCategories = categories.filter((category) => hasMeaningfulPublicCount(category._count?.models ?? 0));
  const totalModels = visibleCategories.reduce((acc, category) => acc + (category._count?.models ?? 0), 0);
  const heroStats = [
    buildPublicMetric("Sectores en catálogo", visibleCategories.length),
    buildPublicMetric("Modelos visibles", totalModels)
  ].filter((metric): metric is PublicMetric => Boolean(metric));

  return (
    <>
      <CinematicHero stats={heroStats} subtitle={home.subtitle} title={home.title} />

      <HomeDemoShowcase items={showcaseDemos} />

      <TechnicalCredibility />
      <ProcessWalkthrough steps={processSteps} />

      <section className="section-space ambient-divider">
        <div className="container-shell grid gap-8 lg:grid-cols-[0.95fr_1.05fr]">
          <Reveal className="space-y-6">
            <SectionHeading
              eyebrow="FAQ breve"
              title="Aclara alcance, tiempos y cómo encaja la web en tu negocio."
              description="Esta FAQ breve cubre lo importante: tipo de proyecto, sectores, demos, funcionalidades y forma de contratación."
            />
            <div className="flex flex-wrap gap-3">
              <ProposalCtaGroup quoteVariant="secondary" showWhatsApp={false} />
            </div>
            <div className="inline-flex items-center gap-2 text-sm text-white/54">
              <ArrowUpRight className="h-4 w-4" />
              Revisamos proyecto, objetivo y plazo para proponerte una solución útil, no un paquete genérico.
            </div>
          </Reveal>
          <FaqList faqs={faqs} />
        </div>
      </section>

      <FinalCta />
    </>
  );
}
