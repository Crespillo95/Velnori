import type { PortalProjectUpdate } from "@/lib/portal/types";
import { formatDate } from "@/lib/utils";

export function PortalUpdateTimeline({
  updates
}: {
  updates: PortalProjectUpdate[];
}) {
  if (updates.length === 0) {
    return (
      <p className="text-sm leading-7 text-black/58">
        Aun no hay actualizaciones visibles para este proyecto.
      </p>
    );
  }

  return (
    <div className="space-y-4">
      {updates.map((update, index) => (
        <article
          className="relative overflow-hidden rounded-[24px] border border-black/8 bg-white/72 p-5 shadow-[0_18px_50px_rgba(10,10,10,0.05)]"
          key={update.id}
        >
          <div className="absolute left-0 top-0 h-full w-1 bg-gradient-to-b from-[#0f5f8e] to-[#16a3bf]" />
          <div className="pl-3">
            <div className="flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
              <h3 className="text-lg font-semibold text-black">{update.title}</h3>
              <p className="text-xs uppercase tracking-[0.24em] text-black/42">
                Update {updates.length - index}
              </p>
            </div>
            <p className="mt-2 text-sm leading-7 text-black/62">{update.message}</p>
            <p className="mt-4 text-xs uppercase tracking-[0.22em] text-black/40">
              {formatDate(update.createdAt)}
            </p>
          </div>
        </article>
      ))}
    </div>
  );
}
