"use client";

import { ArrowUpRight } from "lucide-react";

import { Reveal, RevealCta, RevealText } from "@/components/motion/reveal";
import { Button } from "@/components/ui/button";

type CatalogSectorStoryProps = {
  category: {
    slug: string;
    name: string;
    description: string;
    models: Array<{
      id: string;
      name: string;
      visualStyle: string;
      features: string[];
      demoPage?: { slug: string } | null;
    }>;
  };
};

const sectorStoryMap: Record<
  string,
  {
    title: string;
    points: string[];
    closing: string;
  }
> = {
  restaurante: {
    title: "En hospitality, la web tiene que vender una experiencia antes de vender una mesa.",
    points: [
      "La imagen tiene que trasladar atmósfera y nivel de propuesta.",
      "La información operativa debe ser rápida: reservas, horarios, carta y ubicación.",
      "El recorrido visual tiene que sostener deseo y facilitar acción directa."
    ],
    closing: "Por eso los modelos del sector equilibran impacto sensorial, claridad de reservas y presentación editorial."
  },
  dentista: {
    title: "En clínica dental, la primera impresión tiene que reducir fricción y elevar confianza.",
    points: [
      "Tratamientos claros y jerarquizados para evitar confusión.",
      "Equipo y entorno con presencia humana, no look sanitario genérico.",
      "CTA de cita y contacto integrados con más calma y menos ruido visual."
    ],
    closing: "La estructura del sector está pensada para combinar limpieza clínica, autoridad y conversión local."
  },
  electricista: {
    title: "En servicios técnicos, la web tiene que convertir rápido sin parecer improvisada.",
    points: [
      "Cobertura, servicios y urgencias deben leerse en segundos.",
      "La confianza visual importa porque el sector suele competir con webs descuidadas.",
      "Los CTA tienen que estar cerca de la decisión, no escondidos al final."
    ],
    closing: "La selección del sector prioriza respuesta inmediata, claridad y sensación profesional."
  }
};

export function CatalogSectorStory({ category }: CatalogSectorStoryProps) {
  const story = sectorStoryMap[category.slug] ?? {
    title: `La web para ${category.name.toLowerCase()} tiene que resolver posicionamiento, claridad comercial y acción.`,
    points: [
      "El contenido debe ordenarse según la decisión real del cliente.",
      "La estructura visual tiene que reforzar la percepción del servicio.",
      "Las demos sirven para mostrar cómo cambia la lógica comercial según el sector."
    ],
    closing: "La selección del showroom está construida para vender mejor, no solo para verse correcta."
  };

  const demoCount = category.models.filter((model) => model.demoPage?.slug).length;

  return (
    <section className="section-space pt-0">
      <div className="container-shell">
        <div className="grid gap-6 xl:grid-cols-12 xl:gap-8 2xl:gap-10">
          <div className="space-y-5 xl:col-span-6">
            <Reveal className="text-[11px] uppercase tracking-[0.28em] text-black/42" preset="metric">
              Sector logic
            </Reveal>
            <RevealText as="h2" className="section-title max-w-[15ch] text-balance text-safe xl:max-w-[13ch]" delay={0.04}>
              {story.title}
            </RevealText>
            <Reveal as="p" className="body-large max-w-[56rem] xl:max-w-[44rem]" delay={0.08} preset="text">
              {story.closing}
            </Reveal>
          </div>

          <div className="grid gap-5 xl:col-span-6 xl:grid-cols-[1fr_1fr]">
            <Reveal className="tone-editorial-panel premium-panel p-5 sm:p-6" delay={0.12} preset="card">
              <div className="grid gap-3">
                {story.points.map((point, index) => (
                  <div className="rounded-[18px] border border-black/8 bg-white/60 px-4 py-3 text-sm leading-7 text-black/64" key={point}>
                    <span className="mr-2 text-black/34">0{index + 1}</span>
                    {point}
                  </div>
                ))}
              </div>
            </Reveal>

            <Reveal className="premium-panel border border-black/8 bg-white/72 p-5 sm:p-6" delay={0.16} preset="card">
              <p className="text-[11px] uppercase tracking-[0.28em] text-black/42">Transición a demo</p>
              <p className="mt-4 font-display text-[clamp(2rem,3vw,2.8rem)] leading-[0.94] tracking-[-0.05em] text-ink">
                {demoCount} demo{demoCount === 1 ? "" : "s"} listas para abrir sin distracciones.
              </p>
              <p className="mt-4 text-sm leading-7 text-black/64">
                Cada modelo baja de abstracción y muestra una propuesta real para el nicho, con CTA directo a la demo y a presupuesto.
              </p>
              <RevealCta className="mt-6 flex flex-wrap gap-3">
                <Button href="/quote">Solicitar presupuesto</Button>
                <Button href="/book" variant="ghost">
                  Reservar reunion
                </Button>
              </RevealCta>
              <div className="mt-5 inline-flex items-center gap-2 text-sm text-black/54">
                <ArrowUpRight className="h-4 w-4" />
                Showroom sectorial pensado para proyectos de ticket medio/alto
              </div>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
}
