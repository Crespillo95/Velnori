import { cn } from "@/lib/utils";

export function Badge({
  children,
  className
}: {
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <span
      className={cn(
        "inline-flex items-center rounded-full border px-3.5 py-1.5 text-[11px] font-medium uppercase tracking-[0.24em]",
        "border-black/10 bg-white/62 text-black/60 backdrop-blur-xl",
        className
      )}
    >
      {children}
    </span>
  );
}
