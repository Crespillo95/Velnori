import { ArrowRight, Check, Sparkles } from "lucide-react";

import { Button } from "@/components/ui/button";
import {
  buildContractingPlanQuoteHref,
  formatContractingUiLabel,
  type ContractingConfig,
  type ContractingPlan
} from "@/lib/marketing/contracting";
import { cn } from "@/lib/utils";

export function ContractingPlanCard({
  config,
  featured = false,
  locale,
  plan
}: {
  config: ContractingConfig;
  featured?: boolean;
  locale: ContractingConfig["locale"];
  plan: ContractingPlan;
}) {
  const openBriefingAriaLabel = formatContractingUiLabel(
    config.ui.openBriefingAriaLabelTemplate,
    { planName: plan.name }
  );
  const openBriefingLabel = formatContractingUiLabel(
    config.ui.openBriefingLabelTemplate,
    { shortName: plan.shortName }
  );

  return (
    <article
      className={cn(
        "relative flex h-full flex-col overflow-hidden rounded-[32px] border p-6 shadow-[0_34px_120px_rgba(2,8,17,0.34)] backdrop-blur-2xl sm:p-7",
        featured
          ? "border-[#7bc9df]/26 bg-[radial-gradient(circle_at_top,rgba(123,201,223,0.16),transparent_38%),linear-gradient(180deg,rgba(16,31,48,0.98),rgba(10,22,35,0.94))]"
          : "border-white/10 bg-[linear-gradient(180deg,rgba(10,21,34,0.9),rgba(8,18,29,0.84))]"
      )}
    >
      <div className="absolute inset-x-0 top-0 h-px bg-[linear-gradient(90deg,transparent,rgba(255,255,255,0.46),transparent)]" />
      {featured ? (
        <div className="absolute right-5 top-5 inline-flex items-center gap-2 rounded-full border border-[#7bc9df]/20 bg-[#16a3bf]/14 px-3 py-1 text-[10px] font-semibold uppercase tracking-[0.24em] text-[#dff7fb]">
          <Sparkles className="h-3.5 w-3.5" />
          {config.ui.comparisonRecommended}
        </div>
      ) : null}

      <div className="relative">
        <div className="flex items-start justify-between gap-4">
          <div>
            <p className="text-[11px] uppercase tracking-[0.28em] text-white/42">{plan.badge}</p>
            <h3 className="mt-4 font-display text-[clamp(2rem,4vw,2.9rem)] leading-[0.92] tracking-[-0.05em] text-white">
              {plan.name}
            </h3>
          </div>
        </div>

        <div className="mt-6 flex items-end gap-3">
          <p className="font-display text-[clamp(2.55rem,5vw,4rem)] leading-[0.9] tracking-[-0.06em] text-white">
            {plan.priceLabel}
          </p>
          <p className="pb-2 text-sm uppercase tracking-[0.18em] text-white/44">{plan.billingLabel}</p>
        </div>

        <p className="mt-5 text-base leading-8 text-white/74">{plan.summary}</p>
        <p className="mt-4 rounded-[22px] border border-white/10 bg-white/6 px-4 py-4 text-sm leading-7 text-white/82">
          {plan.highlight}
        </p>

        <div className="mt-5 flex flex-wrap gap-2">
          <span className="rounded-full border border-white/10 bg-white/7 px-3 py-1.5 text-[10px] uppercase tracking-[0.22em] text-white/50">
            {plan.deliveryNote}
          </span>
          <span className="rounded-full border border-white/10 bg-white/7 px-3 py-1.5 text-[10px] uppercase tracking-[0.22em] text-white/50">
            {config.ui.globalPriceLabel}
          </span>
        </div>

        <div className="mt-7 space-y-3">
          {plan.includes.map((item) => (
            <div className="flex items-start gap-3" key={item}>
              <span className="mt-1 flex h-6 w-6 shrink-0 items-center justify-center rounded-full border border-[#7bc9df]/20 bg-[#16a3bf]/12 text-[#dff7fb]">
                <Check className="h-3.5 w-3.5" />
              </span>
              <p className="text-sm leading-7 text-white/74">{item}</p>
            </div>
          ))}
        </div>
      </div>

      <div className="mt-8 flex flex-1 flex-col justify-end border-t border-white/10 pt-6">
        <p className="text-sm leading-7 text-white/58">{plan.idealFor}</p>
        <p className="mt-4 text-[11px] uppercase tracking-[0.22em] text-white/40">
          {locale === "en"
            ? "Guided brief · 2-4 min · preselected plan"
            : "Briefing guiado · 2-4 min · plan preseleccionado"}
        </p>
        <div className="mt-5 flex flex-col gap-3">
          <Button
            aria-label={openBriefingAriaLabel}
            className="w-full justify-center gap-2"
            data-plan={plan.slug}
            href={buildContractingPlanQuoteHref(plan, locale)}
            variant={featured ? "primary" : "secondary"}
          >
            {openBriefingLabel}
            <ArrowRight className="h-4 w-4" />
          </Button>
          <a
            className="inline-flex items-center justify-center text-sm text-white/64 transition hover:text-white"
            href="#addons"
          >
            {config.ui.viewExtrasLabel}
          </a>
        </div>
      </div>
    </article>
  );
}
