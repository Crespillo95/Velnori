import { redirect } from "next/navigation";
import type { Metadata } from "next";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "Portal",
  robots: {
    index: false,
    follow: false
  }
};

export default async function DashboardPage() {
  redirect("/portal");
}
