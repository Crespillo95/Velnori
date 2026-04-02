import Image from "next/image";
import { Sparkles } from "lucide-react";

import { getRequestLocale } from "@/lib/i18n/request";
import { LocalizedLink } from "@/components/i18n/localized-link";
import { ProposalCtaGroup } from "@/components/marketing/proposal-cta-group";
import { Reveal, RevealCta, RevealMetric, RevealText } from "@/components/motion/reveal";
import { StructuredData } from "@/components/seo/structured-data";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { getCatalogSectorCommercialProfile } from "@/lib/marketing/catalog-acquisition";
import { hasMeaningfulPublicCount } from "@/lib/marketing/public-state";
import { buildCanonicalDemoPath } from "@/lib/seo/demo-routes";
import { buildBreadcrumbSchema, buildSchemaGraph } from "@/lib/seo/schema";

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

export async function CatalogSectorShowcase({ category }: CatalogSectorShowcaseProps) {
  const locale = await getRequestLocale();
  const primaryModel = category.models.find((model) => model.demoPage?.slug) ?? category.models[0] ?? null;
  const sectorProfile = getCatalogSectorCommercialProfile(category);
  const glow = glowMap[category.slug] ?? "from-[#8ca8c5]/22 via-transparent to-[#171b22]/42";
  const hasModels = hasMeaningfulPublicCount(category.models.length);
  const featureTags = Array.from(new Set(category.models.flatMap((model) => model.features))).slice(0, 6);
  const breadcrumbSchema = buildSchemaGraph(
    buildBreadcrumbSchema([
      { name: locale === "en" ? "Home" : "Inicio", path: "/" },
      { name: locale === "en" ? "Catalog" : "Catálogo", path: "/catalogo" },
      { name: category.name, path: `/catalogo/${category.slug}` }
    ])
  );
  const copy =
    locale === "en"
      ? {
          cta: "Request proposal for this sector",
          demoAriaLabel: (modelName: string) =>
            `Open demo for ${category.name.toLowerCase()}: ${modelName}`,
          fit: "Best fit",
          hero: `Websites for ${category.name.toLowerCase()} designed to convert better because they understand the business.`,
          howItHelps: "What the website adds",
          mainModel: "Primary model",
          models: hasModels ? "Models" : "Next step",
          nextStep:
            "The next useful move is to request a proposal or a call with the real case, instead of showing an empty grid.",
          nextStepBody:
            "The demo opens in this same tab so you can return to the catalog or move to a proposal without breaking the flow.",
          pillars: "Pillars",
          publicSelection: "Public selection",
          publicSelectionBody:
            "This sector is still valid even if it currently has no public models open.",
          publicSelectionSupport:
            "If your business fits here, the useful next step is a proposal or call with the real case instead of an empty grid.",
          sectorLabel: `Sector · ${category.name}`,
          valueBody:
            "A well-positioned website clarifies the offer, improves perceived trust, and gives the visitor a cleaner route into the next step.",
          why: "Why this sector"
        }
      : {
          cta: "Pedir propuesta para este sector",
          demoAriaLabel: (modelName: string) =>
            `Explorar demo para ${category.name.toLowerCase()}: ${modelName}`,
          fit: "Para quien encaja",
          hero: `Webs para ${category.name.toLowerCase()} pensadas para captar mejor porque entienden el negocio.`,
          howItHelps: "Que aporta la web",
          mainModel: "Modelo principal",
          models: hasModels ? "Modelos" : "Siguiente paso",
          nextStep:
            "La demo se abre en esta misma pestaña para poder volver al catálogo o pasar a propuesta sin cortar el flujo.",
          nextStepBody:
            "La lectura comercial del sector sigue clara aunque la selección pública no dependa ahora de tags, demos o recuentos visibles.",
          pillars: "Pilares",
          publicSelection: "Selección pública",
          publicSelectionBody:
            "Este sector sigue siendo válido aunque ahora no tenga modelos públicos abiertos.",
          publicSelectionSupport:
            "Si tu negocio encaja aquí, el siguiente paso útil es pedir propuesta o llamada con el caso real en lugar de mostrar una rejilla vacía.",
          sectorLabel: `Sector · ${category.name}`,
          valueBody: sectorProfile.value,
          why: "Por que este sector"
        };

  return (
    <section className="section-space pb-6 pt-6 sm:pt-8">
      <StructuredData data={breadcrumbSchema} />
      <div className="container-shell">
        <div className="dark-panel relative overflow-hidden px-6 py-8 sm:px-8 sm:py-10 lg:px-12 lg:py-14 xl:px-14 2xl:px-16 2xl:py-16">
          <div className={`absolute inset-0 bg-gradient-to-br ${glow}`} />
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_82%_22%,rgba(255,255,255,0.08),transparent_16%),linear-gradient(145deg,rgba(255,255,255,0.02),transparent_34%,rgba(140,168,197,0.08)_100%)]" />

          <div className="relative grid gap-8 xl:grid-cols-[minmax(0,0.9fr)_minmax(0,1.1fr)] xl:items-start xl:gap-10 2xl:gap-14">
            <div className="space-y-8 xl:max-w-[44rem]">
              <Reveal
                as="nav"
                aria-label={locale === "en" ? "Breadcrumb" : "Ruta de navegación"}
                className="flex flex-wrap items-center gap-2 text-[10px] uppercase tracking-[0.26em] text-white/42"
                preset="metric"
              >
                <LocalizedLink className="transition hover:text-white/80" href="/catalogo">
                  {locale === "en" ? "Catalog" : "Catálogo"}
                </LocalizedLink>
                <span>/</span>
                <span aria-current="page" className="text-white/72">
                  {category.name}
                </span>
              </Reveal>
              <Reveal preset="metric">
                <Badge className="border-white/10 bg-white/10 text-white/58">{copy.sectorLabel}</Badge>
              </Reveal>
              <RevealText
                as="h1"
                className="max-w-[10ch] text-safe font-display text-[clamp(3.2rem,7vw,6rem)] leading-[0.88] tracking-[-0.06em] text-white"
                delay={0.04}
              >
                {copy.hero}
              </RevealText>
              <Reveal as="p" className="max-w-2xl text-base leading-8 text-white/72 sm:text-lg" delay={0.08} preset="text">
                {locale === "en"
                  ? `This sector page is designed to compare commercial directions, filter the right fit faster, and move into a demo or proposal with better context.`
                  : sectorProfile.commercialAngle}
              </Reveal>

              <Reveal className="grid gap-3 sm:max-w-xl sm:grid-cols-2" delay={0.12} preset="card">
                <div className="rounded-[22px] border border-white/10 bg-white/7 px-4 py-4 text-sm leading-7 text-white/74 backdrop-blur-xl">
                  <p className="text-[11px] uppercase tracking-[0.28em] text-white/44">{copy.why}</p>
                  <p className="mt-3">
                    {locale === "en"
                      ? `Because ${category.name.toLowerCase()} businesses often need a more credible, clearer, and better structured web presence than the sector average.`
                      : sectorProfile.whyServed}
                  </p>
                </div>
                <div className="rounded-[22px] border border-white/10 bg-white/7 px-4 py-4 text-sm leading-7 text-white/74 backdrop-blur-xl">
                  <p className="text-[11px] uppercase tracking-[0.28em] text-white/44">{copy.fit}</p>
                  <p className="mt-3">
                    {locale === "en"
                      ? `For ${category.name.toLowerCase()} businesses that need a more serious presentation, clearer differentiation, and a stronger path to enquiry.`
                      : sectorProfile.fitBusiness}
                  </p>
                </div>
              </Reveal>
              <Reveal className="rounded-[22px] border border-white/10 bg-white/7 px-4 py-4 text-sm leading-7 text-white/74 backdrop-blur-xl xl:max-w-[40rem]" delay={0.16} preset="card">
                <p className="text-[11px] uppercase tracking-[0.28em] text-white/44">{copy.howItHelps}</p>
                <p className="mt-3">{copy.valueBody}</p>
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
                        <p className="text-[11px] uppercase tracking-[0.28em] text-white/42">{copy.mainModel}</p>
                        <p className="mt-3 font-display text-[clamp(2rem,3vw,2.8rem)] leading-[0.94] tracking-[-0.05em] text-white">
                          {primaryModel.name}
                        </p>
                        <p className="mt-3 max-w-[30rem] text-sm leading-7 text-white/74">
                          {locale === "en"
                            ? `A lead model for ${category.name.toLowerCase()} with a clearer commercial read and a stronger route into the next step.`
                            : primaryModel.subtitle}
                        </p>
                      </div>
                      {primaryModel.demoPage?.slug ? (
                        <Button
                          aria-label={copy.demoAriaLabel(primaryModel.name)}
                          href={buildCanonicalDemoPath(primaryModel.demoPage.slug, {
                            categorySlug: category.slug,
                            sector: category.name
                          })}
                          variant="inverted"
                        >
                          {locale === "en" ? `Open ${primaryModel.name} demo` : `Ver demo de ${primaryModel.name}`}
                        </Button>
                      ) : null}
                    </div>
                    <p className="text-sm leading-7 text-white/62">
                      {copy.nextStep}
                    </p>
                  </>
                ) : (
                  <div className="grid h-full gap-4 rounded-[24px] border border-white/10 bg-[linear-gradient(180deg,rgba(10,14,20,0.28),rgba(10,14,20,0.48))] p-6 text-white/76">
                    <div>
                      <p className="text-[11px] uppercase tracking-[0.28em] text-white/42">{copy.publicSelection}</p>
                      <p className="mt-3 font-display text-[clamp(2rem,3vw,2.8rem)] leading-[0.94] tracking-[-0.05em] text-white">
                        {copy.publicSelectionBody}
                      </p>
                      <p className="mt-3 max-w-[30rem] text-sm leading-7 text-white/74">
                        {copy.publicSelectionSupport}
                      </p>
                    </div>
                    <div className="flex flex-wrap gap-3">
                      <ProposalCtaGroup quoteLabel={copy.cta} showWhatsApp={false} />
                    </div>
                  </div>
                )}
              </Reveal>

              <Reveal className="rounded-[30px] border border-white/10 bg-[linear-gradient(180deg,rgba(13,20,28,0.82),rgba(9,14,19,0.76))] p-5 sm:p-6 xl:col-span-3 xl:row-span-1 2xl:p-7" delay={0.14} preset="card">
                <div className="flex items-center justify-between gap-3">
                  <p className="text-[11px] uppercase tracking-[0.28em] text-white/44">{copy.pillars}</p>
                  <Sparkles className="h-5 w-5 text-[#7bc9df]/80" />
                </div>
                <div className="mt-5 grid gap-3">
                  {(locale === "en"
                    ? ["Commercial clarity", "Sector fit", "Visible next step"]
                    : sectorProfile.pillars
                  ).map((item, index) => (
                    <div className="rounded-[18px] border border-white/10 bg-white/6 px-4 py-3 text-sm text-white/78" key={item}>
                      <span className="mr-2 text-white/42">0{index + 1}</span>
                      {item}
                    </div>
                  ))}
                </div>
              </Reveal>

              <RevealMetric className="rounded-[26px] border border-white/10 bg-white/7 p-5 backdrop-blur-xl xl:col-span-2 2xl:p-6" delay={0.16}>
                <p className="text-[11px] uppercase tracking-[0.28em] text-white/44">{copy.models}</p>
                {hasModels ? (
                  <>
                    <p className="mt-3 font-display text-[3rem] leading-[0.92] tracking-[-0.05em] text-white">{category.models.length}</p>
                    <p className="mt-3 text-sm leading-7 text-white/72">
                      {locale === "en" ? "A curated selection to understand the sector fit more clearly." : "Seleccion curada para entender mejor el encaje del sector."}
                    </p>
                  </>
                ) : (
                  <p className="mt-3 text-sm leading-7 text-white/72">
                    {locale === "en"
                      ? "Without an open public selection, the right path here is a proposal or a call to bring the real case down to earth."
                      : "Sin una selección pública abierta, el camino correcto aquí es usar propuesta o llamada para bajar el caso real."}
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
                    {copy.nextStepBody}
                  </div>
                )}
                <p className="mt-5 text-sm leading-7 text-white/72">
                  {locale === "en"
                    ? "Use the strongest visible reference, compare the direction, and move next to a proposal when the fit is already clear."
                    : sectorProfile.nextStep}
                </p>
                {primaryModel?.demoPage?.slug ? (
                  <p className="mt-3 text-sm leading-7 text-white/60">
                    {locale === "en"
                      ? "The demo keeps a clear route back to the main site, and the recommended next step remains a proposal for your case."
                      : "La demo mantiene una vuelta clara al sitio principal y el siguiente paso recomendado sigue siendo pedir propuesta para tu caso."}
                  </p>
                ) : null}
                <RevealCta className="mt-5 flex flex-wrap gap-3">
                  {primaryModel?.demoPage?.slug ? (
                    <Button
                      aria-label={copy.demoAriaLabel(primaryModel.name)}
                      href={buildCanonicalDemoPath(primaryModel.demoPage.slug, {
                        categorySlug: category.slug,
                        sector: category.name
                      })}
                    >
                      {locale === "en" ? `Open ${primaryModel.name} demo` : `Ver demo de ${primaryModel.name}`}
                    </Button>
                  ) : null}
                  <ProposalCtaGroup
                    quoteClassName="border-white/10 px-6 text-white/74 hover:bg-white/8 hover:text-white"
                    quoteLabel={copy.cta}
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
