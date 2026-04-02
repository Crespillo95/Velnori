"use client";

import type { CSSProperties } from "react";
import { useActionState, useEffect, useRef } from "react";
import Image from "next/image";
import {
  ArrowLeft,
  BriefcaseBusiness,
  Check,
  Mail,
  MapPin,
  Phone,
  Scale,
  ScrollText,
  ShieldCheck
} from "lucide-react";
import { useFormStatus } from "react-dom";

import { CatalogDemoBridge } from "@/components/demo/catalog-demo-bridge";
import { LocalizedLink } from "@/components/i18n/localized-link";
import { useLocale } from "@/components/i18n/locale-provider";
import { FormRuntimeMetadataFields } from "@/components/marketing/form-runtime-metadata-fields";
import {
  PublicFormConsentField,
  PublicFormFieldError,
  PublicFormFieldHint,
  PublicFormStatusPanel,
  mergeDescribedBy
} from "@/components/marketing/public-form-feedback";
import { Reveal, RevealText } from "@/components/motion/reveal";
import { AnimatedGrid } from "@/components/motion/stagger";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import { Alert } from "@/components/ui/alert";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Separator } from "@/components/ui/separator";
import { Textarea } from "@/components/ui/textarea";
import { submitLawyerDemoLeadAction } from "@/lib/actions/forms";
import { idleActionState } from "@/lib/actions/shared";
import type { LawyerDemoDefinition } from "@/lib/demo/lawyer-demo";
import { premiumLawyerDemoOfficeImage } from "@/lib/demo/lawyer-demo";
import { getSimilarRequestHrefFromQuoteHref } from "@/lib/marketing/similar-request";
import { cn } from "@/lib/utils";

type LawyerDemoPageProps = {
  demo: LawyerDemoDefinition;
};

const containerClass = "mx-auto w-full max-w-[1440px] px-4 sm:px-6 lg:px-8";
const cardClass =
  "border border-[color:var(--law-line)] bg-[linear-gradient(180deg,var(--law-panel),rgba(11,18,31,0.84))] text-[color:var(--law-ink)] shadow-[0_32px_120px_rgba(4,10,20,0.34)]";
const softCardClass =
  "border border-[color:var(--law-line)] bg-[linear-gradient(180deg,rgba(255,255,255,0.05),rgba(255,255,255,0.02))] text-[color:var(--law-ink)]";
const fieldControlClass =
  "border-[color:var(--law-line)] bg-[linear-gradient(180deg,rgba(255,255,255,0.07),rgba(255,255,255,0.04))] text-[color:var(--law-ink)] shadow-none placeholder:text-[color:var(--law-muted)] focus:border-[color:var(--law-accent)] focus:shadow-[0_0_0_4px_rgba(211,183,140,0.12)]";
const lawPrimaryButtonClass =
  "border-transparent bg-[linear-gradient(135deg,#c6a173,#eadcc2)] text-[#0d1623] shadow-[0_18px_44px_rgba(198,161,115,0.24)] hover:border-transparent hover:bg-[linear-gradient(135deg,#cfac80,#f0e2ca)] hover:text-[#0d1623]";
const lawSecondaryButtonClass =
  "border-[color:var(--law-line)] bg-white/[0.04] text-[color:var(--law-ink)] hover:border-[color:var(--law-accent)] hover:bg-white/[0.08]";

function getLawThemeStyle(): CSSProperties {
  return {
    ["--law-accent" as string]: "#d3b78c",
    ["--law-accent-soft" as string]: "rgba(211, 183, 140, 0.14)",
    ["--law-bg" as string]: "#09111d",
    ["--law-bg-soft" as string]: "#0d1726",
    ["--law-ink" as string]: "#f5f1ea",
    ["--law-line" as string]: "rgba(211, 183, 140, 0.16)",
    ["--law-muted" as string]: "rgba(237, 231, 221, 0.72)",
    ["--law-panel" as string]: "rgba(12, 20, 33, 0.88)"
  };
}

function SectionHeading({
  eyebrow,
  title,
  body,
  align = "left"
}: {
  eyebrow: string;
  title: string;
  body: string;
  align?: "left" | "center";
}) {
  return (
    <div className={cn("space-y-4", align === "center" ? "mx-auto max-w-3xl text-center" : "max-w-3xl")}>
      <Reveal>
        <span className="inline-flex items-center gap-2 rounded-full border border-[color:var(--law-line)] bg-[color:var(--law-accent-soft)] px-4 py-2 text-[10px] uppercase tracking-[0.28em] text-[color:var(--law-accent)]">
          <ShieldCheck aria-hidden="true" className="h-3.5 w-3.5" />
          {eyebrow}
        </span>
      </Reveal>
      <RevealText
        as="h2"
        className="text-balance font-display text-[clamp(2.4rem,4.8vw,4.9rem)] leading-[0.92] tracking-[-0.05em] text-[color:var(--law-ink)]"
      >
        {title}
      </RevealText>
      <Reveal as="p" className="text-base leading-8 text-[color:var(--law-muted)]" delay={0.06}>
        {body}
      </Reveal>
    </div>
  );
}

