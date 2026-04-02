import type { ReactNode } from "react";

import { cn } from "@/lib/utils";

export function Alert({
  children,
  className,
  tone = "default"
}: {
  children: ReactNode;
  className?: string;
  tone?: "default" | "subtle";
}) {
  return (
    <div
      className={cn(
        "rounded-[24px] border px-4 py-4 text-sm leading-7 sm:px-5",
        tone === "subtle"
          ? "border-white/8 bg-white/[0.025] text-white/68"
          : "border-[#d3b78c]/18 bg-[linear-gradient(180deg,rgba(211,183,140,0.12),rgba(255,255,255,0.03))] text-white/78",
        className
      )}
      role="note"
    >
      {children}
    </div>
  );
}
