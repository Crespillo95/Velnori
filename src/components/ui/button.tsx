import Link from "next/link";
import type { ComponentPropsWithoutRef } from "react";

import { cn } from "@/lib/utils";

type ButtonProps = ComponentPropsWithoutRef<"button"> & {
  href?: string;
  variant?: "primary" | "secondary" | "ghost" | "inverted";
};

const variants: Record<NonNullable<ButtonProps["variant"]>, string> = {
  primary:
    "border border-transparent bg-[linear-gradient(135deg,#0f6ea4,#15a9bf)] text-white shadow-[0_20px_40px_rgba(7,19,31,0.24)] hover:-translate-y-0.5 hover:brightness-[1.06]",
  secondary:
    "border border-[#0f2a45]/10 bg-[linear-gradient(180deg,rgba(255,255,255,0.88),rgba(239,247,252,0.7))] text-ink backdrop-blur-xl hover:-translate-y-0.5 hover:border-[#15a9bf]/18 hover:bg-white/92",
  ghost: "bg-transparent text-ink hover:text-[#159db0]",
  inverted:
    "border border-white/12 bg-[linear-gradient(180deg,rgba(255,255,255,0.1),rgba(255,255,255,0.06))] text-ivory backdrop-blur-xl hover:-translate-y-0.5 hover:border-[#7bc9df]/28 hover:bg-white/14"
};

const base =
  "inline-flex min-h-12 items-center justify-center rounded-full px-6 text-sm font-medium tracking-[0.02em] transition duration-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#159db0]/28";

export function Button({
  className,
  href,
  variant = "primary",
  children,
  ...props
}: ButtonProps) {
  const classes = cn(base, variants[variant], className);

  if (href) {
    return (
      <Link className={classes} href={href}>
        {children}
      </Link>
    );
  }

  return (
    <button className={classes} {...props}>
      {children}
    </button>
  );
}
