import type { ReactNode } from "react";

import { cn } from "@/lib/utils";

export function AppPageHeader({
  eyebrow,
  title,
  description,
  aside,
  className
}: {
  eyebrow?: string;
  title: string;
  description?: string;
  aside?: ReactNode;
  className?: string;
}) {
  return (
    <header
      className={cn(
        "app-panel flex flex-col gap-6 rounded-[28px] px-5 py-5 sm:px-7 sm:py-6 lg:flex-row lg:items-start lg:justify-between",
        className
      )}
    >
      <div className="min-w-0 max-w-4xl">
        {eyebrow ? <p className="app-eyebrow">{eyebrow}</p> : null}
        <h1 className="app-title mt-3 text-3xl sm:text-4xl">{title}</h1>
        {description ? <p className="app-copy mt-3 max-w-3xl text-sm sm:text-[15px]">{description}</p> : null}
      </div>
      {aside ? <div className="flex shrink-0 flex-wrap items-center gap-3">{aside}</div> : null}
    </header>
  );
}

export function AppSection({
  eyebrow,
  title,
  description,
  actions,
  children,
  className,
  bodyClassName
}: {
  eyebrow?: string;
  title: string;
  description?: string;
  actions?: ReactNode;
  children: ReactNode;
  className?: string;
  bodyClassName?: string;
}) {
  return (
    <section className={cn("app-panel rounded-[28px] p-5 sm:p-6", className)}>
      <div className="flex flex-col gap-4 border-b border-[--app-line] pb-5 lg:flex-row lg:items-end lg:justify-between">
        <div className="max-w-3xl">
          {eyebrow ? <p className="app-eyebrow">{eyebrow}</p> : null}
          <h2 className="app-section-title mt-2">{title}</h2>
          {description ? <p className="app-copy mt-2 text-sm">{description}</p> : null}
        </div>
        {actions ? <div className="flex flex-wrap gap-3">{actions}</div> : null}
      </div>
      <div className={cn("pt-5", bodyClassName)}>{children}</div>
    </section>
  );
}

export function AppStat({
  label,
  value,
  detail,
  tone = "default",
  className,
  valueClassName
}: {
  label: string;
  value: ReactNode;
  detail?: ReactNode;
  tone?: "default" | "accent" | "warning";
  className?: string;
  valueClassName?: string;
}) {
  return (
    <div
      className={cn(
        "app-subtle-panel rounded-[24px] p-4",
        tone === "accent" && "app-subtle-panel-accent",
        tone === "warning" && "app-subtle-panel-warning",
        className
      )}
    >
      <p className="app-eyebrow">{label}</p>
      <div
        className={cn(
          "mt-3 break-words text-2xl font-semibold tracking-[-0.03em] text-[--app-ink] sm:text-3xl",
          valueClassName
        )}
      >
        {value}
      </div>
      {detail ? <p className="app-copy mt-2 text-sm">{detail}</p> : null}
    </div>
  );
}

export function AppBadge({
  children,
  className
}: {
  children: ReactNode;
  className?: string;
}) {
  return (
    <span
      className={cn(
        "inline-flex min-h-8 items-center rounded-full border border-[--app-line-strong] bg-white px-3 py-1 text-[11px] font-semibold uppercase tracking-[0.18em] text-[--app-ink]",
        className
      )}
    >
      {children}
    </span>
  );
}

export function AppEmptyState({
  title,
  description,
  action
}: {
  title: string;
  description: string;
  action?: ReactNode;
}) {
  return (
    <div className="app-subtle-panel rounded-[24px] px-5 py-6 text-left">
      <p className="app-eyebrow">Sin contenido</p>
      <h3 className="app-section-title mt-2">{title}</h3>
      <p className="app-copy mt-2 max-w-2xl text-sm">{description}</p>
      {action ? <div className="mt-4">{action}</div> : null}
    </div>
  );
}
