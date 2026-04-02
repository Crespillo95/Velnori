import { Check, Minus } from "lucide-react";

import {
  getContractingPlanBySlug,
  type ContractingConfig,
  type ContractingComparisonRow
} from "@/lib/marketing/contracting";
import { cn } from "@/lib/utils";

type ComparisonPlanSlug = ContractingConfig["comparisonPlanSlugs"][number];

function renderComparisonCell(config: ContractingConfig, value: boolean | string) {
  if (value === false) {
    return (
      <span className="inline-flex items-center gap-2 text-sm text-white/34">
        <Minus className="h-4 w-4" />
        {config.ui.comparisonNotIncluded}
      </span>
    );
  }

  return (
    <span className="inline-flex items-start gap-2 text-sm leading-6 text-white/78">
      <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full border border-[#7bc9df]/18 bg-[#16a3bf]/12 text-[#dff7fb]">
        <Check className="h-3 w-3" />
      </span>
      <span>{typeof value === "string" ? value : config.ui.comparisonIncluded}</span>
    </span>
  );
}

function ComparisonMobileCard({
  config,
  locale,
  planSlug,
  rows
}: {
  config: ContractingConfig;
  locale: ContractingConfig["locale"];
  planSlug: ComparisonPlanSlug;
  rows: ContractingComparisonRow[];
}) {
  const plan = getContractingPlanBySlug(planSlug, locale);

  if (!plan) {
    return null;
  }

  const featured = plan.slug === config.featuredPlanSlug;

  return (
    <article
      className={cn(
        "rounded-[28px] border p-5 backdrop-blur-2xl sm:p-6",
        featured
          ? "border-[#7bc9df]/22 bg-[linear-gradient(180deg,rgba(16,31,48,0.96),rgba(10,22,35,0.92))]"
          : "border-white/10 bg-[linear-gradient(180deg,rgba(10,21,34,0.9),rgba(8,18,29,0.84))]"
      )}
    >
      <div className="flex items-center justify-between gap-3">
        <div>
          <p className="text-[11px] uppercase tracking-[0.24em] text-white/42">{plan.badge}</p>
          <h3 className="mt-3 font-display text-[2rem] leading-[0.94] tracking-[-0.05em] text-white">{plan.shortName}</h3>
        </div>
        {featured ? (
          <span className="rounded-full border border-[#7bc9df]/18 bg-[#16a3bf]/14 px-3 py-1 text-[10px] uppercase tracking-[0.24em] text-[#dff7fb]">
            {config.ui.comparisonRecommended}
          </span>
        ) : null}
      </div>

      <p className="mt-4 font-display text-[2.2rem] leading-[0.9] tracking-[-0.05em] text-white">{plan.priceLabel}</p>

      <div className="mt-6 space-y-4">
        {rows.map((row) => (
          <div className="border-t border-white/8 pt-4" key={row.id}>
            <p className="text-[11px] uppercase tracking-[0.2em] text-white/38">{row.label}</p>
            <div className="mt-2">{renderComparisonCell(config, row.values[planSlug])}</div>
          </div>
        ))}
      </div>
    </article>
  );
}

export function ContractingComparison({
  config,
  locale
}: {
  config: ContractingConfig;
  locale: ContractingConfig["locale"];
}) {
  const comparisonPlans = config.comparisonPlanSlugs
    .map((slug) => getContractingPlanBySlug(slug, locale))
    .filter((plan): plan is NonNullable<ReturnType<typeof getContractingPlanBySlug>> => Boolean(plan));

  return (
    <>
      <div className="grid gap-4 lg:hidden">
        {config.comparisonPlanSlugs.map((planSlug) => (
          <ComparisonMobileCard
            config={config}
            key={planSlug}
            locale={locale}
            planSlug={planSlug}
            rows={config.comparisonRows}
          />
        ))}
      </div>

      <div className="hidden overflow-hidden rounded-[32px] border border-white/10 bg-[linear-gradient(180deg,rgba(9,19,31,0.94),rgba(7,15,25,0.9))] shadow-[0_32px_110px_rgba(2,8,17,0.3)] lg:block">
        <div className="overflow-x-auto">
          <table className="min-w-full border-collapse">
            <thead>
              <tr className="border-b border-white/10">
                <th className="px-6 py-5 text-left text-[11px] uppercase tracking-[0.24em] text-white/40 xl:px-8">
                  {config.ui.comparisonHeader}
                </th>
                {comparisonPlans.map((plan) => {
                  const featured = plan.slug === config.featuredPlanSlug;

                  return (
                    <th className="px-5 py-5 text-left align-bottom xl:px-7" key={plan.slug}>
                      <div className="min-w-[13rem]">
                        <p className="text-[11px] uppercase tracking-[0.24em] text-white/38">{plan.badge}</p>
                        <div className="mt-3 flex flex-wrap items-center gap-3">
                          <p className="font-display text-[2rem] leading-[0.92] tracking-[-0.05em] text-white">{plan.shortName}</p>
                          {featured ? (
                            <span className="rounded-full border border-[#7bc9df]/18 bg-[#16a3bf]/14 px-3 py-1 text-[10px] uppercase tracking-[0.24em] text-[#dff7fb]">
                              {config.ui.comparisonRecommended}
                            </span>
                          ) : null}
                        </div>
                        <p className="mt-3 text-sm font-medium uppercase tracking-[0.18em] text-white/52">{plan.priceLabel}</p>
                      </div>
                    </th>
                  );
                })}
              </tr>
            </thead>
            <tbody>
              {config.comparisonRows.map((row) => (
                <tr className="border-b border-white/8 last:border-b-0" key={row.id}>
                  <td className="px-6 py-5 text-sm leading-7 text-white/66 xl:px-8">{row.label}</td>
                  {config.comparisonPlanSlugs.map((planSlug) => (
                    <td className="px-5 py-5 align-top xl:px-7" key={`${row.id}-${planSlug}`}>
                      {renderComparisonCell(config, row.values[planSlug])}
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </>
  );
}
