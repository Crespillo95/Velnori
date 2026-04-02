import type { PortalProjectUpdate } from "@/lib/portal/types";

export type PhaseProposalFeedback = {
  feedback: string;
  rejectedAt: Date | null;
  phase: number | null;
};

export function getLatestPhaseProposalFeedback(
  updates: PortalProjectUpdate[],
  phaseId: string | null | undefined
): PhaseProposalFeedback | null {
  if (!phaseId) {
    return null;
  }

  for (const update of updates) {
    if (update.phaseId !== phaseId) {
      continue;
    }

    if (update.metadata?.feedbackType !== "proposal_rejected") {
      continue;
    }

    const feedback = typeof update.metadata.feedback === "string" ? update.metadata.feedback.trim() : "";

    if (!feedback) {
      continue;
    }

    const rejectedAtRaw = update.metadata.rejectedAt;
    const phaseRaw = update.metadata.phase;

    return {
      feedback,
      rejectedAt:
        typeof rejectedAtRaw === "string" && !Number.isNaN(Date.parse(rejectedAtRaw))
          ? new Date(rejectedAtRaw)
          : null,
      phase: typeof phaseRaw === "number" ? phaseRaw : null
    };
  }

  return null;
}
