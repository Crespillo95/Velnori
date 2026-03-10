import { notFound } from "next/navigation";

import { DemoPageView } from "@/components/marketing/demo-page-view";
import { getDemoPageBySlug } from "@/lib/data/queries";

export default async function DemoSlugPage({
  params
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const demo = await getDemoPageBySlug(slug);

  if (!demo || !("slug" in demo)) {
    notFound();
  }

  return <DemoPageView demo={demo} />;
}
