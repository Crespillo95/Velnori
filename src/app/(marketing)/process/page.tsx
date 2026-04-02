import { PageHero } from "@/components/marketing/page-hero";
import { FinalCta } from "@/components/marketing/final-cta";
import { ProcessWalkthrough } from "@/components/marketing/process-walkthrough";
import { getCtaLabels } from "@/lib/marketing/cta";
import { getRequestLocale } from "@/lib/i18n/request";
import { buildPageMetadata } from "@/lib/marketing/metadata";

export async function generateMetadata() {
  return buildPageMetadata({
    title: {
      es: "Proceso de trabajo para crear tu web",
      en: "Working process for building your website"
    },
    description: {
      es: "Así trabaja Velnori-Web: briefing, enfoque, diseño, desarrollo y entrega dentro de un proceso claro para lanzar una web premium sin improvisar.",
      en: "This is how Velnori-Web works: briefing, direction, design, development, and delivery inside a clear process for launching a premium website without improvisation."
    },
    path: "/process"
  });
}

export default async function ProcessPage() {
  const locale = await getRequestLocale();
  const ctas = getCtaLabels(locale);
  const steps =
    locale === "en"
      ? [
          {
            phase: "Step 01",
            name: "Brief and initial meeting",
            body: "We understand the business, the service, the audience, and the website goal before defining a direction.",
            support: "We identify priorities, solve doubts, and align scope, tone, and digital positioning.",
            deliverable: "A clear starting point to frame the project properly."
          },
          {
            phase: "Step 02",
            name: "Direction proposal",
            body: "We define the website type, visual direction, and commercial journey that best fit the business.",
            support: "This is where we decide whether a landing page, corporate website, sector solution, or broader structure makes sense.",
            deliverable: "Project direction defined and ready to move into structure."
          },
          {
            phase: "Step 03",
            name: "Design and structure",
            body: "We organise content, hierarchy, pages, and calls to action while defining the website's visual language.",
            support: "Typography, composition, pacing, responsive behaviour, and commercial clarity are solved within the same phase.",
            deliverable: "A visual and structural base ready to build."
          },
          {
            phase: "Step 04",
            name: "Development and content",
            body: "We build the website, connect the required forms or modules, and integrate the content coherently.",
            support: "Responsive behaviour, performance, interaction, and useful logic are developed on a solid technical base.",
            deliverable: "A functional version ready for review."
          },
          {
            phase: "Step 05",
            name: "Final review",
            body: "We refine visual details, verify behaviour, review copy, and close adjustments before launch.",
            support: "The goal is to launch with a clean, stable website that works well across all sizes.",
            deliverable: "Validated final version."
          },
          {
            phase: "Step 06",
            name: "Delivery and launch",
            body: "We publish the website and leave it ready to capture leads, present the business, and support future improvements.",
            support: "The delivery includes a base ready to use, maintain, and expand if the project needs it.",
            deliverable: "Website published and operational."
          }
        ]
      : [
          {
            phase: "Paso 01",
            name: "Briefing y reunión inicial",
            body: "Entendemos el negocio, el servicio, la audiencia y el objetivo de la web antes de definir una dirección.",
            support: "Detectamos prioridades, resolvemos dudas y alineamos alcance, tono y tipo de presencia digital.",
            deliverable: "Punto de partida claro para enfocar bien el proyecto."
          },
          {
            phase: "Paso 02",
            name: "Propuesta de enfoque",
            body: "Planteamos el tipo de web, la dirección visual y el recorrido comercial que mejor encajan con el negocio.",
            support: "Aquí se aterriza si conviene una landing, una web corporativa, una solución por sector o una estructura más amplia.",
            deliverable: "Enfoque de proyecto definido y listo para pasar a estructura."
          },
          {
            phase: "Paso 03",
            name: "Diseño y estructura",
            body: "Organizamos contenido, jerarquía, páginas y llamadas a la acción mientras definimos el lenguaje visual de la web.",
            support: "Tipografía, composición, ritmo, responsive y claridad comercial resueltos dentro de la misma fase.",
            deliverable: "Base visual y estructural lista para construir."
          },
          {
            phase: "Paso 04",
            name: "Desarrollo y contenido",
            body: "Construimos la web, conectamos formularios o módulos necesarios y dejamos el contenido integrado con coherencia.",
            support: "Responsive, rendimiento, interacción y lógica útil desarrollados con una base técnica seria.",
            deliverable: "Versión funcional preparada para revisión."
          },
          {
            phase: "Paso 05",
            name: "Revisión final",
            body: "Pulimos detalles visuales, verificamos funcionamiento, repasamos textos y cerramos ajustes antes de publicar.",
            support: "La idea es llegar al lanzamiento con una web limpia, estable y bien resuelta en todos los tamaños.",
            deliverable: "Versión final validada."
          },
          {
            phase: "Paso 06",
            name: "Entrega y publicación",
            body: "Publicamos la web y la dejamos lista para captar contactos, enseñar el negocio y sostener futuras mejoras.",
            support: "La entrega incluye una base preparada para usar, mantener y seguir ampliando si el proyecto lo necesita.",
            deliverable: "Web publicada y operativa."
          }
        ];
  const copy =
    locale === "en"
      ? {
          description:
            "Briefing, direction, design, development, review, and delivery inside a clear, organised process that is easy to follow.",
          eyebrow: "Process",
          supportLabel: "How we work",
          supportPoints: [
            "Brief and direction before design starts",
            "Structure, responsive behaviour, and development aligned",
            "Final review and launch on a solid base"
          ],
          supportTitle:
            "An organised process for moving from idea to real website without improvisation.",
          title:
            "This is how Velnori-Web moves from an initial idea to a professional website ready to launch."
        }
      : {
          description:
            "Briefing, enfoque, diseño, desarrollo, revisión y entrega dentro de un proceso claro, ordenado y fácil de seguir.",
          eyebrow: "Proceso",
          supportLabel: "Cómo trabajamos",
          supportPoints: [
            "Briefing y enfoque antes de diseñar",
            "Estructura, responsive y desarrollo bien coordinados",
            "Revisión final y publicación con una base sólida"
          ],
          supportTitle:
            "Un proceso ordenado para pasar de la idea a una web real sin improvisar.",
          title:
            "Así trabaja Velnori-Web para pasar de una idea inicial a una web profesional lista para publicar."
        };
  return (
    <>
      <PageHero
        eyebrow={copy.eyebrow}
        title={copy.title}
        description={copy.description}
        primaryCta={{ href: "/quote", label: ctas.quote }}
        secondaryCta={{ href: "/contact", label: ctas.contact, variant: "secondary" }}
        supportLabel={copy.supportLabel}
        supportTitle={copy.supportTitle}
        supportPoints={copy.supportPoints}
      />
      <ProcessWalkthrough
        steps={steps.map((step) => ({
          title: step.name,
          body: step.body,
          phase: step.phase,
          support: step.support,
          deliverable: step.deliverable
        }))}
      />
      <FinalCta />
    </>
  );
}
