import type { Metadata } from "next";

import "@/app/globals.css";
import { LocaleProvider } from "@/components/i18n/locale-provider";
import { StructuredData } from "@/components/seo/structured-data";
import { siteConfig } from "@/lib/constants/site";
import { getHtmlLang, getOpenGraphLocale } from "@/lib/i18n/config";
import { getRequestLocale } from "@/lib/i18n/request";
import { getLocalizedPublicPath } from "@/lib/i18n/routes";
import { getSiteUrl } from "@/lib/marketing/metadata";
import { buildOrganizationSchema, buildSchemaGraph, buildWebsiteSchema } from "@/lib/seo/schema";

const siteMetadataByLocale = {
  en: {
    description:
      "Premium web design, landing pages, business websites, and automation for companies that need a stronger presence and clearer operations.",
    title: "VELNORI-WEB | Premium web design and automation for businesses"
  },
  es: {
    description:
      "Diseño web premium, landing pages, webs corporativas y automatización para negocios que necesitan una presencia más seria y una operativa más clara.",
    title: "VELNORI-WEB | Diseño web premium y automatización para negocios"
  }
} as const;

export async function generateMetadata(): Promise<Metadata> {
  const locale = await getRequestLocale();
  const siteMetadata = siteMetadataByLocale[locale];
  const localizedHome = getLocalizedPublicPath("/", locale);

  return {
    metadataBase: new URL(getSiteUrl()),
    title: {
      default: siteMetadata.title,
      template: `%s | ${siteConfig.name}`
    },
    description: siteMetadata.description,
    applicationName: siteConfig.name,
    icons: {
      icon: "/logo.png",
      apple: "/logo.png",
      shortcut: "/logo.png"
    },
    robots: {
      index: true,
      follow: true
    },
    openGraph: {
      title: siteMetadata.title,
      description: siteMetadata.description,
      type: "website",
      url: `${getSiteUrl()}${localizedHome}`,
      siteName: siteConfig.name,
      locale: getOpenGraphLocale(locale),
      images: [{ url: "/logo.png" }]
    },
    twitter: {
      card: "summary_large_image",
      title: siteMetadata.title,
      description: siteMetadata.description,
      images: ["/logo.png"]
    }
  };
}

export default async function RootLayout({
  children
}: Readonly<{
  children: React.ReactNode;
}>) {
  const locale = await getRequestLocale();
  const siteSchema = buildSchemaGraph(buildOrganizationSchema(), buildWebsiteSchema());

  return (
    <html lang={getHtmlLang(locale)} suppressHydrationWarning>
      <body className="font-sans">
        <StructuredData data={siteSchema} />
        <LocaleProvider locale={locale}>{children}</LocaleProvider>
      </body>
    </html>
  );
}
