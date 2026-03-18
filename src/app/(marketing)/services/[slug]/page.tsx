import { notFound } from "next/navigation";

import { buildNoIndexMetadata } from "@/lib/marketing/metadata";

export async function generateMetadata({
  params
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;

  return buildNoIndexMetadata({
    title: "Servicio no disponible",
    description: "La URL del servicio no forma parte de la oferta pública actual.",
    path: `/services/${slug}`,
    canonicalPath: false
  });
}

export default function ServiceDetailPage() {
  notFound();
}
