import { ArrowUpRight } from "lucide-react";

import { CinematicHero } from "@/components/marketing/cinematic-hero";
import { FaqList } from "@/components/marketing/faq-list";
import { FinalCta } from "@/components/marketing/final-cta";
import { HomeDemoShowcase } from "@/components/marketing/home-demo-showcase";
import { OfferArchitectureSection } from "@/components/marketing/offer-architecture";
import { ProposalCtaGroup } from "@/components/marketing/proposal-cta-group";
import { ProcessWalkthrough } from "@/components/marketing/process-walkthrough";
import { TechnicalCredibility } from "@/components/marketing/technical-credibility";
import { StructuredData } from "@/components/seo/structured-data";
import { Reveal } from "@/components/motion/reveal";
import { SectionHeading } from "@/components/ui/section-heading";
import {
  getCatalogCategories,
  getFeaturedFaqs,
  getHomeDemoShowcaseItems,
  getHomePageData
} from "@/lib/data/queries";
import { getRequestLocale } from "@/lib/i18n/request";
import { buildPageMetadata } from "@/lib/marketing/metadata";
import { buildPublicMetric, hasMeaningfulPublicCount, type PublicMetric } from "@/lib/marketing/public-state";
import { buildSchemaGraph, buildServiceSchemas } from "@/lib/seo/schema";

export async function generateMetadata() {
  return buildPageMetadata({
    title: {
      es: "Diseño web premium, desarrollo a medida y automatización",
      en: "Premium web design, custom builds, and automation"
    },
    description: {
      es: "Diseño web premium, landing pages, webs corporativas y automatización para negocios que necesitan una presencia más seria y una operativa más clara.",
      en: "Premium web design, landing pages, business websites, and automation for companies that need a stronger presence and clearer operations."
    },
    path: "/"
  });
}

