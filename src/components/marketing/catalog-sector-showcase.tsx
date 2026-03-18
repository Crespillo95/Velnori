import Image from "next/image";
import { Sparkles } from "lucide-react";

import { ProposalCtaGroup } from "@/components/marketing/proposal-cta-group";
import { Reveal, RevealCta, RevealMetric, RevealText } from "@/components/motion/reveal";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { getCatalogSectorCommercialProfile } from "@/lib/marketing/catalog-acquisition";
import { hasMeaningfulPublicCount } from "@/lib/marketing/public-state";
import { buildCanonicalDemoPath } from "@/lib/seo/demo-routes";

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

const glowMap: Record<string, string> = {
  restaurantes: "from-[#159db0]/28 via-transparent to-[#0d1f2a]/46",
  "clinicas-dentales": "from-[#7ab5c9]/26 via-transparent to-[#10212d]/42",
  electricistas: "from-[#5db7d4]/30 via-transparent to-[#131920]/48",
  "despachos-de-abogados": "from-[#6f95d4]/24 via-transparent to-[#101318]/54",
  barberias: "from-[#86c6d6]/24 via-transparent to-[#13202a]/42",
  "interiorismo-arquitectura": "from-[#4d7fb9]/24 via-transparent to-[#16222c]/44",
  "tiendas-online": "from-[#9da58f]/28 via-transparent to-[#1a1714]/44",
  "gimnasios-fitness": "from-[#57b6d7]/28 via-transparent to-[#131b24]/46",
  inmobiliarias: "from-[#5f83ae]/24 via-transparent to-[#131922]/44",
  "clinicas-veterinarias": "from-[#82b89f]/28 via-transparent to-[#111b1a]/44"
};

