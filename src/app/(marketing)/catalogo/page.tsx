import { notFound } from "next/navigation";

import { CatalogCategoryGrid } from "@/components/marketing/catalog-category-grid";
import { CatalogSectionIntro } from "@/components/marketing/catalog-section-intro";
import { CatalogShowroomHero } from "@/components/marketing/catalog-showroom-hero";
import { FinalCta } from "@/components/marketing/final-cta";
import { getCatalogCategories } from "@/lib/data/queries";

export default async function CatalogoPage() {
  const categories = await getCatalogCategories();

  if (!categories) {
    notFound();
  }

  const totalModels = categories.reduce((acc, category) => acc + (category._count?.models ?? 0), 0);

  return (
    <>
      <CatalogShowroomHero categoryCount={categories.length} modelCount={totalModels} />
      <section className="section-space pt-0">
        <div className="container-shell space-y-10" id="sectores">
          <CatalogSectionIntro categoryCount={categories.length} modelCount={totalModels} />
          <CatalogCategoryGrid categories={categories} />
        </div>
      </section>
      <FinalCta />
    </>
  );
}
