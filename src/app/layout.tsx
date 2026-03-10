import type { Metadata } from "next";

import "@/app/globals.css";
import { siteConfig } from "@/lib/constants/site";

export const metadata: Metadata = {
  metadataBase: new URL(process.env.NEXT_PUBLIC_SITE_URL ?? siteConfig.url),
  title: siteConfig.title,
  description: siteConfig.description,
  icons: {
    icon: "/logo.png",
    apple: "/logo.png",
    shortcut: "/logo.png"
  },
  openGraph: {
    title: siteConfig.title,
    description: siteConfig.description,
    type: "website",
    images: [{ url: "/logo.png" }]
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
