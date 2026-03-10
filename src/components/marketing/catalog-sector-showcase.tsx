"use client";

import Image from "next/image";
import { Sparkles } from "lucide-react";

import { Reveal, RevealCta, RevealMetric, RevealText } from "@/components/motion/reveal";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";

type CatalogSectorShowcaseProps = {
  category: {
    slug: string;
    name: string;
    description: string;
    shortDescription?: string | null;
    coverImage: string;
    models: Array<{
      id: string;
      name: string;
      subtitle: string;
      visualStyle: string;
      thumbnailImage: string;
      features: string[];
      demoPage?: { slug: string } | null;
    }>;
  };
};

const sectorMap: Record<
  string,
  {
    eyebrow: string;
    commercialAngle: string;
    narrative: string;
    pillars: string[];
    proof: string;
    glow: string;
  }
> = {
  restaurante: {
    eyebrow: "Hospitality editorial",
    commercialAngle: "Ambiente, reservas directas y una carta que eleva la percepción antes de la visita.",
    narrative: "El showroom del sector tiene que vender experiencia, no solo enseñar platos o una dirección.",
    pillars: ["Ambiente visual", "Reservas directas", "Carta premium"],
    proof: "Pensado para hospitality con ticket medio/alto y necesidad de marca.",
    glow: "from-[#159db0]/28 via-transparent to-[#0d1f2a]/46"
  },
  dentista: {
    eyebrow: "Clinical trust",
    commercialAngle: "Confianza inmediata, tratamientos claros y una primera cita que reduzca fricción.",
    narrative: "La página tiene que ordenar información clínica sin parecer una web sanitaria genérica.",
    pillars: ["Tratamientos claros", "Equipo visible", "Primera visita"],
    proof: "Estructurado para clínicas que compiten por credibilidad y captación local.",
    glow: "from-[#7ab5c9]/26 via-transparent to-[#10212d]/42"
  },
  electricista: {
    eyebrow: "Local conversion",
    commercialAngle: "Urgencias, cobertura y CTA rápidos para convertir sin ruido ni vueltas innecesarias.",
    narrative: "La arquitectura tiene que priorizar acción rápida, pero con una ejecución más seria que la media del sector.",
    pillars: ["Urgencias", "Cobertura local", "Respuesta rápida"],
    proof: "Orientado a servicios técnicos donde manda la conversión inmediata.",
    glow: "from-[#5db7d4]/30 via-transparent to-[#131920]/48"
  },
  abogado: {
    eyebrow: "Professional authority",
    commercialAngle: "Áreas de práctica, reputación y una consulta inicial con peso institucional.",
    narrative: "La sobriedad visual no puede convertirse en una web fría o anticuada; tiene que proyectar solvencia.",
    pillars: ["Especialidades", "Reputación", "Consulta premium"],
    proof: "Diseñado para despachos que necesitan autoridad sin look corporativo viejo.",
    glow: "from-[#6f95d4]/24 via-transparent to-[#101318]/54"
  },
  peluqueria: {
    eyebrow: "Hair / grooming booking",
    commercialAngle: "Imagen más cuidada, servicios más claros y una reserva de cita integrada para salones premium y barberías con posicionamiento más alto.",
    narrative: "El showroom del sector tiene que vender resultado visual, experiencia de salón o grooming y acción directa sin parecer una ficha básica.",
    pillars: ["Resultado visible", "Servicios claros", "Reserva directa"],
    proof: "Pensado para negocios de cabello, color o grooming que compiten por imagen, repetición y mayor valor percibido.",
    glow: "from-[#86c6d6]/24 via-transparent to-[#13202a]/42"
  },
  interiorismo: {
    eyebrow: "Editorial portfolio",
    commercialAngle: "Portfolio protagonista, proceso curado y percepción premium para estudios visuales.",
    narrative: "Aquí la web tiene que vender criterio, gusto y nivel de proyecto desde la primera pantalla.",
    pillars: ["Portfolio", "Proceso", "Briefing cualificado"],
    proof: "Pensado para estudios donde imagen y posicionamiento son inseparables.",
    glow: "from-[#4d7fb9]/24 via-transparent to-[#16222c]/44"
  },
  "producto-ecommerce": {
    eyebrow: "Product commerce",
    commercialAngle: "Storytelling de producto, variantes claras y CTA de compra visibles sin caer en plantilla de tienda genérica.",
    narrative: "El showroom del sector tiene que presentar un producto como marca, con hero fuerte, comparación simple y recorrido directo a compra.",
    pillars: ["Producto protagonista", "Variantes", "Compra preparada"],
    proof: "Pensado para marcas DTC y e-commerce visual que compiten por percepción, deseo y claridad de conversión.",
    glow: "from-[#3de2ff]/30 via-transparent to-[#151124]/48"
  }
};

