import { notFound } from "next/navigation";

import { buildNoIndexMetadata } from "@/lib/marketing/metadata";

export const metadata = buildNoIndexMetadata({
  title: "Servicios no disponibles",
  description: "La página de servicios no forma parte de la navegación pública actual.",
  path: "/services",
  canonicalPath: false
});

export default function ServicesPage() {
  notFound();
}
