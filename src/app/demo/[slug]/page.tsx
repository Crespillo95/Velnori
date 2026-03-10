import { notFound } from "next/navigation";

import { BarberDemoPage } from "@/components/demo/barber-demo/barber-demo-page";
import { BurgerDemoPage } from "@/components/demo/burger-demo/burger-demo-page";
import { DentalDemoPage } from "@/components/demo/dental-demo/dental-demo-page";
import { GymFitnessDemoPage } from "@/components/demo/gym-fitness-demo/gym-fitness-demo-page";
import { LawyerDemoPage } from "@/components/demo/lawyer-demo/lawyer-demo-page";
import { ProductSalesDemoPage } from "@/components/demo/product-sales-demo/product-sales-demo-page";
import { SushiBuffetDemoPage } from "@/components/demo/sushi-buffet-demo/sushi-buffet-demo-page";
import { TravelPhotoDemoPage } from "@/components/demo/travel-photo-demo/travel-photo-demo-page";
import { DemoPageView } from "@/components/marketing/demo-page-view";
import { getDemoPageBySlug } from "@/lib/data/queries";
import { getBarberShopDemo } from "@/lib/demo/barber-demo";
import { getCatalogSpecialDemoBySlug } from "@/lib/demo/catalog-special-demos";

export default async function DemoSlugPage({
  params,
  searchParams
}: {
  params: Promise<{ slug: string }>;
  searchParams?: Promise<{ theme?: string | string[] }>;
}) {
  const { slug } = await params;
  const resolvedSearchParams = searchParams ? await searchParams : undefined;
  const theme = Array.isArray(resolvedSearchParams?.theme) ? resolvedSearchParams?.theme[0] : resolvedSearchParams?.theme;
  const customDemo = getCatalogSpecialDemoBySlug(slug);

  if (customDemo?.kind === "barber-shop") {
    return <BarberDemoPage demo={getBarberShopDemo(theme)} />;
  }

  if (customDemo?.kind === "burger-restaurant") {
    return <BurgerDemoPage demo={customDemo} />;
  }

  if (customDemo?.kind === "dental-clinic-premium") {
    return <DentalDemoPage demo={customDemo} />;
  }

  if (customDemo?.kind === "gym-fitness") {
    return <GymFitnessDemoPage demo={customDemo} />;
  }

  if (customDemo?.kind === "premium-lawyer") {
    return <LawyerDemoPage demo={customDemo} />;
  }

  if (customDemo?.kind === "sushi-buffet") {
    return <SushiBuffetDemoPage demo={customDemo} />;
  }

  if (customDemo?.kind === "product-sales") {
    return <ProductSalesDemoPage demo={customDemo} />;
  }

  if (customDemo?.kind === "travel-photo-editorial") {
    return <TravelPhotoDemoPage demo={customDemo} />;
  }

  const demo = await getDemoPageBySlug(slug);

  if (!demo || !("slug" in demo)) {
    notFound();
  }

  return <DemoPageView demo={demo} />;
}