function HeroStat({ label, value }: { label: string; value: string }) {
  return (
    <Card className={cn(cardClass, "rounded-[28px] p-5")} variant="dark">
      <p className="text-[10px] uppercase tracking-[0.24em] text-[color:var(--law-muted)]">{label}</p>
      <p className="mt-3 font-display text-[2rem] leading-[0.94] tracking-[-0.05em] text-[color:var(--law-ink)]">
        {value}
      </p>
    </Card>
  );
}

function PracticeAreaCard({
  item
}: {
  item: LawyerDemoDefinition["practiceAreas"]["items"][number];
}) {
  return (
    <Card className={cn(softCardClass, "h-full rounded-[28px] p-6")} variant="dark">
      <div className="flex items-start justify-between gap-4">
        <span className="text-[10px] uppercase tracking-[0.28em] text-[color:var(--law-accent)]">{item.label}</span>
        <span className="rounded-full border border-[color:var(--law-line)] px-3 py-1 text-[10px] uppercase tracking-[0.22em] text-[color:var(--law-muted)]">
          {item.note}
        </span>
      </div>
      <h3 className="mt-8 font-display text-[2rem] leading-[0.96] tracking-[-0.045em] text-[color:var(--law-ink)]">
        {item.title}
      </h3>
      <p className="mt-4 text-sm leading-7 text-[color:var(--law-muted)]">{item.body}</p>
    </Card>
  );
}

function PartnerCard({
  partner
}: {
  partner: LawyerDemoDefinition["team"]["partners"][number];
}) {
  return (
    <Card className={cn(cardClass, "h-full rounded-[30px] p-6")} variant="dark">
      <div className="flex items-start gap-4">
        <div className="flex h-14 w-14 items-center justify-center rounded-full border border-[color:var(--law-line)] bg-[color:var(--law-accent-soft)] font-display text-xl tracking-[0.08em] text-[color:var(--law-accent)]">
          {partner.initials}
        </div>
        <div>
          <h3 className="font-display text-[1.7rem] leading-[0.96] tracking-[-0.04em] text-[color:var(--law-ink)]">
            {partner.name}
          </h3>
          <p className="mt-2 text-sm text-[color:var(--law-muted)]">{partner.role}</p>
        </div>
      </div>
      <p className="mt-6 text-sm leading-7 text-[color:var(--law-muted)]">{partner.body}</p>
      <div className="mt-6 flex flex-wrap gap-2">
        {partner.specialties.map((specialty) => (
          <Badge className="border-[color:var(--law-line)] bg-white/[0.04] text-[color:var(--law-muted)]" key={specialty}>
            {specialty}
          </Badge>
        ))}
      </div>
    </Card>
  );
}

function ProofCard({
  testimonial
}: {
  testimonial: LawyerDemoDefinition["proof"]["testimonials"][number];
}) {
  return (
    <Card className={cn(softCardClass, "h-full rounded-[28px] p-6")} variant="dark">
      <p className="font-display text-[1.85rem] leading-[1.02] tracking-[-0.04em] text-[color:var(--law-ink)]">
        “{testimonial.quote}”
      </p>
      <div className="mt-8 border-t border-[color:var(--law-line)] pt-5">
        <p className="text-sm font-medium text-[color:var(--law-ink)]">{testimonial.author}</p>
        <p className="mt-1 text-sm text-[color:var(--law-muted)]">{testimonial.role}</p>
      </div>
    </Card>
  );
}

function ConsultationSubmitButton({
  idleLabel,
  pendingLabel
}: {
  idleLabel: string;
  pendingLabel: string;
}) {
  const { pending } = useFormStatus();

  return (
    <Button className={cn("w-full sm:w-auto", lawPrimaryButtonClass)} data-cta="primary-lawyer-consultation" type="submit">
      {pending ? pendingLabel : idleLabel}
    </Button>
  );
}

function getContactIcon(detail: LawyerDemoDefinition["consultation"]["details"][number]) {
  if (detail.href?.startsWith("mailto:")) {
    return Mail;
  }

  if (detail.href?.startsWith("tel:")) {
    return Phone;
  }

  return MapPin;
}

