import type { Metadata } from "next";

import "@/app/globals.css";
import { siteConfig } from "@/lib/constants/site";
import { getSiteUrl } from "@/lib/marketing/metadata";

export const metadata: Metadata = {
  metadataBase: new URL(getSiteUrl()),
  title: {
    default: siteConfig.title,
    template: `%s | ${siteConfig.name}`
  },
  description: siteConfig.description,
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
    title: siteConfig.title,
    description: siteConfig.description,
    type: "website",
    url: getSiteUrl(),
    siteName: siteConfig.name,
    images: [{ url: "/logo.png" }]
  },
  twitter: {
    card: "summary_large_image",
    title: siteConfig.title,
    description: siteConfig.description,
    images: ["/logo.png"]
  }
};

export default function RootLayout({
  children
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="es" suppressHydrationWarning>
      <body className="font-sans">{children}</body>
    </html>
  );
}
