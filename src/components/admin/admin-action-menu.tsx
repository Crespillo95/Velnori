"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { MoreHorizontal } from "lucide-react";

import { cn } from "@/lib/utils";

export function AdminActionMenu({
  align = "right",
  children,
  label = "Acciones"
}: {
  align?: "left" | "right";
  children: React.ReactNode;
  label?: string;
}) {
  const [open, setOpen] = useState(false);
  const containerRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    function handlePointer(event: MouseEvent) {
      if (!containerRef.current?.contains(event.target as Node)) {
        setOpen(false);
      }
    }

    function handleKey(event: KeyboardEvent) {
      if (event.key === "Escape") {
        setOpen(false);
      }
    }

    document.addEventListener("mousedown", handlePointer);
    document.addEventListener("keydown", handleKey);

    return () => {
      document.removeEventListener("mousedown", handlePointer);
      document.removeEventListener("keydown", handleKey);
    };
  }, []);

  return (
    <div className="relative" ref={containerRef}>
      <button
        aria-expanded={open}
        className="admin-menu-trigger gap-2"
        onClick={() => setOpen((value) => !value)}
        type="button"
      >
        <span>{label}</span>
        <MoreHorizontal className="h-4 w-4" />
      </button>

      <div
        className={cn(
          "absolute top-[calc(100%+0.6rem)] z-30 min-w-[260px] rounded-[24px] border border-[#d7e4ef] bg-[linear-gradient(180deg,rgba(255,255,255,0.98),rgba(244,248,252,0.96))] p-2 shadow-[0_24px_60px_rgba(15,23,42,0.14)]",
          align === "right" ? "right-0" : "left-0",
          open ? "block" : "hidden"
        )}
      >
        <div className="grid gap-1">{children}</div>
      </div>
    </div>
  );
}

export function AdminActionMenuSection({
  title,
  children
}: {
  title?: string;
  children: React.ReactNode;
}) {
  return (
    <div className="rounded-[18px] px-2 py-2">
      {title ? (
        <p className="px-2 pb-2 text-[11px] font-semibold uppercase tracking-[0.22em] text-[#6f8396]">
          {title}
        </p>
      ) : null}
      <div className="grid gap-1">{children}</div>
    </div>
  );
}

export function AdminActionMenuItem({
  children,
  danger,
  onClick,
  href
}: {
  children: React.ReactNode;
  danger?: boolean;
  onClick?: () => void;
  href?: string;
}) {
  const className = cn(
    "flex min-h-11 items-center rounded-[16px] px-3 text-sm font-medium transition",
    danger
      ? "text-red-700 hover:bg-red-50"
      : "text-[#18344d] hover:bg-[#eef5fb] hover:text-[#10263b]"
  );

  if (href) {
    const isExternal = href.startsWith("http") || href.startsWith("mailto:") || href.startsWith("tel:");

    if (isExternal) {
      return (
        <a className={className} href={href}>
          {children}
        </a>
      );
    }

    return (
      <Link className={className} href={href}>
        {children}
      </Link>
    );
  }

  return (
    <button className={cn(className, "w-full text-left")} onClick={onClick} type="button">
      {children}
    </button>
  );
}
