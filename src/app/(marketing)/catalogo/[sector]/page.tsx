import { notFound } from "next/navigation";

import { CatalogModelCard } from "@/components/marketing/catalog-model-card";
import { CatalogSectorShowcase } from "@/components/marketing/catalog-sector-showcase";
import { CatalogSectorStory } from "@/components/marketing/catalog-sector-story";
import { FinalCta } from "@/components/marketing/final-cta";
import { SectionHeading } from "@/components/ui/section-heading";
import { getCatalogCategoryBySlug } from "@/lib/data/queries";
import { cn } from "@/lib/utils";

export default async function CatalogSectorPage({
  params
}: {
  params: Promise<{ sector: string }>;
}) {
  const { sector } = await params;
  const category = await getCatalogCategoryBySlug(sector);

  if (!category || !("name" in category)) {
    notFound();
  }

  return (
    <>
      <CatalogSectorShowcase category={category} />
      <CatalogSectorStory category={category} />
      <section className="section-space pt-0">
        <div className="container-shell space-y-10">
          <SectionHeading
            eyebrow="Modelos"
            title={`Modelos de web para ${category.name.toLowerCase()} con demos aisladas y una lectura más curada.`}
            description="Cada modelo se presenta como una propuesta comercial concreta para el sector: estilo visual, lógica de conversión, features y acceso directo a una demo sin distracciones."
          />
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
              />
            ))}
          </div>
        </div>
      </section>
      <FinalCta />
    </>
  );
}
