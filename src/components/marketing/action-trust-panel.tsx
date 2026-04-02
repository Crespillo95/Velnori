import { ShieldCheck } from "lucide-react";

import { Card } from "@/components/ui/card";
import { getRequestLocale } from "@/lib/i18n/request";

type ActionTrustItem = {
  label: string;
  body: string;
};

export async function ActionTrustPanel({
  eyebrow,
  title,
  description,
  items
}: {
  eyebrow?: string;
  title: string;
  description: string;
  items: ActionTrustItem[];
}) {
  const locale = await getRequestLocale();
  const resolvedEyebrow = eyebrow ?? (locale === "en" ? "Trust signals" : "Señales de confianza");

  return (
    <Card className="border-[#6fc8da]/18 bg-[linear-gradient(180deg,rgba(12,27,43,0.96),rgba(8,18,30,0.88))]" variant="dark">
      <div className="flex items-center justify-between gap-3">
        <p className="subtle-kicker">{resolvedEyebrow}</p>
        <span className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-white/10 bg-white/8 text-[#7bc9df]">
          <ShieldCheck className="h-4 w-4" />
        </span>
      </div>
      <h2 className="mt-4 max-w-[14ch] font-display text-[clamp(2.1rem,3.4vw,3.1rem)] leading-[0.94] tracking-[-0.05em] text-white">
        {title}
      </h2>
      <p className="mt-4 max-w-[42rem] text-sm leading-7 text-white/74">{description}</p>
      <div className="mt-6 grid gap-3">
        {items.map((item) => (
          <div className="rounded-[20px] border border-white/10 bg-white/6 px-4 py-4" key={item.label}>
            <p className="text-[11px] uppercase tracking-[0.24em] text-white/42">{item.label}</p>
            <p className="mt-3 text-sm leading-7 text-white/78">{item.body}</p>
          </div>
        ))}
      </div>
    </Card>
  );
}
