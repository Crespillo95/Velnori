import Link from "next/link";
import type { CSSProperties, ReactNode } from "react";
import type { LucideIcon } from "lucide-react";
import {
  Activity,
  ArrowLeft,
  ArrowUpRight,
  BellRing,
  CalendarDays,
  ChevronRight,
  CircleAlert,
  Clock3,
  FileClock,
  LayoutDashboard,
  PawPrint,
  Search,
  ShieldCheck,
  Stethoscope,
  Syringe,
  Users
} from "lucide-react";

import {
  getSimilarRequestHrefFromQuoteHref,
  shouldUseDocumentNavigationHref
} from "@/lib/marketing/similar-request";
import { cn } from "@/lib/utils";
import { vetClinicCrmDemo, type VetClinicCrmDemoDefinition } from "@/lib/demo/vet-clinic-crm-demo";
import { useLocale } from "@/components/i18n/locale-provider";
import { localizeDemoNode } from "@/lib/i18n/demo-translations";

type VetClinicCrmDemoPageProps = {
  demo?: VetClinicCrmDemoDefinition;
};

const containerClass = "mx-auto w-full max-w-[1720px] px-4 py-4 sm:px-6 lg:px-8 lg:py-6";

const toneClassMap = {
  primary: "border-[rgba(43,181,199,0.2)] bg-[rgba(39,181,198,0.12)] text-[color:var(--vet-accent-strong)]",
  success: "border-[rgba(33,163,128,0.18)] bg-[rgba(33,163,128,0.12)] text-[color:var(--vet-success)]",
  warning: "border-[rgba(245,153,72,0.18)] bg-[rgba(245,153,72,0.12)] text-[color:var(--vet-warning)]"
} as const;

const scheduleToneClassMap = {
  sky: "border-[rgba(52,152,219,0.16)] bg-[rgba(52,152,219,0.1)] text-[color:var(--vet-blue-strong)]",
  amber: "border-[rgba(245,153,72,0.18)] bg-[rgba(245,153,72,0.12)] text-[color:var(--vet-warning)]",
  emerald: "border-[rgba(33,163,128,0.18)] bg-[rgba(33,163,128,0.12)] text-[color:var(--vet-success)]",
  slate: "border-[rgba(15,29,53,0.08)] bg-[rgba(15,29,53,0.06)] text-[color:var(--vet-ink-soft)]"
} as const;

const reminderToneClassMap = {
  danger: "border-[rgba(238,93,115,0.18)] bg-[rgba(238,93,115,0.11)] text-[color:var(--vet-danger)]",
  warning: "border-[rgba(245,153,72,0.18)] bg-[rgba(245,153,72,0.11)] text-[color:var(--vet-warning)]",
  info: "border-[rgba(39,181,198,0.18)] bg-[rgba(39,181,198,0.11)] text-[color:var(--vet-accent-strong)]"
} as const;

const pipelineToneClassMap = {
  teal: "bg-[linear-gradient(90deg,#2fbcc9,#8de1df)]",
  blue: "bg-[linear-gradient(90deg,#5c88ff,#93b2ff)]",
  amber: "bg-[linear-gradient(90deg,#f59d48,#f8cb8d)]",
  slate: "bg-[linear-gradient(90deg,#7f8ca7,#b4bfd3)]"
} as const;

const activityToneClassMap = {
  teal: "bg-[rgba(39,181,198,0.12)] text-[color:var(--vet-accent-strong)]",
  violet: "bg-[rgba(116,110,245,0.12)] text-[#655CF1]",
  amber: "bg-[rgba(245,153,72,0.12)] text-[color:var(--vet-warning)]"
} as const;

const supplyToneClassMap = {
  ok: "bg-[rgba(33,163,128,0.12)] text-[color:var(--vet-success)]",
  watch: "bg-[rgba(245,153,72,0.12)] text-[color:var(--vet-warning)]"
} as const;

function getThemeStyle(): CSSProperties {
  return {
    colorScheme: "light",
    ["--vet-bg" as string]: "#eef3f8",
    ["--vet-bg-soft" as string]: "#f6f9fc",
    ["--vet-sidebar" as string]: "#f3f7fb",
    ["--vet-panel" as string]: "rgba(255,255,255,0.86)",
    ["--vet-panel-strong" as string]: "#ffffff",
    ["--vet-line" as string]: "rgba(159,178,197,0.26)",
    ["--vet-line-strong" as string]: "rgba(159,178,197,0.38)",
    ["--vet-ink" as string]: "#15263f",
    ["--vet-ink-soft" as string]: "#5e728f",
    ["--vet-muted" as string]: "#71839f",
    ["--vet-accent" as string]: "#dbf6f5",
    ["--vet-accent-strong" as string]: "#1f8fa5",
    ["--vet-blue-strong" as string]: "#5074de",
    ["--vet-success" as string]: "#20956f",
    ["--vet-warning" as string]: "#d57a24",
    ["--vet-danger" as string]: "#d85f70",
    ["--vet-shadow" as string]: "0 32px 90px rgba(16, 35, 61, 0.12)",
    ["--vet-shadow-soft" as string]: "0 18px 48px rgba(16, 35, 61, 0.08)"
  };
}

