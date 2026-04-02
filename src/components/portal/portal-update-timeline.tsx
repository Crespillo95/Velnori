import type { PortalProjectUpdate } from "@/lib/portal/types";
import { getProjectWorkflowPhaseMeta } from "@/lib/projects/workflow";
import { formatDate } from "@/lib/utils";

export function PortalUpdateTimeline({
  updates
}: {
  updates: PortalProjectUpdate[];
}) {
  if (updates.length === 0) {
    return (
      <p className="portal-copy text-sm leading-7">
        Aun no hay actualizaciones visibles para este proyecto.
      </p>
    );
  }

  return (
    <div className="space-y-4">
      {updates.map((update, index) => (
        <article
          className="app-subtle-panel relative overflow-hidden rounded-[24px] p-5"
          key={update.id}
        >
          <div className="absolute left-0 top-0 h-full w-1 bg-gradient-to-b from-[#0f5f8e] to-[#16a3bf]" />
          <div className="pl-3">
            <div className="flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
              <h3 className="text-lg font-semibold text-[--app-ink]">{update.title}</h3>
              <div className="flex flex-wrap gap-2">
                {update.workflowPhaseSnapshot ? (
                  <span className="rounded-full border border-[--app-line] px-3 py-1 text-[11px] uppercase tracking-[0.22em] text-[--app-muted]">
                    {getProjectWorkflowPhaseMeta(update.workflowPhaseSnapshot).adminLabel}
                  </span>
                ) : null}
                {typeof update.progressSnapshot === "number" ? (
                  <span className="rounded-full border border-[--app-line] px-3 py-1 text-[11px] uppercase tracking-[0.22em] text-[--app-muted]">
                    {update.progressSnapshot}%
                  </span>
                ) : null}
                <p className="text-xs uppercase tracking-[0.24em] text-[--app-muted]">
                  Update {updates.length - index}
                </p>
              </div>
            </div>
            <p className="mt-2 text-sm leading-7 text-[--app-copy]">{update.message}</p>
            <p className="mt-4 text-xs uppercase tracking-[0.22em] text-[--app-muted]">
              {formatDate(update.createdAt)}
            </p>
          </div>
        </article>
      ))}
    </div>
  );
}
