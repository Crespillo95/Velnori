import { ProjectStatus } from "@prisma/client";

import { cn } from "@/lib/utils";
import { getProjectStatusMeta } from "@/lib/portal/constants";

export function PortalStatusBadge({
  status,
  className
}: {
  status: ProjectStatus;
  className?: string;
}) {
  const meta = getProjectStatusMeta(status);

  return (
    <span
      className={cn(
        "inline-flex items-center rounded-full border px-3 py-1 text-[11px] font-semibold uppercase tracking-[0.22em]",
        meta.badgeClassName,
        className
      )}
    >
      {meta.label}
    </span>
  );
}
