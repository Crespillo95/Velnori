import type { ReactNode } from "react";

import { cn } from "@/lib/utils";

export function PortalSummaryCard({
  eyebrow,
  title,
  value,
  description,
  className
}: {
  eyebrow: string;
  title: string;
  value: ReactNode;
  description?: string;
  className?: string;
}) {
  return (
    <div
      className={cn(
        "glass-panel portal-card rounded-[26px] p-5 sm:p-6",
        className
      )}
    >
      <p className="portal-muted text-[11px] uppercase tracking-[0.26em]">{eyebrow}</p>
      <p className="portal-copy mt-3 text-sm font-medium">{title}</p>
      <div className="portal-heading mt-3 text-xl font-semibold leading-tight">{value}</div>
      {description ? <p className="portal-copy mt-3 text-sm leading-7">{description}</p> : null}
    </div>
  );
}
