"use client";

import Link from "next/link";
import type { ComponentPropsWithoutRef } from "react";

import { useLocale } from "@/components/i18n/locale-provider";
import { shouldUseDocumentNavigationHref } from "@/lib/marketing/similar-request";
import { cn } from "@/lib/utils";

type CommonButtonProps = {
  variant?: "primary" | "secondary" | "ghost" | "inverted" | "light";
  className?: string;
};

type LinkButtonProps = CommonButtonProps &
  Omit<ComponentPropsWithoutRef<"a">, "className"> & {
    href: string;
  };

type NativeButtonProps = CommonButtonProps &
  Omit<ComponentPropsWithoutRef<"button">, "className"> & {
    href?: undefined;
  };

type ButtonProps = LinkButtonProps | NativeButtonProps;

const variants: Record<NonNullable<ButtonProps["variant"]>, string> = {
  primary:
    "border border-transparent bg-[linear-gradient(135deg,#0f5f8e,#16a3bf)] text-white shadow-[0_24px_54px_rgba(2,8,17,0.34)] hover:shadow-[0_30px_68px_rgba(2,8,17,0.42)] hover:brightness-[1.06]",
  secondary:
    "border border-white/12 bg-[linear-gradient(180deg,rgba(255,255,255,0.09),rgba(255,255,255,0.04))] text-white backdrop-blur-xl hover:border-[#6fc8da]/30 hover:bg-white/12 hover:shadow-[0_22px_52px_rgba(2,8,17,0.2)]",
  ghost: "bg-transparent text-white/74 hover:bg-white/8 hover:text-white",
  inverted:
    "border border-[#6fc8da]/22 bg-[linear-gradient(180deg,rgba(22,163,191,0.18),rgba(22,163,191,0.1))] text-[#e4fbff] backdrop-blur-xl hover:border-[#6fc8da]/34 hover:bg-[#16a3bf]/22 hover:shadow-[0_22px_52px_rgba(8,52,64,0.22)]",
  light:
    "border border-[#193754]/14 bg-white/94 text-[#163149] shadow-[inset_0_1px_0_rgba(255,255,255,0.92),0_20px_48px_rgba(16,38,59,0.12)] hover:border-[#193754]/22 hover:bg-white hover:text-[#10263b] hover:shadow-[inset_0_1px_0_rgba(255,255,255,0.92),0_28px_62px_rgba(16,38,59,0.16)]"
};

const base =
  "group/button relative isolate inline-flex min-h-12 items-center justify-center overflow-hidden rounded-full px-6 text-sm font-medium tracking-[0.02em] transition-[transform,box-shadow,filter,border-color,background-color,color] duration-500 [transition-timing-function:cubic-bezier(0.22,1,0.36,1)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#16a3bf]/28 active:scale-[0.985] disabled:cursor-not-allowed disabled:opacity-70 motion-safe:hover:-translate-y-[2px] before:absolute before:inset-0 before:bg-[linear-gradient(120deg,transparent,rgba(255,255,255,0.18),transparent)] before:opacity-0 before:transition-opacity before:duration-500 before:content-[''] hover:before:opacity-100 after:absolute after:inset-[1px] after:rounded-full after:bg-[linear-gradient(180deg,rgba(255,255,255,0.14),transparent_55%)] after:opacity-0 after:transition-opacity after:duration-500 after:content-[''] hover:after:opacity-100";

export function Button({
  className,
  href,
  variant = "primary",
  children,
  ...props
}: ButtonProps) {
  const { localizeHref } = useLocale();
  const classes = cn(base, variants[variant], className);

  if (href) {
    const resolvedHref = localizeHref(href);
    const linkProps = props as Omit<LinkButtonProps, keyof CommonButtonProps | "href">;
    const { rel, target, ...restLinkProps } = linkProps;
    const isExternal = /^https?:\/\//.test(resolvedHref);
    const useDocumentNavigation =
      shouldUseDocumentNavigationHref(resolvedHref) || /^(mailto:|tel:)/.test(resolvedHref);

    if (isExternal || useDocumentNavigation) {
      const safeRel = target === "_blank" ? rel ?? "noopener noreferrer" : rel;

      return (
        <a className={classes} href={resolvedHref} rel={safeRel} target={target} {...restLinkProps}>
          <span className="relative z-[1] inline-flex items-center gap-2">{children}</span>
        </a>
      );
    }

    return (
      <Link className={classes} href={resolvedHref} {...restLinkProps}>
        <span className="relative z-[1] inline-flex items-center gap-2">{children}</span>
      </Link>
    );
  }

  return (
    <button className={classes} {...(props as Omit<NativeButtonProps, keyof CommonButtonProps>)}>
      <span className="relative z-[1] inline-flex items-center gap-2">{children}</span>
    </button>
  );
}
