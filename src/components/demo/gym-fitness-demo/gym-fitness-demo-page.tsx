import Image from "next/image";
import { ArrowLeft, ArrowRight, Check, Clock3, MapPin, Phone, Sparkles } from "lucide-react";

import { CatalogDemoBridge } from "@/components/demo/catalog-demo-bridge";
import { ContactForm } from "@/components/marketing/contact-form";
import { AnimatedGrid } from "@/components/motion/stagger";
import { Reveal, RevealCta, RevealImage, RevealText } from "@/components/motion/reveal";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import type { GymFitnessDemoDefinition } from "@/lib/demo/gym-fitness-demo";
import { getGymFitnessDemoContent } from "@/lib/demo/gym-fitness-demo-content";
import type { Locale } from "@/lib/i18n/config";
import { cn } from "@/lib/utils";

type GymFitnessDemoPageProps = {
  demo: GymFitnessDemoDefinition;
  locale: Locale;
};

const heroImages = {
  main: "https://images.unsplash.com/photo-1549476464-37392f717541?auto=format&fit=crop&w=1600&q=80",
  secondary: "https://images.unsplash.com/photo-1518611012118-696072aa579a?auto=format&fit=crop&w=1200&q=80",
  tertiary: "https://images.unsplash.com/photo-1571019614242-c5c5dee9f50b?auto=format&fit=crop&w=1200&q=80"
} as const;

function formatPrice(locale: Locale, amount: number) {
  return new Intl.NumberFormat(locale === "en" ? "en-GB" : "es-ES", {
    style: "currency",
    currency: "EUR",
    maximumFractionDigits: 0
  }).format(amount);
}

function getSectionIds(locale: Locale) {
  return locale === "en"
    ? {
        classes: "classes",
        coaches: "coaches",
        memberships: "memberships",
        schedule: "schedule",
        trial: "trial"
      }
    : {
        classes: "clases",
        coaches: "coaches",
        memberships: "membresias",
        schedule: "horarios",
        trial: "prueba"
      };
}

function SectionHeader({
  eyebrow,
  title,
  description,
  align = "left"
}: {
  eyebrow: string;
  title: string;
  description: string;
  align?: "left" | "center";
}) {
  return (
    <div className={cn("space-y-5", align === "center" ? "mx-auto max-w-3xl text-center" : "max-w-3xl")}>
      <Reveal preset="metric">
        <Badge
        className={cn(
          "border-[#d6ff57]/22 bg-[#d6ff57]/10 text-[#d6ff57]",
          align === "center" ? "justify-center" : undefined
        )}
      >
        <Sparkles aria-hidden="true" className="mr-2 h-3.5 w-3.5" />
        {eyebrow}
        </Badge>
      </Reveal>
      <RevealText as="h2" className="font-display text-[clamp(2.2rem,5vw,4.8rem)] leading-[0.9] tracking-[-0.05em] text-white [text-wrap:balance]" delay={0.04}>
        {title}
      </RevealText>
      <Reveal as="p" className="max-w-[65ch] text-base leading-8 text-white/70 sm:text-lg" delay={0.08} preset="text">
        {description}
      </Reveal>
    </div>
  );
}

