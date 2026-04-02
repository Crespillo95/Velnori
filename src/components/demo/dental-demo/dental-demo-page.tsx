import Image from "next/image";
import {
  ArrowLeft,
  ArrowUpRight,
  Check,
  Clock3,
  MapPin,
  ShieldCheck,
  Sparkles,
  Stethoscope
} from "lucide-react";

import { CatalogDemoBridge } from "@/components/demo/catalog-demo-bridge";
import { ContactForm } from "@/components/marketing/contact-form";
import { Reveal, RevealCta, RevealMetric, RevealText } from "@/components/motion/reveal";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { SectionHeading } from "@/components/ui/section-heading";
import { getRequestLocale } from "@/lib/i18n/request";
import { pickLocalized } from "@/lib/i18n/dictionary";
import { cn } from "@/lib/utils";
import { dentalClinicDemo, type DentalClinicDemoDefinition } from "@/lib/demo/dental-demo";

type DentalDemoPageProps = {
  demo?: DentalClinicDemoDefinition;
};

const shellClass = "mx-auto w-full max-w-[1440px] px-4 sm:px-6 lg:px-8";

function SectionLabel({ children }: { children: React.ReactNode }) {
  return (
    <Badge className="border-[#153349]/12 bg-white/84 text-[#20445b] shadow-[0_10px_30px_rgba(15,35,52,0.08)]">
      {children}
    </Badge>
  );
}

function LightCard({
  children,
  className,
  id
}: {
  children: React.ReactNode;
  className?: string;
  id?: string;
}) {
  return (
    <Card
      className={cn(
        "border-[#153349]/10 bg-[linear-gradient(180deg,rgba(255,255,255,0.92),rgba(246,250,252,0.74))] shadow-[0_24px_80px_rgba(18,39,55,0.08)]",
        className
      )}
      id={id}
    >
      {children}
    </Card>
  );
}

function StatCard({
  label,
  value
}: {
  label: string;
  value: string;
}) {
  return (
    <LightCard className="p-5 sm:p-6">
      <p className="text-[11px] uppercase tracking-[0.24em] text-[#597083]">{label}</p>
      <p className="mt-3 font-display text-[2rem] leading-[0.92] tracking-[-0.05em] text-[#102739]">
        {value}
      </p>
    </LightCard>
  );
}

function ListCheckItem({ children }: { children: React.ReactNode }) {
  return (
    <div className="flex items-start gap-3 text-sm leading-7 text-[#355166]">
      <span className="mt-1 inline-flex h-6 w-6 items-center justify-center rounded-full bg-[#d9eef2] text-[#0f637d]">
        <Check className="h-3.5 w-3.5" />
      </span>
      <span>{children}</span>
    </div>
  );
}

function FaqItem({
  question,
  answer
}: {
  question: string;
  answer: string;
}) {
  return (
    <details className="group rounded-[24px] border border-[#153349]/10 bg-white/80 p-5 shadow-[0_12px_40px_rgba(18,39,55,0.06)]">
      <summary className="cursor-pointer list-none pr-8 text-left font-medium leading-7 text-[#102739] marker:content-none">
        {question}
      </summary>
      <p className="mt-4 text-sm leading-7 text-[#486175]">{answer}</p>
    </details>
  );
}

