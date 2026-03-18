import type { MetadataRoute } from "next";

import { absoluteUrl, getSiteUrl } from "@/lib/marketing/metadata";

export default function robots(): MetadataRoute.Robots {
  return {
    rules: [
      {
        userAgent: "*",
        allow: "/",
        disallow: [
          "/admin/",
          "/admin/login",
          "/portal",
          "/portal/",
          "/dashboard",
          "/login",
          "/register",
          "/activar-cuenta",
          "/recuperar-contrasena",
          "/restablecer-contrasena"
        ]
      }
    ],
    sitemap: absoluteUrl("/sitemap.xml"),
    host: getSiteUrl()
  };
}