function AppPanel({
  children,
  className,
  strong = false
}: {
  children: ReactNode;
  className?: string;
  strong?: boolean;
}) {
  return (
    <div
      className={cn(
        "motion-surface rounded-[28px] border backdrop-blur-xl",
        strong
          ? "border-[color:var(--vet-line-strong)] bg-[color:var(--vet-panel-strong)] shadow-[var(--vet-shadow)]"
          : "border-[color:var(--vet-line)] bg-[color:var(--vet-panel)] shadow-[var(--vet-shadow-soft)]",
        className
      )}
    >
      {children}
    </div>
  );
}

function ActionButton({
  href,
  children,
  variant = "primary",
  className
}: {
  href: string;
  children: ReactNode;
  variant?: "primary" | "secondary";
  className?: string;
}) {
  const classes = cn(
    "motion-pill inline-flex min-h-12 items-center justify-center gap-2 rounded-full px-6 text-sm font-medium tracking-[0.04em] transition duration-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[rgba(31,143,165,0.22)]",
    variant === "primary"
      ? "bg-[linear-gradient(135deg,#18395f,#2fbcc9)] text-white shadow-[0_20px_40px_rgba(21,38,63,0.18)]"
      : "border border-[color:var(--vet-line-strong)] bg-white/72 text-[color:var(--vet-ink)] hover:bg-white",
    className
  );

  if (shouldUseDocumentNavigationHref(href)) {
    return (
      <a className={classes} href={href}>
        {children}
      </a>
    );
  }

  return (
    <Link className={classes} href={href}>
      {children}
    </Link>
  );
}

function SidebarItem({
  icon: Icon,
  label,
  active = false
}: {
  icon: LucideIcon;
  label: string;
  active?: boolean;
}) {
  return (
    <button
      className={cn(
        "motion-pill flex w-full items-center gap-3 rounded-2xl px-4 py-3 text-left text-sm font-medium transition duration-200",
        active
          ? "bg-[linear-gradient(135deg,rgba(21,57,95,0.98),rgba(47,188,201,0.92))] text-white shadow-[0_18px_38px_rgba(21,38,63,0.16)]"
          : "text-[color:var(--vet-ink-soft)] hover:bg-white/70 hover:text-[color:var(--vet-ink)]"
      )}
      type="button"
    >
      <span
        className={cn(
          "inline-flex h-10 w-10 items-center justify-center rounded-2xl",
          active ? "bg-white/14" : "bg-[rgba(39,181,198,0.09)] text-[color:var(--vet-accent-strong)]"
        )}
      >
        <Icon className="h-4.5 w-4.5" />
      </span>
      <span>{label}</span>
    </button>
  );
}

function SectionHeading({
  eyebrow,
  title,
  detail
}: {
  eyebrow: string;
  title: string;
  detail?: string;
}) {
  return (
    <div className="flex flex-wrap items-start justify-between gap-4">
      <div>
        <p className="text-[11px] font-semibold uppercase tracking-[0.28em] text-[color:var(--vet-accent-strong)]">{eyebrow}</p>
        <h2 className="mt-3 text-[1.5rem] font-semibold leading-tight tracking-[-0.03em] text-[color:var(--vet-ink)] sm:text-[1.7rem]">
          {title}
        </h2>
      </div>
      {detail ? <p className="max-w-[26rem] text-sm leading-7 text-[color:var(--vet-muted)]">{detail}</p> : null}
    </div>
  );
}

function MetricCard({
  label,
  value,
  delta,
  tone
}: {
  label: string;
  value: string;
  delta: string;
  tone: keyof typeof toneClassMap;
}) {
  return (
    <AppPanel className="p-5 transition duration-300 hover:-translate-y-0.5 hover:shadow-[0_26px_50px_rgba(16,35,61,0.1)]">
      <div className="flex items-start justify-between gap-4">
        <div>
          <p className="text-[11px] font-semibold uppercase tracking-[0.24em] text-[color:var(--vet-muted)]">{label}</p>
          <p className="mt-3 text-[1.95rem] font-semibold leading-none tracking-[-0.04em] text-[color:var(--vet-ink)]">{value}</p>
        </div>
        <span className={cn("rounded-full border px-3 py-1 text-[11px] font-semibold", toneClassMap[tone])}>{delta}</span>
      </div>
    </AppPanel>
  );
}

function StatusBadge({
  children,
  className
}: {
  children: ReactNode;
  className: string;
}) {
  return <span className={cn("inline-flex rounded-full border px-3 py-1 text-[11px] font-semibold", className)}>{children}</span>;
}

