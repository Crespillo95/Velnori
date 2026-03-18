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
        "glass-panel rounded-[26px] p-5 sm:p-6",
        className
      )}
    >
      <p className="text-[11px] uppercase tracking-[0.26em] text-black/42">{eyebrow}</p>
      <p className="mt-3 text-sm font-medium text-black/58">{title}</p>
      <div className="mt-3 text-xl font-semibold leading-tight text-black">{value}</div>
      {description ? <p className="mt-3 text-sm leading-7 text-black/60">{description}</p> : null}
    </div>
  );
}
