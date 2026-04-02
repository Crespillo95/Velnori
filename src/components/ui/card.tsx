import type { ComponentPropsWithoutRef } from "react";

import { cn } from "@/lib/utils";

export function Card({
  className,
  children,
  variant = "light",
  ...props
}: {
  className?: string;
  children: React.ReactNode;
  variant?: "light" | "dark";
} & ComponentPropsWithoutRef<"div">) {
  return (
    <div
      className={cn(
        "motion-surface group/card relative isolate",
        variant === "dark"
          ? "rounded-[30px] border border-white/12 bg-[linear-gradient(180deg,rgba(10,22,36,0.94),rgba(8,18,30,0.84))] p-6 text-white shadow-[0_30px_120px_rgba(3,8,15,0.42)] backdrop-blur-2xl hover:border-white/18 hover:shadow-[0_36px_130px_rgba(3,8,15,0.5)] sm:p-8"
          : "rounded-[28px] border border-black/10 bg-[linear-gradient(180deg,rgba(255,255,255,0.88),rgba(244,248,252,0.66))] p-6 text-black shadow-[0_24px_80px_rgba(10,10,10,0.1)] backdrop-blur-2xl hover:border-black/14 hover:shadow-[0_30px_92px_rgba(10,10,10,0.14)] sm:p-8",
        className
      )}
      {...props}
    >
      {children}
    </div>
  );
}