function MembershipCard({
  locale,
  plan,
  trialHref
}: {
  locale: Locale;
  plan: ReturnType<typeof getGymFitnessDemoContent>["memberships"]["plans"][number];
  trialHref: string;
}) {
  return (
    <Card
      className={cn(
        "flex h-full flex-col border-white/10 bg-[linear-gradient(180deg,rgba(9,16,18,0.92),rgba(9,15,20,0.8))] text-white",
        plan.featured ? "border-[#d6ff57]/34 shadow-[0_30px_100px_rgba(214,255,87,0.12)]" : undefined
      )}
      variant="dark"
    >
      <div className="flex items-start justify-between gap-4">
        <div>
          <Badge className={cn(plan.featured ? "border-[#d6ff57]/22 bg-[#d6ff57]/10 text-[#d6ff57]" : "text-white/72")}>
            {plan.badge}
          </Badge>
          <h3 className="mt-5 font-display text-[2rem] leading-none tracking-[-0.04em] text-white">{plan.name}</h3>
        </div>
      </div>

      <div className="mt-8 flex items-end gap-2">
        <p className="font-display text-[3rem] leading-none tracking-[-0.06em] text-white">
          {formatPrice(locale, plan.price)}
        </p>
        <p className="pb-1 text-sm text-white/58">{plan.cadence}</p>
      </div>

      <p className="mt-5 text-sm leading-7 text-white/72">{plan.description}</p>

      <div className="mt-6 space-y-3">
        {plan.features.map((feature) => (
          <div className="flex items-start gap-3 text-sm text-white/80" key={feature}>
            <span className="mt-0.5 inline-flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-[#d6ff57]/12">
              <Check aria-hidden="true" className="h-3.5 w-3.5 text-[#d6ff57]" />
            </span>
            <span>{feature}</span>
          </div>
        ))}
      </div>

      <div className="mt-6 rounded-[22px] border border-white/10 bg-white/5 px-4 py-4 text-sm leading-7 text-white/64">
        {plan.note}
      </div>

      <div className="mt-6">
        <Button
          className="w-full"
          data-analytics-event={plan.featured ? "cta_membership_primary_clicked" : "cta_membership_secondary_clicked"}
          href={trialHref}
          variant={plan.featured ? "primary" : "secondary"}
        >
          {plan.cta}
        </Button>
      </div>
    </Card>
  );
}

