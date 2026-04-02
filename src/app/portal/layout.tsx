import type { Metadata } from "next";

import { PortalShell } from "@/components/portal/portal-shell";
import { getPortalShellData } from "@/lib/portal/queries";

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
  const shellData = await getPortalShellData();

  return (
    <PortalShell activeProject={shellData.activeProject} viewer={shellData.viewer}>
      {children}
    </PortalShell>
  );
}
