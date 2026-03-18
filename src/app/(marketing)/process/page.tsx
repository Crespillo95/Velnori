import { PageHero } from "@/components/marketing/page-hero";
import { FinalCta } from "@/components/marketing/final-cta";
import { ProcessWalkthrough } from "@/components/marketing/process-walkthrough";
import { ctaLabels } from "@/lib/marketing/cta";
import { buildPageMetadata } from "@/lib/marketing/metadata";

const steps = [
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

export const metadata = buildPageMetadata({
  title: "Proceso de trabajo para crear tu web",
  description:
    "Así trabaja Velnori-Web: briefing, enfoque, diseño, desarrollo y entrega dentro de un proceso claro para lanzar una web premium sin improvisar.",
  path: "/process"
});

export default function ProcessPage() {
  return (
    <>
      <PageHero
        eyebrow="Proceso"
        title="Así trabaja Velnori-Web para pasar de una idea inicial a una web profesional lista para publicar."
        description="Briefing, enfoque, diseño, desarrollo, revisión y entrega dentro de un proceso claro, ordenado y fácil de seguir."
        primaryCta={{ href: "/quote", label: ctaLabels.quote }}
        secondaryCta={{ href: "/contact", label: "Abrir contacto", variant: "secondary" }}
        supportLabel="Cómo trabajamos"
        supportTitle="Un proceso ordenado para pasar de la idea a una web real sin improvisar."
        supportPoints={[
          "Briefing y enfoque antes de diseñar",
          "Estructura, responsive y desarrollo bien coordinados",
          "Revisión final y publicación con una base sólida"
        ]}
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
