import test from "node:test";
import assert from "node:assert/strict";

import { getLatestPhaseProposalFeedback } from "@/lib/projects/proposal-feedback";

test("returns latest rejection feedback for a phase", () => {
  const result = getLatestPhaseProposalFeedback(
    [
      {
        id: "u2",
        phaseId: "phase_1",
        title: "Cambios solicitados",
        message: "Mensaje",
        updateType: "SYSTEM_EVENT",
        workflowPhaseSnapshot: null,
        progressSnapshot: null,
        visibleToClient: true,
        metadata: {
          feedbackType: "proposal_rejected",
          feedback: "Quiero cambiar la estructura del home.",
          rejectedAt: "2026-03-28T10:00:00.000Z",
          phase: 1
        },
        createdAt: new Date("2026-03-28T10:00:00.000Z")
      }
    ],
    "phase_1"
  );

  assert.equal(result?.feedback, "Quiero cambiar la estructura del home.");
  assert.equal(result?.phase, 1);
});

test("ignores unrelated updates", () => {
  const result = getLatestPhaseProposalFeedback(
    [
      {
        id: "u1",
        phaseId: "phase_2",
        title: "Otro",
        message: "Otro",
        updateType: "SYSTEM_EVENT",
        workflowPhaseSnapshot: null,
        progressSnapshot: null,
        visibleToClient: true,
        metadata: {
          feedbackType: "proposal_rejected",
          feedback: "No usar"
        },
        createdAt: new Date("2026-03-28T10:00:00.000Z")
      }
    ],
    "phase_1"
  );

  assert.equal(result, null);
});