export async function DentalDemoPage({ demo = dentalClinicDemo }: DentalDemoPageProps) {
  const locale = await getRequestLocale();
  const content = pickLocalized(locale, demo.copy);

  const appointmentSubject =
    locale === "en" ? "Appointment request from the dental clinic demo" : "Solicitud de cita desde la demo dental";
  const successActions = [
    {
      href: "#tratamientos",
      label: locale === "en" ? "Review treatments" : "Ver tratamientos",
      variant: "secondary" as const
    },
    {
      href: "#faq",
      label: locale === "en" ? "Read FAQ" : "Leer FAQ",
      variant: "ghost" as const
    }
  ];
  const backLabel = locale === "en" ? "Back to catalog" : "Volver al catálogo";
  const requestAdaptationLabel =
    locale === "en" ? "Request this demo adapted" : "Solicitar esta demo adaptada";
  const styleVariantLabel =
    locale === "en" ? "Premium healthcare editorial" : "Editorial clínico premium";
  const heroOverlayTagline =
    locale === "en"
      ? "Private dentistry in Madrid with clear treatment planning, visible specialists, and a calm premium tone."
      : "Odontología privada en Madrid con planificación clara, especialistas visibles y un tono premium sereno.";

  return (
    <main className="relative overflow-hidden bg-[#f3ede6] text-[#102739]">
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_left,rgba(173,220,229,0.34),transparent_36%),radial-gradient(circle_at_85%_14%,rgba(226,205,181,0.34),transparent_28%),linear-gradient(180deg,#faf6f1_0%,#eef4f5_42%,#f3ede6_100%)]" />
      <div className="absolute inset-0 opacity-40 [background-image:linear-gradient(rgba(16,39,57,0.04)_1px,transparent_1px),linear-gradient(90deg,rgba(16,39,57,0.04)_1px,transparent_1px)] [background-size:120px_120px]" />

      <div className="relative z-10">
        <div className="sticky top-0 z-30 border-b border-[#153349]/8 bg-[rgba(250,246,241,0.82)] backdrop-blur-xl">
          <div className={cn(shellClass, "flex items-center justify-between gap-4 py-4")}>
            <Button className="min-h-11 px-4 text-xs tracking-[0.18em]" href={demo.backHref} variant="light">
              <ArrowLeft className="mr-2 h-4 w-4" />
              {backLabel}
            </Button>

            <nav className="hidden items-center gap-2 lg:flex" aria-label="Demo navigation">
              {content.navigation.map((item) => (
                <a
                  className="rounded-full px-4 py-2 text-[11px] uppercase tracking-[0.2em] text-[#486175] transition hover:bg-white/70 hover:text-[#102739]"
                  href={item.href}
                  key={item.label}
                >
                  {item.label}
                </a>
              ))}
            </nav>

            <Button className="min-h-11 px-4 text-xs tracking-[0.18em]" href="#solicitar-cita">
              {content.hero.primaryCta}
              <ArrowUpRight className="ml-2 h-4 w-4" />
            </Button>
          </div>
        </div>

        <section className="relative pb-20 pt-10 sm:pb-24 sm:pt-12 lg:pb-28">
          <div className={shellClass}>
            <div className="grid gap-10 xl:grid-cols-[minmax(0,0.9fr)_minmax(0,1.1fr)] xl:items-center">
              <div>
                <RevealMetric>
                  <SectionLabel>{content.hero.eyebrow}</SectionLabel>
                </RevealMetric>
                <RevealText
                  as="h1"
                  className="mt-6 max-w-[12ch] font-display text-[clamp(3.2rem,7vw,6.6rem)] leading-[0.9] tracking-[-0.06em] text-[#102739]"
                >
                  {content.hero.title}
                </RevealText>
                <Reveal
                  as="p"
                  className="mt-6 max-w-[46rem] text-lg leading-8 text-[#244154] sm:text-[1.15rem]"
                  delay={0.06}
                  preset="text"
                >
                  {content.hero.description}
                </Reveal>
                <Reveal
                  as="p"
                  className="mt-4 max-w-[44rem] text-base leading-8 text-[#557083]"
                  delay={0.1}
                  preset="text"
                >
                  {content.hero.supporting}
                </Reveal>

                <Reveal className="mt-8 flex flex-wrap gap-2.5" delay={0.14} preset="metric">
                  {content.hero.trustStrip.map((item) => (
                    <Badge
                      className="border-[#153349]/10 bg-white/76 text-[#486175] shadow-none"
                      key={item}
                    >
                      {item}
                    </Badge>
                  ))}
                </Reveal>

                <RevealCta className="mt-8 flex flex-wrap gap-3" delay={0.18}>
                  <Button href="#solicitar-cita">{content.hero.primaryCta}</Button>
                  <Button href="#tratamientos" variant="light">
                    {content.hero.secondaryCta}
                  </Button>
                </RevealCta>

                <div className="mt-10 grid gap-4 sm:grid-cols-3">
                  {content.hero.stats.map((item) => (
                    <Reveal key={item.label} preset="card">
                      <StatCard label={item.label} value={item.value} />
                    </Reveal>
                  ))}
                </div>
              </div>

              <Reveal preset="image">
                <LightCard className="overflow-hidden p-0">
                  <div className="grid gap-0 lg:grid-cols-[minmax(0,1.05fr)_minmax(0,0.95fr)]">
                    <div className="relative min-h-[28rem] lg:min-h-[40rem]">
                      <Image
                        alt={content.hero.imageAlt}
                        className="object-cover"
                        fill
                        priority
                        sizes="(max-width: 1024px) 100vw, 48vw"
                        src={demo.assets.hero}
                      />
                      <div className="absolute inset-0 bg-[linear-gradient(180deg,rgba(16,39,57,0.08),rgba(16,39,57,0.58)_72%,rgba(16,39,57,0.82)_100%)]" />
                      <div className="absolute inset-x-5 top-5 flex items-center justify-between gap-3">
                        <SectionLabel>{styleVariantLabel}</SectionLabel>
                        <Badge className="border-white/14 bg-white/12 text-white/76">
                          {content.bridge.sector}
                        </Badge>
                      </div>
                      <div className="absolute inset-x-5 bottom-5">
                        <div className="rounded-[26px] border border-white/14 bg-[rgba(11,26,38,0.46)] p-5 text-white shadow-[0_20px_60px_rgba(4,12,19,0.3)] backdrop-blur-xl">
                          <p className="text-[11px] uppercase tracking-[0.22em] text-white/58">
                            {content.hero.eyebrow}
                          </p>
                          <p className="mt-3 font-display text-[2.4rem] leading-[0.92] tracking-[-0.05em]">
                            {content.bridge.businessName}
                          </p>
                          <p className="mt-3 max-w-[30rem] text-sm leading-7 text-white/74">
                            {heroOverlayTagline}
                          </p>
                        </div>
                      </div>
                    </div>

                    <div className="grid gap-4 p-5 sm:p-6">
                      <LightCard className="border-[#153349]/8 bg-[#f8fbfc] p-5">
                        <div className="flex items-center gap-3">
                          <span className="inline-flex h-11 w-11 items-center justify-center rounded-full bg-[#dceef1] text-[#0f637d]">
                            <ShieldCheck className="h-5 w-5" />
                          </span>
                          <div>
                            <p className="text-[11px] uppercase tracking-[0.22em] text-[#597083]">
                              {locale === "en" ? "Trust-first hero" : "Hero orientado a confianza"}
                            </p>
                            <p className="mt-1 text-sm leading-7 text-[#355166]">
                              {locale === "en"
                                ? "The tone stays calm, local, and premium without looking generic."
                                : "El tono se mantiene sereno, local y premium sin parecer genérico."}
                            </p>
                          </div>
                        </div>
                      </LightCard>

                      <LightCard className="p-5">
                        <p className="text-[11px] uppercase tracking-[0.22em] text-[#597083]">
                          {locale === "en" ? "What this demo prioritises" : "Qué prioriza esta demo"}
                        </p>
                        <div className="mt-4 grid gap-3">
                          {content.trust.points.map((item) => (
                            <ListCheckItem key={item.title}>{item.title}</ListCheckItem>
                          ))}
                        </div>
                      </LightCard>

                      <LightCard className="p-5">
                        <p className="text-[11px] uppercase tracking-[0.22em] text-[#597083]">
                          {locale === "en" ? "Primary action" : "Acción principal"}
                        </p>
                        <p className="mt-3 text-sm leading-7 text-[#355166]">{content.appointment.expectation}</p>
                        <Button className="mt-5 w-full" href="#solicitar-cita">
                          {content.finalCta.primaryCta}
                        </Button>
                      </LightCard>
                    </div>
                  </div>
                </LightCard>
              </Reveal>
            </div>
          </div>
        </section>

        <section className="relative pb-18 sm:pb-22 lg:pb-24">
          <div className={shellClass}>
            <div className="grid gap-6 lg:grid-cols-3">
              {content.trust.points.map((item) => (
                <Reveal key={item.title} preset="card">
                  <LightCard className="h-full p-6">
                    <span className="inline-flex h-12 w-12 items-center justify-center rounded-full bg-[#dceef1] text-[#0f637d]">
                      <Sparkles className="h-5 w-5" />
                    </span>
                    <h2 className="mt-5 text-[1.5rem] leading-tight text-[#102739]">{item.title}</h2>
                    <p className="mt-4 text-sm leading-7 text-[#486175]">{item.body}</p>
                  </LightCard>
                </Reveal>
              ))}
            </div>
          </div>
        </section>

        <section className="relative pb-18 sm:pb-22 lg:pb-24" id="tratamientos">
          <div className={shellClass}>
            <SectionHeading
              align="center"
              description={content.treatments.description}
              eyebrow={content.treatments.eyebrow}
              title={content.treatments.title}
            />
            <div className="mt-12 grid gap-5 lg:grid-cols-2 xl:grid-cols-4">
              {content.treatments.items.map((item) => (
                <Reveal key={item.title} preset="card">
                  <LightCard className="h-full p-6">
                    <span className="inline-flex h-11 w-11 items-center justify-center rounded-full bg-[#edf6f8] text-[#0f637d]">
                      <Stethoscope className="h-5 w-5" />
                    </span>
                    <h3 className="mt-5 text-[1.35rem] leading-tight text-[#102739]">{item.title}</h3>
                    <p className="mt-4 text-sm leading-7 text-[#486175]">{item.body}</p>
                    <div className="mt-5 grid gap-3">
                      {item.highlights.map((highlight) => (
                        <ListCheckItem key={highlight}>{highlight}</ListCheckItem>
                      ))}
                    </div>
                  </LightCard>
                </Reveal>
              ))}
            </div>
          </div>
        </section>

        <section className="relative pb-18 sm:pb-22 lg:pb-24" id="transformaciones">
          <div className={shellClass}>
            <div className="grid gap-8 xl:grid-cols-[minmax(0,0.92fr)_minmax(0,1.08fr)] xl:items-start">
              <div>
                <SectionHeading
                  description={content.transformations.description}
                  eyebrow={content.transformations.eyebrow}
                  title={content.transformations.title}
                />
                <LightCard className="mt-8 border-[#0f637d]/12 bg-[linear-gradient(180deg,rgba(15,99,125,0.08),rgba(255,255,255,0.84))] p-5">
                  <p className="text-sm leading-7 text-[#355166]">{content.transformations.note}</p>
                </LightCard>
                <div className="mt-8 grid gap-4">
                  {content.transformations.items.map((item) => (
                    <Reveal key={item.title} preset="card">
                      <LightCard className="p-6">
                        <SectionLabel>{item.label}</SectionLabel>
                        <h3 className="mt-5 text-[1.45rem] leading-tight text-[#102739]">{item.title}</h3>
                        <p className="mt-4 text-sm leading-7 text-[#486175]">{item.body}</p>
                        <div className="mt-5 rounded-[20px] border border-[#153349]/10 bg-[#f7fbfc] px-4 py-4 text-sm leading-7 text-[#20445b]">
                          {item.outcome}
                        </div>
                      </LightCard>
                    </Reveal>
                  ))}
                </div>
              </div>

              <Reveal className="xl:pt-8" preset="image">
                <LightCard className="overflow-hidden p-0">
                  <div className="relative min-h-[26rem] sm:min-h-[34rem]">
                    <Image
                      alt={content.transformations.imageAlt}
                      className="object-cover"
                      fill
                      sizes="(max-width: 1024px) 100vw, 46vw"
                      src={demo.assets.transformations}
                    />
                    <div className="absolute inset-0 bg-[linear-gradient(180deg,rgba(16,39,57,0.1),rgba(16,39,57,0.74)_100%)]" />
                    <div className="absolute inset-x-5 bottom-5 rounded-[26px] border border-white/14 bg-[rgba(12,27,43,0.42)] p-6 text-white backdrop-blur-xl">
                      <p className="text-[11px] uppercase tracking-[0.22em] text-white/58">
                        {content.transformations.eyebrow}
                      </p>
                      <p className="mt-3 font-display text-[2.2rem] leading-[0.92] tracking-[-0.05em]">
                        {content.reasons.title}
                      </p>
                      <p className="mt-4 max-w-[34rem] text-sm leading-7 text-white/76">
                        {content.reasons.description}
                      </p>
                    </div>
                  </div>
                </LightCard>
              </Reveal>
            </div>
          </div>
        </section>

        <section className="relative pb-18 sm:pb-22 lg:pb-24">
          <div className={shellClass}>
            <div className="grid gap-6 xl:grid-cols-2">
              <LightCard className="p-6 sm:p-8">
                <SectionHeading
                  description={content.reasons.description}
                  eyebrow={content.reasons.eyebrow}
                  title={content.reasons.title}
                />
                <div className="mt-8 grid gap-4">
                  {content.reasons.items.map((item) => (
                    <div
                      className="rounded-[22px] border border-[#153349]/10 bg-white/70 px-5 py-5"
                      key={item.title}
                    >
                      <h3 className="text-lg leading-tight text-[#102739]">{item.title}</h3>
                      <p className="mt-3 text-sm leading-7 text-[#486175]">{item.body}</p>
                    </div>
                  ))}
                </div>
              </LightCard>

              <LightCard className="p-6 sm:p-8">
                <SectionHeading
                  description={content.technology.description}
                  eyebrow={content.technology.eyebrow}
                  title={content.technology.title}
                />
                <div className="mt-8 grid gap-4">
                  {content.technology.items.map((item) => (
                    <div
                      className="rounded-[22px] border border-[#153349]/10 bg-[#f8fbfc] px-5 py-5"
                      key={item.title}
                    >
                      <h3 className="text-lg leading-tight text-[#102739]">{item.title}</h3>
                      <p className="mt-3 text-sm leading-7 text-[#486175]">{item.body}</p>
                    </div>
                  ))}
                </div>
              </LightCard>
            </div>
          </div>
        </section>

        <section className="relative pb-18 sm:pb-22 lg:pb-24" id="equipo">
          <div className={shellClass}>
            <div className="grid gap-8 xl:grid-cols-[minmax(0,1.02fr)_minmax(0,0.98fr)] xl:items-start">
              <Reveal preset="image">
                <LightCard className="overflow-hidden p-0">
                  <div className="grid gap-0 lg:grid-cols-[minmax(0,0.92fr)_minmax(0,1.08fr)]">
                    <div className="relative min-h-[26rem] lg:min-h-[34rem]">
                      <Image
                        alt={content.team.imageAlt}
                        className="object-cover"
                        fill
                        sizes="(max-width: 1024px) 100vw, 46vw"
                        src={demo.assets.team}
                      />
                      <div className="absolute inset-0 bg-[linear-gradient(180deg,rgba(16,39,57,0.08),rgba(16,39,57,0.6)_100%)]" />
                    </div>
                    <div className="p-6 sm:p-8">
                      <SectionHeading
                        description={content.team.description}
                        eyebrow={content.team.eyebrow}
                        title={content.team.title}
                      />
                      <div className="mt-8 rounded-[24px] border border-[#153349]/10 bg-white/76 px-5 py-5">
                        <p className="text-[11px] uppercase tracking-[0.22em] text-[#597083]">
                          {content.team.leadTitle}
                        </p>
                        <h3 className="mt-4 text-[1.7rem] leading-tight text-[#102739]">
                          {content.team.leadRole}
                        </h3>
                        <p className="mt-4 text-sm leading-7 text-[#486175]">{content.team.leadBio}</p>
                        <div className="mt-5 flex flex-wrap gap-2">
                          {content.team.leadCredentials.map((item) => (
                            <Badge
                              className="border-[#153349]/10 bg-[#f7fbfc] text-[#486175]"
                              key={item}
                            >
                              {item}
                            </Badge>
                          ))}
                        </div>
                      </div>
                    </div>
                  </div>
                </LightCard>
              </Reveal>

              <div className="grid gap-4">
                {content.team.members.map((member) => (
                  <Reveal key={member.name} preset="card">
                    <LightCard className="p-6">
                      <div className="flex items-start justify-between gap-4">
                        <div>
                          <h3 className="text-[1.25rem] leading-tight text-[#102739]">{member.name}</h3>
                          <p className="mt-2 text-[11px] uppercase tracking-[0.22em] text-[#597083]">
                            {member.role}
                          </p>
                        </div>
                        <Badge className="border-[#0f637d]/14 bg-[#edf6f8] text-[#0f637d]">
                          {member.focus}
                        </Badge>
                      </div>
                      <p className="mt-4 text-sm leading-7 text-[#486175]">{member.bio}</p>
                    </LightCard>
                  </Reveal>
                ))}
              </div>
            </div>
          </div>
        </section>

        <section className="relative pb-18 sm:pb-22 lg:pb-24">
          <div className={shellClass}>
            <div className="grid gap-6 xl:grid-cols-[minmax(0,0.9fr)_minmax(0,1.1fr)]">
              <LightCard className="p-6 sm:p-8">
                <SectionHeading
                  description={content.testimonials.description}
                  eyebrow={content.testimonials.eyebrow}
                  title={content.testimonials.title}
                />
                <div className="mt-8 rounded-[24px] border border-[#0f637d]/14 bg-[linear-gradient(180deg,rgba(15,99,125,0.08),rgba(255,255,255,0.84))] px-5 py-5 text-sm leading-7 text-[#355166]">
                  {content.testimonials.disclaimer}
                </div>
              </LightCard>

              <div className="grid gap-4 lg:grid-cols-3">
                {content.testimonials.items.map((item) => (
                  <Reveal key={item.name} preset="card">
                    <LightCard className="h-full p-6">
                      <p className="text-[11px] uppercase tracking-[0.22em] text-[#597083]">
                        {item.treatment}
                      </p>
                      <p className="mt-4 font-display text-[1.9rem] leading-[0.96] tracking-[-0.04em] text-[#102739]">
                        “{item.quote}”
                      </p>
                      <p className="mt-6 text-sm leading-7 text-[#486175]">{item.name}</p>
                    </LightCard>
                  </Reveal>
                ))}
              </div>
            </div>
          </div>
        </section>

        <section className="relative pb-18 sm:pb-22 lg:pb-24">
          <div className={shellClass}>
            <div className="grid gap-6 xl:grid-cols-[minmax(0,0.92fr)_minmax(0,1.08fr)]">
              <LightCard className="p-6 sm:p-8">
                <SectionHeading
                  description={content.financing.description}
                  eyebrow={content.financing.eyebrow}
                  title={content.financing.title}
                />
                <div className="mt-8 grid gap-4">
                  {content.financing.items.map((item) => (
                    <div className="rounded-[22px] border border-[#153349]/10 bg-white/76 px-5 py-5" key={item.title}>
                      <h3 className="text-lg leading-tight text-[#102739]">{item.title}</h3>
                      <p className="mt-3 text-sm leading-7 text-[#486175]">{item.body}</p>
                    </div>
                  ))}
                </div>
              </LightCard>

              <LightCard className="p-6 sm:p-8" id="faq">
                <SectionHeading
                  description={content.faq.description}
                  eyebrow={content.faq.eyebrow}
                  title={content.faq.title}
                />
                <div className="mt-8 grid gap-4">
                  {content.faq.items.map((item) => (
                    <FaqItem answer={item.answer} key={item.question} question={item.question} />
                  ))}
                </div>
              </LightCard>
            </div>
          </div>
        </section>

        <section className="relative pb-20 sm:pb-24 lg:pb-28" id="solicitar-cita">
          <div className={shellClass}>
            <div className="grid gap-6 xl:grid-cols-[minmax(0,0.92fr)_minmax(0,1.08fr)]">
              <LightCard className="p-6 sm:p-8">
                <SectionHeading
                  description={content.appointment.description}
                  eyebrow={content.appointment.eyebrow}
                  title={content.appointment.title}
                />

                <div className="mt-8 grid gap-4 md:grid-cols-2">
                  <div className="rounded-[24px] border border-[#153349]/10 bg-white/78 px-5 py-5">
                    <div className="flex items-center gap-3">
                      <span className="inline-flex h-11 w-11 items-center justify-center rounded-full bg-[#edf6f8] text-[#0f637d]">
                        <Clock3 className="h-5 w-5" />
                      </span>
                      <p className="text-[11px] uppercase tracking-[0.22em] text-[#597083]">
                        {content.appointment.reassuranceTitle}
                      </p>
                    </div>
                    <div className="mt-5 grid gap-3">
                      {content.appointment.reassurancePoints.map((item) => (
                        <ListCheckItem key={item}>{item}</ListCheckItem>
                      ))}
                    </div>
                  </div>

                  <div className="rounded-[24px] border border-[#153349]/10 bg-[linear-gradient(180deg,rgba(12,27,43,0.94),rgba(10,22,36,0.9))] px-5 py-5 text-white shadow-[0_24px_80px_rgba(12,27,43,0.22)]">
                    <p className="text-[11px] uppercase tracking-[0.22em] text-white/48">
                      {locale === "en" ? "Near the main CTA" : "Junto al CTA principal"}
                    </p>
                    <p className="mt-4 text-sm leading-7 text-white/76">{content.appointment.expectation}</p>
                    <div className="mt-6 grid gap-3">
                      {content.contact.cards.map((item) => (
                        <div className="rounded-[20px] border border-white/10 bg-white/6 px-4 py-4" key={item.label}>
                          <p className="text-[11px] uppercase tracking-[0.22em] text-white/45">{item.label}</p>
                          <p className="mt-2 text-base leading-7 text-white">{item.value}</p>
                          <p className="mt-2 text-sm leading-7 text-white/66">{item.detail}</p>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              </LightCard>

              <Reveal preset="card">
                <Card className="border-[#0f637d]/14 bg-[linear-gradient(180deg,rgba(12,27,43,0.96),rgba(8,18,30,0.9))] p-6 sm:p-8" variant="dark">
                  <ContactForm
                    defaultSubject={appointmentSubject}
                    expectationText={content.appointment.formExpectationText}
                    hideSubject
                    introEyebrow={content.appointment.formIntroEyebrow}
                    introText={content.appointment.formIntroText}
                    messageLabel={content.appointment.formMessageLabel}
                    messagePlaceholder={content.appointment.formMessagePlaceholder}
                    showAttachments={false}
                    source="dental-demo-appointment"
                    submitLabel={content.appointment.formSubmitLabel}
                    successActions={successActions}
                    successTitle={content.appointment.formSuccessTitle}
                  />
                </Card>
              </Reveal>
            </div>
          </div>
        </section>

        <section className="relative pb-20 sm:pb-24 lg:pb-28">
          <div className={shellClass}>
            <div className="grid gap-6 xl:grid-cols-[minmax(0,0.92fr)_minmax(0,1.08fr)]">
              <LightCard className="p-6 sm:p-8">
                <SectionHeading
                  description={content.contact.description}
                  eyebrow={content.contact.eyebrow}
                  title={content.contact.title}
                />
                <div className="mt-8 grid gap-4 md:grid-cols-3">
                  {content.contact.cards.map((item) => (
                    <div className="rounded-[22px] border border-[#153349]/10 bg-white/80 px-5 py-5" key={item.label}>
                      <div className="flex items-center gap-3">
                        <span className="inline-flex h-10 w-10 items-center justify-center rounded-full bg-[#edf6f8] text-[#0f637d]">
                          {item.label === content.contact.cards[0]?.label ? (
                            <MapPin className="h-4 w-4" />
                          ) : item.label === content.contact.cards[1]?.label ? (
                            <Clock3 className="h-4 w-4" />
                          ) : (
                            <ShieldCheck className="h-4 w-4" />
                          )}
                        </span>
                        <p className="text-[11px] uppercase tracking-[0.22em] text-[#597083]">{item.label}</p>
                      </div>
                      <p className="mt-4 text-lg leading-tight text-[#102739]">{item.value}</p>
                      <p className="mt-3 text-sm leading-7 text-[#486175]">{item.detail}</p>
                    </div>
                  ))}
                </div>
              </LightCard>

              <LightCard className="p-6 sm:p-8">
                <SectionHeading
                  description={content.contact.description}
                  eyebrow={content.contact.areasTitle}
                  title={locale === "en" ? "Local search intent with real geographic cues." : "Intención local con señales geográficas claras."}
                />
                <div className="mt-8 flex flex-wrap gap-3">
                  {content.contact.areas.map((item) => (
                    <Badge
                      className="border-[#153349]/10 bg-[#f8fbfc] text-[#486175]"
                      key={item}
                    >
                      {item}
                    </Badge>
                  ))}
                </div>
                <div className="mt-8 rounded-[24px] border border-[#153349]/10 bg-[linear-gradient(180deg,rgba(220,238,241,0.62),rgba(255,255,255,0.8))] px-5 py-5 text-sm leading-7 text-[#355166]">
                  {locale === "en"
                    ? "This section is designed to support local trust, clearer map-and-hours scanning, and stronger treatment + city relevance in the overall page structure."
                    : "Este bloque está pensado para reforzar confianza local, lectura rápida de mapa y horarios, y una relación más clara entre ciudad, tratamientos y propuesta clínica."}
                </div>
              </LightCard>
            </div>
          </div>
        </section>

        <section className="relative pb-16 sm:pb-20 lg:pb-24">
          <div className={shellClass}>
            <RevealCta>
              <LightCard className="overflow-hidden border-[#0f637d]/12 bg-[linear-gradient(135deg,rgba(16,39,57,0.96),rgba(12,70,86,0.92))] p-0 text-white shadow-[0_30px_120px_rgba(8,21,32,0.28)]">
                <div className="grid gap-0 lg:grid-cols-[minmax(0,1.05fr)_minmax(0,0.95fr)]">
                  <div className="p-6 sm:p-8 lg:p-10">
                    <SectionLabel>{content.finalCta.eyebrow}</SectionLabel>
                    <h2 className="mt-6 max-w-[11ch] font-display text-[clamp(2.6rem,4.8vw,5rem)] leading-[0.9] tracking-[-0.06em] text-white">
                      {content.finalCta.title}
                    </h2>
                    <p className="mt-5 max-w-[44rem] text-base leading-8 text-white/72">
                      {content.finalCta.description}
                    </p>
                    <div className="mt-8 flex flex-wrap gap-3">
                      <Button href="#solicitar-cita">{content.finalCta.primaryCta}</Button>
                      <Button href="#tratamientos" variant="secondary">
                        {content.finalCta.secondaryCta}
                      </Button>
                    </div>
                  </div>

                  <div className="border-t border-white/10 p-6 sm:p-8 lg:border-l lg:border-t-0 lg:p-10">
                    <p className="text-[11px] uppercase tracking-[0.22em] text-white/44">
                      {locale === "en" ? "Catalog conversion path" : "Ruta de conversión del catálogo"}
                    </p>
                    <p className="mt-4 text-sm leading-7 text-white/74">
                      {locale === "en"
                        ? "The public-facing CTA behaves like a clinic site. The catalog still keeps a clean proposal path so this demo can be reused commercially."
                        : "El CTA principal se comporta como una web clínica. El catálogo mantiene además una vía limpia hacia la propuesta para reutilizar la demo comercialmente."}
                    </p>
                    <div className="mt-8 flex flex-wrap gap-3">
                      <Button href={demo.quoteHref} variant="light">
                        {requestAdaptationLabel}
                      </Button>
                      <Button href={demo.backHref} variant="ghost">
                        {backLabel}
                      </Button>
                    </div>
                  </div>
                </div>
              </LightCard>
            </RevealCta>
          </div>
        </section>

        <CatalogDemoBridge
          backHref={demo.backHref}
          businessName={content.bridge.businessName}
          quoteHref={demo.quoteHref}
          sector={content.bridge.sector}
        />
      </div>
    </main>
  );
}
