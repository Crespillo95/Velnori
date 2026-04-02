import { ProjectStatus } from "@prisma/client";

import { cn } from "@/lib/utils";
import { getProjectStatusMeta } from "@/lib/portal/constants";

export function PortalProgressBar({
  progress,
  status,
  className,
  tone = "light"
}: {
  progress: number;
  status: ProjectStatus;
  className?: string;
  tone?: "light" | "dark";
}) {
  const safeProgress = Math.max(0, Math.min(100, progress));
  const meta = getProjectStatusMeta(status);

  return (
    <div className={cn("space-y-2", className)}>
      <div
        className={cn(
          "flex items-center justify-between text-xs uppercase tracking-[0.22em]",
          tone === "dark" ? "text-white/60" : "portal-muted"
        )}
      >
        <span>Progreso</span>
        <span>{safeProgress}%</span>
      </div>
      <div
        className={cn(
          "h-3 overflow-hidden rounded-full",
          tone === "dark" ? "bg-white/12" : "bg-slate-200/80"
        )}
      >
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