export function GymFitnessDemoPage({ demo, locale }: GymFitnessDemoPageProps) {
  const content = getGymFitnessDemoContent(locale);
  const ids = getSectionIds(locale);
  const trialHref = `#${ids.trial}`;

  return (
    <main className="relative min-h-screen overflow-hidden bg-[#050816] text-white">
      <div className="absolute inset-0">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_left,rgba(214,255,87,0.16),transparent_28%),radial-gradient(circle_at_82%_10%,rgba(255,126,82,0.12),transparent_24%),linear-gradient(180deg,#050816_0%,#08101a_42%,#050816_100%)]" />
        <div className="absolute inset-0 opacity-20 [background-image:linear-gradient(to_right,rgba(255,255,255,0.05)_1px,transparent_1px),linear-gradient(to_bottom,rgba(255,255,255,0.04)_1px,transparent_1px)] [background-size:120px_120px]" />
      </div>

      <div className="sticky top-0 z-40 border-b border-white/10 bg-[rgba(5,8,22,0.72)] backdrop-blur-2xl">
        <div className="mx-auto flex max-w-[1440px] items-center justify-between gap-4 px-4 py-4 sm:px-6 lg:px-8">
          <div className="flex items-center gap-3">
            <Button href={demo.backHref} variant="ghost">
              <ArrowLeft aria-hidden="true" className="mr-2 h-4 w-4" />
              {content.topBar.backLabel}
            </Button>
            <div className="hidden h-8 w-px bg-white/10 lg:block" />
            <p className="hidden text-[11px] uppercase tracking-[0.28em] text-white/40 lg:block">
              {demo.pageMeta.sector}
            </p>
          </div>

          <nav aria-label="Fitness demo navigation" className="hidden items-center gap-2 lg:flex">
            {content.nav.map((item) => (
              <a
                className="motion-pill rounded-full px-4 py-2 text-[11px] uppercase tracking-[0.24em] text-white/60 transition hover:bg-white/8 hover:text-white"
                href={item.href}
                key={item.href}
              >
                {item.label}
              </a>
            ))}
          </nav>

          <Button data-analytics-event="cta_topbar_trial_clicked" href={trialHref}>
            {content.topBar.primaryCta}
          </Button>
        </div>
      </div>

      <section className="relative overflow-hidden px-4 pb-20 pt-12 sm:px-6 sm:pb-24 sm:pt-16 lg:px-8 lg:pb-32 lg:pt-20">
        <div className="mx-auto grid max-w-[1440px] gap-10 xl:grid-cols-[0.94fr_1.06fr] xl:items-center">
          <div className="relative z-10">
            <Reveal preset="metric">
              <Badge className="border-[#d6ff57]/22 bg-[#d6ff57]/10 text-[#d6ff57]">
              <Sparkles aria-hidden="true" className="mr-2 h-3.5 w-3.5" />
              {content.hero.eyebrow}
              </Badge>
            </Reveal>

            <RevealText as="h1" className="mt-6 max-w-[12ch] font-display text-[clamp(3.3rem,8vw,7rem)] leading-[0.84] tracking-[-0.07em] text-white [text-wrap:balance]" delay={0.04}>
              {content.hero.title}
            </RevealText>
            <Reveal as="p" className="mt-6 max-w-[42rem] text-lg leading-8 text-white/74 sm:text-xl" delay={0.08} preset="text">
              {content.hero.description}
            </Reveal>
            <Reveal className="mt-8 rounded-[28px] border border-[#d6ff57]/18 bg-[#d6ff57]/10 px-5 py-4 text-sm leading-7 text-[#f4ffd4]" delay={0.12} preset="card">
              {content.hero.offer}
            </Reveal>

            <RevealCta className="mt-8 flex flex-col gap-3 sm:flex-row sm:flex-wrap" delay={0.16}>
              <Button data-analytics-event="cta_hero_trial_clicked" href={trialHref}>
                {content.hero.primaryCta}
              </Button>
              <Button
                data-analytics-event="cta_hero_memberships_clicked"
                href={`#${ids.memberships}`}
                variant="secondary"
              >
                {content.hero.secondaryCta}
              </Button>
            </RevealCta>

            <Reveal className="mt-8 flex flex-wrap gap-2.5" delay={0.2} preset="metric">
              {content.hero.quickFacts.map((fact) => (
                <Badge className="text-white/68" key={fact}>
                  {fact}
                </Badge>
              ))}
            </Reveal>

            <Reveal as="p" className="mt-8 text-sm leading-7 text-white/50" delay={0.24} preset="text">
              {content.hero.statFootnote}
            </Reveal>
          </div>

          <div className="grid gap-4 lg:grid-cols-[1.05fr_0.95fr]">
            <Card className="relative overflow-hidden p-0" variant="dark">
              <RevealImage className="motion-media relative min-h-[25rem] sm:min-h-[34rem]">
                <Image
                  alt={demo.model.name}
                  className="object-cover"
                  fill
                  priority
                  sizes="(max-width: 1280px) 100vw, 42vw"
                  src={heroImages.main}
                />
                <div className="absolute inset-0 bg-[linear-gradient(180deg,rgba(5,8,22,0.08),rgba(5,8,22,0.2)_32%,rgba(5,8,22,0.82)_100%)]" />
                <div className="absolute inset-x-5 top-5 flex flex-wrap items-center gap-2">
                  <Badge className="border-white/12 bg-black/20 text-white/80">{demo.pageMeta.businessName}</Badge>
                  <Badge className="border-white/12 bg-black/20 text-white/62">2026 demo</Badge>
                </div>
                <div className="absolute inset-x-5 bottom-5 grid gap-3 sm:grid-cols-3">
                  {content.hero.heroCards.map((card) => (
                    <div
                      className="rounded-[22px] border border-white/12 bg-black/28 p-4 backdrop-blur-xl"
                      key={card.label}
                    >
                      <p className="text-[10px] uppercase tracking-[0.24em] text-white/54">{card.label}</p>
                      <p className="mt-3 font-display text-[2rem] leading-none tracking-[-0.05em] text-white">{card.value}</p>
                      <p className="mt-2 text-sm leading-6 text-white/64">{card.detail}</p>
                    </div>
                  ))}
                </div>
              </RevealImage>
            </Card>

            <AnimatedGrid className="grid gap-4" preset="image" delay={0.08}>
              <Card className="relative overflow-hidden p-0" variant="dark">
                <div className="motion-media relative min-h-[16rem]">
                  <Image
                    alt={locale === "en" ? "Recovery zone" : "Zona recovery"}
                    className="object-cover"
                    fill
                    sizes="(max-width: 1280px) 100vw, 24vw"
                    src={heroImages.secondary}
                  />
                  <div className="absolute inset-0 bg-[linear-gradient(180deg,rgba(5,8,22,0.16),rgba(5,8,22,0.8)_100%)]" />
                  <div className="absolute inset-x-5 bottom-5">
                    <p className="text-[10px] uppercase tracking-[0.24em] text-white/54">
                      {locale === "en" ? "Recovery zone" : "Zona recovery"}
                    </p>
                    <p className="mt-2 max-w-[24ch] text-lg leading-7 text-white">
                      {locale === "en"
                        ? "Mobility, breathwork, and reset sessions as part of the product."
                        : "Movilidad, respiración y reset integrados en el propio producto."}
                    </p>
                  </div>
                </div>
              </Card>

              <Card className="relative overflow-hidden p-0" variant="dark">
                <div className="motion-media relative min-h-[16rem]">
                  <Image
                    alt={locale === "en" ? "Evening club energy" : "Energía de tarde"}
                    className="object-cover"
                    fill
                    sizes="(max-width: 1280px) 100vw, 24vw"
                    src={heroImages.tertiary}
                  />
                  <div className="absolute inset-0 bg-[linear-gradient(180deg,rgba(5,8,22,0.08),rgba(5,8,22,0.82)_100%)]" />
                  <div className="absolute inset-x-5 bottom-5">
                    <p className="text-[10px] uppercase tracking-[0.24em] text-white/54">
                      {locale === "en" ? "Club atmosphere" : "Ambiente de club"}
                    </p>
                    <p className="mt-2 max-w-[24ch] text-lg leading-7 text-white">
                      {locale === "en"
                        ? "A stronger visual system for trust, motivation, and local conversion."
                        : "Un sistema visual más fuerte para confianza, motivación y conversión local."}
                    </p>
                  </div>
                </div>
              </Card>
            </AnimatedGrid>
          </div>
        </div>

        <AnimatedGrid className="mx-auto mt-10 grid max-w-[1440px] gap-3 md:grid-cols-3" delay={0.18} preset="metric">
          {content.trustBar.map((item) => (
            <div
              className="motion-surface rounded-[24px] border border-white/10 bg-white/6 px-5 py-4 text-sm leading-7 text-white/72 backdrop-blur-xl"
              key={item}
            >
              {item}
            </div>
          ))}
        </AnimatedGrid>
      </section>

      <section className="px-4 py-20 sm:px-6 lg:px-8 lg:py-28" id={ids.memberships}>
        <div className="mx-auto max-w-[1440px]">
          <div className="grid gap-8 xl:grid-cols-[0.7fr_1.3fr] xl:items-end">
            <SectionHeader
              description={content.memberships.description}
              eyebrow={content.memberships.eyebrow}
              title={content.memberships.title}
            />
            <Card className="border-[#d6ff57]/18 bg-[#d6ff57]/8 text-white" variant="dark">
              <p className="text-[11px] uppercase tracking-[0.28em] text-[#d6ff57]">
                {locale === "en" ? "Conversion note" : "Nota CRO"}
              </p>
              <p className="mt-4 text-sm leading-7 text-white/74">{content.memberships.guarantee}</p>
            </Card>
          </div>

          <AnimatedGrid className="mt-10 grid gap-5 lg:grid-cols-3" preset="card">
            {content.memberships.plans.map((plan) => (
              <MembershipCard key={plan.name} locale={locale} plan={plan} trialHref={trialHref} />
            ))}
          </AnimatedGrid>
        </div>
      </section>

      <section className="px-4 py-20 sm:px-6 lg:px-8 lg:py-28" id={ids.classes}>
        <div className="mx-auto max-w-[1440px]">
          <SectionHeader
            description={content.classes.description}
            eyebrow={content.classes.eyebrow}
            title={content.classes.title}
          />

          <AnimatedGrid className="mt-10 grid gap-5 md:grid-cols-2 xl:grid-cols-4" preset="card">
            {content.classes.items.map((item) => (
              <Card className="h-full border-white/10 bg-[linear-gradient(180deg,rgba(9,16,18,0.92),rgba(9,15,20,0.8))] text-white" key={item.name} variant="dark">
                <Badge className="border-[#ff7e52]/22 bg-[#ff7e52]/10 text-[#ffb08f]">{item.tag}</Badge>
                <h3 className="mt-5 font-display text-[1.8rem] leading-none tracking-[-0.04em] text-white">{item.name}</h3>
                <p className="mt-4 text-sm leading-7 text-white/72">{item.detail}</p>
                <div className="mt-6 inline-flex rounded-full border border-white/10 bg-white/6 px-3 py-1.5 text-[11px] uppercase tracking-[0.22em] text-white/56">
                  {item.meta}
                </div>
              </Card>
            ))}
          </AnimatedGrid>
        </div>
      </section>

      <section className="px-4 py-20 sm:px-6 lg:px-8 lg:py-28" id={ids.schedule}>
        <div className="mx-auto max-w-[1440px]">
          <div className="grid gap-8 xl:grid-cols-[0.74fr_1.26fr] xl:items-end">
            <SectionHeader
              description={content.schedule.description}
              eyebrow={content.schedule.eyebrow}
              title={content.schedule.title}
            />
            <Card className="border-white/10 bg-[linear-gradient(180deg,rgba(255,255,255,0.06),rgba(255,255,255,0.03))] text-white" variant="dark">
              <p className="text-sm leading-7 text-white/72">{content.schedule.coachPrompt}</p>
              <div className="mt-5">
                <Button data-analytics-event="cta_schedule_recommendation_clicked" href={trialHref} variant="secondary">
                  {content.schedule.contactCta}
                </Button>
              </div>
            </Card>
          </div>

          <Tabs className="mt-10" defaultValue={content.schedule.days[0]?.value ?? "monday"}>
            <TabsList aria-label={content.schedule.tabLabel}>
              {content.schedule.days.map((day) => (
                <TabsTrigger key={day.value} value={day.value}>
                  {day.label}
                </TabsTrigger>
              ))}
            </TabsList>

            {content.schedule.days.map((day) => (
              <TabsContent className="mt-6" key={day.value} value={day.value}>
                <Card className="border-white/10 bg-[linear-gradient(180deg,rgba(9,16,18,0.92),rgba(9,15,20,0.8))] text-white" variant="dark">
                  <div className="grid gap-6 lg:grid-cols-[0.42fr_0.58fr]">
                    <div>
                      <Badge className="border-[#d6ff57]/22 bg-[#d6ff57]/10 text-[#d6ff57]">{day.highlight}</Badge>
                      <h3 className="mt-5 font-display text-[2.2rem] leading-[0.92] tracking-[-0.04em] text-white">
                        {day.label}
                      </h3>
                      <p className="mt-4 text-sm leading-7 text-white/72">{day.detail}</p>
                    </div>

                    <div className="grid gap-4">
                      {day.sessions.map((session) => (
                        <div
                          className="rounded-[24px] border border-white/10 bg-white/6 px-5 py-4"
                          key={`${day.value}-${session.time}-${session.name}`}
                        >
                          <div className="flex flex-wrap items-start justify-between gap-3">
                            <div>
                              <p className="text-[11px] uppercase tracking-[0.26em] text-white/46">{session.time}</p>
                              <h4 className="mt-2 text-lg font-medium text-white">{session.name}</h4>
                            </div>
                            <Badge className="text-white/70">{session.focus}</Badge>
                          </div>
                          <p className="mt-3 text-sm leading-7 text-white/62">
                            {locale === "en" ? "Coach" : "Coach"} {session.coach}
                          </p>
                        </div>
                      ))}
                    </div>
                  </div>
                </Card>
              </TabsContent>
            ))}
          </Tabs>
        </div>
      </section>

      <section className="px-4 py-20 sm:px-6 lg:px-8 lg:py-28" id={ids.coaches}>
        <div className="mx-auto max-w-[1440px]">
          <SectionHeader
            description={content.coaches.description}
            eyebrow={content.coaches.eyebrow}
            title={content.coaches.title}
          />

          <div className="mt-10 grid gap-5 lg:grid-cols-3">
            {content.coaches.items.map((coach) => (
              <Card className="overflow-hidden p-0" key={coach.name} variant="dark">
                <div className="relative min-h-[22rem]">
                  <Image
                    alt={coach.name}
                    className="object-cover"
                    fill
                    sizes="(max-width: 1280px) 100vw, 30vw"
                    src={coach.image}
                  />
                  <div className="absolute inset-0 bg-[linear-gradient(180deg,rgba(5,8,22,0.06),rgba(5,8,22,0.3)_36%,rgba(5,8,22,0.92)_100%)]" />
                  <div className="absolute inset-x-5 bottom-5">
                    <Badge className="border-white/12 bg-white/10 text-white/82">{coach.specialty}</Badge>
                  </div>
                </div>
                <div className="p-6 sm:p-7">
                  <p className="text-[11px] uppercase tracking-[0.26em] text-white/44">{coach.role}</p>
                  <h3 className="mt-4 font-display text-[1.9rem] leading-none tracking-[-0.04em] text-white">{coach.name}</h3>
                  <p className="mt-4 text-sm leading-7 text-white/72">{coach.bio}</p>
                  <div className="mt-5 flex flex-wrap gap-2">
                    {coach.chips.map((chip) => (
                      <Badge className="text-white/64" key={chip}>
                        {chip}
                      </Badge>
                    ))}
                  </div>
                </div>
              </Card>
            ))}
          </div>
        </div>
      </section>

      <section className="px-4 py-20 sm:px-6 lg:px-8 lg:py-28">
        <div className="mx-auto max-w-[1440px]">
          <SectionHeader
            align="center"
            description={content.results.description}
            eyebrow={content.results.eyebrow}
            title={content.results.title}
          />

          <div className="mt-10 grid gap-5 xl:grid-cols-2">
            {content.results.stories.map((story) => (
              <Card className="border-white/10 bg-[linear-gradient(180deg,rgba(9,16,18,0.92),rgba(9,15,20,0.8))] text-white" key={story.name} variant="dark">
                <div className="flex flex-wrap items-center gap-3">
                  <Badge className="border-[#ff7e52]/22 bg-[#ff7e52]/10 text-[#ffb08f]">{story.duration}</Badge>
                  <p className="text-[11px] uppercase tracking-[0.26em] text-white/46">{story.name}</p>
                </div>
                <h3 className="mt-5 font-display text-[2rem] leading-[0.94] tracking-[-0.04em] text-white">{story.headline}</h3>

                <div className="mt-6 grid gap-4 md:grid-cols-2">
                  <div className="rounded-[24px] border border-white/10 bg-white/5 p-5">
                    <p className="text-[11px] uppercase tracking-[0.26em] text-white/44">{story.beforeLabel}</p>
                    <p className="mt-4 text-sm leading-7 text-white/72">{story.before}</p>
                  </div>
                  <div className="rounded-[24px] border border-[#d6ff57]/16 bg-[#d6ff57]/8 p-5">
                    <p className="text-[11px] uppercase tracking-[0.26em] text-[#d6ff57]">{story.afterLabel}</p>
                    <p className="mt-4 text-sm leading-7 text-white/78">{story.after}</p>
                  </div>
                </div>

                <div className="mt-6 rounded-[24px] border border-white/10 bg-white/5 px-5 py-4 text-sm leading-7 text-white/72">
                  {story.result}
                </div>
              </Card>
            ))}
          </div>
        </div>
      </section>

      <section className="px-4 py-20 sm:px-6 lg:px-8 lg:py-28">
        <div className="mx-auto max-w-[1440px]">
          <SectionHeader
            description={content.testimonials.description}
            eyebrow={content.testimonials.eyebrow}
            title={content.testimonials.title}
          />

          <div className="mt-10 grid gap-5 lg:grid-cols-3">
            {content.testimonials.items.map((item) => (
              <Card className="h-full border-white/10 bg-[linear-gradient(180deg,rgba(9,16,18,0.92),rgba(9,15,20,0.8))] text-white" key={`${item.author}-${item.highlight}`} variant="dark">
                <p className="text-base leading-8 text-white/82">“{item.quote}”</p>
                <div className="mt-8 border-t border-white/10 pt-5">
                  <p className="font-medium text-white">{item.author}</p>
                  <p className="mt-2 text-sm leading-7 text-white/60">{item.role}</p>
                  <Badge className="mt-4 text-white/68">{item.highlight}</Badge>
                </div>
              </Card>
            ))}
          </div>
        </div>
      </section>

      <section className="px-4 py-20 sm:px-6 lg:px-8 lg:py-28">
        <div className="mx-auto max-w-[1440px]">
          <SectionHeader
            align="center"
            description={content.faq.description}
            eyebrow={content.faq.eyebrow}
            title={content.faq.title}
          />

          <Accordion className="mx-auto mt-10 max-w-4xl">
            {content.faq.items.map((item, index) => (
              <AccordionItem defaultOpen={index === 0} key={item.question}>
                <AccordionTrigger>{item.question}</AccordionTrigger>
                <AccordionContent>{item.answer}</AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </div>
      </section>

      <section className="px-4 py-20 sm:px-6 lg:px-8 lg:py-28" id={ids.trial}>
        <div className="mx-auto max-w-[1440px]">
          <div className="grid gap-8 xl:grid-cols-[0.72fr_1.28fr]">
            <div>
              <SectionHeader
                description={content.trial.description}
                eyebrow={content.trial.eyebrow}
                title={content.trial.title}
              />
              <Card className="mt-8 border-[#d6ff57]/16 bg-[#d6ff57]/8 text-white" variant="dark">
                <h3 className="font-display text-[1.8rem] leading-none tracking-[-0.04em] text-white">
                  {content.trial.sideCardTitle}
                </h3>
                <p className="mt-4 text-sm leading-7 text-white/72">{content.trial.sideCardBody}</p>
                <div className="mt-6 space-y-3">
                  {content.trial.sideCardBullets.map((bullet) => (
                    <div className="flex items-start gap-3 text-sm text-white/78" key={bullet}>
                      <span className="mt-0.5 inline-flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-white/10">
                        <Check aria-hidden="true" className="h-3.5 w-3.5 text-[#d6ff57]" />
                      </span>
                      <span>{bullet}</span>
                    </div>
                  ))}
                </div>
              </Card>
            </div>

            <Card className="border-white/10 bg-[linear-gradient(180deg,rgba(9,16,18,0.92),rgba(9,15,20,0.8))] text-white" variant="dark">
              <ContactForm
                defaultSubject={locale === "en" ? "Gym trial request" : "Solicitud de prueba gimnasio"}
                expectationText={content.trial.expectationText}
                hideSubject
                introEyebrow={content.trial.formIntroEyebrow}
                introText={content.trial.formIntroText}
                messageLabel={content.trial.messageLabel}
                messagePlaceholder={content.trial.messagePlaceholder}
                showAttachments={false}
                source="demo-gym-fitness-trial"
                submitLabel={content.trial.submitLabel}
                successTitle={content.trial.successTitle}
              />
            </Card>
          </div>
        </div>
      </section>

      <section className="px-4 py-20 sm:px-6 lg:px-8 lg:py-28">
        <div className="mx-auto grid max-w-[1440px] gap-6 xl:grid-cols-[0.76fr_1.24fr]">
          <SectionHeader
            description={content.location.description}
            eyebrow={content.location.eyebrow}
            title={content.location.title}
          />

          <div className="grid gap-5 md:grid-cols-3">
            <Card className="border-white/10 bg-[linear-gradient(180deg,rgba(9,16,18,0.92),rgba(9,15,20,0.8))] text-white" variant="dark">
              <MapPin aria-hidden="true" className="h-5 w-5 text-[#d6ff57]" />
              <p className="mt-5 text-[11px] uppercase tracking-[0.26em] text-white/44">{content.location.addressLabel}</p>
              <p className="mt-3 text-sm leading-7 text-white/76">{content.location.address}</p>
            </Card>
            <Card className="border-white/10 bg-[linear-gradient(180deg,rgba(9,16,18,0.92),rgba(9,15,20,0.8))] text-white" variant="dark">
              <Clock3 aria-hidden="true" className="h-5 w-5 text-[#d6ff57]" />
              <p className="mt-5 text-[11px] uppercase tracking-[0.26em] text-white/44">{content.location.hoursLabel}</p>
              <p className="mt-3 text-sm leading-7 text-white/76">{content.location.hours}</p>
            </Card>
            <Card className="border-white/10 bg-[linear-gradient(180deg,rgba(9,16,18,0.92),rgba(9,15,20,0.8))] text-white" variant="dark">
              <Phone aria-hidden="true" className="h-5 w-5 text-[#d6ff57]" />
              <p className="mt-5 text-[11px] uppercase tracking-[0.26em] text-white/44">{content.location.contactLabel}</p>
              <p className="mt-3 text-sm leading-7 text-white/76">{content.location.contact}</p>
            </Card>
          </div>
        </div>

        <div className="mx-auto mt-5 grid max-w-[1440px] gap-3 md:grid-cols-3">
          {content.location.details.map((detail) => (
            <div
              className="rounded-[24px] border border-white/10 bg-white/6 px-5 py-4 text-sm leading-7 text-white/68"
              key={detail}
            >
              {detail}
            </div>
          ))}
        </div>
      </section>

      <section className="px-4 pb-20 pt-10 sm:px-6 sm:pb-24 lg:px-8 lg:pb-32">
        <div className="mx-auto max-w-[1440px]">
          <Card className="overflow-hidden border-[#d6ff57]/16 bg-[linear-gradient(135deg,rgba(214,255,87,0.12),rgba(255,255,255,0.04))] text-white" variant="dark">
            <div className="grid gap-8 lg:grid-cols-[1.1fr_0.9fr] lg:items-end">
              <div>
                <Badge className="border-[#d6ff57]/22 bg-[#d6ff57]/10 text-[#d6ff57]">{content.finalCta.eyebrow}</Badge>
                <h2 className="mt-6 max-w-[14ch] font-display text-[clamp(2.4rem,5vw,4.8rem)] leading-[0.9] tracking-[-0.05em] text-white [text-wrap:balance]">
                  {content.finalCta.title}
                </h2>
                <p className="mt-5 max-w-[54ch] text-base leading-8 text-white/74">{content.finalCta.description}</p>
              </div>
              <div className="flex flex-col gap-3 sm:flex-row sm:flex-wrap lg:justify-end">
                <Button data-analytics-event="cta_final_demo_clicked" href={demo.quoteHref}>
                  {content.finalCta.primaryCta}
                  <ArrowRight aria-hidden="true" className="ml-2 h-4 w-4" />
                </Button>
                <Button data-analytics-event="cta_final_trial_clicked" href={trialHref} variant="secondary">
                  {content.finalCta.secondaryCta}
                </Button>
              </div>
            </div>
          </Card>
        </div>
      </section>

      <CatalogDemoBridge
        backHref={demo.backHref}
        businessName={demo.pageMeta.businessName}
        className="pt-0"
        quoteHref={demo.quoteHref}
        sector={demo.pageMeta.sector}
      />
    </main>
  );
}