export function LawyerDemoPage({ demo }: LawyerDemoPageProps) {
  const { locale } = useLocale();
  const draftRef = useRef<{
    company: string;
    email: string;
    name: string;
    objectives: string;
  } | null>(null);
  const statusRef = useRef<HTMLDivElement>(null);
  const [state, formAction] = useActionState(submitLawyerDemoLeadAction, idleActionState);
  const fieldErrors = state.fieldErrors ?? {};
  const contactHref = getSimilarRequestHrefFromQuoteHref(demo.quoteHref, {
    modelName: demo.pageMeta.businessName
  });

  useEffect(() => {
    if (state.status !== "success" || !draftRef.current) {
      return;
    }

    try {
      window.sessionStorage.setItem(
        "velnori:lawyer-intake-draft",
        JSON.stringify({
          budgetRange:
            locale === "en" ? "To be defined after the initial legal review" : "A definir tras revisión legal inicial",
          company: draftRef.current.company,
          email: draftRef.current.email,
          name: draftRef.current.name,
          objectives: draftRef.current.objectives,
          projectType:
            locale === "en" ? "Premium law firm / private legal matter" : "Despacho premium / asunto legal privado"
        })
      );
    } catch (error) {
      console.error("Unable to persist lawyer intake draft in session storage.", error);
    }

    window.location.assign(demo.quoteHref);
  }, [demo.quoteHref, locale, state.status]);

  return (
    <main
      className="min-h-screen overflow-x-hidden bg-[color:var(--law-bg)] text-[color:var(--law-ink)]"
      style={getLawThemeStyle()}
    >
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_top,rgba(211,183,140,0.14),transparent_28%),radial-gradient(circle_at_82%_10%,rgba(105,143,186,0.16),transparent_24%),linear-gradient(180deg,var(--law-bg),var(--law-bg-soft)_38%,var(--law-bg)_100%)]" />

      <div className="relative">
        <header className="sticky top-0 z-40 border-b border-white/5 bg-[rgba(9,17,29,0.82)] backdrop-blur-2xl">
          <div className={cn(containerClass, "flex min-h-20 items-center justify-between gap-4")}>
            <div className="flex items-center gap-3">
              <LocalizedLink
                className="inline-flex items-center gap-2 rounded-full border border-[color:var(--law-line)] px-4 py-2 text-[11px] uppercase tracking-[0.24em] text-[color:var(--law-muted)] transition hover:text-[color:var(--law-ink)]"
                href={demo.backHref}
              >
                <ArrowLeft aria-hidden="true" className="h-3.5 w-3.5" />
                <span className="sm:hidden">{locale === "en" ? "Catalog" : "Catálogo"}</span>
                <span className="hidden sm:inline">{locale === "en" ? "Back to catalog" : "Volver al catálogo"}</span>
              </LocalizedLink>
              <span className="hidden text-[11px] uppercase tracking-[0.24em] text-[color:var(--law-muted)] md:inline">
                {demo.pageMeta.businessName}
              </span>
            </div>

            <nav className="hidden items-center gap-1 xl:flex">
              {demo.navigation.map((item) => (
                <a
                  className="rounded-full px-4 py-2 text-[11px] uppercase tracking-[0.24em] text-[color:var(--law-muted)] transition hover:bg-white/[0.04] hover:text-[color:var(--law-ink)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[color:var(--law-accent)]/40"
                  href={item.href}
                  key={item.href}
                >
                  {item.label}
                </a>
              ))}
            </nav>

            <div className="flex items-center gap-3">
              <Button
                className={cn("hidden sm:inline-flex", lawSecondaryButtonClass)}
                data-cta="secondary-lawyer-contact"
                href={contactHref}
                variant="secondary"
              >
                {locale === "en" ? "Contact" : "Contacto"}
              </Button>
              <Button
                className={cn("min-h-10 px-4 text-xs tracking-[0.04em] sm:min-h-12 sm:px-6 sm:text-sm", lawPrimaryButtonClass)}
                data-cta="primary-lawyer-hero"
                href="#consultation"
              >
                {demo.pageMeta.primaryCta}
              </Button>
            </div>
          </div>
        </header>

        <section className="pt-14 sm:pt-16 lg:pt-20">
          <div className={containerClass}>
            <div className="grid gap-10 lg:grid-cols-[minmax(0,1.02fr)_minmax(0,0.98fr)] lg:items-center">
              <div className="space-y-8">
                <Reveal>
                  <span className="inline-flex items-center gap-2 rounded-full border border-[color:var(--law-line)] bg-[color:var(--law-accent-soft)] px-4 py-2 text-[10px] uppercase tracking-[0.28em] text-[color:var(--law-accent)]">
                    <Scale aria-hidden="true" className="h-3.5 w-3.5" />
                    {demo.hero.eyebrow}
                  </span>
                </Reveal>

                <div className="space-y-5">
                  <RevealText
                    as="h1"
                    className="text-balance max-w-[11ch] font-display text-[clamp(3.2rem,7vw,6.8rem)] leading-[0.88] tracking-[-0.06em] text-[color:var(--law-ink)]"
                  >
                    {demo.hero.title}
                  </RevealText>
                  <Reveal as="p" className="max-w-[42rem] text-lg leading-8 text-[color:var(--law-ink)]" delay={0.06}>
                    {demo.hero.statement}
                  </Reveal>
                  <Reveal as="p" className="max-w-[46rem] text-base leading-8 text-[color:var(--law-muted)]" delay={0.1}>
                    {demo.hero.description}
                  </Reveal>
                </div>

                <Reveal className="flex flex-wrap gap-3" delay={0.14}>
                  <Button className={lawPrimaryButtonClass} data-cta="primary-lawyer-hero" href="#consultation">
                    {demo.pageMeta.primaryCta}
                  </Button>
                  <Button
                    className={lawSecondaryButtonClass}
                    data-cta="secondary-lawyer-practice-areas"
                    href="#practice-areas"
                    variant="secondary"
                  >
                    {demo.pageMeta.secondaryCta}
                  </Button>
                </Reveal>

                <Reveal className="flex flex-wrap gap-2" delay={0.18}>
                  {demo.hero.badges.map((badge) => (
                    <Badge className="border-[color:var(--law-line)] bg-white/[0.04] text-[color:var(--law-muted)]" key={badge}>
                      {badge}
                    </Badge>
                  ))}
                </Reveal>

                <Reveal className="grid gap-3 md:grid-cols-3" delay={0.22}>
                  {demo.hero.stats.map((stat) => (
                    <HeroStat key={stat.label} label={stat.label} value={stat.value} />
                  ))}
                </Reveal>
              </div>

              <Reveal className="relative" delay={0.12}>
                <Card className={cn(cardClass, "overflow-hidden rounded-[34px] p-4 sm:p-5")} variant="dark">
                  <div className="relative overflow-hidden rounded-[28px]">
                    <div className="relative aspect-[0.94/1.08] sm:aspect-[1.02/1]">
                      <Image
                        alt={demo.pageMeta.businessName}
                        className="object-cover"
                        fill
                        priority
                        sizes="(max-width: 1024px) 100vw, 48vw"
                        src={demo.hero.image}
                      />
                      <div className="absolute inset-0 bg-[linear-gradient(180deg,rgba(7,11,18,0.16),rgba(7,11,18,0.56)_48%,rgba(7,11,18,0.92)_100%)]" />
                    </div>
                  </div>

                  <div className="mt-5 grid gap-4 lg:grid-cols-[minmax(0,0.95fr)_minmax(0,1.05fr)]">
                    <div className="space-y-3">
                      <p className="text-[10px] uppercase tracking-[0.28em] text-[color:var(--law-accent)]">
                        {demo.hero.panelEyebrow}
                      </p>
                      <h2 className="font-display text-[2.3rem] leading-[0.96] tracking-[-0.05em] text-[color:var(--law-ink)]">
                        {demo.hero.panelTitle}
                      </h2>
                      <p className="text-sm leading-7 text-[color:var(--law-muted)]">{demo.hero.panelBody}</p>
                    </div>

                    <div className="grid gap-3">
                      {demo.hero.panelItems.map((item) => (
                        <div
                          className="rounded-[22px] border border-[color:var(--law-line)] bg-white/[0.03] px-4 py-4"
                          key={item.label}
                        >
                          <p className="text-[10px] uppercase tracking-[0.24em] text-[color:var(--law-muted)]">{item.label}</p>
                          <p className="mt-2 text-sm leading-7 text-[color:var(--law-ink)]">{item.value}</p>
                        </div>
                      ))}
                    </div>
                  </div>
                </Card>
              </Reveal>
            </div>
          </div>
        </section>

        <section className="scroll-mt-28 py-20 sm:py-24 lg:py-28" id="practice-areas">
          <div className={containerClass}>
            <SectionHeading
              align="center"
              body={demo.practiceAreas.body}
              eyebrow={demo.practiceAreas.eyebrow}
              title={demo.practiceAreas.heading}
            />

            <AnimatedGrid className="mt-12 grid gap-5 md:grid-cols-2 xl:grid-cols-3" delay={0.08} preset="card" stagger={0.05}>
              {demo.practiceAreas.items.map((item) => (
                <PracticeAreaCard item={item} key={item.title} />
              ))}
            </AnimatedGrid>
          </div>
        </section>

        <section className="scroll-mt-28 py-20 sm:py-24 lg:py-28" id="process">
          <div className={containerClass}>
            <div className="grid gap-8 xl:grid-cols-[minmax(0,0.92fr)_minmax(0,1.08fr)] xl:items-start">
              <div className="space-y-8">
                <SectionHeading body={demo.process.body} eyebrow={demo.process.eyebrow} title={demo.process.heading} />
                <Alert>{demo.process.note}</Alert>
              </div>

              <Card className={cn(cardClass, "overflow-hidden rounded-[32px] p-0")} variant="dark">
                <div className="relative aspect-[16/10]">
                  <Image
                    alt={demo.pageMeta.businessName}
                    className="object-cover"
                    fill
                    sizes="(max-width: 1280px) 100vw, 52vw"
                    src={premiumLawyerDemoOfficeImage}
                  />
                  <div className="absolute inset-0 bg-[linear-gradient(180deg,rgba(8,13,20,0.12),rgba(8,13,20,0.54)_56%,rgba(8,13,20,0.88)_100%)]" />
                </div>

                <div className="grid gap-4 p-6 sm:p-8">
                  {demo.process.steps.map((step) => (
                    <div
                      className="rounded-[24px] border border-[color:var(--law-line)] bg-white/[0.03] px-5 py-5"
                      key={step.title}
                    >
                      <p className="text-[10px] uppercase tracking-[0.28em] text-[color:var(--law-accent)]">{step.label}</p>
                      <h3 className="mt-3 font-display text-[1.75rem] leading-[0.96] tracking-[-0.04em] text-[color:var(--law-ink)]">
                        {step.title}
                      </h3>
                      <p className="mt-3 text-sm leading-7 text-[color:var(--law-muted)]">{step.body}</p>
                    </div>
                  ))}
                </div>
              </Card>
            </div>
          </div>
        </section>

        <section className="scroll-mt-28 py-20 sm:py-24 lg:py-28" id="team">
          <div className={containerClass}>
            <div className="grid gap-8 xl:grid-cols-[minmax(0,1.02fr)_minmax(0,0.98fr)]">
              <div className="space-y-12">
                <SectionHeading body={demo.team.body} eyebrow={demo.team.eyebrow} title={demo.team.heading} />
                <AnimatedGrid className="grid gap-5" delay={0.08} preset="card" stagger={0.05}>
                  {demo.team.partners.map((partner) => (
                    <PartnerCard key={partner.name} partner={partner} />
                  ))}
                </AnimatedGrid>
              </div>

              <div className="space-y-6">
                <SectionHeading body={demo.clientCare.body} eyebrow={demo.clientCare.eyebrow} title={demo.clientCare.heading} />
                {demo.clientCare.pillars.map((pillar, index) => {
                  const Icon = index === 0 ? ScrollText : index === 1 ? Scale : BriefcaseBusiness;

                  return (
                    <Card className={cn(softCardClass, "rounded-[28px] p-6")} key={pillar.title} variant="dark">
                      <div className="flex items-start gap-4">
                        <div className="rounded-full border border-[color:var(--law-line)] bg-[color:var(--law-accent-soft)] p-3 text-[color:var(--law-accent)]">
                          <Icon aria-hidden="true" className="h-4 w-4" />
                        </div>
                        <div>
                          <h3 className="font-display text-[1.7rem] leading-[0.96] tracking-[-0.04em] text-[color:var(--law-ink)]">
                            {pillar.title}
                          </h3>
                          <p className="mt-3 text-sm leading-7 text-[color:var(--law-muted)]">{pillar.body}</p>
                        </div>
                      </div>
                    </Card>
                  );
                })}
              </div>
            </div>
          </div>
        </section>

        <section className="py-20 sm:py-24 lg:py-28">
          <div className={containerClass}>
            <div className="grid gap-8 xl:grid-cols-[minmax(0,0.92fr)_minmax(0,1.08fr)] xl:items-start">
              <div className="space-y-8">
                <SectionHeading body={demo.proof.body} eyebrow={demo.proof.eyebrow} title={demo.proof.heading} />
                <Card className={cn(cardClass, "rounded-[30px] p-6")} variant="dark">
                  <p className="text-[10px] uppercase tracking-[0.28em] text-[color:var(--law-accent)]">
                    {locale === "en" ? "Trust markers" : "Señales de confianza"}
                  </p>
                  <div className="mt-5 flex flex-wrap gap-2">
                    {demo.proof.trustMarks.map((item) => (
                      <Badge className="border-[color:var(--law-line)] bg-white/[0.04] text-[color:var(--law-muted)]" key={item}>
                        {item}
                      </Badge>
                    ))}
                  </div>
                </Card>
              </div>

              <AnimatedGrid className="grid gap-5 lg:grid-cols-3" delay={0.08} preset="card" stagger={0.05}>
                {demo.proof.testimonials.map((testimonial) => (
                  <ProofCard key={`${testimonial.author}-${testimonial.role}`} testimonial={testimonial} />
                ))}
              </AnimatedGrid>
            </div>
          </div>
        </section>

        <section className="scroll-mt-28 py-20 sm:py-24 lg:py-28" id="faq">
          <div className={containerClass}>
            <div className="grid gap-8 xl:grid-cols-[minmax(0,0.9fr)_minmax(0,1.1fr)] xl:items-start">
              <SectionHeading body={demo.faq.body} eyebrow={demo.faq.eyebrow} title={demo.faq.heading} />

              <Reveal delay={0.08}>
                <Accordion className="grid gap-3" collapsible type="single">
                  {demo.faq.items.map((item, index) => (
                    <AccordionItem key={item.question} value={`faq-${index}`}>
                      <AccordionTrigger>{item.question}</AccordionTrigger>
                      <AccordionContent>{item.answer}</AccordionContent>
                    </AccordionItem>
                  ))}
                </Accordion>
              </Reveal>
            </div>
          </div>
        </section>

        <section className="scroll-mt-28 py-20 sm:py-24 lg:py-28" id="consultation">
          <div className={containerClass}>
            <div className="grid gap-8 xl:grid-cols-[minmax(0,0.92fr)_minmax(0,1.08fr)] xl:items-start">
              <div className="space-y-8">
                <SectionHeading
                  body={demo.consultation.body}
                  eyebrow={demo.consultation.eyebrow}
                  title={demo.consultation.heading}
                />
                <Card className={cn(cardClass, "rounded-[30px] p-6")} variant="dark">
                  <div className="grid gap-4">
                    {demo.consultation.bullets.map((item) => (
                      <div
                        className="flex gap-3 rounded-[20px] border border-[color:var(--law-line)] bg-white/[0.03] px-4 py-4"
                        key={item}
                      >
                        <Check aria-hidden="true" className="mt-1 h-4 w-4 shrink-0 text-[color:var(--law-accent)]" />
                        <p className="text-sm leading-7 text-[color:var(--law-muted)]">{item}</p>
                      </div>
                    ))}
                  </div>
                  <Alert className="mt-6">{demo.consultation.note}</Alert>
                </Card>
              </div>

              <Card className={cn(cardClass, "rounded-[32px] p-6 sm:p-8")} variant="dark">
                <div className="grid gap-8 lg:grid-cols-[minmax(0,1.04fr)_minmax(0,0.86fr)]">
                  <form
                    action={formAction}
                    className="grid gap-5"
                    data-form="lawyer-demo-consultation"
                    onSubmitCapture={(event) => {
                      const formData = new FormData(event.currentTarget);
                      draftRef.current = {
                        company: String(formData.get("company") ?? ""),
                        email: String(formData.get("email") ?? ""),
                        name: String(formData.get("name") ?? ""),
                        objectives: String(formData.get("brief") ?? "")
                      };
                    }}
                  >
                    <FormRuntimeMetadataFields source="demo-lawyer-consultation" />
                    <input autoComplete="off" className="hidden" name="website" tabIndex={-1} type="text" />

                    <Alert tone="subtle">{demo.consultation.form.confidentiality}</Alert>

                    <div className="grid gap-5 sm:grid-cols-2">
                      <div>
                        <label className="field-label" htmlFor="lawyer-name">
                          {demo.consultation.form.nameLabel} <span aria-hidden="true">*</span>
                        </label>
                        <Input
                          aria-describedby={mergeDescribedBy("lawyer-name-help", fieldErrors.name?.[0] ? "lawyer-name-error" : undefined)}
                          aria-invalid={Boolean(fieldErrors.name?.[0])}
                          autoComplete="name"
                          className={fieldControlClass}
                          id="lawyer-name"
                          name="name"
                          placeholder={demo.consultation.form.namePlaceholder}
                          required
                          type="text"
                        />
                        <PublicFormFieldHint id="lawyer-name-help">
                          {locale === "en" ? "Required. Use the name of the person who should receive the reply." : "Obligatorio. Usa el nombre de la persona que recibirá la respuesta."}
                        </PublicFormFieldHint>
                        <PublicFormFieldError id="lawyer-name-error" message={fieldErrors.name?.[0]} />
                      </div>

                      <div>
                        <label className="field-label" htmlFor="lawyer-email">
                          {demo.consultation.form.emailLabel} <span aria-hidden="true">*</span>
                        </label>
                        <Input
                          aria-describedby={mergeDescribedBy("lawyer-email-help", fieldErrors.email?.[0] ? "lawyer-email-error" : undefined)}
                          aria-invalid={Boolean(fieldErrors.email?.[0])}
                          autoComplete="email"
                          className={fieldControlClass}
                          id="lawyer-email"
                          name="email"
                          placeholder={demo.consultation.form.emailPlaceholder}
                          required
                          spellCheck={false}
                          type="email"
                        />
                        <PublicFormFieldHint id="lawyer-email-help">
                          {locale === "en" ? "Required. This is where the firm sends the first reply and next-step recommendation." : "Obligatorio. Aquí se enviará la primera respuesta y la recomendación del siguiente paso."}
                        </PublicFormFieldHint>
                        <PublicFormFieldError id="lawyer-email-error" message={fieldErrors.email?.[0]} />
                      </div>
                    </div>

                    <div>
                      <label className="field-label" htmlFor="lawyer-company">
                        {demo.consultation.form.companyLabel}
                      </label>
                      <Input
                        aria-describedby={mergeDescribedBy("lawyer-company-help", fieldErrors.company?.[0] ? "lawyer-company-error" : undefined)}
                        aria-invalid={Boolean(fieldErrors.company?.[0])}
                        autoComplete="organization"
                        className={fieldControlClass}
                        id="lawyer-company"
                        name="company"
                        placeholder={demo.consultation.form.companyPlaceholder}
                        type="text"
                      />
                      <PublicFormFieldHint id="lawyer-company-help">
                        {locale === "en" ? "Optional. Add it if it helps frame the matter." : "Opcional. Añádelo si ayuda a situar el asunto."}
                      </PublicFormFieldHint>
                      <PublicFormFieldError id="lawyer-company-error" message={fieldErrors.company?.[0]} />
                    </div>

                    <div>
                      <label className="field-label" htmlFor="lawyer-brief">
                        {demo.consultation.form.matterLabel} <span aria-hidden="true">*</span>
                      </label>
                      <Textarea
                        aria-describedby={mergeDescribedBy("lawyer-brief-help", fieldErrors.brief?.[0] ? "lawyer-brief-error" : undefined)}
                        aria-invalid={Boolean(fieldErrors.brief?.[0])}
                        className={fieldControlClass}
                        id="lawyer-brief"
                        name="brief"
                        placeholder={demo.consultation.form.matterPlaceholder}
                        required
                      />
                      <PublicFormFieldHint id="lawyer-brief-help">
                        {locale === "en" ? "Required. A short summary is enough for the first screening." : "Obligatorio. Un resumen breve es suficiente para la primera valoración."}
                      </PublicFormFieldHint>
                      <PublicFormFieldError id="lawyer-brief-error" message={fieldErrors.brief?.[0]} />
                    </div>

                    <PublicFormConsentField
                      checkboxId="lawyer-privacy-consent"
                      error={fieldErrors.privacyConsent?.[0]}
                      errorId="lawyer-privacy-consent-error"
                      helpId="lawyer-privacy-consent-help"
                    />

                    <div className="flex flex-col gap-3">
                      <ConsultationSubmitButton
                        idleLabel={demo.consultation.form.submitIdle}
                        pendingLabel={demo.consultation.form.submitPending}
                      />
                      <p className="text-sm leading-7 text-[color:var(--law-muted)]">{demo.consultation.form.sessionNote}</p>
                    </div>

                    <PublicFormStatusPanel
                      errorActions={[
                        {
                          href: contactHref,
                          label: locale === "en" ? "Use direct contact" : "Usar contacto directo",
                          variant: "secondary"
                        }
                      ]}
                      message={state.message}
                      state={state}
                      statusRef={statusRef}
                      successTitle={locale === "en" ? "Summary received" : "Resumen recibido"}
                    />
                  </form>

                  <div className="space-y-4">
                    {demo.consultation.details.map((detail) => {
                      const Icon = getContactIcon(detail);

                      return (
                        <Card className={cn(softCardClass, "rounded-[26px] p-5")} key={detail.label} variant="dark">
                          <div className="flex items-start gap-3">
                            <div className="rounded-full border border-[color:var(--law-line)] bg-[color:var(--law-accent-soft)] p-3 text-[color:var(--law-accent)]">
                              <Icon aria-hidden="true" className="h-4 w-4" />
                            </div>
                            <div>
                              <p className="text-[10px] uppercase tracking-[0.24em] text-[color:var(--law-muted)]">{detail.label}</p>
                              {detail.href ? (
                                <a
                                  className="mt-3 block text-sm leading-7 text-[color:var(--law-ink)] transition hover:text-[color:var(--law-accent)]"
                                  href={detail.href}
                                >
                                  {detail.value}
                                </a>
                              ) : (
                                <p className="mt-3 text-sm leading-7 text-[color:var(--law-ink)]">{detail.value}</p>
                              )}
                            </div>
                          </div>
                        </Card>
                      );
                    })}

                    <Alert>
                      {locale === "en"
                        ? "The direct-contact route remains available for visitors who prefer not to outline the matter online before the first exchange."
                        : "La vía de contacto directo sigue disponible para quien prefiera no resumir el asunto online antes del primer intercambio."}
                    </Alert>
                  </div>
                </div>
              </Card>
            </div>
          </div>
        </section>

        <section className="pb-20 pt-4 sm:pb-24 lg:pb-28">
          <div className={containerClass}>
            <Card className={cn(cardClass, "rounded-[34px] px-6 py-8 sm:px-8 sm:py-10")} variant="dark">
              <div className="grid gap-8 lg:grid-cols-[minmax(0,1.08fr)_auto] lg:items-end">
                <div className="space-y-5">
                  <p className="text-[10px] uppercase tracking-[0.28em] text-[color:var(--law-accent)]">{demo.finalCta.eyebrow}</p>
                  <h2 className="max-w-[14ch] font-display text-[clamp(2.6rem,5vw,4.8rem)] leading-[0.92] tracking-[-0.05em] text-[color:var(--law-ink)]">
                    {demo.finalCta.heading}
                  </h2>
                  <p className="max-w-[48rem] text-base leading-8 text-[color:var(--law-muted)]">{demo.finalCta.body}</p>
                </div>

                <div className="flex flex-col gap-3 sm:flex-row lg:flex-col">
                  <Button className={lawPrimaryButtonClass} data-cta="primary-lawyer-final" href="#consultation">
                    {demo.finalCta.primaryLabel}
                  </Button>
                  <Button
                    className={lawSecondaryButtonClass}
                    data-cta="secondary-lawyer-final-contact"
                    href={contactHref}
                    variant="secondary"
                  >
                    {demo.finalCta.secondaryLabel}
                  </Button>
                </div>
              </div>
            </Card>
          </div>
        </section>

        <footer className="pb-12">
          <div className={containerClass}>
            <Separator className="bg-[color:var(--law-line)]" />
            <div className="grid gap-8 pt-8 lg:grid-cols-[minmax(0,1fr)_auto] lg:items-end">
              <div>
                <p className="text-[10px] uppercase tracking-[0.28em] text-[color:var(--law-accent)]">{demo.pageMeta.businessName}</p>
                <p className="mt-4 max-w-[22ch] font-display text-[2.1rem] leading-[0.98] tracking-[-0.05em] text-[color:var(--law-ink)]">
                  {demo.footer.tagline}
                </p>
                <p className="mt-4 text-sm leading-7 text-[color:var(--law-muted)]">{demo.footer.address}</p>
              </div>

              <div className="grid gap-8 sm:grid-cols-2">
                <div className="flex flex-wrap gap-x-5 gap-y-3">
                  {demo.footer.links.map((item) => (
                    <LocalizedLink
                      className="text-sm text-[color:var(--law-muted)] transition hover:text-[color:var(--law-ink)]"
                      href={item.href}
                      key={item.href}
                    >
                      {item.label}
                    </LocalizedLink>
                  ))}
                </div>

                <div className="space-y-2 text-sm text-[color:var(--law-muted)] sm:text-right">
                  <a className="block transition hover:text-[color:var(--law-ink)]" href={`mailto:${demo.footer.email}`}>
                    {demo.footer.email}
                  </a>
                  <a className="block transition hover:text-[color:var(--law-ink)]" href={`tel:${demo.footer.phone.replace(/\s+/g, "")}`}>
                    {demo.footer.phone}
                  </a>
                </div>
              </div>
            </div>
          </div>
        </footer>

        <CatalogDemoBridge
          backHref={demo.backHref}
          businessName={demo.pageMeta.businessName}
          quoteHref={demo.quoteHref}
          sector={demo.pageMeta.sector}
        />
      </div>
    </main>
  );
}
