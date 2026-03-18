import type { Metadata } from "next";

import { PortalShell } from "@/components/portal/portal-shell";
import { getPortalViewer } from "@/lib/portal/queries";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "Portal cliente",
  robots: {
    index: false,
    follow: false
  }
};

export default async function PortalLayout({
  children
}: Readonly<{
  children: React.ReactNode;
}>) {
  const viewer = await getPortalViewer();

  return <PortalShell viewer={viewer}>{children}</PortalShell>;
}
