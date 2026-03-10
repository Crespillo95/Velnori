import Link from "next/link";
import type { ComponentPropsWithoutRef } from "react";

import { cn } from "@/lib/utils";

type ButtonProps = ComponentPropsWithoutRef<"button"> & {
  href?: string;
  variant?: "primary" | "secondary" | "ghost" | "inverted";
};

const variants: Record<NonNullable<ButtonProps["variant"]>, string> = {
  primary:
    "border border-transparent bg-[linear-gradient(135deg,#0f5f8e,#16a3bf)] text-white shadow-[0_20px_40px_rgba(2,8,17,0.34)] hover:-translate-y-0.5 hover:brightness-[1.08]",
  secondary:
    "border border-white/12 bg-[linear-gradient(180deg,rgba(255,255,255,0.08),rgba(255,255,255,0.04))] text-white backdrop-blur-xl hover:-translate-y-0.5 hover:border-[#6fc8da]/28 hover:bg-white/12",
  ghost: "bg-transparent text-white/74 hover:bg-white/8 hover:text-white",
  inverted:
    "border border-[#6fc8da]/22 bg-[linear-gradient(180deg,rgba(22,163,191,0.18),rgba(22,163,191,0.1))] text-[#e4fbff] backdrop-blur-xl hover:-translate-y-0.5 hover:border-[#6fc8da]/34 hover:bg-[#16a3bf]/22"
};

const base =
  "inline-flex min-h-12 items-center justify-center rounded-full px-6 text-sm font-medium tracking-[0.02em] transition duration-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#16a3bf]/28";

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
