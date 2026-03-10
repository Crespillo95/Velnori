"use client";

import { Badge } from "@/components/ui/badge";
import { Reveal, RevealText } from "@/components/motion/reveal";
import { cn } from "@/lib/utils";

export function SectionIntro({
  eyebrow,
  title,
  description,
  align = "left",
  className
}: {
  eyebrow?: string;
  title: string;
  description?: string;
  align?: "left" | "center";
  className?: string;
}) {
  return (
    <div className={cn(align === "center" ? "mx-auto max-w-4xl text-center" : "max-w-[58rem]", className)}>
      {eyebrow ? (
        <Reveal preset="metric">
          <Badge className="mb-5">{eyebrow}</Badge>
        </Reveal>
      ) : null}
      <RevealText as="h2" className="section-title text-balance text-safe text-white" delay={0.04}>
        {title}
      </RevealText>
      {description ? (
        <Reveal as="p" className={cn("body-large mt-6", align === "center" ? "mx-auto max-w-3xl" : "max-w-3xl")} delay={0.08}>
          {description}
        </Reveal>
      ) : null}
    </div>
  );
}
