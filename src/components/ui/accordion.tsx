"use client";

import type { ReactNode } from "react";
import { ChevronDown } from "lucide-react";

import { cn } from "@/lib/utils";

export function Accordion({
  children,
  className,
  id
}: {
  children: ReactNode;
  className?: string;
  collapsible?: boolean;
  id?: string;
  type?: "single" | "multiple" | string;
}) {
  return (
    <div className={cn("grid gap-3", className)} id={id}>
      {children}
    </div>
  );
}

export function AccordionItem({
  children,
  className,
  defaultOpen = false,
  title
}: {
  children: ReactNode;
  className?: string;
  defaultOpen?: boolean;
  title?: ReactNode;
  value?: string;
}) {
  return (
    <details
      className={cn(
        "group overflow-hidden rounded-[24px] border border-white/10 bg-white/[0.03] transition-[transform,border-color,box-shadow,background-color] duration-500 [transition-timing-function:cubic-bezier(0.22,1,0.36,1)] hover:-translate-y-[2px] hover:border-white/16 hover:bg-white/[0.05] hover:shadow-[0_20px_48px_rgba(2,8,17,0.18)]",
        className
      )}
      open={defaultOpen}
    >
      {title ? (
        <>
          <summary className="flex cursor-pointer list-none items-center justify-between gap-4 px-5 py-5 text-left [&::-webkit-details-marker]:hidden sm:px-6">
            <span className="text-sm font-medium leading-7 text-white">{title}</span>
            <span className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-white/10 bg-white/[0.05] text-white/56 transition duration-300 group-open:border-white/16 group-open:bg-white/[0.08] group-open:text-white">
              <ChevronDown className="h-4 w-4 transition duration-300 group-open:rotate-180" />
            </span>
          </summary>
          <div className="grid grid-rows-[0fr] px-5 transition-[grid-template-rows,opacity] duration-500 [transition-timing-function:cubic-bezier(0.22,1,0.36,1)] group-open:grid-rows-[1fr] sm:px-6">
            <div className="overflow-hidden">
              <div className="pb-5 pt-0 text-sm leading-7 text-white/72">{children}</div>
            </div>
          </div>
        </>
      ) : (
        children
      )}
    </details>
  );
}

export function AccordionTrigger({
  children,
  className
}: {
  children: ReactNode;
  className?: string;
}) {
  return (
    <summary
      className={cn(
        "flex cursor-pointer list-none items-center justify-between gap-4 px-5 py-5 text-left [&::-webkit-details-marker]:hidden sm:px-6",
        className
      )}
    >
      <span className="text-sm font-medium leading-7 text-white">{children}</span>
      <span className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-white/10 bg-white/[0.05] text-white/56 transition duration-300 group-open:border-white/16 group-open:bg-white/[0.08] group-open:text-white">
        <ChevronDown className="h-4 w-4 transition duration-300 group-open:rotate-180" />
      </span>
    </summary>
  );
}

export function AccordionContent({
  children,
  className
}: {
  children: ReactNode;
  className?: string;
}) {
  return (
    <div className="grid grid-rows-[0fr] px-5 transition-[grid-template-rows,opacity] duration-500 [transition-timing-function:cubic-bezier(0.22,1,0.36,1)] group-open:grid-rows-[1fr] sm:px-6">
      <div className="overflow-hidden">
        <div className={cn("pb-5 pt-0 text-sm leading-7 text-white/72", className)}>{children}</div>
      </div>
    </div>
  );
}
