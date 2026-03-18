import { requireUserSession } from "@/lib/auth/user-session";

export const dynamic = "force-dynamic";

export default async function DashboardLayout({
  children
}: Readonly<{
  children: React.ReactNode;
}>) {
  await requireUserSession();

  return children;
}
