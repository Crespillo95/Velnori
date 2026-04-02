import { ProjectStatus } from "@prisma/client";

export function isProjectPendingApproval(status: ProjectStatus) {
  return status === ProjectStatus.PENDING_APPROVAL;
}
