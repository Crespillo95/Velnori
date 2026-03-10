import type { ComponentPropsWithoutRef } from "react";

import { cn } from "@/lib/utils";

export function Textarea({
  className,
  ...props
}: ComponentPropsWithoutRef<"textarea">) {
  return <textarea className={cn("textarea-base", className)} {...props} />;
}
