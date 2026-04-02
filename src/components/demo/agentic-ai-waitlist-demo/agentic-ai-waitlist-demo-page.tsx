"use client";

import Link from "next/link";
import { useState, type CSSProperties, type FormEvent } from "react";
import {
  ArrowLeft,
  ArrowRight,
  Bot,
  ChartNoAxesCombined,
  ChevronRight,
  CircuitBoard,
  Layers3,
  Radar,
  ShieldCheck,
  Sparkles,
  Workflow,
  Zap
} from "lucide-react";

import { Reveal, RevealCta, RevealText } from "@/components/motion/reveal";
import { Button } from "@/components/ui/button";
import type { AgenticAiWaitlistDemoDefinition } from "@/lib/demo/agentic-ai-waitlist-demo";
import { agenticAiWaitlistDemo } from "@/lib/demo/agentic-ai-waitlist-demo";
import { cn } from "@/lib/utils";
import { useLocale } from "@/components/i18n/locale-provider";
import { localizeDemoNode } from "@/lib/i18n/demo-translations";

type AgenticAiWaitlistDemoPageProps = {
  demo?: AgenticAiWaitlistDemoDefinition;
};

function getThemeStyle(): CSSProperties {
  return {
    ["--agentic-bg" as string]: "#05060c",
    ["--agentic-bg-deep" as string]: "#090b15",
    ["--agentic-panel" as string]: "rgba(10, 14, 25, 0.78)",
    ["--agentic-panel-strong" as string]: "rgba(13, 18, 32, 0.92)",
    ["--agentic-line" as string]: "rgba(160, 181, 255, 0.16)",
    ["--agentic-ink" as string]: "#f7f8ff",
    ["--agentic-muted" as string]: "rgba(228, 235, 255, 0.72)",
    ["--agentic-soft" as string]: "rgba(228, 235, 255, 0.12)",
    ["--agentic-cyan" as string]: "#61d0ff",
    ["--agentic-pink" as string]: "#ff4ccb",
    ["--agentic-lime" as string]: "#7dffa9",
    ["--agentic-violet" as string]: "#7564ff",
    ["--agentic-glow-cyan" as string]: "rgba(97, 208, 255, 0.28)",
    ["--agentic-glow-pink" as string]: "rgba(255, 76, 203, 0.24)",
    ["--agentic-font-display" as string]: "\"Iowan Old Style\", \"Palatino Linotype\", \"Book Antiqua\", Georgia, serif",
    ["--agentic-font-mono" as string]: "\"SFMono-Regular\", \"JetBrains Mono\", \"Menlo\", monospace"
  };
}

function SectionIntro({
  eyebrow,
  title,
  body
}: {
  eyebrow: string;
  title: string;
  body: string;
}) {
  return (
    <div className="max-w-3xl">
      <Reveal preset="metric">
        <div className="inline-flex items-center gap-2 rounded-full border border-[var(--agentic-line)] bg-white/[0.04] px-4 py-2 text-[10px] uppercase tracking-[0.34em] text-[var(--agentic-muted)] backdrop-blur-xl">
          <Sparkles className="h-3.5 w-3.5 text-[var(--agentic-cyan)]" />
          {eyebrow}
        </div>
      </Reveal>
      <RevealText
        as="h2"
        className="mt-5 max-w-[11ch] text-[clamp(2.6rem,5.3vw,5.25rem)] leading-[0.9] tracking-[-0.06em] text-[var(--agentic-ink)] [font-family:var(--agentic-font-display)]"
      >
        {title}
      </RevealText>
      <Reveal as="p" className="mt-5 text-base leading-8 text-[var(--agentic-muted)] sm:text-lg" preset="text">
        {body}
      </Reveal>
    </div>
  );
}

function WaitlistForm({
  buttonLabel,
  compact = false
}: {
  buttonLabel: string;
  compact?: boolean;
}) {
  const [email, setEmail] = useState("");
  const [submitted, setSubmitted] = useState(false);

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (!email.trim()) {
      return;
    }

    setSubmitted(true);
  }

  if (submitted) {
    return (
      <div
        className={cn(
          "rounded-[28px] border border-[rgba(125,255,169,0.24)] bg-[linear-gradient(180deg,rgba(125,255,169,0.14),rgba(125,255,169,0.07))] px-5 py-4 text-sm leading-7 text-[var(--agentic-ink)]/84 backdrop-blur-xl",
          compact ? "max-w-xl" : ""
        )}
      >
        Access request received. We will prioritize teams running live multi-step workflows.
      </div>
    );
  }

  return (
    <form
      className={cn(
        "rounded-[30px] border border-white/12 bg-white px-2 py-2 shadow-[0_24px_70px_rgba(4,6,12,0.28)]",
        compact ? "max-w-xl" : "max-w-[38rem]"
      )}
      onSubmit={handleSubmit}
    >
      <div className={cn("flex gap-2", compact ? "flex-col sm:flex-row" : "flex-col sm:flex-row")}>
        <input
          className="h-14 flex-1 rounded-[22px] border-0 bg-transparent px-4 text-base text-[#0a0d14] outline-none placeholder:text-[#687085]"
          onChange={(event) => setEmail(event.target.value)}
          placeholder="Enter your work email"
          required
          type="email"
          value={email}
        />
        <button
          className="inline-flex h-14 items-center justify-center rounded-[22px] bg-[#07090f] px-6 text-sm font-medium uppercase tracking-[0.18em] text-white transition hover:bg-black"
          type="submit"
        >
          {buttonLabel}
        </button>
      </div>
    </form>
  );
}