export default async function HomePage() {
  const locale = await getRequestLocale();
  const processSteps =
    locale === "en"
      ? [
          {
            phase: "Step 01",
            title: "Business and operations diagnosis",
            body: "We review how you attract, serve, sell, and manage work today to identify which part of the system needs to be built.",
            support: "We organise goals, friction points, and opportunities before talking only about design or technology.",
            deliverable: "A clear map of real needs and priorities."
          },
          {
            phase: "Step 02",
            title: "Solution architecture",
            body: "We define the right type of website, the pages it needs, and which integrations genuinely add value to the business.",
            support: "First we organise the commercial layer and the visible structure. Then we decide which real connections are worth adding.",
            deliverable: "A clear direction to move forward without inflating the scope."
          },
          {
            phase: "Step 03",
            title: "Experience and flow design",
            body: "We organise the visible layer and the operational journeys so everything is easy to understand and projects professionalism.",
            support: "We define interface, messaging, conversion steps, and how the internal parts of the system connect.",
            deliverable: "A visual and functional base ready to build."
          },
          {
            phase: "Step 04",
            title: "Development and integrations",
            body: "We build the website, connect the necessary forms or modules, and leave a solid technical base for growth.",
            support: "Responsive behaviour, performance, commercial structure, and useful connections are solved within one delivery.",
            deliverable: "The website ready for review and real launch."
          },
          {
            phase: "Step 05",
            title: "Validation and refinement",
            body: "We review the experience, copy, responsive behaviour, and each flow before publishing or activating internal processes.",
            support: "We refine what is needed so the final delivery is clean, organised, and coherent both visually and operationally.",
            deliverable: "A validated final version ready to go live."
          },
          {
            phase: "Step 06",
            title: "Launch and evolution",
            body: "We publish the solution and leave a base prepared to keep improving it without rebuilding everything later.",
            support: "The launch is professional from day one and clean enough to evolve in phases.",
            deliverable: "Project live and ready to work."
          }
        ]
      : [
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
  const copy =
    locale === "en"
      ? {
          faqBody:
            "This short FAQ covers the essentials: project type, sectors, demos, features, and how to move forward.",
          faqEyebrow: "Short FAQ",
          faqNote:
            "We review the project, goal, and timing so we can recommend a useful solution, not a generic package.",
          faqTitle: "Clarify scope, timing, and how the website fits your business."
        }
      : {
          faqBody:
            "Esta FAQ breve cubre lo importante: tipo de proyecto, sectores, demos, funcionalidades y forma de contratación.",
          faqEyebrow: "FAQ breve",
          faqNote:
            "Revisamos proyecto, objetivo y plazo para proponerte una solución útil, no un paquete genérico.",
          faqTitle: "Aclara alcance, tiempos y cómo encaja la web en tu negocio."
        };
  const [home, categories, faqs, showcaseDemos] = await Promise.all([
    getHomePageData(locale),
    getCatalogCategories(locale),
    getFeaturedFaqs(locale),
    getHomeDemoShowcaseItems(locale)
  ]);

  const visibleCategories = categories.filter((category) => hasMeaningfulPublicCount(category._count?.models ?? 0));
  const totalModels = visibleCategories.reduce((acc, category) => acc + (category._count?.models ?? 0), 0);
  const heroStats = [
    buildPublicMetric(locale === "en" ? "Catalog sectors" : "Sectores en catálogo", visibleCategories.length),
    buildPublicMetric(locale === "en" ? "Visible models" : "Modelos visibles", totalModels)
  ].filter((metric): metric is PublicMetric => Boolean(metric));
  const serviceSchema = buildSchemaGraph(
    ...buildServiceSchemas(
      locale === "en"
        ? [
            {
              name: "Premium web design and development",
              description:
                "Custom business websites with premium design, clear positioning, and a stronger path to qualified enquiries.",
              path: "/catalogo",
              serviceType: "Web design"
            },
            {
              name: "Landing pages and commercial websites",
              description:
                "Landing pages, business websites, and sector-specific solutions designed to align better with commercial intent and conversion.",
              path: "/contratar",
              serviceType: "Custom website development"
            },
            {
              name: "Automation and AI-assisted business flows",
              description:
                "Useful automations, AI-assisted flows, and operational connections added when they support sales, booking, or internal execution.",
              path: "/quote",
              serviceType: "Business automation"
            }
          ]
        : [
            {
              name: "Diseño y desarrollo web premium",
              description:
                "Webs para negocios con diseño premium, posicionamiento más claro y un camino mejor resuelto hacia consultas cualificadas.",
              path: "/catalogo",
              serviceType: "Diseño web"
            },
            {
              name: "Landing pages y webs comerciales",
              description:
                "Landing pages, webs corporativas y soluciones por sector pensadas para captar mejor y responder a búsquedas con intención comercial.",
              path: "/contratar",
              serviceType: "Desarrollo web a medida"
            },
            {
              name: "Automatización e IA aplicada al negocio",
              description:
                "Automatizaciones y flujos asistidos por IA añadidos cuando ayudan de verdad a captar, reservar o coordinar mejor la operativa.",
              path: "/quote",
              serviceType: "Automatización para empresas"
            }
          ]
    )
  );
  const offerArchitectureCopy =
    locale === "en"
      ? {
          description:
            "Choose between premium websites, websites with real operational connections, or broader custom systems without turning the homepage into a vague services list.",
          eyebrow: "Offer architecture",
          guideBody:
            "The right route depends on whether the business mainly needs a better public presence, a website connected to real operations, or a wider system with more logic, data, and automation.",
          guidePoints: [
            "Use the catalog when you want to compare premium website directions by sector or by visual and commercial fit.",
            "Use plans and pricing when you already know the project type and want a clearer commercial baseline before requesting a proposal.",
            "Use proposal when the case includes automation, AI-assisted flows, or a custom website build that needs diagnosis first."
          ],
          guideTitle: "A better website is not always the same kind of project.",
          title: "Commercial website and automation routes built for real business intent."
        }
      : {
          description:
            "Elige entre webs premium, webs con operativa conectada o sistemas a medida sin convertir la home en una lista vaga de servicios.",
          eyebrow: "Arquitectura de oferta",
          guideBody:
            "La vía correcta depende de si el negocio necesita sobre todo una mejor presencia pública, una web conectada con la operativa o un sistema más amplio con lógica, datos y automatización.",
          guidePoints: [
            "Usa el catálogo si quieres comparar ejemplos de diseño web premium por sector y por encaje visual y comercial.",
            "Usa contratación si ya sabes qué tipo de proyecto necesitas y quieres una base más clara de alcance y precio antes de pedir propuesta.",
            "Usa propuesta si el caso mezcla automatización, flujos con IA o desarrollo web a medida que requiere diagnóstico previo."
          ],
          guideTitle: "Una mejor web no siempre significa el mismo tipo de proyecto.",
          title: "Rutas para webs comerciales y automatización pensadas para intención real de negocio."
        };

  return (
    <>
      <StructuredData data={serviceSchema} />
      <CinematicHero stats={heroStats} subtitle={home.subtitle} title={home.title} />

      <OfferArchitectureSection
        description={offerArchitectureCopy.description}
        eyebrow={offerArchitectureCopy.eyebrow}
        guideBody={offerArchitectureCopy.guideBody}
        guidePoints={offerArchitectureCopy.guidePoints}
        guideTitle={offerArchitectureCopy.guideTitle}
        title={offerArchitectureCopy.title}
      />

      <HomeDemoShowcase items={showcaseDemos} />

      <TechnicalCredibility />
      <ProcessWalkthrough steps={processSteps} />

      <section className="section-space ambient-divider">
        <div className="container-shell grid gap-8 lg:grid-cols-[0.95fr_1.05fr]">
          <Reveal className="space-y-6">
            <SectionHeading
              eyebrow={copy.faqEyebrow}
              title={copy.faqTitle}
              description={copy.faqBody}
            />
            <div className="flex flex-wrap gap-3">
              <ProposalCtaGroup quoteVariant="secondary" showWhatsApp={false} />
            </div>
            <div className="inline-flex items-center gap-2 text-sm text-white/54">
              <ArrowUpRight className="h-4 w-4" />
              {copy.faqNote}
            </div>
          </Reveal>
          <FaqList faqs={faqs} />
        </div>
      </section>

      <FinalCta />
    </>
  );
}
