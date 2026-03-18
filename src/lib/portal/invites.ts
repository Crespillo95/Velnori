import { createHash, randomBytes } from "crypto";

import bcrypt from "bcryptjs";
import { absoluteUrl } from "@/lib/marketing/metadata";
import { prisma } from "@/lib/prisma";

function hashInviteToken(token: string) {
  return createHash("sha256").update(token).digest("hex");
}

export async function createClientAccessInvite(userId: string, email: string) {
  const rawToken = randomBytes(32).toString("hex");
  const tokenHash = hashInviteToken(rawToken);
  const expiresAt = new Date(Date.now() + 1000 * 60 * 60 * 24 * 7);

  await prisma.clientAccessInvite.deleteMany({
    where: {
      userId,
      acceptedAt: null
    }
  });

  await prisma.clientAccessInvite.create({
    data: {
      userId,
      email,
      tokenHash,
      expiresAt
    }
  });

  return {
    token: rawToken,
    activationUrl: absoluteUrl(`/activar-cuenta?token=${rawToken}`),
    expiresAt
  };
}

export async function getInviteStateByToken(token?: string | null) {
  if (!token) {
    return {
      status: "invalid" as const,
      invite: null
    };
  }

  const invite = await prisma.clientAccessInvite.findUnique({
    where: {
      tokenHash: hashInviteToken(token)
    },
    include: {
      user: true
    }
  });

  if (!invite) {
    return {
      status: "invalid" as const,
      invite: null
    };
  }

  if (invite.acceptedAt) {
    return {
      status: "accepted" as const,
      invite
    };
  }

  if (invite.expiresAt.getTime() < Date.now()) {
    return {
      status: "expired" as const,
      invite
    };
  }

  return {
    status: "pending" as const,
    invite
  };
}

export async function acceptInvite(token: string, password: string) {
  const inviteState = await getInviteStateByToken(token);

  if (inviteState.status !== "pending" || !inviteState.invite) {
    return inviteState.status;
  }

  const passwordHash = await bcrypt.hash(password, 12);

  await prisma.$transaction([
    prisma.user.update({
      where: { id: inviteState.invite.userId },
      data: {
        passwordHash,
        emailVerified: new Date(),
        passwordUpdatedAt: new Date()
      }
    }),
    prisma.clientAccessInvite.update({
      where: { id: inviteState.invite.id },
      data: {
        acceptedAt: new Date()
      }
    })
  ]);

  return "pending";
}