function toneClassName(tone: "cyan" | "pink" | "lime") {
  if (tone === "pink") {
    return "border-[rgba(255,76,203,0.22)] bg-[rgba(255,76,203,0.08)] text-[var(--agentic-pink)]";
  }

  if (tone === "lime") {
    return "border-[rgba(125,255,169,0.22)] bg-[rgba(125,255,169,0.08)] text-[var(--agentic-lime)]";
  }

  return "border-[rgba(97,208,255,0.22)] bg-[rgba(97,208,255,0.08)] text-[var(--agentic-cyan)]";
}

export function AgenticAiWaitlistDemoPage({ demo = agenticAiWaitlistDemo }: AgenticAiWaitlistDemoPageProps) {
    const { locale: demoLocale } = useLocale();
return localizeDemoNode( (
    <main
      className="min-h-screen overflow-x-hidden bg-[var(--agentic-bg)] text-[var(--agentic-ink)]"
      style={getThemeStyle()}
    >
      <div className="relative overflow-hidden">
        <div className="pointer-events-none absolute inset-0">
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_18%_22%,rgba(255,76,203,0.18),transparent_24%),radial-gradient(circle_at_82%_18%,rgba(97,208,255,0.18),transparent_24%),radial-gradient(circle_at_72%_78%,rgba(117,100,255,0.22),transparent_28%),linear-gradient(180deg,#05060c,#090b15_44%,#05060c)]" />
          <div className="absolute inset-0 bg-[linear-gradient(to_right,rgba(255,255,255,0.05)_1px,transparent_1px),linear-gradient(to_bottom,rgba(255,255,255,0.04)_1px,transparent_1px)] bg-[size:144px_144px] opacity-20" />
          <div className="agentic-scanlines absolute inset-0 opacity-35" />
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_top,rgba(255,255,255,0.08),transparent_24%)]" />
        </div>

        <div className="relative z-10 mx-auto max-w-[1620px] px-4 pb-10 pt-5 sm:px-6 lg:px-8 lg:pb-12 lg:pt-6">
          <header className="flex items-start justify-between gap-6">
            <div className="flex items-center gap-3">
              <Link
                className="inline-flex items-center gap-2 rounded-full border border-[var(--agentic-line)] bg-white/[0.04] px-4 py-2.5 text-[11px] uppercase tracking-[0.24em] text-[var(--agentic-ink)]/78 backdrop-blur-xl transition hover:-translate-y-0.5 hover:border-white/18"
                href={demo.backHref}
              >
                <ArrowLeft className="h-3.5 w-3.5" />
                Volver al catálogo
              </Link>
              <div className="hidden rounded-full border border-[var(--agentic-line)] bg-white/[0.03] px-4 py-2 text-[11px] uppercase tracking-[0.34em] text-[var(--agentic-muted)] md:block">
                {demo.footer.brandMark}
              </div>
            </div>

            <div className="hidden items-center gap-3 md:flex">
              {demo.navigation.map((item) => (
                <Link
                  className="rounded-full border border-transparent px-4 py-2 text-[11px] uppercase tracking-[0.24em] text-[var(--agentic-ink)]/58 transition hover:border-[var(--agentic-line)] hover:text-[var(--agentic-ink)]"
                  href={item.href}
                  key={item.href}
                >
                  {item.label}
                </Link>
              ))}
              <Button
                className="min-h-10 border border-[var(--agentic-line)] bg-[linear-gradient(135deg,var(--agentic-cyan),var(--agentic-pink))] px-5 text-[11px] uppercase tracking-[0.24em] text-[#07090f] shadow-[0_24px_70px_var(--agentic-glow-cyan)] hover:brightness-105"
                href="#waitlist"
                variant="ghost"
              >
                Join Waitlist
              </Button>
            </div>
          </header>

          <section className="relative min-h-[calc(100vh-6rem)] pt-10 lg:pt-14">
            <div className="grid gap-12 xl:grid-cols-[0.92fr_1.08fr] xl:items-end">
              <div className="relative z-10 max-w-[52rem]">
                <Reveal className="text-[11px] uppercase tracking-[0.36em] text-[var(--agentic-cyan)]" preset="metric">
                  {demo.hero.eyebrow}
                </Reveal>
                <div className="relative mt-6 inline-block">
                  <div
                    aria-hidden="true"
                    className="agentic-glitch pointer-events-none absolute inset-0 translate-x-[3px] -translate-y-[2px] text-[var(--agentic-pink)]/35"
                  >
                    <h1 className="max-w-[8ch] text-[clamp(3.8rem,9vw,8.45rem)] leading-[0.8] tracking-[-0.08em] [font-family:var(--agentic-font-display)]">
                      {demo.hero.title}
                    </h1>
                  </div>
                  <div
                    aria-hidden="true"
                    className="agentic-glitch-delayed pointer-events-none absolute inset-0 -translate-x-[2px] translate-y-[2px] text-[var(--agentic-cyan)]/35"
                  >
                    <h1 className="max-w-[8ch] text-[clamp(3.8rem,9vw,8.45rem)] leading-[0.8] tracking-[-0.08em] [font-family:var(--agentic-font-display)]">
                      {demo.hero.title}
                    </h1>
                  </div>
                  <RevealText
                    as="h1"
                    className="relative max-w-[8ch] text-[clamp(3.8rem,9vw,8.45rem)] leading-[0.8] tracking-[-0.08em] text-[var(--agentic-ink)] [font-family:var(--agentic-font-display)]"
                  >
                    {demo.hero.title}
                  </RevealText>
                </div>
                <Reveal as="p" className="mt-6 max-w-[43rem] text-lg leading-8 text-[var(--agentic-ink)]/86" preset="text">
                  {demo.hero.description}
                </Reveal>
                <Reveal
                  as="p"
                  className="mt-5 max-w-[42rem] text-sm leading-8 text-[var(--agentic-muted)] xl:hidden"
                  preset="text"
                  delay={0.06}
                >
                  {demo.hero.aside}
                </Reveal>

                <RevealCta className="mt-8" delay={0.12}>
                  <WaitlistForm buttonLabel={demo.pageMeta.primaryCta} />
                </RevealCta>

                <Reveal className="mt-7 flex flex-wrap gap-2.5" delay={0.16} preset="card">
                  {demo.hero.badges.map((badge) => (
                    <div
                      className="rounded-full border border-[var(--agentic-line)] bg-white/[0.04] px-4 py-2 text-[11px] uppercase tracking-[0.22em] text-[var(--agentic-ink)]/66 backdrop-blur-xl"
                      key={badge}
                    >
                      {badge}
                    </div>
                  ))}
                </Reveal>
              </div>

              <div className="relative">
                <Reveal className="absolute right-0 top-4 hidden max-w-xs xl:block" delay={0.06} preset="metric">
                  <p className="text-right text-base leading-8 text-[var(--agentic-ink)]/82">{demo.hero.aside}</p>
                </Reveal>

                <Reveal className="relative mx-auto max-w-[56rem] xl:ml-auto xl:mr-0" delay={0.08} preset="image">
                  <div className="agentic-stage relative overflow-hidden rounded-[38px] border border-[var(--agentic-line)] bg-[linear-gradient(180deg,rgba(11,15,27,0.86),rgba(7,10,18,0.94))] p-4 shadow-[0_50px_160px_rgba(2,6,16,0.58)] sm:p-5 lg:p-6">
                    <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_right,rgba(97,208,255,0.16),transparent_28%),radial-gradient(circle_at_bottom_left,rgba(255,76,203,0.14),transparent_30%)]" />
                    <div className="absolute left-6 top-6 h-2.5 w-24 rounded-full bg-[linear-gradient(90deg,var(--agentic-pink),transparent)] opacity-70" />
                    <div className="absolute right-6 top-10 h-px w-36 bg-[linear-gradient(90deg,transparent,var(--agentic-cyan))] opacity-70" />

                    <div className="relative grid gap-4 lg:grid-cols-[0.78fr_1.22fr]">
                      <div className="rounded-[30px] border border-white/10 bg-[linear-gradient(180deg,rgba(13,18,32,0.92),rgba(10,13,23,0.82))] p-5">
                        <div className="flex items-center justify-between">
                          <p className="text-[11px] uppercase tracking-[0.28em] text-[var(--agentic-muted)]">Operator graph</p>
                          <CircuitBoard className="h-4 w-4 text-[var(--agentic-cyan)]" />
                        </div>
                        <div className="relative mt-8 h-[16rem] rounded-[24px] border border-white/8 bg-[linear-gradient(180deg,rgba(255,255,255,0.03),rgba(255,255,255,0.01))]">
                          <div className="absolute left-[18%] top-[68%] h-4 w-4 rounded-full bg-[var(--agentic-pink)] shadow-[0_0_22px_rgba(255,76,203,0.8)]" />
                          <div className="absolute left-[42%] top-[44%] h-4 w-4 rounded-full bg-[var(--agentic-cyan)] shadow-[0_0_22px_rgba(97,208,255,0.8)]" />
                          <div className="absolute left-[63%] top-[55%] h-4 w-4 rounded-full bg-[var(--agentic-violet)] shadow-[0_0_22px_rgba(117,100,255,0.8)]" />
                          <div className="absolute right-[11%] top-[20%] h-4 w-4 rounded-full bg-[var(--agentic-lime)] shadow-[0_0_22px_rgba(125,255,169,0.8)]" />
                          <div className="absolute left-[20%] top-[71%] h-1 w-[28%] -rotate-[61deg] rounded-full bg-[linear-gradient(90deg,var(--agentic-pink),var(--agentic-cyan))] opacity-85" />
                          <div className="absolute left-[44%] top-[46%] h-1 w-[23%] rotate-[27deg] rounded-full bg-[linear-gradient(90deg,var(--agentic-cyan),var(--agentic-violet))] opacity-85" />
                          <div className="absolute right-[15%] top-[30%] h-1 w-[18%] -rotate-[52deg] rounded-full bg-[linear-gradient(90deg,var(--agentic-violet),var(--agentic-lime))] opacity-85" />
                          <div className="absolute inset-5 rounded-[20px] border border-dashed border-white/8" />
                        </div>
                      </div>

                      <div className="grid gap-4">
                        <div className="rounded-[30px] border border-white/10 bg-[linear-gradient(180deg,rgba(13,18,32,0.94),rgba(10,13,23,0.82))] p-5">
                          <div className="flex items-center justify-between gap-4">
                            <div>
                              <p className="text-[11px] uppercase tracking-[0.28em] text-[var(--agentic-muted)]">Control plane</p>
                              <h2 className="mt-3 max-w-[12ch] text-[clamp(2rem,4vw,3.5rem)] leading-[0.88] tracking-[-0.055em] text-[var(--agentic-ink)] [font-family:var(--agentic-font-display)]">
                                Multi-agent execution with policy at the core.
                              </h2>
                            </div>
                            <div className="agentic-float rounded-full border border-[var(--agentic-line)] bg-white/[0.06] p-3">
                              <Radar className="h-5 w-5 text-[var(--agentic-cyan)]" />
                            </div>
                          </div>
                          <div className="mt-6 grid gap-3 sm:grid-cols-3">
                            {demo.hero.previewStats.map((stat) => (
                              <div
                                className="rounded-[22px] border border-white/10 bg-white/[0.03] px-4 py-4"
                                key={stat.label}
                              >
                                <div
                                  className={cn(
                                    "inline-flex rounded-full border px-3 py-1 text-[10px] uppercase tracking-[0.26em]",
                                    toneClassName(stat.tone)
                                  )}
                                >
                                  {stat.label}
                                </div>
                                <p className="mt-4 text-[2rem] leading-none tracking-[-0.05em] text-[var(--agentic-ink)]">
                                  {stat.value}
                                </p>
                              </div>
                            ))}
                          </div>
                        </div>

                        <div className="grid gap-4 sm:grid-cols-2">
                          <div className="rounded-[28px] border border-white/10 bg-[linear-gradient(180deg,rgba(13,18,32,0.94),rgba(10,13,23,0.82))] p-5">
                            <p className="text-[11px] uppercase tracking-[0.28em] text-[var(--agentic-muted)]">Execution surface</p>
                            <div className="mt-5 space-y-3">
                              {["Policy engine online", "Approval routes connected", "Fallbacks resolved"].map((item) => (
                                <div
                                  className="flex items-center justify-between rounded-[18px] border border-white/8 bg-white/[0.03] px-4 py-3 text-sm text-[var(--agentic-ink)]/76"
                                  key={item}
                                >
                                  <span>{item}</span>
                                  <ChevronRight className="h-4 w-4 text-[var(--agentic-cyan)]" />
                                </div>
                              ))}
                            </div>
                          </div>
                          <div className="rounded-[28px] border border-white/10 bg-[linear-gradient(180deg,rgba(13,18,32,0.94),rgba(10,13,23,0.82))] p-5">
                            <p className="text-[11px] uppercase tracking-[0.28em] text-[var(--agentic-muted)]">Operator telemetry</p>
                            <div className="mt-5 grid gap-3">
                              {demo.hero.trustBar.map((item) => (
                                <div
                                  className="rounded-[18px] border border-white/8 bg-white/[0.03] px-4 py-3 text-sm leading-7 text-[var(--agentic-ink)]/72"
                                  key={item}
                                >
                                  {item}
                                </div>
                              ))}
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                </Reveal>
              </div>
            </div>

            <Reveal className="relative mt-10" delay={0.18} preset="card">
              <div className="grid gap-4 border-t border-white/10 pt-8 md:grid-cols-3 md:gap-6 lg:pt-10">
                {demo.hero.metrics.map((metric, index) => (
                  <div className="text-center md:text-left" key={metric.label}>
                    <p
                      className={cn(
                        "text-[clamp(3rem,7vw,5.6rem)] font-extralight leading-none tracking-[-0.08em] text-[var(--agentic-ink)]",
                        index === 1 ? "md:text-center" : "",
                        index === 2 ? "md:text-right" : ""
                      )}
                    >
                      {metric.value}
                    </p>
                    <p
                      className={cn(
                        "mt-3 text-[11px] uppercase tracking-[0.3em] text-[var(--agentic-muted)]",
                        index === 1 ? "md:text-center" : "",
                        index === 2 ? "md:text-right" : ""
                      )}
                    >
                      {metric.label}
                    </p>
                  </div>
                ))}
              </div>
            </Reveal>
          </section>
        </div>
      </div>

      <div className="relative z-10 space-y-16 pb-18 lg:space-y-24 lg:pb-24">
        <section className="mx-auto max-w-[1620px] px-4 sm:px-6 lg:px-8" id="value">
          <SectionIntro eyebrow={demo.valueProps.eyebrow} title={demo.valueProps.heading} body={demo.valueProps.body} />
          <div className="mt-8 grid gap-4 lg:grid-cols-3">
            {demo.valueProps.items.map((item, index) => (
              <Reveal
                className="rounded-[32px] border border-[var(--agentic-line)] bg-[linear-gradient(180deg,rgba(11,15,27,0.86),rgba(7,10,18,0.94))] p-6 shadow-[0_26px_90px_rgba(3,7,17,0.34)] sm:p-7"
                delay={index * 0.05}
                key={item.title}
                preset="card"
              >
                <p className="text-[10px] uppercase tracking-[0.28em] text-[var(--agentic-cyan)]">{item.accent}</p>
                <h3 className="mt-4 max-w-[12ch] text-[2.15rem] leading-[0.92] tracking-[-0.05em] text-[var(--agentic-ink)] [font-family:var(--agentic-font-display)]">
                  {item.title}
                </h3>
                <p className="mt-4 text-sm leading-8 text-[var(--agentic-muted)]">{item.body}</p>
              </Reveal>
            ))}
          </div>
        </section>

        <section className="mx-auto max-w-[1620px] px-4 sm:px-6 lg:px-8" id="capabilities">
          <SectionIntro eyebrow={demo.capabilities.eyebrow} title={demo.capabilities.heading} body={demo.capabilities.body} />
          <div className="mt-8 grid gap-4 lg:grid-cols-2">
            {demo.capabilities.items.map((item, index) => {
              const icon = [Bot, ChartNoAxesCombined, ShieldCheck, Layers3][index] ?? Bot;
              const Icon = icon;

              return (
                <Reveal
                  className="group rounded-[32px] border border-[var(--agentic-line)] bg-[linear-gradient(180deg,rgba(11,15,27,0.86),rgba(7,10,18,0.94))] p-6 shadow-[0_26px_90px_rgba(3,7,17,0.34)] sm:p-7"
                  delay={index * 0.05}
                  key={item.title}
                  preset="card"
                >
                  <div className="flex items-start justify-between gap-5">
                    <div className="rounded-[20px] border border-[var(--agentic-line)] bg-white/[0.04] p-3">
                      <Icon className="h-5 w-5 text-[var(--agentic-cyan)]" />
                    </div>
                    <div className="rounded-full border border-[rgba(97,208,255,0.2)] bg-[rgba(97,208,255,0.08)] px-4 py-2 text-[10px] uppercase tracking-[0.26em] text-[var(--agentic-cyan)]">
                      {item.metric}
                    </div>
                  </div>
                  <h3 className="mt-6 max-w-[12ch] text-[2.2rem] leading-[0.9] tracking-[-0.05em] text-[var(--agentic-ink)] [font-family:var(--agentic-font-display)]">
                    {item.title}
                  </h3>
                  <p className="mt-4 text-sm leading-8 text-[var(--agentic-muted)]">{item.body}</p>
                  <div className="mt-6 flex flex-wrap gap-2.5">
                    {item.tags.map((tag) => (
                      <div
                        className="rounded-full border border-white/10 bg-white/[0.04] px-4 py-2 text-[11px] uppercase tracking-[0.22em] text-[var(--agentic-ink)]/62"
                        key={tag}
                      >
                        {tag}
                      </div>
                    ))}
                  </div>
                </Reveal>
              );
            })}
          </div>
        </section>

        <section className="mx-auto max-w-[1620px] px-4 sm:px-6 lg:px-8" id="workflow">
          <SectionIntro eyebrow={demo.workflow.eyebrow} title={demo.workflow.heading} body={demo.workflow.body} />
          <div className="mt-8 grid gap-4 xl:grid-cols-[1.08fr_0.92fr]">
            <div className="grid gap-4">
              {demo.workflow.steps.map((step, index) => (
                <Reveal
                  className="rounded-[32px] border border-[var(--agentic-line)] bg-[linear-gradient(180deg,rgba(11,15,27,0.86),rgba(7,10,18,0.94))] p-6 shadow-[0_26px_90px_rgba(3,7,17,0.34)] sm:p-7"
                  delay={index * 0.05}
                  key={step.step}
                  preset="card"
                >
                  <div className="grid gap-6 lg:grid-cols-[auto_1fr]">
                    <div className="text-[4rem] leading-none tracking-[-0.08em] text-[var(--agentic-ink)]/22 [font-family:var(--agentic-font-display)]">
                      {step.step}
                    </div>
                    <div>
                      <h3 className="text-[2rem] leading-[0.92] tracking-[-0.05em] text-[var(--agentic-ink)] [font-family:var(--agentic-font-display)]">
                        {step.title}
                      </h3>
                      <p className="mt-4 text-sm leading-8 text-[var(--agentic-muted)]">{step.body}</p>
                      <div className="mt-5 flex flex-wrap gap-2.5">
                        {step.outputs.map((output) => (
                          <div
                            className="rounded-full border border-white/10 bg-white/[0.04] px-4 py-2 text-[11px] uppercase tracking-[0.22em] text-[var(--agentic-ink)]/62"
                            key={output}
                          >
                            {output}
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>
                </Reveal>
              ))}
            </div>

            <Reveal
              className="rounded-[36px] border border-[var(--agentic-line)] bg-[linear-gradient(180deg,rgba(11,15,27,0.9),rgba(7,10,18,0.96))] p-6 shadow-[0_32px_110px_rgba(3,7,17,0.4)] sm:p-7"
              delay={0.12}
              preset="image"
            >
              <p className="text-[11px] uppercase tracking-[0.28em] text-[var(--agentic-muted)]">Signal routing</p>
              <div className="relative mt-6 overflow-hidden rounded-[28px] border border-white/8 bg-[linear-gradient(180deg,rgba(255,255,255,0.03),rgba(255,255,255,0.01))] p-5">
                <div className="absolute inset-0 bg-[linear-gradient(135deg,rgba(97,208,255,0.08),transparent_34%,rgba(255,76,203,0.08))]" />
                <div className="relative grid gap-5">
                  <div className="flex items-center gap-3">
                    <div className="rounded-full border border-[rgba(97,208,255,0.2)] bg-[rgba(97,208,255,0.08)] p-3">
                      <Workflow className="h-4 w-4 text-[var(--agentic-cyan)]" />
                    </div>
                    <div>
                      <p className="text-[10px] uppercase tracking-[0.28em] text-[var(--agentic-cyan)]">State graph</p>
                      <p className="mt-2 text-sm leading-7 text-[var(--agentic-muted)]">
                        Every workflow keeps memory, approvals, exceptions, and write-backs in the same execution graph.
                      </p>
                    </div>
                  </div>

                  <div className="grid gap-3">
                    {[
                      { label: "Observe", icon: Radar, tone: "cyan" as const },
                      { label: "Plan", icon: Bot, tone: "pink" as const },
                      { label: "Act", icon: Zap, tone: "lime" as const },
                      { label: "Report", icon: ShieldCheck, tone: "cyan" as const }
                    ].map((item) => {
                      const Icon = item.icon;
                      return (
                        <div
                          className="flex items-center gap-4 rounded-[22px] border border-white/8 bg-white/[0.04] px-4 py-4"
                          key={item.label}
                        >
                          <div className={cn("rounded-full border p-2.5", toneClassName(item.tone))}>
                            <Icon className="h-4 w-4" />
                          </div>
                          <div className="flex-1">
                            <p className="text-[11px] uppercase tracking-[0.26em] text-[var(--agentic-ink)]/56">{item.label}</p>
                            <div className="mt-2 h-2 rounded-full bg-white/[0.06]">
                              <div
                                className={cn(
                                  "h-2 rounded-full",
                                  item.tone === "pink"
                                    ? "w-[72%] bg-[linear-gradient(90deg,var(--agentic-pink),#ff9ae3)]"
                                    : item.tone === "lime"
                                    ? "w-[84%] bg-[linear-gradient(90deg,var(--agentic-lime),#d1ffe1)]"
                                    : "w-[78%] bg-[linear-gradient(90deg,var(--agentic-cyan),#c4f0ff)]"
                                )}
                              />
                            </div>
                          </div>
                        </div>
                      );
                    })}
                  </div>
                </div>
              </div>
            </Reveal>
          </div>
        </section>

        <section className="mx-auto max-w-[1620px] px-4 sm:px-6 lg:px-8" id="proof">
          <SectionIntro eyebrow={demo.proof.eyebrow} title={demo.proof.heading} body={demo.proof.body} />
          <div className="mt-8 grid gap-4 xl:grid-cols-[0.9fr_1.1fr]">
            <Reveal
              className="rounded-[36px] border border-[var(--agentic-line)] bg-[linear-gradient(180deg,rgba(11,15,27,0.9),rgba(7,10,18,0.96))] p-6 shadow-[0_32px_110px_rgba(3,7,17,0.4)] sm:p-7"
              preset="image"
            >
              <p className="text-[11px] uppercase tracking-[0.28em] text-[var(--agentic-muted)]">Pilot signals</p>
              <div className="mt-6 grid gap-4">
                {demo.proof.metrics.map((item, index) => (
                  <div className="rounded-[26px] border border-white/8 bg-white/[0.03] p-5" key={item.label}>
                    <div className="flex items-end justify-between gap-4">
                      <p className="text-[clamp(2.9rem,5vw,4.9rem)] leading-none tracking-[-0.07em] text-[var(--agentic-ink)]">
                        {item.value}
                      </p>
                      <div
                        className={cn(
                          "h-2 w-20 rounded-full",
                          index === 0
                            ? "bg-[linear-gradient(90deg,var(--agentic-cyan),transparent)]"
                            : index === 1
                            ? "bg-[linear-gradient(90deg,var(--agentic-pink),transparent)]"
                            : "bg-[linear-gradient(90deg,var(--agentic-lime),transparent)]"
                        )}
                      />
                    </div>
                    <p className="mt-3 text-[11px] uppercase tracking-[0.28em] text-[var(--agentic-ink)]/62">{item.label}</p>
                    <p className="mt-4 text-sm leading-8 text-[var(--agentic-muted)]">{item.detail}</p>
                  </div>
                ))}
              </div>
            </Reveal>

            <div className="grid gap-4">
              <Reveal
                className="rounded-[36px] border border-[var(--agentic-line)] bg-[linear-gradient(180deg,rgba(11,15,27,0.9),rgba(7,10,18,0.96))] p-6 shadow-[0_32px_110px_rgba(3,7,17,0.4)] sm:p-7"
                delay={0.04}
                preset="card"
              >
                <p className="text-[11px] uppercase tracking-[0.28em] text-[var(--agentic-muted)]">Design partners</p>
                <div className="mt-6 flex flex-wrap gap-3">
                  {demo.proof.logos.map((logo) => (
                    <div
                      className="rounded-full border border-white/10 bg-white/[0.04] px-4 py-2 text-[11px] uppercase tracking-[0.28em] text-[var(--agentic-ink)]/62"
                      key={logo}
                    >
                      {logo}
                    </div>
                  ))}
                </div>
              </Reveal>

              <div className="grid gap-4 lg:grid-cols-2">
                {demo.proof.testimonials.map((item, index) => (
                  <Reveal
                    className="rounded-[32px] border border-[var(--agentic-line)] bg-[linear-gradient(180deg,rgba(11,15,27,0.9),rgba(7,10,18,0.96))] p-6 shadow-[0_32px_110px_rgba(3,7,17,0.4)]"
                    delay={0.08 + index * 0.05}
                    key={item.author}
                    preset="card"
                  >
                    <p className="text-[2rem] leading-[0.92] tracking-[-0.05em] text-[var(--agentic-ink)] [font-family:var(--agentic-font-display)]">
                      “
                    </p>
                    <p className="mt-4 text-sm leading-8 text-[var(--agentic-ink)]/82">{item.quote}</p>
                    <div className="mt-6 border-t border-white/10 pt-5">
                      <p className="text-[11px] uppercase tracking-[0.26em] text-[var(--agentic-ink)]/56">{item.author}</p>
                      <p className="mt-2 text-sm text-[var(--agentic-muted)]">{item.role}</p>
                    </div>
                  </Reveal>
                ))}
              </div>
            </div>
          </div>
        </section>

        <section className="mx-auto max-w-[1620px] px-4 sm:px-6 lg:px-8" id="waitlist">
          <Reveal
            className="relative overflow-hidden rounded-[40px] border border-[var(--agentic-line)] bg-[linear-gradient(180deg,rgba(12,16,30,0.92),rgba(7,10,18,0.98))] p-6 shadow-[0_48px_160px_rgba(2,6,16,0.56)] sm:p-8 lg:p-10"
            preset="image"
          >
            <div className="absolute inset-0 bg-[radial-gradient(circle_at_12%_16%,rgba(255,76,203,0.16),transparent_22%),radial-gradient(circle_at_85%_18%,rgba(97,208,255,0.16),transparent_24%),linear-gradient(135deg,rgba(255,255,255,0.02),transparent_62%)]" />
            <div className="relative grid gap-8 xl:grid-cols-[0.9fr_1.1fr] xl:items-end">
              <div>
                <div className="inline-flex items-center gap-2 rounded-full border border-[var(--agentic-line)] bg-white/[0.04] px-4 py-2 text-[10px] uppercase tracking-[0.34em] text-[var(--agentic-muted)]">
                  <Sparkles className="h-3.5 w-3.5 text-[var(--agentic-pink)]" />
                  {demo.waitlist.eyebrow}
                </div>
                <h2 className="mt-5 max-w-[11ch] text-[clamp(2.9rem,5.5vw,5.4rem)] leading-[0.88] tracking-[-0.06em] text-[var(--agentic-ink)] [font-family:var(--agentic-font-display)]">
                  {demo.waitlist.heading}
                </h2>
                <p className="mt-5 max-w-[44rem] text-base leading-8 text-[var(--agentic-muted)] sm:text-lg">{demo.waitlist.body}</p>
                <div className="mt-6 grid gap-3">
                  {demo.waitlist.bullets.map((bullet) => (
                    <div
                      className="flex items-start gap-3 rounded-[22px] border border-white/10 bg-white/[0.04] px-4 py-4 text-sm leading-7 text-[var(--agentic-ink)]/78"
                      key={bullet}
                    >
                      <ArrowRight className="mt-1 h-4 w-4 shrink-0 text-[var(--agentic-cyan)]" />
                      <span>{bullet}</span>
                    </div>
                  ))}
                </div>
              </div>

              <div className="rounded-[32px] border border-white/10 bg-white/[0.04] p-5 backdrop-blur-2xl sm:p-6">
                <p className="text-[11px] uppercase tracking-[0.28em] text-[var(--agentic-cyan)]">Waitlist request</p>
                <p className="mt-4 text-sm leading-8 text-[var(--agentic-muted)]">{demo.waitlist.note}</p>
                <div className="mt-6">
                  <WaitlistForm buttonLabel="Claim access" compact />
                </div>
                <div className="mt-6 flex flex-wrap gap-2.5">
                  {["Operators only", "Sandbox preview", "Private onboarding"].map((item) => (
                    <div
                      className="rounded-full border border-white/10 bg-white/[0.04] px-4 py-2 text-[11px] uppercase tracking-[0.22em] text-[var(--agentic-ink)]/62"
                      key={item}
                    >
                      {item}
                    </div>
                  ))}
                </div>
                <div className="mt-8 flex flex-wrap gap-3">
                  <Button
                    className="min-h-12 border border-[var(--agentic-line)] bg-[linear-gradient(135deg,var(--agentic-cyan),var(--agentic-pink))] px-7 text-[12px] uppercase tracking-[0.24em] text-[#07090f] shadow-[0_24px_70px_var(--agentic-glow-cyan)] hover:brightness-105"
                    href={demo.quoteHref}
                    variant="ghost"
                  >
                    Request this demo
                  </Button>
                  <Button
                    className="min-h-12 border border-[var(--agentic-line)] bg-white/[0.04] px-7 text-[12px] uppercase tracking-[0.24em] text-[var(--agentic-ink)]/84 hover:bg-white/[0.08]"
                    href="#capabilities"
                    variant="ghost"
                  >
                    Review capabilities
                  </Button>
                </div>
              </div>
            </div>
          </Reveal>
        </section>

        <footer className="mx-auto max-w-[1620px] px-4 pb-10 sm:px-6 lg:px-8 lg:pb-14">
          <div className="flex flex-col gap-6 border-t border-white/10 pt-8 lg:flex-row lg:items-end lg:justify-between">
            <div>
              <p className="text-[11px] uppercase tracking-[0.34em] text-[var(--agentic-cyan)]">{demo.footer.brandMark}</p>
              <p className="mt-4 max-w-[38rem] text-sm leading-8 text-[var(--agentic-muted)]">{demo.footer.statement}</p>
            </div>
            <div className="flex flex-wrap gap-3">
              {demo.footer.links.map((item) => (
                <Link
                  className="rounded-full border border-white/10 bg-white/[0.04] px-4 py-2 text-[11px] uppercase tracking-[0.22em] text-[var(--agentic-ink)]/64 transition hover:border-[var(--agentic-line)] hover:text-[var(--agentic-ink)]"
                  href={item.href}
                  key={item.href}
                >
                  {item.label}
                </Link>
              ))}
            </div>
          </div>
        </footer>
      </div>

      <style jsx>{`
        .agentic-stage::before {
          content: "";
          position: absolute;
          inset: 0;
          background:
            linear-gradient(180deg, rgba(255, 255, 255, 0.06), transparent 18%),
            repeating-linear-gradient(
              180deg,
              rgba(255, 255, 255, 0.03) 0,
              rgba(255, 255, 255, 0.03) 1px,
              transparent 1px,
              transparent 18px
            );
          opacity: 0.34;
          mix-blend-mode: screen;
          pointer-events: none;
        }

        .agentic-scanlines {
          background: repeating-linear-gradient(
            180deg,
            rgba(255, 255, 255, 0.03) 0,
            rgba(255, 255, 255, 0.03) 1px,
            transparent 1px,
            transparent 6px
          );
          animation: scan-drift 14s linear infinite;
        }

        .agentic-glitch {
          animation: glitch-shift 4.5s steps(2) infinite;
        }

        .agentic-glitch-delayed {
          animation: glitch-shift-alt 5.2s steps(2) infinite;
        }

        .agentic-float {
          animation: hover-float 6s ease-in-out infinite;
        }

        @keyframes scan-drift {
          0% {
            transform: translateY(0);
          }
          100% {
            transform: translateY(18px);
          }
        }

        @keyframes hover-float {
          0%,
          100% {
            transform: translateY(0px);
          }
          50% {
            transform: translateY(-6px);
          }
        }

        @keyframes glitch-shift {
          0%,
          90%,
          100% {
            transform: translate(0);
            opacity: 0.26;
          }
          92% {
            transform: translate(4px, -3px);
            opacity: 0.36;
          }
          94% {
            transform: translate(-3px, 2px);
            opacity: 0.22;
          }
        }

        @keyframes glitch-shift-alt {
          0%,
          88%,
          100% {
            transform: translate(0);
            opacity: 0.26;
          }
          89% {
            transform: translate(-4px, 2px);
            opacity: 0.34;
          }
          91% {
            transform: translate(2px, -2px);
            opacity: 0.18;
          }
        }
      `}</style>
    </main>
  ), { locale: demoLocale });
}
