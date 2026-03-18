import { ProjectStatus } from "@prisma/client";

import { cn } from "@/lib/utils";
import { getProjectStatusMeta } from "@/lib/portal/constants";

export function PortalProgressBar({
  progress,
  status,
  className
}: {
  progress: number;
  status: ProjectStatus;
  className?: string;
}) {
  const safeProgress = Math.max(0, Math.min(100, progress));
  const meta = getProjectStatusMeta(status);

  return (
    <div className={cn("space-y-2", className)}>
      <div className="flex items-center justify-between text-xs uppercase tracking-[0.22em] text-black/45">
        <span>Progreso</span>
        <span>{safeProgress}%</span>
      </div>
      <div className="h-3 overflow-hidden rounded-full bg-slate-200/80">
        <div
          className={cn(
            "h-full rounded-full bg-gradient-to-r transition-[width]",
            meta.progressClassName
          )}
          style={{ width: `${safeProgress}%` }}
        />
      </div>
    </div>
  );
}
