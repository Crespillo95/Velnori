import type { CSSProperties } from "react";
import {
  ArrowRight,
  BadgeCheck,
  Bot,
  Cable,
  ChartColumn,
  CircleAlert,
  GitBranch,
  Layers3,
  LockKeyhole,
  Orbit,
  ShieldCheck,
  Sparkles,
  WalletCards,
  Waypoints
} from "lucide-react";

import { ContactForm } from "@/components/marketing/contact-form";
import { CallRequestForm } from "@/components/marketing/call-request-form";
import { AnimatedGrid } from "@/components/motion/stagger";
import { Reveal } from "@/components/motion/reveal";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger
} from "@/components/ui/accordion";
import {
  Tabs,
  TabsContent,
  TabsList,
  TabsTrigger
} from "@/components/ui/tabs";
import { getRequestLocale } from "@/lib/i18n/request";
import {
  getSaasAutomationDemoContent,
  saasAutomationDemo,
  type SaaSAutomationDemoDefinition
} from "@/lib/demo/saas-automation-demo";
import { cn } from "@/lib/utils";

type SaaSAutomationDemoPageProps = {
  demo?: SaaSAutomationDemoDefinition;
};

const heroMetricIcons = [Layers3, GitBranch, ShieldCheck] as const;
const featureIcons = [Waypoints, LockKeyhole, Cable, ChartColumn, Bot, WalletCards] as const;
const workflowIcons = [Orbit, Sparkles, BadgeCheck, ArrowRight] as const;

function SectionHeading({
  eyebrow,
  title,
  body,
  centered = false
}: {
  eyebrow: string;
  title: string;
  body: string;
  centered?: boolean;
}) {
  return (
    <div className={cn("space-y-4", centered ? "mx-auto max-w-[54rem] text-center" : "max-w-[52rem]")}>
      <Badge className="border-[color:var(--saas-line-strong)] bg-[color:var(--saas-panel-soft)] text-[color:var(--saas-accent-soft)]">
        {eyebrow}
      </Badge>
      <h2 className="text-balance font-display text-[clamp(2.4rem,5vw,4.6rem)] leading-[0.92] tracking-[-0.05em] text-[color:var(--saas-ink)]">
        {title}
      </h2>
      <p className="text-pretty text-base leading-8 text-[color:var(--saas-copy)] sm:text-[1.04rem]">
        {body}
      </p>
    </div>
  );
}

function Surface({
  children,
  className
}: {
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <div
      className={cn(
        "rounded-[32px] border border-[color:var(--saas-line)] bg-[color:var(--saas-panel)] shadow-[0_30px_90px_rgba(2,7,14,0.36)] backdrop-blur-xl",
        className
      )}
    >
      {children}
    </div>
  );
}

