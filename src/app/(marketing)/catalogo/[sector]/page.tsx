import { notFound } from "next/navigation";

import { CatalogModelCard } from "@/components/marketing/catalog-model-card";
import { CatalogSectorShowcase } from "@/components/marketing/catalog-sector-showcase";
import { CatalogSectorStory } from "@/components/marketing/catalog-sector-story";
import { ProposalCtaGroup } from "@/components/marketing/proposal-cta-group";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { SectionHeading } from "@/components/ui/section-heading";
import { getCatalogCategoryBySlug } from "@/lib/data/queries";
import { getRequestLocale } from "@/lib/i18n/request";
import { getCatalogSectorCommercialProfile } from "@/lib/marketing/catalog-acquisition";
import { buildNoIndexMetadata, buildPageMetadata, truncateDescription } from "@/lib/marketing/metadata";
import { hasMeaningfulPublicCount } from "@/lib/marketing/public-state";
import { buildCanonicalDemoPath } from "@/lib/seo/demo-routes";
import { cn } from "@/lib/utils";

type CatalogSectorPageModel = {
  id: string;
  slug: string;
  name: string;
  subtitle: string;
  visualStyle: string;
  thumbnailImage: string;
  features: string[];
  demoPage?: { slug: string } | null;
};

type CatalogSectorPageData = {
  slug: string;
  name: string;
  description: string;
  shortDescription?: string | null;
  coverImage: string;
  models: CatalogSectorPageModel[];
};

export async function generateMetadata({
  params
}: {
  params: Promise<{ sector: string }>;
}) {
  const { sector } = await params;
  const locale = await getRequestLocale();
  const category = await getCatalogCategoryBySlug(sector, locale);

  if (
    !category ||
    !("name" in category) ||
    typeof category.name !== "string" ||
    typeof category.description !== "string"
  ) {
    return buildNoIndexMetadata({
      title: locale === "en" ? "Sector unavailable" : "Sector no disponible",
      description:
        locale === "en"
          ? "This catalog category is unavailable or no longer part of the current public selection."
          : "La categoría del catálogo no está disponible o ya no forma parte de la selección pública actual.",
      path: `/catalogo/${sector}`,
      canonicalPath: false
    });
  }

  return buildPageMetadata({
    title:
      locale === "en"
        ? `Web design for ${category.name} | Examples and demos`
        : `Diseño web para ${category.name} | Ejemplos y demos`,
    description: truncateDescription(
      locale === "en"
        ? `${category.description} Explore premium website references and isolated demos to find a clearer commercial direction for ${category.name.toLowerCase()}.`
        : `${category.description} Explora referencias de diseño web premium y demos aisladas para encontrar una dirección comercial más clara para ${category.name.toLowerCase()}.`
    ),
    path: `/catalogo/${category.slug}`
  });
}

