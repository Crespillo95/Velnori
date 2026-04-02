import test from "node:test";
import assert from "node:assert/strict";

import { ProjectStatus } from "@prisma/client";

import { isProjectPendingApproval } from "@/lib/projects/project-status";

test("pending approval projects are blocked from phase activation until approved", () => {
  assert.equal(isProjectPendingApproval(ProjectStatus.PENDING_APPROVAL), true);
  assert.equal(isProjectPendingApproval(ProjectStatus.PENDING_BRIEFING), false);
});