function DashboardPreview({
  commandCenterLabel,
  commandCenterValue,
  commandCenterStatus,
  liveLabel,
  metrics,
  playbooksTitle,
  playbooks,
  approvalsTitle,
  approvals,
  activityTitle,
  activity
}: ReturnType<typeof getSaasAutomationDemoContent>["dashboard"]) {
  return (
    <Surface className="overflow-hidden p-4 sm:p-5">
      <div className="grid gap-4 lg:grid-cols-[1.18fr_0.82fr]">
        <div className="space-y-4">
          <div className="rounded-[28px] border border-[color:var(--saas-line)] bg-[linear-gradient(180deg,rgba(14,30,44,0.98),rgba(11,23,35,0.96))] p-5">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div>
                <p className="text-[11px] uppercase tracking-[0.28em] text-[color:var(--saas-accent-soft)]">
                  {commandCenterLabel}
                </p>
                <p className="mt-3 text-2xl font-semibold tracking-[-0.03em] text-[color:var(--saas-ink)]">
                  {commandCenterValue}
                </p>
              </div>
              <div className="rounded-full border border-[color:var(--saas-line-strong)] bg-[color:var(--saas-panel-soft)] px-4 py-2 text-sm text-[color:var(--saas-ink)]">
                {commandCenterStatus}
              </div>
            </div>
            <div className="mt-5 grid gap-3 md:grid-cols-3">
              {metrics.map((metric) => (
                <div
                  className="rounded-[22px] border border-[color:var(--saas-line)] bg-[rgba(8,18,28,0.78)] p-4"
                  key={metric.label}
                >
                  <p className="text-[11px] uppercase tracking-[0.22em] text-[color:var(--saas-copy-soft)]">
                    {metric.label}
                  </p>
                  <p className="mt-3 text-2xl font-semibold tracking-[-0.03em] text-[color:var(--saas-ink)]">
                    {metric.value}
                  </p>
                  <p className="mt-2 text-sm text-[color:var(--saas-accent-soft)]">{metric.delta}</p>
                </div>
              ))}
            </div>
          </div>

          <div className="grid gap-4 lg:grid-cols-[1fr_0.88fr]">
            <div className="rounded-[28px] border border-[color:var(--saas-line)] bg-[rgba(8,18,28,0.82)] p-5">
              <p className="text-[11px] uppercase tracking-[0.24em] text-[color:var(--saas-copy-soft)]">
                {playbooksTitle}
              </p>
              <div className="mt-4 space-y-3">
                {playbooks.map((playbook) => (
                  <div
                    className="rounded-[22px] border border-[color:var(--saas-line)] bg-[rgba(16,31,44,0.8)] p-4"
                    key={playbook.title}
                  >
                    <div className="flex items-start justify-between gap-4">
                      <div>
                        <p className="font-medium text-[color:var(--saas-ink)]">{playbook.title}</p>
                        <p className="mt-2 text-sm leading-7 text-[color:var(--saas-copy)]">
                          {playbook.detail}
                        </p>
                      </div>
                      <span className="rounded-full border border-[color:var(--saas-line)] bg-[color:var(--saas-panel-soft)] px-3 py-1 text-[11px] uppercase tracking-[0.22em] text-[color:var(--saas-accent-soft)]">
                        {liveLabel}
                      </span>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className="rounded-[28px] border border-[color:var(--saas-line)] bg-[rgba(8,18,28,0.82)] p-5">
              <p className="text-[11px] uppercase tracking-[0.24em] text-[color:var(--saas-copy-soft)]">
                {approvalsTitle}
              </p>
              <div className="mt-4 space-y-3">
                {approvals.map((approval) => (
                  <div
                    className="rounded-[22px] border border-[color:var(--saas-line)] bg-[rgba(16,31,44,0.8)] p-4"
                    key={`${approval.team}-${approval.flow}`}
                  >
                    <div className="flex items-center justify-between gap-3">
                      <p className="text-sm font-medium text-[color:var(--saas-ink)]">{approval.team}</p>
                      <span className="rounded-full border border-[rgba(213,255,87,0.24)] bg-[rgba(213,255,87,0.12)] px-3 py-1 text-[11px] uppercase tracking-[0.22em] text-[#efffb9]">
                        {approval.status}
                      </span>
                    </div>
                    <p className="mt-3 text-sm leading-7 text-[color:var(--saas-copy)]">{approval.flow}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>

        <div className="rounded-[28px] border border-[color:var(--saas-line)] bg-[rgba(8,18,28,0.82)] p-5">
          <p className="text-[11px] uppercase tracking-[0.24em] text-[color:var(--saas-copy-soft)]">
            {activityTitle}
          </p>
          <div className="mt-4 space-y-3">
            {activity.map((entry) => (
              <div
                className="rounded-[22px] border border-[color:var(--saas-line)] bg-[rgba(16,31,44,0.82)] p-4"
                key={`${entry.title}-${entry.stamp}`}
              >
                <div className="flex items-center justify-between gap-3">
                  <p className="text-sm font-medium text-[color:var(--saas-ink)]">{entry.title}</p>
                  <span className="text-[11px] uppercase tracking-[0.22em] text-[color:var(--saas-copy-soft)]">
                    {entry.stamp}
                  </span>
                </div>
                <p className="mt-3 text-sm leading-7 text-[color:var(--saas-copy)]">{entry.detail}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </Surface>
  );
}

export async function SaaSAutomationDemoPage({
  demo = saasAutomationDemo
}: SaaSAutomationDemoPageProps) {
  const locale = await getRequestLocale();
  const content = getSaasAutomationDemoContent(locale);
  const shellStyle: CSSProperties = {
    ["--saas-bg" as string]: "#06101a",
    ["--saas-bg-deep" as string]: "#081723",
    ["--saas-panel" as string]: "rgba(10, 20, 31, 0.82)",
    ["--saas-panel-soft" as string]: "rgba(19, 34, 48, 0.84)",
    ["--saas-line" as string]: "rgba(179, 202, 223, 0.12)",
    ["--saas-line-strong" as string]: "rgba(213, 255, 87, 0.24)",
    ["--saas-ink" as string]: "#f4fbff",
    ["--saas-copy" as string]: "rgba(219, 233, 246, 0.78)",
    ["--saas-copy-soft" as string]: "rgba(195, 212, 228, 0.6)",
    ["--saas-accent" as string]: "#d6ff57",
    ["--saas-accent-soft" as string]: "#efffb9",
    ["--saas-cyan" as string]: "#73d7e7"
  };

  return (
    <div
      className="relative min-h-screen overflow-x-hidden bg-[linear-gradient(180deg,var(--saas-bg),var(--saas-bg-deep))] text-[color:var(--saas-ink)]"
      style={shellStyle}
    >
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_top_left,rgba(214,255,87,0.14),transparent_24%),radial-gradient(circle_at_82%_12%,rgba(115,215,231,0.18),transparent_20%),radial-gradient(circle_at_80%_76%,rgba(214,255,87,0.09),transparent_22%)]" />
      <div className="pointer-events-none absolute inset-0 opacity-[0.18] [background-image:linear-gradient(to_right,rgba(201,220,236,0.08)_1px,transparent_1px),linear-gradient(to_bottom,rgba(201,220,236,0.07)_1px,transparent_1px)] [background-size:84px_84px]" />

      <section className="relative px-4 pb-16 pt-24 sm:px-6 lg:px-8 lg:pb-24">
        <div className="mx-auto grid max-w-[1760px] gap-8 lg:grid-cols-[0.96fr_1.04fr] lg:items-center">
          <Reveal className="space-y-6" preset="card">
            <Badge className="border-[color:var(--saas-line-strong)] bg-[rgba(214,255,87,0.1)] text-[color:var(--saas-accent-soft)]">
              {content.hero.eyebrow}
            </Badge>
            <h1 className="max-w-[14ch] text-balance font-display text-[clamp(3rem,8vw,6.3rem)] leading-[0.86] tracking-[-0.06em]">
              {content.hero.title}
            </h1>
            <p className="max-w-[44rem] text-pretty text-[1.02rem] leading-8 text-[color:var(--saas-copy)] sm:text-[1.08rem]">
              {content.hero.body}
            </p>

            <div className="flex flex-wrap gap-3">
              <Button
                className="min-w-[11rem] border-[rgba(214,255,87,0.16)] bg-[linear-gradient(135deg,#cbff4d,#86e7f4)] text-[#081019] hover:border-[rgba(214,255,87,0.34)]"
                data-cta="saas-hero-request-demo"
                href="#demo-request"
                variant="light"
              >
                {content.hero.primaryCta}
              </Button>
              <Button
                className="min-w-[11rem] border-[color:var(--saas-line)] bg-[color:var(--saas-panel-soft)] text-[color:var(--saas-ink)] hover:border-[color:var(--saas-line-strong)]"
                data-cta="saas-hero-start-trial"
                href="#trial-start"
                variant="secondary"
              >
                {content.hero.secondaryCta}
              </Button>
            </div>

            <div className="grid gap-3 sm:grid-cols-3">
              {content.hero.stats.map((item, index) => {
                const Icon = heroMetricIcons[index] ?? Layers3;

                return (
                  <Surface className="px-4 py-4" key={item.label}>
                    <div className="flex items-center gap-3">
                      <span className="inline-flex h-11 w-11 items-center justify-center rounded-2xl border border-[color:var(--saas-line)] bg-[rgba(214,255,87,0.08)] text-[color:var(--saas-accent)]">
                        <Icon aria-hidden="true" className="h-5 w-5" />
                      </span>
                      <div>
                        <p className="text-[11px] uppercase tracking-[0.22em] text-[color:var(--saas-copy-soft)]">
                          {item.label}
                        </p>
                        <p className="mt-1 text-lg font-semibold tracking-[-0.02em] text-[color:var(--saas-ink)]">
                          {item.value}
                        </p>
                      </div>
                    </div>
                  </Surface>
                );
              })}
            </div>
          </Reveal>

          <Reveal delay={0.08} preset="image">
            <DashboardPreview {...content.dashboard} />
          </Reveal>
        </div>
      </section>

      <section className="relative px-4 pb-8 sm:px-6 lg:px-8 lg:pb-12">
        <div className="mx-auto max-w-[1760px] space-y-4">
          <div className="flex flex-wrap items-center gap-3">
            {content.hero.trustPills.map((pill) => (
              <Badge
                className="border-[color:var(--saas-line)] bg-[rgba(9,18,28,0.66)] text-[color:var(--saas-copy)]"
                key={pill}
              >
                {pill}
              </Badge>
            ))}
          </div>
          <div className="grid gap-3 md:grid-cols-4">
            {content.hero.trustLogos.map((logo) => (
              <Surface className="px-5 py-5" key={logo}>
                <p className="text-center text-sm font-semibold uppercase tracking-[0.28em] text-[color:var(--saas-copy)]">
                  {logo}
                </p>
              </Surface>
            ))}
          </div>
        </div>
      </section>

      <section className="relative px-4 py-16 sm:px-6 lg:px-8 lg:py-24">
        <div className="mx-auto max-w-[1760px] space-y-10">
          <SectionHeading {...content.features} />
          <AnimatedGrid className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
            {content.features.items.map((item, index) => {
              const Icon = featureIcons[index] ?? Layers3;

              return (
                <Card
                  className="border-[color:var(--saas-line)] bg-[linear-gradient(180deg,rgba(10,22,34,0.92),rgba(8,18,28,0.82))] p-6"
                  key={item.title}
                  variant="dark"
                >
                  <div className="inline-flex h-12 w-12 items-center justify-center rounded-2xl border border-[color:var(--saas-line)] bg-[rgba(214,255,87,0.08)] text-[color:var(--saas-accent)]">
                    <Icon aria-hidden="true" className="h-5 w-5" />
                  </div>
                  <p className="mt-5 text-[11px] uppercase tracking-[0.28em] text-[color:var(--saas-accent-soft)]">
                    {item.eyebrow}
                  </p>
                  <h3 className="mt-3 text-balance text-[1.5rem] font-semibold leading-tight tracking-[-0.03em] text-[color:var(--saas-ink)]">
                    {item.title}
                  </h3>
                  <p className="mt-4 text-sm leading-7 text-[color:var(--saas-copy)]">{item.body}</p>
                </Card>
              );
            })}
          </AnimatedGrid>
        </div>
      </section>

      <section className="relative px-4 py-16 sm:px-6 lg:px-8 lg:py-24">
        <div className="mx-auto max-w-[1760px] space-y-10">
          <SectionHeading {...content.useCases} />
          <Tabs defaultValue={content.useCases.tabs[0]?.value ?? "revenue"}>
            <TabsList aria-label={locale === "en" ? "Automation use cases" : "Casos de uso de automatización"}>
              {content.useCases.tabs.map((tab) => (
                <TabsTrigger key={tab.value} value={tab.value}>
                  {tab.label}
                </TabsTrigger>
              ))}
            </TabsList>

            {content.useCases.tabs.map((tab) => (
              <TabsContent className="mt-5" key={tab.value} value={tab.value}>
                <div className="grid gap-4 xl:grid-cols-[0.98fr_1.02fr]">
                  <Surface className="p-6 sm:p-8">
                    <p className="text-[11px] uppercase tracking-[0.28em] text-[color:var(--saas-accent-soft)]">
                      {tab.metric}
                    </p>
                    <h3 className="mt-4 max-w-[18ch] text-balance font-display text-[clamp(2rem,4vw,3.4rem)] leading-[0.94] tracking-[-0.05em] text-[color:var(--saas-ink)]">
                      {tab.title}
                    </h3>
                    <p className="mt-5 max-w-[48rem] text-sm leading-8 text-[color:var(--saas-copy)]">
                      {tab.body}
                    </p>
                    <div className="mt-6 flex flex-wrap gap-2">
                      {tab.stack.map((tool) => (
                        <Badge
                          className="border-[color:var(--saas-line)] bg-[rgba(8,18,28,0.7)] text-[color:var(--saas-copy)]"
                          key={tool}
                        >
                          {tool}
                        </Badge>
                      ))}
                    </div>
                  </Surface>

                  <AnimatedGrid className="grid gap-4 md:grid-cols-3">
                    {tab.bullets.map((bullet) => (
                      <Card
                        className="border-[color:var(--saas-line)] bg-[linear-gradient(180deg,rgba(10,22,34,0.92),rgba(8,18,28,0.82))] p-6"
                        key={bullet}
                        variant="dark"
                      >
                        <span className="inline-flex h-10 w-10 items-center justify-center rounded-2xl border border-[color:var(--saas-line)] bg-[rgba(115,215,231,0.08)] text-[color:var(--saas-cyan)]">
                          <BadgeCheck aria-hidden="true" className="h-4.5 w-4.5" />
                        </span>
                        <p className="mt-4 text-sm leading-7 text-[color:var(--saas-copy)]">{bullet}</p>
                      </Card>
                    ))}
                  </AnimatedGrid>
                </div>
              </TabsContent>
            ))}
          </Tabs>
        </div>
      </section>

      <section className="relative px-4 py-16 sm:px-6 lg:px-8 lg:py-24">
        <div className="mx-auto max-w-[1760px] space-y-10">
          <SectionHeading {...content.workflow} />
          <Surface className="p-6 sm:p-8">
            <div className="rounded-[24px] border border-[color:var(--saas-line)] bg-[rgba(214,255,87,0.08)] px-4 py-4 text-sm text-[color:var(--saas-accent-soft)]">
              {content.workflow.commandBar}
            </div>
            <AnimatedGrid className="mt-6 grid gap-4 lg:grid-cols-4">
              {content.workflow.steps.map((step, index) => {
                const Icon = workflowIcons[index] ?? ArrowRight;

                return (
                  <Card
                    className="border-[color:var(--saas-line)] bg-[linear-gradient(180deg,rgba(10,22,34,0.92),rgba(8,18,28,0.82))] p-6"
                    key={step.title}
                    variant="dark"
                  >
                    <span className="inline-flex h-12 w-12 items-center justify-center rounded-2xl border border-[color:var(--saas-line)] bg-[rgba(214,255,87,0.08)] text-[color:var(--saas-accent)]">
                      <Icon aria-hidden="true" className="h-5 w-5" />
                    </span>
                    <h3 className="mt-5 text-[1.4rem] font-semibold tracking-[-0.03em] text-[color:var(--saas-ink)]">
                      {step.title}
                    </h3>
                    <p className="mt-4 text-sm leading-7 text-[color:var(--saas-copy)]">{step.body}</p>
                    <p className="mt-4 text-[11px] uppercase tracking-[0.22em] text-[color:var(--saas-copy-soft)]">
                      {step.meta}
                    </p>
                  </Card>
                );
              })}
            </AnimatedGrid>
          </Surface>
        </div>
      </section>

      <section className="relative px-4 py-16 sm:px-6 lg:px-8 lg:py-24">
        <div className="mx-auto max-w-[1760px] space-y-10">
          <SectionHeading {...content.roi} />
          <AnimatedGrid className="grid gap-4 md:grid-cols-3">
            {content.roi.items.map((item) => (
              <Card
                className="border-[color:var(--saas-line)] bg-[linear-gradient(180deg,rgba(10,22,34,0.92),rgba(8,18,28,0.82))] p-6"
                key={item.label}
                variant="dark"
              >
                <p className="text-[3rem] font-semibold leading-none tracking-[-0.06em] text-[color:var(--saas-accent)]">
                  {item.value}
                </p>
                <h3 className="mt-4 text-xl font-semibold tracking-[-0.03em] text-[color:var(--saas-ink)]">
                  {item.label}
                </h3>
                <p className="mt-4 text-sm leading-7 text-[color:var(--saas-copy)]">{item.body}</p>
              </Card>
            ))}
          </AnimatedGrid>
        </div>
      </section>

      <section className="relative px-4 py-16 sm:px-6 lg:px-8 lg:py-24">
        <div className="mx-auto max-w-[1760px] space-y-10">
          <SectionHeading {...content.pricing} centered />
          <AnimatedGrid className="grid gap-4 lg:grid-cols-3">
            {content.pricing.plans.map((plan) => {
              return (
                <Card
                  className={cn(
                    "border-[color:var(--saas-line)] bg-[linear-gradient(180deg,rgba(10,22,34,0.92),rgba(8,18,28,0.82))] p-6",
                    plan.highlight ? "ring-1 ring-[color:var(--saas-line-strong)]" : undefined
                  )}
                  key={plan.name}
                  variant="dark"
                >
                  <div className="flex min-h-[12rem] flex-col">
                    {plan.highlight ? (
                      <Badge className="w-fit border-[color:var(--saas-line-strong)] bg-[rgba(214,255,87,0.1)] text-[color:var(--saas-accent-soft)]">
                        {plan.highlight}
                      </Badge>
                    ) : null}
                    <h3 className="mt-4 text-[1.7rem] font-semibold tracking-[-0.04em] text-[color:var(--saas-ink)]">
                      {plan.name}
                    </h3>
                    <div className="mt-4 flex items-end gap-2">
                      <p className="text-[2.8rem] font-semibold leading-none tracking-[-0.06em] text-[color:var(--saas-ink)]">
                        {plan.price}
                      </p>
                      {plan.cadence ? (
                        <p className="pb-1 text-sm text-[color:var(--saas-copy-soft)]">{plan.cadence}</p>
                      ) : null}
                    </div>
                    <p className="mt-4 text-sm leading-7 text-[color:var(--saas-copy)]">{plan.description}</p>
                  </div>
                  <div className="mt-6 space-y-3">
                    {plan.features.map((feature) => (
                      <div className="flex items-start gap-3 text-sm text-[color:var(--saas-copy)]" key={feature}>
                        <BadgeCheck aria-hidden="true" className="mt-0.5 h-4.5 w-4.5 shrink-0 text-[color:var(--saas-accent)]" />
                        <span>{feature}</span>
                      </div>
                    ))}
                  </div>
                  <Button
                    className="mt-8 w-full justify-center"
                    data-cta={`saas-pricing-${plan.name.toLowerCase()}`}
                    href={plan.href}
                    variant={plan.highlight ? "light" : "secondary"}
                  >
                    {plan.cta}
                  </Button>
                </Card>
              );
            })}
          </AnimatedGrid>
          <p className="mx-auto max-w-[54rem] text-center text-sm leading-7 text-[color:var(--saas-copy)]">
            {content.pricing.note}
          </p>
        </div>
      </section>

      <section className="relative px-4 py-16 sm:px-6 lg:px-8 lg:py-24">
        <div className="mx-auto max-w-[1760px] space-y-10">
          <SectionHeading {...content.testimonials} />
          <AnimatedGrid className="grid gap-4 md:grid-cols-3">
            {content.testimonials.items.map((item) => (
              <Card
                className="border-[color:var(--saas-line)] bg-[linear-gradient(180deg,rgba(10,22,34,0.92),rgba(8,18,28,0.82))] p-6"
                key={`${item.name}-${item.company}`}
                variant="dark"
              >
                <p className="text-[1.45rem] leading-8 tracking-[-0.02em] text-[color:var(--saas-ink)]">
                  “{item.quote}”
                </p>
                <div className="mt-6 border-t border-[color:var(--saas-line)] pt-4">
                  <p className="font-medium text-[color:var(--saas-ink)]">{item.name}</p>
                  <p className="mt-1 text-sm text-[color:var(--saas-copy)]">
                    {item.role} · {item.company}
                  </p>
                </div>
              </Card>
            ))}
          </AnimatedGrid>
        </div>
      </section>

      <section className="relative px-4 py-16 sm:px-6 lg:px-8 lg:py-24">
        <div className="mx-auto max-w-[1760px] space-y-10">
          <SectionHeading {...content.faq} />
          <Accordion className="grid gap-4">
            {content.faq.items.map((item, index) => (
              <AccordionItem
                className="border-[color:var(--saas-line)] bg-[linear-gradient(180deg,rgba(10,22,34,0.92),rgba(8,18,28,0.82))]"
                defaultOpen={index === 0}
                key={item.question}
              >
                <AccordionTrigger className="text-[color:var(--saas-ink)] hover:text-[color:var(--saas-accent-soft)]">
                  {item.question}
                </AccordionTrigger>
                <AccordionContent className="text-[color:var(--saas-copy)]">
                  {item.answer}
                </AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </div>
      </section>

      <section className="relative px-4 py-16 sm:px-6 lg:px-8 lg:py-24">
        <div className="mx-auto max-w-[1760px] space-y-10">
          <SectionHeading {...content.forms} />
          <div className="grid gap-4 xl:grid-cols-2">
            <div className="scroll-mt-32" id="demo-request">
              <Card
                className="border-[color:var(--saas-line)] bg-[linear-gradient(180deg,rgba(10,22,34,0.96),rgba(8,18,28,0.88))]"
                variant="dark"
              >
                <div className="mb-6 border-b border-[color:var(--saas-line)] pb-6">
                  <p className="text-[11px] uppercase tracking-[0.28em] text-[color:var(--saas-accent-soft)]">
                    {content.forms.demoCard.title}
                  </p>
                  <p className="mt-4 text-sm leading-7 text-[color:var(--saas-copy)]">
                    {content.forms.demoCard.body}
                  </p>
                </div>
                <CallRequestForm
                  expectationText={content.forms.demoCard.expectation}
                  introEyebrow={content.forms.eyebrow}
                  introText={content.forms.demoCard.body}
                  source="demo-saas-request-demo"
                  submitLabel={content.forms.demoCard.submitLabel}
                  successTitle={content.forms.demoCard.successTitle}
                />
              </Card>
            </div>

            <div className="scroll-mt-32" id="trial-start">
              <Card
                className="border-[color:var(--saas-line)] bg-[linear-gradient(180deg,rgba(10,22,34,0.96),rgba(8,18,28,0.88))]"
                variant="dark"
              >
                <div className="mb-6 border-b border-[color:var(--saas-line)] pb-6">
                  <p className="text-[11px] uppercase tracking-[0.28em] text-[color:var(--saas-accent-soft)]">
                    {content.forms.trialCard.title}
                  </p>
                  <p className="mt-4 text-sm leading-7 text-[color:var(--saas-copy)]">
                    {content.forms.trialCard.body}
                  </p>
                </div>
                <ContactForm
                  defaultSubject={content.forms.trialCard.subject}
                  expectationText={content.forms.trialCard.expectation}
                  hideSubject
                  introEyebrow={content.forms.eyebrow}
                  introText={content.forms.trialCard.body}
                  messageLabel={content.forms.trialCard.messageLabel}
                  messagePlaceholder={content.forms.trialCard.messagePlaceholder}
                  showAttachments={false}
                  source="demo-saas-start-trial"
                  submitLabel={content.forms.trialCard.submitLabel}
                  successTitle={content.forms.trialCard.successTitle}
                />
              </Card>
            </div>
          </div>
        </div>
      </section>

      <section className="relative px-4 pb-20 pt-6 sm:px-6 lg:px-8 lg:pb-28">
        <div className="mx-auto max-w-[1760px]">
          <Surface className="overflow-hidden p-7 sm:p-9">
            <div className="grid gap-6 xl:grid-cols-[0.9fr_0.7fr_0.4fr] xl:items-end">
              <div className="space-y-4">
                <Badge className="border-[color:var(--saas-line-strong)] bg-[rgba(214,255,87,0.1)] text-[color:var(--saas-accent-soft)]">
                  {content.finalCta.eyebrow}
                </Badge>
                <h2 className="max-w-[16ch] text-balance font-display text-[clamp(2.2rem,4.6vw,4rem)] leading-[0.94] tracking-[-0.05em] text-[color:var(--saas-ink)]">
                  {content.finalCta.title}
                </h2>
                <p className="max-w-[42rem] text-sm leading-8 text-[color:var(--saas-copy)]">
                  {content.finalCta.body}
                </p>
              </div>

              <div className="grid gap-3">
                <Button
                  className="justify-center"
                  data-cta="saas-final-request-demo"
                  href="#demo-request"
                  variant="light"
                >
                  {content.finalCta.primaryCta}
                </Button>
                <Button
                  className="justify-center border-[color:var(--saas-line)] bg-[color:var(--saas-panel-soft)] text-[color:var(--saas-ink)]"
                  data-cta="saas-final-start-trial"
                  href="#trial-start"
                  variant="secondary"
                >
                  {content.finalCta.secondaryCta}
                </Button>
              </div>

              <div className="rounded-[26px] border border-[color:var(--saas-line)] bg-[rgba(8,18,28,0.76)] p-5">
                <div className="flex items-center gap-3 text-sm text-[color:var(--saas-copy)]">
                  <CircleAlert aria-hidden="true" className="h-4.5 w-4.5 text-[color:var(--saas-accent)]" />
                  <span>{content.finalCta.primaryCta}</span>
                </div>
                <p className="mt-3 text-sm leading-7 text-[color:var(--saas-copy)]">
                  {locale === "en"
                    ? "Demo and trial stay inside the page because the fastest path to conversion is the one that does not introduce a new detour."
                    : "Demo y prueba viven dentro de la propia página porque la ruta más rápida a conversión es la que no añade desvíos innecesarios."}
                </p>
              </div>
            </div>
          </Surface>
        </div>
      </section>
    </div>
  );
}
