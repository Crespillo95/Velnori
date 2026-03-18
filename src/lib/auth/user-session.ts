import { UserRole } from "@prisma/client";
import { redirect } from "next/navigation";

import { auth } from "@/auth";

export async function getUserSession() {
  try {
    return await auth();
  } catch {
    return null;
  }
}

export async function requireUserSession() {
  const session = await getUserSession();

  if (!session?.user?.id) {
    redirect("/login");
  }

  return session;
}

export async function requireUserRole(allowedRoles: UserRole[]) {
  const session = await requireUserSession();

  if (!allowedRoles.includes(session.user.role)) {
    redirect("/portal");
  }

  return session;
}

export async function redirectAuthenticatedUser() {
  const session = await getUserSession();

  if (session?.user?.id) {
    redirect("/portal");
  }
}
