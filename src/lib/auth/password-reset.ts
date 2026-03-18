import { createHash, randomBytes } from "node:crypto";

import { UserRole } from "@prisma/client";

import { prisma } from "@/lib/prisma";
import { absoluteUrl } from "@/lib/marketing/metadata";
import { normalizeEmail } from "@/lib/auth/public-auth";
import { sendNotificationEmail } from "@/lib/email";
import { siteConfig } from "@/lib/constants/site";

const PASSWORD_RESET_PREFIX = "password-reset:";
const PASSWORD_RESET_TTL_MS = 1000 * 60 * 30;

function buildIdentifier(email: string) {
  return `${PASSWORD_RESET_PREFIX}${normalizeEmail(email)}`;
}

function parseEmailFromIdentifier(identifier: string) {
  return identifier.startsWith(PASSWORD_RESET_PREFIX)
    ? identifier.slice(PASSWORD_RESET_PREFIX.length)
    : null;
}

function hashToken(token: string) {
  return createHash("sha256").update(token).digest("hex");
}

export async function createPasswordResetToken(email: string) {
  const normalizedEmail = normalizeEmail(email);
  const identifier = buildIdentifier(normalizedEmail);
  const rawToken = randomBytes(32).toString("hex");
  const tokenHash = hashToken(rawToken);
  const expiresAt = new Date(Date.now() + PASSWORD_RESET_TTL_MS);

  await prisma.verificationToken.deleteMany({
    where: {
      identifier
    }
  });

  await prisma.verificationToken.create({
    data: {
      identifier,
      token: tokenHash,
      expires: expiresAt
    }
  });

  return {
    token: rawToken,
    resetUrl: absoluteUrl(`/restablecer-contrasena?token=${rawToken}`),
    expiresAt
  };
}

export async function getPasswordResetState(token?: string | null) {
  if (!token?.trim()) {
    return {
      status: "invalid" as const,
      user: null
    };
  }

  const record = await prisma.verificationToken.findUnique({
    where: {
      token: hashToken(token)
    }
  });

  if (!record) {
    return {
      status: "invalid" as const,
      user: null
    };
  }

  const email = parseEmailFromIdentifier(record.identifier);

  if (!email) {
    return {
      status: "invalid" as const,
      user: null
    };
  }

  if (record.expires.getTime() < Date.now()) {
    await prisma.verificationToken.deleteMany({
      where: {
        identifier: record.identifier
      }
    });

    return {
      status: "expired" as const,
      user: null
    };
  }

  const user = await prisma.user.findUnique({
    where: {
      email
    },
    select: {
      id: true,
      email: true,
      role: true,
      passwordHash: true
    }
  });

  if (!user?.passwordHash) {
    return {
      status: "invalid" as const,
      user: null
    };
  }

  return {
    status: "pending" as const,
    user
  };
}

export async function consumePasswordResetToken(token: string, nextPassword: string) {
  const state = await getPasswordResetState(token);

  if (state.status !== "pending" || !state.user) {
    return state;
  }

  await prisma.$transaction([
    prisma.user.update({
      where: {
        id: state.user.id
      },
      data: {
        passwordHash: await import("bcryptjs").then(({ default: bcrypt }) =>
          bcrypt.hash(nextPassword, 12)
        ),
        passwordUpdatedAt: new Date()
      }
    }),
    prisma.verificationToken.deleteMany({
      where: {
        identifier: buildIdentifier(state.user.email)
      }
    })
  ]);

  return {
    status: "pending" as const,
    user: {
      email: state.user.email,
      role: state.user.role
    }
  };
}

export async function sendPasswordResetEmail({
  to,
  resetUrl
}: {
  to: string;
  resetUrl: string;
}) {
  const loginUrl = absoluteUrl("/login");

  return sendNotificationEmail({
    to,
    subject: `Recupera tu acceso a ${siteConfig.name}`,
    html: `
      <h1>Recuperacion de contrasena</h1>
      <p>Hemos recibido una solicitud para cambiar la contrasena de tu cuenta.</p>
      <p>Si has sido tu, usa este enlace seguro. Caduca en 30 minutos y solo puede usarse una vez:</p>
      <p><a href="${resetUrl}">${resetUrl}</a></p>
      <p>Si no has solicitado este cambio, puedes ignorar este correo. Tu contrasena actual seguira siendo valida hasta que completes el proceso.</p>
      <p>Despues podras entrar desde <a href="${loginUrl}">${loginUrl}</a>.</p>
    `,
    text: [
      "Recuperacion de contrasena",
      "",
      "Hemos recibido una solicitud para cambiar la contrasena de tu cuenta.",
      `Si has sido tu, usa este enlace seguro (caduca en 30 minutos): ${resetUrl}`,
      "Si no has solicitado este cambio, ignora este mensaje.",
      `Despues podras entrar desde ${loginUrl}.`
    ].join("\n")
  });
}

export function getPasswordResetRedirectPath(role: UserRole) {
  return role === UserRole.ADMIN ? "/admin" : "/portal";
}
