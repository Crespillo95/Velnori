import test from "node:test";
import assert from "node:assert/strict";

import {
  findExistingClientUserByIdentity,
  normalizeClientEmail,
  normalizeClientPhone
} from "@/lib/clients";

test("normalize email trims and lowercases", () => {
  assert.equal(normalizeClientEmail("  USER@Example.COM "), "user@example.com");
});

test("normalize phone strips spaces and separators", () => {
  assert.equal(normalizeClientPhone(" +34 (600) 12-34-56 "), "+34600123456");
});

test("phone normalization works as deterministic secondary match", async () => {
  const result = await findExistingClientUserByIdentity(
    {
      user: {
        findUnique: async () => null,
        findMany: async () =>
          [
            {
              id: "client_phone",
              role: "CLIENT",
              name: "Ana",
              email: "ana@example.com",
              phone: "+34 600-12-34-56",
              companyName: "Studio Ana",
              passwordHash: null,
              emailVerified: null
            }
          ] as any
      }
    } as any,
    {
      name: "Ana",
      email: "other@example.com",
      phone: "+34 600 12 34 56"
    }
  );

  assert.equal(result.user?.id, "client_phone");
  assert.equal(result.matchType, "phone");
});

test("same email with different casing and spaces resolves existing client", async () => {
  const result = await findExistingClientUserByIdentity(
    {
      user: {
        findUnique: async ({ where }: { where: { email: string } }) =>
          where.email === "ana@example.com"
            ? ({
                id: "client_email",
                role: "CLIENT",
                name: "Ana",
                email: "ana@example.com",
                phone: null,
                companyName: "Studio Ana",
                passwordHash: null,
                emailVerified: null
              } as any)
            : null,
        findMany: async () => []
      }
    } as any,
    {
      name: "Ana",
      email: "  ANA@Example.com  ",
      phone: null
    }
  );

  assert.equal(result.user?.id, "client_email");
  assert.equal(result.matchType, "email");
});