function AvatarPill({ name, detail }: { name: string; detail: string }) {
  const initials = name
    .split(" ")
    .map((chunk) => chunk[0])
    .join("")
    .slice(0, 2)
    .toUpperCase();

  return (
    <div className="flex items-center gap-3">
      <span className="inline-flex h-11 w-11 items-center justify-center rounded-2xl bg-[linear-gradient(135deg,#18395f,#2fbcc9)] text-sm font-semibold text-white">
        {initials}
      </span>
      <div>
        <p className="text-sm font-semibold text-[color:var(--vet-ink)]">{name}</p>
        <p className="text-xs uppercase tracking-[0.18em] text-[color:var(--vet-muted)]">{detail}</p>
      </div>
    </div>
  );
}

export function VetClinicCrmDemoPage({ demo = vetClinicCrmDemo }: VetClinicCrmDemoPageProps) {
    const { locale: demoLocale } = useLocale();
const themeStyle = getThemeStyle();
  const similarRequestHref = getSimilarRequestHrefFromQuoteHref(demo.quoteHref, {
    modelName: demo.model.name,
    modelDescription: demo.pageMeta.intro
  });

  return localizeDemoNode( (
    <main className="min-h-screen bg-[color:var(--vet-bg)] text-[color:var(--vet-ink)]" style={themeStyle}>
      <div className="pointer-events-none absolute inset-0 overflow-hidden">
        <div className="premium-orb absolute left-[-8%] top-[-10%] h-[28rem] w-[28rem] rounded-full bg-[radial-gradient(circle,rgba(39,181,198,0.14),transparent_65%)]" />
        <div className="premium-orb absolute right-[-6%] top-[12%] h-[24rem] w-[24rem] rounded-full bg-[radial-gradient(circle,rgba(80,116,222,0.12),transparent_68%)] [animation-duration:22s]" />
        <div className="premium-orb absolute bottom-[-8%] left-[18%] h-[22rem] w-[22rem] rounded-full bg-[radial-gradient(circle,rgba(33,163,128,0.09),transparent_68%)] [animation-duration:24s]" />
      </div>

      <div className={containerClass}>
        <div className="overflow-hidden rounded-[36px] border border-[color:var(--vet-line-strong)] bg-[linear-gradient(180deg,rgba(255,255,255,0.76),rgba(244,248,252,0.92))] shadow-[0_36px_120px_rgba(16,35,61,0.14)]">
          <div className="grid lg:grid-cols-[272px_minmax(0,1fr)]">
            <aside className="border-b border-[color:var(--vet-line)] bg-[color:var(--vet-sidebar)] p-5 sm:p-6 lg:min-h-[calc(100vh-3rem)] lg:border-b-0 lg:border-r">
              <div className="flex items-center justify-between gap-3">
                <Link
                  className="motion-pill inline-flex h-11 w-11 items-center justify-center rounded-2xl border border-[color:var(--vet-line-strong)] bg-white/78 text-[color:var(--vet-ink)] transition"
                  href={demo.backHref}
                >
                  <ArrowLeft className="h-4.5 w-4.5" />
                </Link>
                <span className="rounded-full border border-[color:var(--vet-line-strong)] bg-white/74 px-3 py-1 text-[11px] font-semibold uppercase tracking-[0.24em] text-[color:var(--vet-accent-strong)]">
                  Internal
                </span>
              </div>

              <div className="mt-4 rounded-[28px] bg-[linear-gradient(160deg,#18395f,#234d74_58%,#2fbcc9)] p-4 text-white shadow-[0_24px_54px_rgba(21,38,63,0.2)] sm:p-5 lg:mt-6">
                <div className="flex items-start gap-4 lg:block">
                  <div className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl bg-white/12 sm:h-12 sm:w-12">
                    <PawPrint className="h-5 w-5 sm:h-6 sm:w-6" />
                  </div>
                  <div className="min-w-0">
                    <p className="text-[10px] font-semibold uppercase tracking-[0.28em] text-white/62 sm:text-[11px]">{demo.pageMeta.badge}</p>
                    <h1 className="mt-2 text-[1.28rem] font-semibold leading-tight tracking-[-0.03em] sm:text-[1.45rem] lg:mt-3 lg:text-[1.55rem]">
                      {demo.demoTitle}
                    </h1>
                    <p className="mt-2 hidden text-sm leading-7 text-white/74 sm:block lg:mt-3">{demo.demoDescription}</p>
                  </div>
                </div>
              </div>

              <nav className="mt-4 grid grid-cols-2 gap-2 sm:grid-cols-3 lg:mt-6 lg:block lg:space-y-2">
                <SidebarItem active icon={LayoutDashboard} label="Overview" />
                <SidebarItem icon={CalendarDays} label="Appointments" />
                <SidebarItem icon={PawPrint} label="Patients" />
                <SidebarItem icon={FileClock} label="Medical records" />
                <SidebarItem icon={Users} label="Staff" />
                <SidebarItem icon={BellRing} label="Alerts" />
              </nav>

              <AppPanel className="mt-6 hidden p-4 lg:block">
                <p className="text-[11px] font-semibold uppercase tracking-[0.24em] text-[color:var(--vet-muted)]">Quick actions</p>
                <div className="mt-4 space-y-3">
                  {demo.quickActions.map((action) => (
                    <button
                      className="motion-pill flex w-full items-center justify-between rounded-2xl border border-[color:var(--vet-line)] bg-white/74 px-4 py-3 text-left transition duration-200 hover:border-[color:var(--vet-line-strong)] hover:bg-white"
                      key={action.label}
                      type="button"
                    >
                      <div>
                        <p className="text-sm font-semibold text-[color:var(--vet-ink)]">{action.label}</p>
                        <p className="mt-1 text-xs leading-6 text-[color:var(--vet-muted)]">{action.detail}</p>
                      </div>
                      <ChevronRight className="h-4.5 w-4.5 text-[color:var(--vet-muted)]" />
                    </button>
                  ))}
                </div>
              </AppPanel>

              <AppPanel className="mt-6 hidden p-4 lg:block">
                <p className="text-[11px] font-semibold uppercase tracking-[0.24em] text-[color:var(--vet-muted)]">Clinic supply status</p>
                <div className="mt-4 space-y-3">
                  {demo.supplyStatus.map((item) => (
                    <div className="flex items-center justify-between gap-3" key={item.label}>
                      <span className="text-sm text-[color:var(--vet-ink-soft)]">{item.label}</span>
                      <span className={cn("rounded-full px-3 py-1 text-[11px] font-semibold", supplyToneClassMap[item.tone])}>{item.value}</span>
                    </div>
                  ))}
                </div>
              </AppPanel>
            </aside>

            <div className="min-w-0">
              <header className="border-b border-[color:var(--vet-line)] bg-white/66 px-4 py-4 backdrop-blur-xl sm:px-6 lg:px-7">
                <div className="flex flex-col gap-4 xl:flex-row xl:items-center xl:justify-between">
                  <div>
                    <p className="text-[11px] font-semibold uppercase tracking-[0.28em] text-[color:var(--vet-accent-strong)]">
                      Veterinary operations
                    </p>
                    <h2 className="mt-2 text-[1.7rem] font-semibold leading-tight tracking-[-0.035em] text-[color:var(--vet-ink)] sm:text-[2rem]">
                      {demo.pageMeta.title}
                    </h2>
                  </div>

                  <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
                    <label className="flex min-w-0 items-center gap-3 rounded-full border border-[color:var(--vet-line-strong)] bg-white/86 px-4 py-3 text-sm text-[color:var(--vet-muted)] shadow-[0_10px_28px_rgba(16,35,61,0.06)] sm:min-w-[20rem]">
                      <Search className="h-4.5 w-4.5 text-[color:var(--vet-muted)]" />
                      <input
                        aria-label="Search"
                        className="w-full border-0 bg-transparent p-0 text-[color:var(--vet-ink)] placeholder:text-[color:var(--vet-muted)] focus:outline-none"
                        placeholder={demo.pageMeta.searchPlaceholder}
                        type="search"
                      />
                    </label>
                    <button
                      className="motion-pill inline-flex h-11 items-center justify-center rounded-full border border-[color:var(--vet-line-strong)] bg-white/82 px-4 text-sm font-medium text-[color:var(--vet-ink)] transition hover:bg-white"
                      type="button"
                    >
                      Export day
                    </button>
                    <ActionButton href={similarRequestHref}>
                      <ArrowUpRight className="h-4.5 w-4.5" />
                      Contacto
                    </ActionButton>
                  </div>
                </div>
              </header>

              <div className="space-y-4 p-4 sm:space-y-5 sm:p-6 lg:space-y-6 lg:p-7">
                <div className="flex flex-wrap gap-2">
                  {demo.navigation.map((item) => (
                    <span
                      className="motion-pill rounded-full border border-[color:var(--vet-line-strong)] bg-white/80 px-3 py-2 text-[11px] font-semibold uppercase tracking-[0.22em] text-[color:var(--vet-ink-soft)]"
                      key={item.label}
                    >
                      {item.label} · {item.value}
                    </span>
                  ))}
                </div>

                <section className="grid gap-4 2xl:grid-cols-[minmax(0,1.35fr)_360px]">
                  <AppPanel strong className="overflow-hidden p-5 sm:p-6 lg:p-7">
                    <div className="grid gap-6 xl:grid-cols-[minmax(0,1.2fr)_0.8fr]">
                      <div>
                        <p className="text-[11px] font-semibold uppercase tracking-[0.28em] text-[color:var(--vet-accent-strong)]">
                          Operations summary
                        </p>
                        <h3 className="mt-3 max-w-[18ch] text-[2rem] font-semibold leading-[0.96] tracking-[-0.045em] text-[color:var(--vet-ink)] sm:text-[2.6rem]">
                          Full clinical visibility, without losing the calm polish of a premium product.
                        </h3>
                        <p className="mt-4 max-w-[44rem] text-sm leading-8 text-[color:var(--vet-muted)]">{demo.pageMeta.intro}</p>

                        <div className="mt-6 flex flex-wrap gap-3">
                          <ActionButton href="/book">Book a consult</ActionButton>
                          <ActionButton href="/contact" variant="secondary">
                            Review this direction
                          </ActionButton>
                        </div>

                        <div className="mt-6 grid gap-3 sm:grid-cols-3">
                          {demo.heroStats.map((item) => (
                            <div className="rounded-[24px] border border-[color:var(--vet-line)] bg-[color:var(--vet-bg-soft)] p-4" key={item.label}>
                              <p className="text-[11px] font-semibold uppercase tracking-[0.22em] text-[color:var(--vet-muted)]">{item.label}</p>
                              <p className="mt-3 text-[1.55rem] font-semibold tracking-[-0.04em] text-[color:var(--vet-ink)]">{item.value}</p>
                            </div>
                          ))}
                        </div>
                      </div>

                      <div className="grid gap-3">
                        {demo.focusCards.map((card) => (
                          <div
                            className={cn(
                              "rounded-[24px] border p-4",
                              card.tone === "navy" &&
                                "border-[#24486b] bg-[linear-gradient(145deg,#18395f,#234d74)] text-white shadow-[0_24px_48px_rgba(21,38,63,0.18)]",
                              card.tone === "teal" &&
                                "border-[rgba(39,181,198,0.22)] bg-[linear-gradient(145deg,rgba(47,188,201,0.18),rgba(255,255,255,0.88))]",
                              card.tone === "mint" &&
                                "border-[rgba(33,163,128,0.18)] bg-[linear-gradient(145deg,rgba(33,163,128,0.14),rgba(255,255,255,0.88))]"
                            )}
                            key={card.title}
                          >
                            <p
                              className={cn(
                                "text-sm font-semibold leading-6",
                                card.tone === "navy" ? "text-white" : "text-[color:var(--vet-ink)]"
                              )}
                            >
                              {card.title}
                            </p>
                            <p
                              className={cn(
                                "mt-2 text-sm leading-7",
                                card.tone === "navy" ? "text-white/74" : "text-[color:var(--vet-muted)]"
                              )}
                            >
                              {card.body}
                            </p>
                          </div>
                        ))}
                      </div>
                    </div>
                  </AppPanel>

                  <AppPanel className="p-5 sm:p-6">
                    <SectionHeading
                      detail="Snapshot rapido para coordinacion, cirugia y front desk."
                      eyebrow="Live pulse"
                      title="Today at a glance"
                    />
                    <div className="mt-5 grid gap-3 sm:grid-cols-3 2xl:grid-cols-1">
                      <div className="rounded-[24px] bg-[linear-gradient(145deg,#18395f,#234d74)] p-4 text-white">
                        <p className="text-[11px] font-semibold uppercase tracking-[0.22em] text-white/60">Occupancy</p>
                        <p className="mt-3 text-[2rem] font-semibold tracking-[-0.04em]">{demo.schedule.occupancy}</p>
                        <p className="mt-2 text-sm text-white/72">Exam rooms booked for the next 4 hours.</p>
                      </div>
                      <div className="rounded-[24px] border border-[color:var(--vet-line)] bg-[color:var(--vet-bg-soft)] p-4">
                        <p className="text-[11px] font-semibold uppercase tracking-[0.22em] text-[color:var(--vet-muted)]">Average wait</p>
                        <p className="mt-3 text-[2rem] font-semibold tracking-[-0.04em] text-[color:var(--vet-ink)]">{demo.schedule.waitTime}</p>
                        <p className="mt-2 text-sm text-[color:var(--vet-muted)]">Stable versus yesterday morning peak.</p>
                      </div>
                      <div className="rounded-[24px] border border-[rgba(238,93,115,0.18)] bg-[rgba(238,93,115,0.08)] p-4">
                        <p className="text-[11px] font-semibold uppercase tracking-[0.22em] text-[color:var(--vet-danger)]">Queue</p>
                        <p className="mt-3 text-[2rem] font-semibold tracking-[-0.04em] text-[color:var(--vet-ink)]">{demo.schedule.queueLabel}</p>
                        <p className="mt-2 text-sm text-[color:var(--vet-muted)]">1 case flagged for immediate triage review.</p>
                      </div>
                    </div>
                  </AppPanel>
                </section>

                <section className="grid gap-4 sm:grid-cols-2 2xl:grid-cols-4">
                  {demo.summaryCards.map((card) => (
                    <MetricCard delta={card.delta} key={card.label} label={card.label} tone={card.tone} value={card.value} />
                  ))}
                </section>

                <section className="grid gap-4 xl:grid-cols-[minmax(0,1.28fr)_360px]">
                  <div className="space-y-4">
                    <AppPanel strong className="p-5 sm:p-6">
                      <SectionHeading
                        eyebrow="Appointments"
                        title={`Schedule board · ${demo.schedule.dayLabel}`}
                        detail="Distribucion inspirada en CRM operativo: vista densa, filas limpias y estados muy legibles."
                      />
                      <div className="mt-5 overflow-x-auto">
                        <div className="min-w-[720px] space-y-3">
                          {demo.schedule.appointments.map((item) => (
                            <div
                              className="grid items-center gap-4 rounded-[24px] border border-[color:var(--vet-line)] bg-[color:var(--vet-bg-soft)] px-4 py-4 lg:grid-cols-[88px_minmax(0,1.2fr)_minmax(0,0.9fr)_120px]"
                              key={`${item.time}-${item.petName}`}
                            >
                              <div>
                                <p className="text-lg font-semibold tracking-[-0.03em] text-[color:var(--vet-ink)]">{item.time}</p>
                                <p className="mt-1 text-xs uppercase tracking-[0.18em] text-[color:var(--vet-muted)]">{item.room}</p>
                              </div>

                              <div className="space-y-2">
                                <div className="flex flex-wrap items-center gap-2">
                                  <p className="text-sm font-semibold text-[color:var(--vet-ink)]">{item.petName}</p>
                                  <span className="text-xs text-[color:var(--vet-muted)]">· {item.owner}</span>
                                </div>
                                <p className="text-sm leading-7 text-[color:var(--vet-muted)]">{item.service}</p>
                              </div>

                              <div className="flex items-center gap-3">
                                <AvatarPill detail={item.doctor} name={item.petName} />
                              </div>

                              <div className="flex justify-start lg:justify-end">
                                <StatusBadge className={scheduleToneClassMap[item.tone]}>{item.status}</StatusBadge>
                              </div>
                            </div>
                          ))}
                        </div>
                      </div>
                    </AppPanel>

                    <AppPanel className="p-5 sm:p-6">
                      <SectionHeading
                        eyebrow="Patients"
                        title="Priority patient list"
                        detail="Tabla compacta con senal de riesgo, siguiente visita y contexto comercial del plan."
                      />
                      <div className="mt-5 overflow-x-auto">
                        <table className="min-w-[700px] w-full border-separate border-spacing-y-3">
                          <thead>
                            <tr className="text-left text-[11px] font-semibold uppercase tracking-[0.24em] text-[color:var(--vet-muted)]">
                              <th className="px-4">Patient</th>
                              <th className="px-4">Owner</th>
                              <th className="px-4">Next visit</th>
                              <th className="px-4">Plan</th>
                              <th className="px-4">Risk</th>
                            </tr>
                          </thead>
                          <tbody>
                            {demo.pets.map((pet) => (
                              <tr className="rounded-[22px] bg-[color:var(--vet-bg-soft)]" key={pet.name}>
                                <td className="rounded-l-[22px] border-y border-l border-[color:var(--vet-line)] px-4 py-4">
                                  <div className="flex items-center gap-3">
                                    <span className="inline-flex h-11 w-11 items-center justify-center rounded-2xl bg-[rgba(39,181,198,0.1)] text-[color:var(--vet-accent-strong)]">
                                      <PawPrint className="h-5 w-5" />
                                    </span>
                                    <div>
                                      <p className="text-sm font-semibold text-[color:var(--vet-ink)]">{pet.name}</p>
                                      <p className="text-xs uppercase tracking-[0.18em] text-[color:var(--vet-muted)]">
                                        {pet.species} · {pet.breed}
                                      </p>
                                    </div>
                                  </div>
                                </td>
                                <td className="border-y border-[color:var(--vet-line)] px-4 py-4 text-sm text-[color:var(--vet-ink-soft)]">
                                  {pet.owner}
                                </td>
                                <td className="border-y border-[color:var(--vet-line)] px-4 py-4 text-sm text-[color:var(--vet-ink-soft)]">
                                  {pet.nextVisit}
                                </td>
                                <td className="border-y border-[color:var(--vet-line)] px-4 py-4 text-sm text-[color:var(--vet-ink-soft)]">
                                  {pet.plan}
                                </td>
                                <td className="rounded-r-[22px] border-y border-r border-[color:var(--vet-line)] px-4 py-4">
                                  <StatusBadge
                                    className={
                                      pet.risk === "Priority"
                                        ? reminderToneClassMap.danger
                                        : pet.risk === "Watch"
                                          ? reminderToneClassMap.warning
                                          : reminderToneClassMap.info
                                    }
                                  >
                                    {pet.risk}
                                  </StatusBadge>
                                </td>
                              </tr>
                            ))}
                          </tbody>
                        </table>
                      </div>
                    </AppPanel>

                    <AppPanel className="p-5 sm:p-6">
                      <SectionHeading
                        eyebrow="Clinical notes"
                        title="Recent medical history"
                        detail="Bloque tipo activity/history, con resumen corto, sello temporal y responsable clinico."
                      />
                      <div className="mt-5 space-y-3">
                        {demo.recentHistory.map((entry) => (
                          <div className="rounded-[24px] border border-[color:var(--vet-line)] bg-[color:var(--vet-bg-soft)] p-4" key={`${entry.petName}-${entry.stamp}`}>
                            <div className="flex flex-wrap items-center justify-between gap-3">
                              <p className="text-sm font-semibold text-[color:var(--vet-ink)]">{entry.petName}</p>
                              <span className="text-xs uppercase tracking-[0.18em] text-[color:var(--vet-muted)]">
                                {entry.stamp} · {entry.doctor}
                              </span>
                            </div>
                            <p className="mt-3 text-sm leading-7 text-[color:var(--vet-muted)]">{entry.note}</p>
                          </div>
                        ))}
                      </div>
                    </AppPanel>
                  </div>

                  <div className="space-y-4">
                    <AppPanel className="p-5 sm:p-6">
                      <SectionHeading eyebrow="Care flow" title="Live pipeline" />
                      <div className="mt-5 space-y-4">
                        {demo.carePipeline.map((item) => (
                          <div key={item.label}>
                            <div className="flex items-center justify-between gap-3 text-sm">
                              <span className="font-semibold text-[color:var(--vet-ink)]">{item.label}</span>
                              <span className="text-[color:var(--vet-ink-soft)]">{item.count}</span>
                            </div>
                            <div className="mt-2 h-2.5 rounded-full bg-[rgba(15,29,53,0.08)]">
                              <div
                                className={cn("h-full rounded-full", pipelineToneClassMap[item.tone])}
                                style={{ width: `${item.share}%` }}
                              />
                            </div>
                          </div>
                        ))}
                      </div>
                    </AppPanel>

                    <AppPanel className="p-5 sm:p-6">
                      <SectionHeading eyebrow="Alerts" title="Critical reminders" />
                      <div className="mt-5 space-y-3">
                        {demo.reminders.map((item) => (
                          <div className="rounded-[24px] border border-[color:var(--vet-line)] bg-[color:var(--vet-bg-soft)] p-4" key={item.title}>
                            <div className="flex items-start gap-3">
                              <span className={cn("mt-1 inline-flex h-9 w-9 items-center justify-center rounded-2xl", reminderToneClassMap[item.tone])}>
                                <CircleAlert className="h-4.5 w-4.5" />
                              </span>
                              <div>
                                <p className="text-sm font-semibold leading-6 text-[color:var(--vet-ink)]">{item.title}</p>
                                <p className="mt-2 text-sm leading-7 text-[color:var(--vet-muted)]">{item.detail}</p>
                              </div>
                            </div>
                          </div>
                        ))}
                      </div>
                    </AppPanel>

                    <AppPanel className="p-5 sm:p-6">
                      <SectionHeading eyebrow="Staff" title="On-shift team" />
                      <div className="mt-5 space-y-3">
                        {demo.staff.map((member) => (
                          <div className="flex items-start justify-between gap-3 rounded-[24px] border border-[color:var(--vet-line)] bg-[color:var(--vet-bg-soft)] p-4" key={member.name}>
                            <div className="min-w-0">
                              <AvatarPill detail={member.role} name={member.name} />
                              <p className="mt-3 text-sm leading-7 text-[color:var(--vet-muted)]">{member.specialty}</p>
                            </div>
                            <div className="text-right">
                              <p className="text-xs uppercase tracking-[0.18em] text-[color:var(--vet-muted)]">{member.shift}</p>
                              <p className="mt-2 text-sm font-semibold text-[color:var(--vet-ink)]">{member.load}</p>
                            </div>
                          </div>
                        ))}
                      </div>
                    </AppPanel>
                  </div>
                </section>

                <section className="grid gap-4 xl:grid-cols-[minmax(0,1.02fr)_minmax(0,0.98fr)]">
                  <AppPanel className="p-5 sm:p-6">
                    <SectionHeading
                      eyebrow="Operational metrics"
                      title="Performance pulse"
                      detail="Metricas operativas presentadas como cards y barras, siguiendo un lenguaje de producto real."
                    />
                    <div className="mt-5 grid gap-3 sm:grid-cols-2">
                      {demo.metrics.map((metric, index) => (
                        <div className="rounded-[24px] border border-[color:var(--vet-line)] bg-[color:var(--vet-bg-soft)] p-4" key={metric.label}>
                          <div className="flex items-start justify-between gap-3">
                            <div>
                              <p className="text-sm font-semibold text-[color:var(--vet-ink)]">{metric.label}</p>
                              <p className="mt-3 text-[1.7rem] font-semibold tracking-[-0.04em] text-[color:var(--vet-ink)]">{metric.value}</p>
                            </div>
                            <span
                              className={cn(
                                "inline-flex h-10 w-10 items-center justify-center rounded-2xl",
                                index % 2 === 0
                                  ? "bg-[rgba(39,181,198,0.11)] text-[color:var(--vet-accent-strong)]"
                                  : "bg-[rgba(80,116,222,0.11)] text-[color:var(--vet-blue-strong)]"
                              )}
                            >
                              {index % 2 === 0 ? <ShieldCheck className="h-4.5 w-4.5" /> : <Activity className="h-4.5 w-4.5" />}
                            </span>
                          </div>
                          <div className="mt-4 h-2.5 rounded-full bg-[rgba(15,29,53,0.08)]">
                            <div
                              className={cn(
                                "h-full rounded-full",
                                index % 2 === 0
                                  ? "bg-[linear-gradient(90deg,#2fbcc9,#8de1df)]"
                                  : "bg-[linear-gradient(90deg,#5c88ff,#93b2ff)]"
                              )}
                              style={{ width: `${metric.progress}%` }}
                            />
                          </div>
                        </div>
                      ))}
                    </div>
                  </AppPanel>

                  <AppPanel className="p-5 sm:p-6">
                    <SectionHeading
                      eyebrow="Recent activity"
                      title="Clinic feed"
                      detail="Mensajeria, resultados y tareas urgentes condensadas en un bloque lateral tipo CRM."
                    />
                    <div className="mt-5 space-y-3">
                      {demo.activity.map((item) => (
                        <div className="rounded-[24px] border border-[color:var(--vet-line)] bg-[color:var(--vet-bg-soft)] p-4" key={`${item.title}-${item.stamp}`}>
                          <div className="flex flex-wrap items-center justify-between gap-3">
                            <span className={cn("rounded-full px-3 py-1 text-[11px] font-semibold", activityToneClassMap[item.tone])}>{item.stamp}</span>
                            <span className="text-xs uppercase tracking-[0.18em] text-[color:var(--vet-muted)]">Feed item</span>
                          </div>
                          <p className="mt-3 text-sm font-semibold leading-6 text-[color:var(--vet-ink)]">{item.title}</p>
                          <p className="mt-2 text-sm leading-7 text-[color:var(--vet-muted)]">{item.detail}</p>
                        </div>
                      ))}
                    </div>
                  </AppPanel>
                </section>

                <section className="grid gap-4 lg:grid-cols-[minmax(0,1.12fr)_minmax(0,0.88fr)]">
                  <AppPanel className="p-5 sm:p-6">
                    <div className="flex flex-wrap items-center justify-between gap-4">
                      <div>
                        <p className="text-[11px] font-semibold uppercase tracking-[0.28em] text-[color:var(--vet-accent-strong)]">
                          Coordination cockpit
                        </p>
                        <h3 className="mt-3 text-[1.5rem] font-semibold tracking-[-0.03em] text-[color:var(--vet-ink)]">Front desk and clinical sync</h3>
                      </div>
                      <div className="flex flex-wrap gap-2">
                        <StatusBadge className="border-[rgba(39,181,198,0.18)] bg-[rgba(39,181,198,0.11)] text-[color:var(--vet-accent-strong)]">
                          <Clock3 className="mr-2 h-3.5 w-3.5" />
                          Wait time stable
                        </StatusBadge>
                        <StatusBadge className="border-[rgba(33,163,128,0.18)] bg-[rgba(33,163,128,0.11)] text-[color:var(--vet-success)]">
                          <Stethoscope className="mr-2 h-3.5 w-3.5" />
                          Surgery ready
                        </StatusBadge>
                      </div>
                    </div>

                    <div className="mt-5 grid gap-3 md:grid-cols-3">
                      <div className="rounded-[24px] border border-[color:var(--vet-line)] bg-[color:var(--vet-bg-soft)] p-4">
                        <CalendarDays className="h-5 w-5 text-[color:var(--vet-accent-strong)]" />
                        <p className="mt-4 text-sm font-semibold text-[color:var(--vet-ink)]">Consults confirmed</p>
                        <p className="mt-2 text-sm leading-7 text-[color:var(--vet-muted)]">14 of 18 visits checked and owner forms completed before arrival.</p>
                      </div>
                      <div className="rounded-[24px] border border-[color:var(--vet-line)] bg-[color:var(--vet-bg-soft)] p-4">
                        <Syringe className="h-5 w-5 text-[color:var(--vet-warning)]" />
                        <p className="mt-4 text-sm font-semibold text-[color:var(--vet-ink)]">Procedures today</p>
                        <p className="mt-2 text-sm leading-7 text-[color:var(--vet-muted)]">3 procedures booked with anesthesia checklist already signed.</p>
                      </div>
                      <div className="rounded-[24px] border border-[color:var(--vet-line)] bg-[color:var(--vet-bg-soft)] p-4">
                        <BellRing className="h-5 w-5 text-[color:var(--vet-danger)]" />
                        <p className="mt-4 text-sm font-semibold text-[color:var(--vet-ink)]">Calls to close</p>
                        <p className="mt-2 text-sm leading-7 text-[color:var(--vet-muted)]">5 owner callbacks remain open before afternoon shift handoff.</p>
                      </div>
                    </div>
                  </AppPanel>

                  <AppPanel className="p-5 sm:p-6">
                    <SectionHeading eyebrow="Internal note" title="Prepared as a standalone route" />
                    <div className="mt-5 rounded-[24px] border border-dashed border-[color:var(--vet-line-strong)] bg-[linear-gradient(145deg,rgba(39,181,198,0.08),rgba(255,255,255,0.7))] p-5">
                      <p className="text-sm leading-8 text-[color:var(--vet-muted)]">
                        Esta demo vive como pagina independiente para revisarla de forma aislada y no se ha conectado al catalogo publico. La
                        composicion prioriza la misma sensacion del benchmark: informacion abundante, modularidad clara, sidebar persistente y
                        cards con profundidad suficiente para parecer un producto real.
                      </p>
                    </div>
                  </AppPanel>
                </section>
              </div>
            </div>
          </div>
        </div>
      </div>
    </main>
  ), { locale: demoLocale });
}
