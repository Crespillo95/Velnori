import Link from "next/link";

import { whatsappCta } from "@/lib/marketing/whatsapp";
import { cn } from "@/lib/utils";

const secondaryPaths: Array<{
  href: string;
  label: string;
  microcopy: string;
  external?: boolean;
}> = [
  {
    href: "/contact",
    label: "Contacto",
    microcopy: "si aún aclaras encaje"
  },
  {
    href: "/book",
    label: "Llamada",
    microcopy: "si prefieres ordenarlo hablando"
  },
  {
    href: whatsappCta.href,
    label: "WhatsApp",
    microcopy: "solo para una duda rápida",
    external: true
  }
];

export function ConversionPathHints({
  className,
  compact = false
}: {
  className?: string;
  compact?: boolean;
}) {
  return (
    <div
      className={cn(
        "flex flex-wrap gap-2.5 text-xs text-white/58",
        compact ? "items-center" : "items-start",
        className
      )}
    >
      <span className="text-[10px] uppercase tracking-[0.24em] text-white/34">
        Alternativas secundarias
      </span>
      {secondaryPaths.map((path) =>
        path.external ? (
          <a
            className={cn(
              "inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/6 px-3 py-1.5 transition hover:border-white/16 hover:bg-white/10 hover:text-white",
              compact ? "text-[11px]" : "text-xs"
            )}
            href={path.href}
            key={path.label}
            rel="noopener noreferrer"
            target="_blank"
          >
            <span className="font-medium text-white/82">{path.label}</span>
            <span className="text-white/54">{path.microcopy}</span>
          </a>
        ) : (
          <Link
            className={cn(
              "inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/6 px-3 py-1.5 transition hover:border-white/16 hover:bg-white/10 hover:text-white",
              compact ? "text-[11px]" : "text-xs"
            )}
            href={path.href}
            key={path.label}
          >
            <span className="font-medium text-white/82">{path.label}</span>
            <span className="text-white/54">{path.microcopy}</span>
          </Link>
        )
      )}
    </div>
  );
}