export function CatalogSectorShowcase({ category }: CatalogSectorShowcaseProps) {
  const primaryModel = category.models.find((model) => model.demoPage?.slug) ?? category.models[0] ?? null;
  const sectorProfile = getCatalogSectorCommercialProfile(category);
  const glow = glowMap[category.slug] ?? "from-[#8ca8c5]/22 via-transparent to-[#171b22]/42";
  const hasModels = hasMeaningfulPublicCount(category.models.length);
  const featureTags = Array.from(new Set(category.models.flatMap((model) => model.features))).slice(0, 6);

  return (
    <section className="section-space pb-6 pt-6 sm:pt-8">
      <div className="container-shell">
        <div className="dark-panel relative overflow-hidden px-6 py-8 sm:px-8 sm:py-10 lg:px-12 lg:py-14 xl:px-14 2xl:px-16 2xl:py-16">
          <div className={`absolute inset-0 bg-gradient-to-br ${glow}`} />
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
                Webs para {category.name.toLowerCase()} pensadas para captar mejor porque entienden el negocio.
              </RevealText>
              <Reveal as="p" className="max-w-2xl text-base leading-8 text-white/72 sm:text-lg" delay={0.08} preset="text">
                {sectorProfile.commercialAngle}
              </Reveal>

              <Reveal className="grid gap-3 sm:max-w-xl sm:grid-cols-2" delay={0.12} preset="card">
                <div className="rounded-[22px] border border-white/10 bg-white/7 px-4 py-4 text-sm leading-7 text-white/74 backdrop-blur-xl">
                  <p className="text-[11px] uppercase tracking-[0.28em] text-white/44">Por que este sector</p>
                  <p className="mt-3">{sectorProfile.whyServed}</p>
                </div>
                <div className="rounded-[22px] border border-white/10 bg-white/7 px-4 py-4 text-sm leading-7 text-white/74 backdrop-blur-xl">
                  <p className="text-[11px] uppercase tracking-[0.28em] text-white/44">Para quien encaja</p>
                  <p className="mt-3">{sectorProfile.fitBusiness}</p>
                </div>
              </Reveal>
              <Reveal className="rounded-[22px] border border-white/10 bg-white/7 px-4 py-4 text-sm leading-7 text-white/74 backdrop-blur-xl xl:max-w-[40rem]" delay={0.16} preset="card">
                <p className="text-[11px] uppercase tracking-[0.28em] text-white/44">Que aporta la web</p>
                <p className="mt-3">{sectorProfile.value}</p>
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
                        <Button
                          aria-label={`Explorar demo para ${category.name.toLowerCase()}: ${primaryModel.name}`}
                          href={buildCanonicalDemoPath(primaryModel.demoPage.slug, {
                            categorySlug: category.slug,
                            sector: category.name
                          })}
                          variant="inverted"
                        >
                          Explorar demo del sector
                        </Button>
                      ) : null}
                    </div>
                  </>
                ) : (
                  <div className="grid h-full gap-4 rounded-[24px] border border-white/10 bg-[linear-gradient(180deg,rgba(10,14,20,0.28),rgba(10,14,20,0.48))] p-6 text-white/76">
                    <div>
                      <p className="text-[11px] uppercase tracking-[0.28em] text-white/42">Selección pública</p>
                      <p className="mt-3 font-display text-[clamp(2rem,3vw,2.8rem)] leading-[0.94] tracking-[-0.05em] text-white">
                        Este sector sigue siendo válido aunque ahora no tenga modelos públicos abiertos.
                      </p>
                      <p className="mt-3 max-w-[30rem] text-sm leading-7 text-white/74">
                        Si tu negocio encaja aquí, el siguiente paso útil es pedir propuesta o llamada con el caso real en lugar de mostrar una rejilla vacía.
                      </p>
                    </div>
                    <div className="flex flex-wrap gap-3">
                      <ProposalCtaGroup quoteLabel="Pedir propuesta para este sector" showWhatsApp={false} />
                    </div>
                  </div>
                )}
              </Reveal>

              <Reveal className="rounded-[30px] border border-white/10 bg-[linear-gradient(180deg,rgba(13,20,28,0.82),rgba(9,14,19,0.76))] p-5 sm:p-6 xl:col-span-3 xl:row-span-1 2xl:p-7" delay={0.14} preset="card">
                <div className="flex items-center justify-between gap-3">
                  <p className="text-[11px] uppercase tracking-[0.28em] text-white/44">Pilares</p>
                  <Sparkles className="h-5 w-5 text-[#7bc9df]/80" />
                </div>
                <div className="mt-5 grid gap-3">
                  {sectorProfile.pillars.map((item, index) => (
                    <div className="rounded-[18px] border border-white/10 bg-white/6 px-4 py-3 text-sm text-white/78" key={item}>
                      <span className="mr-2 text-white/42">0{index + 1}</span>
                      {item}
                    </div>
                  ))}
                </div>
              </Reveal>

              <RevealMetric className="rounded-[26px] border border-white/10 bg-white/7 p-5 backdrop-blur-xl xl:col-span-2 2xl:p-6" delay={0.16}>
                <p className="text-[11px] uppercase tracking-[0.28em] text-white/44">{hasModels ? "Modelos" : "Siguiente paso"}</p>
                {hasModels ? (
                  <>
                    <p className="mt-3 font-display text-[3rem] leading-[0.92] tracking-[-0.05em] text-white">{category.models.length}</p>
                    <p className="mt-3 text-sm leading-7 text-white/72">Seleccion curada para entender mejor el encaje del sector.</p>
                  </>
                ) : (
                  <p className="mt-3 text-sm leading-7 text-white/72">
                    Sin una selección pública abierta, el camino correcto aquí es usar propuesta o llamada para bajar el caso real.
                  </p>
                )}
              </RevealMetric>

              <Reveal className="rounded-[26px] border border-white/10 bg-white/6 p-5 backdrop-blur-xl xl:col-span-6 2xl:p-6" delay={0.2} preset="card">
                {featureTags.length ? (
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
                ) : (
                  <div className="rounded-[18px] border border-white/10 bg-white/6 px-4 py-3 text-sm leading-7 text-white/70">
                    La lectura comercial del sector sigue clara aunque la selección pública no dependa ahora de tags, demos o recuentos visibles.
                  </div>
                )}
                <p className="mt-5 text-sm leading-7 text-white/72">{sectorProfile.nextStep}</p>
                <RevealCta className="mt-5 flex flex-wrap gap-3">
                  {primaryModel?.demoPage?.slug ? (
                    <Button
                      aria-label={`Explorar demo para ${category.name.toLowerCase()}: ${primaryModel.name}`}
                      href={buildCanonicalDemoPath(primaryModel.demoPage.slug, {
                        categorySlug: category.slug,
                        sector: category.name
                      })}
                    >
                      Explorar demo del sector
                    </Button>
                  ) : null}
                  <ProposalCtaGroup
                    quoteClassName="border-white/10 px-6 text-white/74 hover:bg-white/8 hover:text-white"
                    quoteLabel="Pedir propuesta para este sector"
                    quoteVariant="ghost"
                    showWhatsApp={false}
                  />
                </RevealCta>
              </Reveal>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
