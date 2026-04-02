import { ArrowUpRight } from "lucide-react";

import type { ContractingAddon, ContractingConfig } from "@/lib/marketing/contracting";

export function ContractingAddonsGrid({
  addons,
  config
}: {
  addons: ContractingAddon[];
  config: ContractingConfig;
}) {
  return (
    <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
      {addons.map((addon) => (
        <article
          className="rounded-[28px] border border-white/10 bg-[linear-gradient(180deg,rgba(10,21,34,0.9),rgba(8,18,29,0.84))] p-5 shadow-[0_26px_90px_rgba(2,8,17,0.24)] backdrop-blur-2xl sm:p-6"
          key={addon.name}
        >
          <div className="flex items-start justify-between gap-4">
            <div>
              <p className="text-[11px] uppercase tracking-[0.24em] text-white/42">{config.ui.addonEyebrow}</p>
              <h3 className="mt-3 font-display text-[1.8rem] leading-[0.96] tracking-[-0.045em] text-white">{addon.name}</h3>
            </div>
            <ArrowUpRight className="mt-1 h-5 w-5 text-[#7bc9df]/72" />
          </div>
          <p className="mt-5 text-[1.05rem] font-medium text-[#dff7fb]">{addon.priceLabel}</p>
          <p className="mt-3 text-sm leading-7 text-white/68">{addon.description}</p>
        </article>
      ))}
    </div>
  );
}
