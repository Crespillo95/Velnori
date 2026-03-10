import { redirect } from "next/navigation";
import bcrypt from "bcryptjs";

import { prisma } from "@/lib/prisma";
import { isDatabaseReady } from "@/lib/database";
import { createSession, destroySession, getSession } from "@/lib/auth/session";

export async function requireAdminSession() {
  const session = await getSession();

  if (!session) {
    redirect("/admin/login");
  }

  return session;
}

export async function loginAdmin(email: string, password: string) {
  if (!(await isDatabaseReady())) {
    return null;
  }

  const user = await prisma.adminUser.findUnique({
    where: { email },
    include: { role: true }
  });

  if (!user || !user.isActive) {
    return null;
  }

  const isValid = await bcrypt.compare(password, user.passwordHash);

  if (!isValid) {
    return null;
  }

  await prisma.adminUser.update({
    where: { id: user.id },
    data: { lastLoginAt: new Date() }
  });

  await createSession({
    userId: user.id,
    role: user.role.key,
    email: user.email
  });

  return user;
}

export async function logoutAdmin() {
  await destroySession();
}
