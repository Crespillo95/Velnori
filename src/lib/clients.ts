import { UserRole, type Prisma, type PrismaClient } from "@prisma/client";

type DbClient =
  | Pick<PrismaClient, "service" | "user">
  | Pick<Prisma.TransactionClient, "service" | "user">;

type ClientIdentityInput = {
  companyName?: string | null;
  email: string;
  name: string;
  phone?: string | null;
};

type ClientIdentityMatch = {
  user: {
    id: string;
    role: UserRole;
    name: string;
    email: string;
    phone: string | null;
    companyName: string | null;
    passwordHash: string | null;
    emailVerified: Date | null;
  } | null;
  matchType: "email" | "phone" | null;
};

function pickText(nextValue?: string | null, fallbackValue?: string | null) {
  const trimmedNext = nextValue?.trim();

  if (trimmedNext) {
    return trimmedNext;
  }

  const trimmedFallback = fallbackValue?.trim();
  return trimmedFallback ? trimmedFallback : null;
}

export function normalizeClientEmail(email: string) {
  return email.trim().toLowerCase();
}

export function normalizeClientPhone(phone?: string | null) {
  if (!phone) {
    return null;
  }

  const normalized = phone.replace(/[^\d+]/g, "").replace(/(?!^)\+/g, "");
  const compact = normalized.startsWith("+")
    ? `+${normalized.slice(1).replace(/\D/g, "")}`
    : normalized.replace(/\D/g, "");

  return compact || null;
}

export async function findExistingClientUserByIdentity(
  db: DbClient,
  input: ClientIdentityInput
): Promise<ClientIdentityMatch> {
  const normalizedEmail = normalizeClientEmail(input.email);
  const normalizedPhone = normalizeClientPhone(input.phone);

  const existingByEmail = await db.user.findUnique({
    where: { email: normalizedEmail },
    select: {
      id: true,
      role: true,
      name: true,
      email: true,
      phone: true,
      companyName: true,
      passwordHash: true,
      emailVerified: true
    }
  });

  if (existingByEmail) {
    return {
      user: existingByEmail.role === UserRole.CLIENT ? existingByEmail : null,
      matchType: "email"
    };
  }

  if (!normalizedPhone) {
    return {
      user: null,
      matchType: null
    };
  }

  const phoneCandidates = await db.user.findMany({
    where: {
      role: UserRole.CLIENT,
      phone: {
        not: null
      }
    },
    select: {
      id: true,
      role: true,
      name: true,
      email: true,
      phone: true,
      companyName: true,
      passwordHash: true,
      emailVerified: true
    }
  });

  const exactPhoneMatches = phoneCandidates.filter(
    (candidate) => normalizeClientPhone(candidate.phone) === normalizedPhone
  );

  if (exactPhoneMatches.length === 1) {
    return {
      user: exactPhoneMatches[0],
      matchType: "phone"
    };
  }

  return {
    user: null,
    matchType: null
  };
}

export async function ensureClientUserByEmail(
  db: DbClient,
  input: ClientIdentityInput
) {
  const normalizedEmail = normalizeClientEmail(input.email);
  const { user: existingUser } = await findExistingClientUserByIdentity(db, input);

  if (!existingUser) {
    return db.user.create({
      data: {
        name: input.name.trim(),
        email: normalizedEmail,
        phone: pickText(normalizeClientPhone(input.phone)),
        companyName: pickText(input.companyName),
        role: UserRole.CLIENT
      },
      select: {
        id: true,
        role: true,
        name: true,
        email: true,
        phone: true,
        companyName: true,
        passwordHash: true,
        emailVerified: true
      }
    });
  }

  if (existingUser.role !== UserRole.CLIENT) {
    return null;
  }

  return db.user.update({
    where: { id: existingUser.id },
    data: {
      name: input.name.trim(),
      phone: pickText(normalizeClientPhone(input.phone), existingUser.phone),
      companyName: pickText(input.companyName, existingUser.companyName)
    },
    select: {
      id: true,
      role: true,
      name: true,
      email: true,
      phone: true,
      companyName: true,
      passwordHash: true,
      emailVerified: true
    }
  });
}

export async function resolveQuoteServiceSelection(
  db: DbClient,
  serviceSelection?: string | null
) {
  const normalizedSelection = serviceSelection?.trim();

  if (!normalizedSelection) {
    return null;
  }

  return db.service.findFirst({
    where: {
      OR: [{ id: normalizedSelection }, { slug: normalizedSelection }]
    },
    select: {
      id: true,
      name: true,
      slug: true
    }
  });
}
