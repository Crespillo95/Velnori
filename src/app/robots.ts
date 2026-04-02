import type { MetadataRoute } from "next";

import { absoluteUrl, getSiteUrl } from "@/lib/marketing/metadata";

export default function robots(): MetadataRoute.Robots {
  const localizedSensitivePaths = [
    "/es/login",
    "/en/login",
    "/es/registro",
    "/en/register",
    "/es/activar-cuenta",
    "/en/activate-account",
    "/es/recuperar-contrasena",
    "/en/forgot-password",
    "/es/restablecer-contrasena",
    "/en/reset-password"
  ];

  return {
    rules: [
      {
        userAgent: "*",
        allow: "/",
        disallow: [
          "/admin/",
          "/admin/login",
          "/api/",
          "/portal",
          "/portal/",
          "/dashboard",
          "/web/",
          "/login",
          "/register",
          "/activar-cuenta",
          "/recuperar-contrasena",
          "/restablecer-contrasena",
          ...localizedSensitivePaths
        ]
      }
    ],
    sitemap: absoluteUrl("/sitemap.xml"),
    host: getSiteUrl()
  };
}