export default async function CatalogSectorPage({
  params
}: {
  params: Promise<{ sector: string }>;
}) {
  const { sector } = await params;
  const locale = await getRequestLocale();
  const rawCategory = await getCatalogCategoryBySlug(sector, locale);

  if (
    !rawCategory ||
    !("name" in rawCategory) ||
    typeof rawCategory.name !== "string" ||
    typeof rawCategory.description !== "string" ||
    typeof rawCategory.coverImage !== "string" ||
    !Array.isArray(rawCategory.models)
  ) {
    notFound();
  }

  const category = rawCategory as CatalogSectorPageData;
  const sectorProfile = getCatalogSectorCommercialProfile(category);
  const primaryDemo = category.models.find((model) => model.demoPage?.slug) ?? null;
  const hasModels = hasMeaningfulPublicCount(category.models.length);

  return (
    <>
      <CatalogSectorShowcase category={category} />
      <CatalogSectorStory category={category} />
      <section className="section-space pt-0">
        <div className="container-shell space-y-10" id="modelos">
          <SectionHeading
            eyebrow={locale === "en" ? "Models" : "Modelos"}
            title={
              hasModels
                ? locale === "en"
                  ? `Website models for ${category.name.toLowerCase()} with isolated demos and a more curated read.`
                  : `Modelos de web para ${category.name.toLowerCase()} con demos aisladas y una lectura más curada.`
                : locale === "en"
                  ? "This sector is still useful even if there is no open public model selection right now."
                  : "Este sector sigue siendo útil aunque ahora no tenga una selección pública de modelos abierta."
            }
            description={
              hasModels
                ? locale === "en"
                  ? "Each model is presented as a concrete commercial direction for the sector: visual style, conversion logic, visible features, and direct access to a demo or proposal when no public demo is open."
                  : "Cada modelo se presenta como una propuesta comercial concreta para el sector: estilo visual, logica de conversion, features y acceso directo a una demo o a una propuesta cuando no hay demo publica."
                : locale === "en"
                  ? "If the sector fits, the right route is still a proposal or a call. We avoid showing an empty grid just to fill the page."
                  : "Si el sector encaja, la salida correcta sigue siendo propuesta o llamada. Evitamos enseñarte un grid vacío solo para rellenar la página."
            }
          />
          {hasModels ? (
            <div className="grid gap-6 xl:grid-cols-12 xl:gap-7">
              {category.models.map((model, index) => (
                <CatalogModelCard
                  className={cn(
                    category.models.length === 1
                      ? "xl:col-span-12"
                      : index === 0
                        ? "xl:col-span-7"
                        : "xl:col-span-5"
                  )}
                  key={model.id}
                  model={model}
                  sectorSlug={category.slug}
                />
              ))}
            </div>
          ) : (
            <Card className="border-white/10 bg-[linear-gradient(180deg,rgba(10,22,36,0.92),rgba(8,18,30,0.84))]" variant="dark">
              <p className="subtle-kicker">{locale === "en" ? "Public selection" : "Selección pública"}</p>
              <h2 className="mt-4 max-w-[15ch] font-display text-[clamp(2.25rem,4vw,3.2rem)] leading-[0.94] tracking-[-0.05em] text-white">
                {locale === "en"
                  ? "We do not open an empty grid when there are still no public models that genuinely help you decide."
                  : "No abrimos un grid vacío cuando todavía no hay modelos públicos que ayuden de verdad a decidir."}
              </h2>
              <p className="mt-4 max-w-[46rem] text-sm leading-7 text-white/72">
                {locale === "en"
                  ? "If this sector already fits your business, tell us about the case and we will guide you through a proposal or call with a real commercial base."
                  : "Si este sector ya encaja con tu negocio, cuéntanos el caso y te orientamos por propuesta o llamada con una base real."}
              </p>
              <div className="mt-6 flex flex-wrap gap-3">
                <ProposalCtaGroup showWhatsApp={false} />
              </div>
            </Card>
          )}
          <Card className="border-white/10 bg-[linear-gradient(180deg,rgba(10,22,36,0.92),rgba(8,18,30,0.84))]" variant="dark">
            <div className="grid gap-6 xl:grid-cols-[1fr_auto] xl:items-end">
              <div>
                <p className="subtle-kicker">{locale === "en" ? "After exploring" : "Después de explorar"}</p>
                <h2 className="mt-4 max-w-[15ch] font-display text-[clamp(2.3rem,4vw,3.35rem)] leading-[0.94] tracking-[-0.05em] text-white">
                  {locale === "en"
                    ? "The catalog should move you toward the right next step, not leave you browsing in circles."
                    : "El catalogo tiene que acercarte al siguiente paso correcto, no dejarte navegando en bucle."}
                </h2>
                <p className="mt-4 max-w-[48rem] text-sm leading-7 text-white/72">
                  {locale === "en"
                    ? `Use the model or demo that feels closest to your case, then move to a proposal or call with clearer context.`
                    : sectorProfile.nextStep}
                </p>
                <div className="mt-5 text-sm leading-7 text-white/62">
                  {primaryDemo
                    ? locale === "en"
                      ? `If you already see a fit in the ${primaryDemo.name} demo, you can move to a proposal or request a call with a more concrete base.`
                      : `Si ya ves encaje en la demo de ${primaryDemo.name}, puedes pasar a propuesta o solicitar llamada con una base mas concreta.`
                    : locale === "en"
                      ? "If there is still no public demo for a model, the next step is to use the proposal route to adapt that direction to your real case."
                      : "Si aun no hay demo publica para un modelo, el siguiente paso es usar la propuesta para bajar ese enfoque a tu caso real."}
                </div>
              </div>
              <div className="flex flex-wrap gap-3">
                {primaryDemo?.demoPage?.slug ? (
                  <Button
                    href={buildCanonicalDemoPath(primaryDemo.demoPage.slug, {
                      categorySlug: category.slug,
                      sector: category.name
                    })}
                  >
                    {locale === "en" ? "Open main demo for this sector" : "Explorar demo principal del sector"}
                  </Button>
                ) : null}
                <ProposalCtaGroup
                  quoteLabel={locale === "en" ? "Request proposal" : "Pedir propuesta"}
                  quoteVariant={primaryDemo?.demoPage?.slug ? "secondary" : "primary"}
                  showWhatsApp={false}
                />
              </div>
            </div>
          </Card>
        </div>
      </section>
    </>
  );
}