export function CatalogSectorShowcase({ category }: CatalogSectorShowcaseProps) {
  const primaryModel = category.models[0] ?? null;
  const sectorTone = sectorMap[category.slug] ?? {
    eyebrow: "Sector showcase",
    commercialAngle: category.shortDescription ?? category.description,
    narrative: "La selección del sector se presenta como un showroom comercial con modelos listos para explorar.",
    pillars: ["Storytelling", "Conversión", "Diferenciación"],
    proof: "Arquitectura pensada para combinar posicionamiento y captación.",
    glow: "from-[#8ca8c5]/22 via-transparent to-[#171b22]/42"
  };

  const featureTags = Array.from(new Set(category.models.flatMap((model) => model.features))).slice(0, 6);

  return (
    <section className="section-space pb-6 pt-6 sm:pt-8">
      <div className="container-shell">
        <div className="dark-panel relative overflow-hidden px-6 py-8 sm:px-8 sm:py-10 lg:px-12 lg:py-14 xl:px-14 2xl:px-16 2xl:py-16">
          <div className={`absolute inset-0 bg-gradient-to-br ${sectorTone.glow}`} />
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_82%_22%,rgba(255,255,255,0.08),transparent_16%),linear-gradient(145deg,rgba(255,255,255,0.02),transparent_34%,rgba(140,168,197,0.08)_100%)]" />

          <div className="relative grid gap-8 xl:grid-cols-[minmax(0,0.9fr)_minmax(0,1.1fr)] xl:items-start xl:gap-10 2xl:gap-14">
            <div className="space-y-8 xl:max-w-[44rem]">
              <Reveal preset="metric">
                <Badge className="border-white/10 bg-white/10 text-white/58">{`Sector · ${category.name}`}</Badge>
              </Reveal>
              <RevealText
                as="h1"
                className="max-w-[10ch] text-safe font-display text-[clamp(3.2rem,7vw,6rem)] leading-[0.88] tracking-[-0.06em] text-white"
                delay={0.04}
              >
                Webs para {category.name.toLowerCase()} que convierten mejor porque entienden la lógica del sector.
              </RevealText>
              <Reveal as="p" className="max-w-2xl text-base leading-8 text-white/72 sm:text-lg" delay={0.08} preset="text">
                {sectorTone.commercialAngle}
              </Reveal>

              <Reveal className="grid gap-3 sm:max-w-xl sm:grid-cols-2" delay={0.12} preset="card">
                <div className="rounded-[22px] border border-white/10 bg-white/7 px-4 py-4 text-sm leading-7 text-white/74 backdrop-blur-xl">
                  <p className="text-[11px] uppercase tracking-[0.28em] text-white/44">{sectorTone.eyebrow}</p>
                  <p className="mt-3">{sectorTone.narrative}</p>
                </div>
                <div className="rounded-[22px] border border-white/10 bg-white/7 px-4 py-4 text-sm leading-7 text-white/74 backdrop-blur-xl">
                  <p className="text-[11px] uppercase tracking-[0.28em] text-white/44">Por qué funciona</p>
                  <p className="mt-3">{sectorTone.proof}</p>
                </div>
              </Reveal>
            </div>

            <div className="grid gap-5 xl:grid-cols-8 xl:grid-rows-[minmax(16rem,auto)_minmax(11rem,auto)] 2xl:gap-6">
              <Reveal className="relative overflow-hidden rounded-[32px] border border-white/12 bg-white/7 p-4 backdrop-blur-xl sm:p-5 xl:col-span-5 xl:row-span-1 2xl:p-6" delay={0.1} preset="card">
                {primaryModel ? (
                  <>
                    <div className="relative aspect-[16/11.2] overflow-hidden rounded-[24px]">
                      <Image
                        alt={primaryModel.name}
                        className="object-cover"
                        fill
                        sizes="(min-width: 1280px) 34vw, 100vw"
                        src={primaryModel.thumbnailImage}
                      />
                      <div className="absolute inset-0 bg-[linear-gradient(180deg,rgba(8,11,15,0.08),rgba(8,11,15,0.6))]" />
                    </div>
                    <div className="mt-4 grid gap-4 sm:grid-cols-[1fr_auto] sm:items-end">
                      <div>
                        <p className="text-[11px] uppercase tracking-[0.28em] text-white/42">Modelo principal</p>
                        <p className="mt-3 font-display text-[clamp(2rem,3vw,2.8rem)] leading-[0.94] tracking-[-0.05em] text-white">
                          {primaryModel.name}
                        </p>
                        <p className="mt-3 max-w-[30rem] text-sm leading-7 text-white/74">{primaryModel.subtitle}</p>
                      </div>
                      {primaryModel.demoPage?.slug ? (
                        <Button href={`/demo/${primaryModel.demoPage.slug}`} variant="inverted">
                          Ver demo principal
                        </Button>
                      ) : null}
                    </div>
                  </>
                ) : null}
              </Reveal>

              <Reveal className="rounded-[30px] border border-white/10 bg-[linear-gradient(180deg,rgba(13,20,28,0.82),rgba(9,14,19,0.76))] p-5 sm:p-6 xl:col-span-3 xl:row-span-1 2xl:p-7" delay={0.14} preset="card">
                <div className="flex items-center justify-between gap-3">
                  <p className="text-[11px] uppercase tracking-[0.28em] text-white/44">Pilares</p>
                  <Sparkles className="h-5 w-5 text-[#7bc9df]/80" />
                </div>
                <div className="mt-5 grid gap-3">
                  {sectorTone.pillars.map((item, index) => (
                    <div className="rounded-[18px] border border-white/10 bg-white/6 px-4 py-3 text-sm text-white/78" key={item}>
                      <span className="mr-2 text-white/42">0{index + 1}</span>
                      {item}
                    </div>
                  ))}
                </div>
              </Reveal>

              <RevealMetric className="rounded-[26px] border border-white/10 bg-white/7 p-5 backdrop-blur-xl xl:col-span-2 2xl:p-6" delay={0.16}>
                <p className="text-[11px] uppercase tracking-[0.28em] text-white/44">Modelos</p>
                <p className="mt-3 font-display text-[3rem] leading-[0.92] tracking-[-0.05em] text-white">{category.models.length}</p>
                <p className="mt-3 text-sm leading-7 text-white/72">Selección curada dentro del nicho.</p>
              </RevealMetric>

              <Reveal className="rounded-[26px] border border-white/10 bg-white/6 p-5 backdrop-blur-xl xl:col-span-6 2xl:p-6" delay={0.2} preset="card">
                <div className="flex flex-wrap gap-2">
                  {featureTags.map((tag) => (
                    <span
                      className="rounded-full border border-white/12 bg-white/7 px-3 py-1.5 text-[11px] uppercase tracking-[0.24em] text-white/68"
                      key={tag}
                    >
                      {tag}
                    </span>
                  ))}
                </div>
                <RevealCta className="mt-5 flex flex-wrap gap-3">
                  {primaryModel?.demoPage?.slug ? (
                    <Button href={`/demo/${primaryModel.demoPage.slug}`}>Abrir demo</Button>
                  ) : null}
                  <Button href="/quote" variant="ghost">
                    Solicitar propuesta
                  </Button>
                </RevealCta>
              </Reveal>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
