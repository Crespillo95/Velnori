import { Prisma, ProjectActivityActorType } from "@prisma/client";

import { prisma } from "@/lib/prisma";

export async function recordProjectActivity({
  projectId,
  phaseId,
  actorType,
  actorUserId,
  action,
  description,
  metadata
}: {
  projectId: string;
  phaseId?: string | null;
  actorType: ProjectActivityActorType;
  actorUserId?: string | null;
  action: string;
  description: string;
  metadata?: Record<string, unknown> | null;
}) {
  await prisma.projectActivity.create({
    data: {
      projectId,
      phaseId: phaseId ?? null,
      actorType,
      actorUserId: actorUserId ?? null,
      action,
      description,
      metadata: (metadata ?? undefined) as Prisma.InputJsonValue | undefined
    }
  });
}
