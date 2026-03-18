import type { Prisma } from "@prisma/client";

export const authSessionMaxAge = 60 * 60 * 24 * 7;
export const publicRegistrationEnabled =
  process.env.PUBLIC_REGISTRATION_ENABLED?.trim() === "true";

export const usernamePattern = /^[a-z0-9](?:[a-z0-9._-]{1,28}[a-z0-9])?$/;

export function normalizeEmail(email: string) {
  return email.trim().toLowerCase();
}

export function normalizeLoginIdentifier(value: string) {
  return value.trim().toLowerCase();
}

export function normalizeOptionalUsername(value?: string | null) {
  const trimmed = value?.trim().toLowerCase();
  return trimmed ? trimmed : null;
}

export function buildUserLookup(identifier: string): Prisma.UserWhereInput {
  const normalized = normalizeLoginIdentifier(identifier);

  if (normalized.includes("@")) {
    return { email: normalized };
  }

  return {
    OR: [{ email: normalized }, { username: normalized }]
  };
}
