import { createHash, randomBytes } from "crypto";

import bcrypt from "bcryptjs";
import { headers } from "next/headers";

import { getSiteUrl } from "@/lib/marketing/metadata";
import { sendClientAccessInviteEmail } from "@/lib/portal/email";
import { prisma } from "@/lib/prisma";

function hashInviteToken(token: string) {
  return createHash("sha256").update(token).digest("hex");
}

function getInviteExpiryHours() {
  const rawValue = process.env.CLIENT_ACCESS_INVITE_TTL_HOURS?.trim();
  const parsedValue = rawValue ? Number(rawValue) : NaN;

  if (!rawValue || Number.isNaN(parsedValue) || parsedValue <= 0) {
    return 24 * 7;
  }

  return parsedValue;
}

async function resolveClientPortalBaseUrl() {
  const envBaseUrl =
    process.env.CLIENT_PORTAL_BASE_URL?.trim() ||
    process.env.APP_BASE_URL?.trim() ||
    process.env.NEXT_PUBLIC_APP_URL?.trim();

  if (envBaseUrl) {
    return envBaseUrl.replace(/\/+$/, "");
  }

  try {
    const headerStore = await headers();
    const forwardedHost = headerStore.get("x-forwarded-host")?.split(",")[0]?.trim();
    const host = forwardedHost || headerStore.get("host")?.trim();
    const forwardedProto = headerStore.get("x-forwarded-proto")?.split(",")[0]?.trim();

    if (host) {
      const hostname = host.split(":")[0];
      const protocol =
        forwardedProto ||
        (hostname === "localhost" || hostname === "127.0.0.1" ? "http" : "https");

      return `${protocol}://${host}`.replace(/\/+$/, "");
    }
  } catch {
    // Fallback to the configured canonical URL when request headers are unavailable.
  }

  return getSiteUrl();
}

export function shouldAutoSendClientActivationAfterQuote() {
  return process.env.CLIENT_ACCESS_AUTO_SEND_AFTER_QUOTE?.trim() === "true";
}

export type ClientAccessInviteState = "pending" | "accepted" | "expired" | "invalid";
export type ClientPortalAccessStatus =
  | "NO_ACCESS"
  | "INVITATION_SENT"
  | "INVITATION_EXPIRED"
  | "ACTIVATED";

export type ClientPortalAccessState = {
  status: ClientPortalAccessStatus;
  label: string;
  detail: string;
  canSendInvite: boolean;
  activatedAt: Date | null;
  latestInvite: {
    id: string;
    email: string;
    createdAt: Date;
    expiresAt: Date;
    sentAt: Date | null;
    acceptedAt: Date | null;
  } | null;
};

export async function createClientAccessInvite(userId: string, email: string) {
  const rawToken = randomBytes(32).toString("hex");
  const tokenHash = hashInviteToken(rawToken);
  const expiresAt = new Date(Date.now() + 1000 * 60 * 60 * getInviteExpiryHours());
  const baseUrl = await resolveClientPortalBaseUrl();

  await prisma.clientAccessInvite.deleteMany({
    where: {
      userId,
      acceptedAt: null
    }
  });

  const invite = await prisma.clientAccessInvite.create({
    data: {
      userId,
      email,
      tokenHash,
      expiresAt
    }
  });

  return {
    id: invite.id,
    token: rawToken,
    activationUrl: `${baseUrl}/activar-cuenta?token=${rawToken}`,
    expiresAt
  };
}

export async function sendClientActivationInvite(input: {
  userId: string;
  email: string;
  clientName: string;
  companyName?: string | null;
  projectName?: string | null;
}) {
  const invite = await createClientAccessInvite(input.userId, input.email);

  await sendClientAccessInviteEmail({
    to: input.email,
    clientName: input.clientName,
    companyName: input.companyName ?? input.clientName,
    activationUrl: invite.activationUrl,
    projectName: input.projectName ?? "tu portal de cliente",
    expiresAt: invite.expiresAt
  });

  await prisma.clientAccessInvite.update({
    where: {
      id: invite.id
    },
    data: {
      sentAt: new Date()
    }
  });

  return invite;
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

export function buildClientPortalAccessState(input: {
  emailVerified?: Date | null;
  passwordHash?: string | null;
  accessInvites?: Array<{
    id: string;
    email: string;
    createdAt: Date;
    expiresAt: Date;
    sentAt: Date | null;
    acceptedAt: Date | null;
  }>;
}): ClientPortalAccessState {
  const latestInvite = input.accessInvites?.[0] ?? null;

  if (input.passwordHash) {
    return {
      status: "ACTIVATED",
      label: "Activado",
      detail: "La cuenta ya tiene contraseña y acceso listo al portal.",
      canSendInvite: false,
      activatedAt: input.emailVerified ?? latestInvite?.acceptedAt ?? null,
      latestInvite
    };
  }

  if (!latestInvite || !latestInvite.sentAt) {
    return {
      status: "NO_ACCESS",
      label: "Sin acceso",
      detail: "Todavía no se ha enviado una invitación válida al portal.",
      canSendInvite: true,
      activatedAt: null,
      latestInvite
    };
  }

  if (latestInvite.acceptedAt) {
    return {
      status: "ACTIVATED",
      label: "Activado",
      detail: "La cuenta ya completó la activación.",
      canSendInvite: false,
      activatedAt: latestInvite.acceptedAt,
      latestInvite
    };
  }

  if (latestInvite.expiresAt.getTime() < Date.now()) {
    return {
      status: "INVITATION_EXPIRED",
      label: "Enlace expirado",
      detail: "La última invitación caducó y conviene reenviarla.",
      canSendInvite: true,
      activatedAt: null,
      latestInvite
    };
  }

  return {
    status: "INVITATION_SENT",
    label: "Invitación enviada",
    detail: "Hay una invitación activa pendiente de que el cliente defina su contraseña.",
    canSendInvite: true,
    activatedAt: null,
    latestInvite
  };
}

export async function acceptInvite(token: string, password: string) {
  const inviteState = await getInviteStateByToken(token);

  if (inviteState.status !== "pending" || !inviteState.invite) {
    return inviteState.status;
  }

  const passwordHash = await bcrypt.hash(password, 12);
  const now = new Date();

  await prisma.$transaction([
    prisma.user.update({
      where: { id: inviteState.invite.userId },
      data: {
        passwordHash,
        emailVerified: now,
        passwordUpdatedAt: now
      }
    }),
    prisma.clientAccessInvite.update({
      where: { id: inviteState.invite.id },
      data: {
        acceptedAt: now
      }
    }),
    prisma.clientAccessInvite.deleteMany({
      where: {
        userId: inviteState.invite.userId,
        acceptedAt: null,
        id: {
          not: inviteState.invite.id
        }
      }
    })
  ]);

  return "activated" as const;
}
