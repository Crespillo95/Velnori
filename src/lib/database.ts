import { prisma } from "@/lib/prisma";

let databaseReadyPromise: Promise<boolean> | null = null;

function hasConfiguredDatabaseUrl() {
  const value = process.env.DATABASE_URL;
  return Boolean(value && value.trim());
}

async function probeDatabase() {
  if (!hasConfiguredDatabaseUrl()) {
    return false;
  }

  try {
    await prisma.$queryRaw`SELECT 1`;
    return true;
  } catch {
    return false;
  }
}

export async function isDatabaseReady() {
  if (!databaseReadyPromise) {
    databaseReadyPromise = probeDatabase();
  }

  return databaseReadyPromise;
}

export async function withDatabaseFallback<T>(
  query: () => Promise<T>,
  fallback: T
): Promise<T> {
  if (!(await isDatabaseReady())) {
    return fallback;
  }

  try {
    return await query();
  } catch {
    return fallback;
  }
}
