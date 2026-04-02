import type { CSSProperties } from "react";
import Image from "next/image";
import { ArrowLeft, ArrowUpRight, CalendarDays, Check, ChevronDown, Clock3, Mail, MapPin, PhoneCall, Sparkles, Star, Users } from "lucide-react";

import { CatalogDemoBridge } from "@/components/demo/catalog-demo-bridge";
import { RestaurantReservationForm } from "@/components/demo/premium-restaurant-demo/restaurant-reservation-form";
import { LocalizedLink } from "@/components/i18n/localized-link";
import { AnimatedGrid } from "@/components/motion/stagger";
import { Reveal, RevealCta, RevealImage, RevealText } from "@/components/motion/reveal";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { cn } from "@/lib/utils";
import {
  premiumRestaurantDemo,
  type PremiumRestaurantDemoDefinition
} from "@/lib/demo/premium-restaurant-demo";
import { getSimilarRequestHrefFromQuoteHref } from "@/lib/marketing/similar-request";

const containerClass = "mx-auto w-full max-w-[1560px] px-4 sm:px-6 lg:px-8";
const sectionClass = "relative py-16 sm:py-20 lg:py-24";

function getThemeStyle(demo: PremiumRestaurantDemoDefinition): CSSProperties {
  const palette = demo.palette;

  return {
    ["--restaurant-bg" as string]: palette.bg,
    ["--restaurant-bg-soft" as string]: palette.bgSoft,
    ["--restaurant-panel" as string]: palette.panel,
    ["--restaurant-panel-soft" as string]: palette.panelSoft,
    ["--restaurant-line" as string]: palette.line,
    ["--restaurant-line-strong" as string]: palette.lineStrong,
    ["--restaurant-ink" as string]: palette.ink,
    ["--restaurant-muted" as string]: palette.muted,
    ["--restaurant-accent" as string]: palette.accent,
    ["--restaurant-accent-strong" as string]: palette.accentStrong,
    ["--restaurant-accent-soft" as string]: palette.accentSoft,
    ["--restaurant-olive" as string]: palette.olive,
    ["--restaurant-saffron" as string]: palette.saffron,
    ["--restaurant-cocoa" as string]: palette.cocoa,
    ["--restaurant-cta-ink" as string]: palette.ctaInk
  };
}

function RestaurantBadge({
  children,
  className
}: {
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <Badge
      className={cn(
        "border-[color:var(--restaurant-line)] bg-white/6 text-[color:var(--restaurant-muted)]",
        className
      )}
    >
      {children}
    </Badge>
  );
}

function SectionHeading({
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
      <Reveal preset="metric" className="text-[11px] uppercase tracking-[0.32em] text-[color:var(--restaurant-accent-strong)]">
        {eyebrow}
      </Reveal>
      <RevealText as="h2" className="mt-5 font-display text-[clamp(2.6rem,5vw,4.8rem)] leading-[0.9] tracking-[-0.055em] text-[color:var(--restaurant-ink)]" delay={0.04}>
        {title}
      </RevealText>
      <Reveal as="p" className="mt-5 text-base leading-8 text-[color:var(--restaurant-muted)] sm:text-lg" delay={0.08} preset="text">
        {body}
      </Reveal>
    </div>
  );
}

function FooterAnchor({
  href,
  label
}: {
  href: string;
  label: string;
}) {
  if (href.startsWith("#")) {
    return (
      <a
        className="text-sm text-[color:var(--restaurant-muted)] transition duration-300 hover:text-[color:var(--restaurant-ink)]"
        href={href}
      >
        {label}
      </a>
    );
  }

  return (
    <LocalizedLink
      className="text-sm text-[color:var(--restaurant-muted)] transition duration-300 hover:text-[color:var(--restaurant-ink)]"
      href={href}
    >
      {label}
    </LocalizedLink>
  );
}

export function PremiumRestaurantDemoPage({
  demo = premiumRestaurantDemo
}: {
  demo?: PremiumRestaurantDemoDefinition;
}) {
  const isEnglish = demo.pageMeta.sector === "Restaurants";
  const uiCopy = {
    address: isEnglish ? "Address" : "Dirección",
    openingHours: isEnglish ? "Opening hours" : "Horarios",
    phone: isEnglish ? "Phone" : "Teléfono",
    reviews: isEnglish ? "Reviews" : "Reseñas",
    visitNotes: isEnglish ? "Visit notes" : "Notas de visita",
    email: "Email"
  };
  const contactHref = getSimilarRequestHrefFromQuoteHref(demo.quoteHref, {
    modelName: demo.pageMeta.businessName
  });
  const structuredData = {
    "@context": "https://schema.org",
    "@type": "Restaurant",
    name: demo.pageMeta.businessName,
    description: demo.demoDescription,
    servesCuisine: demo.pageMeta.cuisine,
    priceRange: demo.pageMeta.priceRange,
    telephone: demo.visit.phone,
    email: demo.visit.email,
    acceptsReservations: true,
    image: [demo.hero.image, demo.story.image, demo.gallery.items[0]?.image].filter(Boolean),
    address: {
      "@type": "PostalAddress",
      ...demo.contact.structuredAddress
    },
    openingHoursSpecification: demo.contact.structuredHours.map((item) => ({
      "@type": "OpeningHoursSpecification",
      dayOfWeek: `https://schema.org/${item.dayOfWeek}`,
      opens: item.opens,
      closes: item.closes
    })),
    sameAs: demo.contact.social.map((item) => item.href)
  };

  return (
    <>
      <script
        dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }}
        type="application/ld+json"
      />
      <main
        className="relative min-h-screen overflow-x-hidden bg-[color:var(--restaurant-bg)] text-[color:var(--restaurant-ink)]"
        style={getThemeStyle(demo)}
      >
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_top,rgba(234,185,114,0.12),transparent_28%),radial-gradient(circle_at_16%_18%,rgba(201,111,67,0.16),transparent_20%),radial-gradient(circle_at_84%_14%,rgba(104,112,85,0.16),transparent_18%)]" />
      <div className="pointer-events-none absolute inset-0 opacity-15 [background-image:linear-gradient(to_right,rgba(255,255,255,0.04)_1px,transparent_1px),linear-gradient(to_bottom,rgba(255,255,255,0.03)_1px,transparent_1px)] [background-size:120px_120px]" />

      <div className="sticky top-0 z-40 border-b border-[color:var(--restaurant-line)] bg-[rgba(17,11,9,0.82)] backdrop-blur-2xl">
        <div className={cn(containerClass, "flex items-center justify-between gap-4 py-4")}>
          <div className="flex min-w-0 items-center gap-3">
            <LocalizedLink
              className="inline-flex items-center gap-2 rounded-full border border-[color:var(--restaurant-line)] bg-white/6 px-4 py-2 text-sm text-[color:var(--restaurant-muted)] transition duration-300 hover:bg-white/10 hover:text-[color:var(--restaurant-ink)]"
              href={demo.backHref}
            >
              <ArrowLeft className="h-4 w-4" />
              {demo.pageMeta.sector}
            </LocalizedLink>
            <div className="min-w-0">
              <p className="truncate text-[10px] uppercase tracking-[0.26em] text-[color:var(--restaurant-muted)]">
                {demo.demoTitle}
              </p>
              <p className="truncate text-sm font-medium text-[color:var(--restaurant-ink)]">
                {demo.pageMeta.businessName}
              </p>
            </div>
          </div>

          <nav className="hidden items-center gap-2 lg:flex">
            {demo.navigation.map((item) => (
              <a
                className="motion-pill rounded-full px-4 py-2 text-xs uppercase tracking-[0.22em] text-[color:var(--restaurant-muted)] transition duration-300 hover:bg-white/8 hover:text-[color:var(--restaurant-ink)]"
                href={item.href}
                key={item.href}
              >
                {item.label}
              </a>
            ))}
          </nav>

          <Button
            className="min-h-10 px-4 text-xs sm:text-sm"
            data-cta="restaurant-top-booking"
            href="#booking"
            variant="secondary"
          >
            {demo.pageMeta.primaryCta}
          </Button>
        </div>
      </div>

      <section className="relative overflow-hidden pb-14 pt-10 sm:pb-18 sm:pt-14 lg:pb-24 lg:pt-18">
        <div className={containerClass}>
          <div className="grid gap-10 lg:grid-cols-[0.95fr_1.05fr] lg:items-start lg:gap-8 xl:gap-12">
            <div className="space-y-8 lg:pt-8">
              <Reveal preset="metric">
                <RestaurantBadge className="w-fit justify-center text-[10px] tracking-[0.3em]">
                <Sparkles className="mr-2 h-3.5 w-3.5 text-[color:var(--restaurant-accent-strong)]" />
                {demo.hero.eyebrow}
                </RestaurantBadge>
              </Reveal>

              <RevealText as="h1" className="max-w-[11ch] font-display text-[clamp(3.4rem,8vw,7rem)] leading-[0.82] tracking-[-0.07em] text-[color:var(--restaurant-ink)]" delay={0.04}>
                {demo.hero.title}
              </RevealText>

              <Reveal as="p" className="max-w-[38rem] text-lg leading-8 text-[color:var(--restaurant-ink)] opacity-90 sm:text-[1.15rem]" delay={0.08} preset="text">
                {demo.hero.statement}
              </Reveal>

              <Reveal as="p" className="max-w-[40rem] text-base leading-8 text-[color:var(--restaurant-muted)]" delay={0.12} preset="text">
                {demo.hero.description}
              </Reveal>

              <Reveal className="flex flex-wrap gap-2.5" delay={0.16} preset="metric">
                {demo.hero.badges.map((badge) => (
                  <RestaurantBadge key={badge}>{badge}</RestaurantBadge>
                ))}
              </Reveal>

              <RevealCta className="flex flex-col gap-3 sm:flex-row" delay={0.2}>
                <Button
                  className="min-h-14 px-7 text-base"
                  data-analytics-event="restaurant_primary_booking_cta"
                  data-cta="restaurant-hero-booking"
                  href="#booking"
                >
                  {demo.pageMeta.primaryCta}
                </Button>
                <Button
                  className="min-h-14 px-7 text-base"
                  data-cta="restaurant-hero-menu"
                  href="#menu"
                  variant="secondary"
                >
                  {demo.pageMeta.secondaryCta}
                </Button>
              </RevealCta>

              <AnimatedGrid className="grid gap-4 sm:grid-cols-3" delay={0.24} preset="metric">
                {demo.hero.stats.map((item) => (
                  <Card
                    className="border-[color:var(--restaurant-line)] bg-[color:var(--restaurant-panel-soft)] p-5 text-[color:var(--restaurant-ink)]"
                    key={item.label}
                    variant="dark"
                  >
                    <p className="text-[10px] uppercase tracking-[0.28em] text-[color:var(--restaurant-muted)]">
                      {item.label}
                    </p>
                    <p className="mt-3 font-display text-[2.3rem] leading-[0.92] tracking-[-0.05em]">
                      {item.value}
                    </p>
                  </Card>
                ))}
              </AnimatedGrid>
            </div>

            <div className="grid gap-5 lg:grid-cols-[1.16fr_0.84fr]">
              <Card className="overflow-hidden border-[color:var(--restaurant-line)] bg-[color:var(--restaurant-panel)] p-0" variant="dark">
                <RevealImage className="motion-media relative aspect-[0.92/1.12] overflow-hidden">
                  <Image
                    alt={demo.pageMeta.businessName}
                    className="object-cover"
                    fill
                    priority
                    sizes="(min-width: 1024px) 40vw, 100vw"
                    src={demo.hero.image}
                  />
                  <div className="absolute inset-0 bg-[linear-gradient(180deg,rgba(17,11,9,0.08),rgba(17,11,9,0.2)_36%,rgba(17,11,9,0.82)_100%)]" />
                  <div className="absolute inset-x-6 bottom-6">
                    <RestaurantBadge className="border-white/12 bg-white/10 text-white/76">
                      {demo.pageMeta.cuisine}
                    </RestaurantBadge>
                    <p className="mt-4 max-w-[18ch] font-display text-[2.5rem] leading-[0.92] tracking-[-0.05em] text-white">
                      {demo.pageMeta.tagline}
                    </p>
                  </div>
                </RevealImage>
              </Card>

              <AnimatedGrid className="grid gap-5" delay={0.08} preset="card">
                <Card className="border-[color:var(--restaurant-line)] bg-[color:var(--restaurant-panel-soft)] p-6 text-[color:var(--restaurant-ink)]" variant="dark">
                  <p className="text-[10px] uppercase tracking-[0.28em] text-[color:var(--restaurant-accent-strong)]">
                    {demo.hero.bookingCard.label}
                  </p>
                  <h2 className="mt-4 font-display text-[2rem] leading-[0.94] tracking-[-0.045em]">
                    {demo.hero.bookingCard.title}
                  </h2>
                  <p className="mt-4 text-sm leading-7 text-[color:var(--restaurant-muted)]">
                    {demo.hero.bookingCard.body}
                  </p>
                  <div className="mt-5 grid gap-2">
                    {demo.hero.bookingCard.notes.map((note) => (
                      <div className="flex items-start gap-3" key={note}>
                        <span className="mt-1 inline-flex h-6 w-6 items-center justify-center rounded-full bg-[color:var(--restaurant-accent-soft)] text-[color:var(--restaurant-accent-strong)]">
                          <Check className="h-3.5 w-3.5" />
                        </span>
                        <p className="text-sm leading-7 text-[color:var(--restaurant-muted)]">
                          {note}
                        </p>
                      </div>
                    ))}
                  </div>
                </Card>

                <Card className="overflow-hidden border-[color:var(--restaurant-line)] bg-[color:var(--restaurant-panel)] p-0" variant="dark">
                  <div className="motion-media relative aspect-[1/1.05]">
                    <Image
                      alt={demo.story.title}
                      className="object-cover"
                      fill
                      sizes="(min-width: 1024px) 18vw, 100vw"
                      src={demo.hero.secondaryImage}
                    />
                    <div className="absolute inset-0 bg-[linear-gradient(180deg,rgba(17,11,9,0.06),rgba(17,11,9,0.72)_100%)]" />
                    <div className="absolute inset-x-5 bottom-5 flex items-end justify-between gap-4">
                      <div>
                        <p className="text-[10px] uppercase tracking-[0.26em] text-white/68">
                          {demo.pageMeta.businessName}
                        </p>
                        <p className="mt-2 font-display text-[1.8rem] leading-[0.94] tracking-[-0.045em] text-white">
                          {demo.pageMeta.priceRange}
                        </p>
                      </div>
                      <Button href="#visit" variant="secondary">
                        {demo.visit.mapLabel}
                      </Button>
                    </div>
                  </div>
                </Card>
              </AnimatedGrid>
            </div>
          </div>

          <div className="mt-10 overflow-hidden rounded-full border border-[color:var(--restaurant-line)] bg-white/5 py-3">
            <div className="mobile-scroll-row flex gap-3 overflow-x-auto px-3">
              {demo.marquee.map((item) => (
                <RestaurantBadge className="shrink-0" key={item}>
                  {item}
                </RestaurantBadge>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className={sectionClass} id="menu">
        <div className={containerClass}>
          <SectionHeading
            body={demo.menu.body}
            eyebrow={demo.pageMeta.secondaryCta}
            title={demo.menu.heading}
          />

          <AnimatedGrid className="mt-10 grid gap-5 lg:grid-cols-3" preset="card">
            {demo.signatures.items.map((item) => (
              <Card
                className="overflow-hidden border-[color:var(--restaurant-line)] bg-[color:var(--restaurant-panel)] p-0"
                key={item.name}
                variant="dark"
              >
                <div className="relative aspect-[1/1.04] overflow-hidden">
                  <Image
                    alt={item.name}
                    className="object-cover"
                    fill
                    sizes="(min-width: 1024px) 28vw, 100vw"
                    src={item.image}
                  />
                  <div className="absolute inset-0 bg-[linear-gradient(180deg,rgba(17,11,9,0.04),rgba(17,11,9,0.72)_100%)]" />
                  <div className="absolute inset-x-5 bottom-5 flex items-center justify-between gap-3">
                    <RestaurantBadge className="border-white/12 bg-white/10 text-white/76">
                      {item.course}
                    </RestaurantBadge>
                    <span className="text-sm font-medium uppercase tracking-[0.18em] text-white/84">
                      {item.price}
                    </span>
                  </div>
                </div>
                <div className="space-y-4 p-6">
                  <h3 className="font-display text-[2rem] leading-[0.96] tracking-[-0.04em] text-[color:var(--restaurant-ink)]">
                    {item.name}
                  </h3>
                  <p className="text-sm leading-7 text-[color:var(--restaurant-muted)]">
                    {item.description}
                  </p>
                  <div className="flex flex-wrap gap-2">
                    {item.tags.map((tag) => (
                      <RestaurantBadge key={tag}>{tag}</RestaurantBadge>
                    ))}
                  </div>
                </div>
              </Card>
            ))}
          </AnimatedGrid>

          <AnimatedGrid className="mt-10 grid gap-5 lg:grid-cols-3" preset="card">
            {demo.menu.categories.map((category) => (
              <Card
                className="border-[color:var(--restaurant-line)] bg-[color:var(--restaurant-panel-soft)] p-6"
                key={category.title}
                variant="dark"
              >
                <p className="text-[10px] uppercase tracking-[0.28em] text-[color:var(--restaurant-accent-strong)]">
                  {category.eyebrow}
                </p>
                <h3 className="mt-4 font-display text-[2rem] leading-[0.96] tracking-[-0.04em] text-[color:var(--restaurant-ink)]">
                  {category.title}
                </h3>
                <p className="mt-4 text-sm leading-7 text-[color:var(--restaurant-muted)]">
                  {category.summary}
                </p>
                <div className="mt-6 grid gap-4 border-t border-[color:var(--restaurant-line)] pt-5">
                  {category.items.map((entry) => (
                    <div className="border-b border-[color:var(--restaurant-line)] pb-4 last:border-b-0 last:pb-0" key={entry.name}>
                      <div className="flex items-start justify-between gap-4">
                        <p className="text-sm font-medium uppercase tracking-[0.12em] text-[color:var(--restaurant-ink)]">
                          {entry.name}
                        </p>
                        <span className="shrink-0 text-sm font-medium text-[color:var(--restaurant-accent-strong)]">
                          {entry.price}
                        </span>
                      </div>
                      <p className="mt-2 text-sm leading-7 text-[color:var(--restaurant-muted)]">
                        {entry.detail}
                      </p>
                    </div>
                  ))}
                </div>
              </Card>
            ))}
          </AnimatedGrid>
        </div>
      </section>

      <section className={sectionClass} id="story">
        <div className={containerClass}>
          <div className="grid gap-6 lg:grid-cols-[1.02fr_0.98fr] lg:items-start">
            <Card className="overflow-hidden border-[color:var(--restaurant-line)] bg-[color:var(--restaurant-panel)] p-0" variant="dark">
              <div className="relative aspect-[1.06/1]">
                <Image
                  alt={demo.story.title}
                  className="object-cover"
                  fill
                  sizes="(min-width: 1024px) 48vw, 100vw"
                  src={demo.story.image}
                />
                <div className="absolute inset-0 bg-[linear-gradient(180deg,rgba(17,11,9,0.06),rgba(17,11,9,0.74)_100%)]" />
                <div className="absolute inset-x-6 bottom-6">
                  <p className="max-w-[18ch] font-display text-[2rem] leading-[0.96] tracking-[-0.045em] text-white">
                    “{demo.story.quote.body}”
                  </p>
                  <p className="mt-5 text-base font-medium text-white">{demo.story.quote.name}</p>
                  <p className="mt-1 text-sm text-white/68">{demo.story.quote.role}</p>
                </div>
              </div>
            </Card>

            <div className="grid gap-5">
              <Card className="border-[color:var(--restaurant-line)] bg-[color:var(--restaurant-panel-soft)]" variant="dark">
                <SectionHeading
                  body={demo.story.body}
                  eyebrow={demo.story.eyebrow}
                  title={demo.story.title}
                />

                <div className="mt-8 grid gap-4">
                  {demo.story.points.map((point) => (
                    <div className="flex items-start gap-3" key={point}>
                      <span className="mt-1 inline-flex h-8 w-8 items-center justify-center rounded-full bg-[color:var(--restaurant-accent-soft)] text-[color:var(--restaurant-accent-strong)]">
                        <Check className="h-4 w-4" />
                      </span>
                      <p className="text-sm leading-7 text-[color:var(--restaurant-muted)]">
                        {point}
                      </p>
                    </div>
                  ))}
                </div>
              </Card>

              <div className="grid gap-5 md:grid-cols-3">
                {demo.experiences.cards.map((card) => (
                  <Card
                    className="border-[color:var(--restaurant-line)] bg-[color:var(--restaurant-panel)] p-5"
                    key={card.title}
                    variant="dark"
                  >
                    <p className="text-[10px] uppercase tracking-[0.28em] text-[color:var(--restaurant-accent-strong)]">
                      {demo.experiences.heading}
                    </p>
                    <h3 className="mt-4 font-display text-[1.9rem] leading-[0.96] tracking-[-0.04em] text-[color:var(--restaurant-ink)]">
                      {card.title}
                    </h3>
                    <p className="mt-4 text-sm leading-7 text-[color:var(--restaurant-muted)]">
                      {card.body}
                    </p>
                  </Card>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className={sectionClass} id="gallery">
        <div className={containerClass}>
          <div className="grid gap-6 lg:grid-cols-[1.02fr_0.98fr]">
            <div>
              <SectionHeading
                body={demo.gallery.body}
                eyebrow={demo.navigation[1]?.label ?? demo.pageMeta.secondaryCta}
                title={demo.gallery.heading}
              />
              <div className="mt-10 grid gap-5">
                {demo.gallery.items.map((item) => (
                  <Card
                    className="overflow-hidden border-[color:var(--restaurant-line)] bg-[color:var(--restaurant-panel)] p-0"
                    key={item.title}
                    variant="dark"
                  >
                    <div className="relative aspect-[1.2/1]">
                      <Image
                        alt={item.title}
                        className="object-cover"
                        fill
                        sizes="(min-width: 1024px) 40vw, 100vw"
                        src={item.image}
                      />
                      <div className="absolute inset-0 bg-[linear-gradient(180deg,rgba(17,11,9,0.08),rgba(17,11,9,0.74)_100%)]" />
                      <div className="absolute inset-x-6 bottom-6">
                        <h3 className="font-display text-[2rem] leading-[0.96] tracking-[-0.04em] text-white">
                          {item.title}
                        </h3>
                        <p className="mt-3 max-w-[40rem] text-sm leading-7 text-white/72">
                          {item.caption}
                        </p>
                      </div>
                    </div>
                  </Card>
                ))}
              </div>
            </div>

            <div className="grid gap-5">
              <Card className="border-[color:var(--restaurant-line)] bg-[color:var(--restaurant-panel-soft)]" variant="dark">
                <SectionHeading
                  body={demo.testimonials.body}
                  eyebrow={uiCopy.reviews}
                  title={demo.testimonials.heading}
                />
              </Card>

              {demo.testimonials.items.map((item) => (
                <Card
                  className="border-[color:var(--restaurant-line)] bg-[color:var(--restaurant-panel)] p-6"
                  key={item.name}
                  variant="dark"
                >
                  <div className="flex items-center gap-1 text-[color:var(--restaurant-accent-strong)]">
                    {Array.from({ length: 5 }).map((_, index) => (
                      <Star className="h-4 w-4 fill-current" key={index} />
                    ))}
                  </div>
                  <p className="mt-5 text-base leading-8 text-[color:var(--restaurant-ink)]">
                    “{item.quote}”
                  </p>
                  <div className="mt-6 border-t border-[color:var(--restaurant-line)] pt-4">
                    <p className="font-medium text-[color:var(--restaurant-ink)]">{item.name}</p>
                    <p className="mt-1 text-sm text-[color:var(--restaurant-muted)]">{item.role}</p>
                  </div>
                </Card>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className={sectionClass} id="private-dining">
        <div className={containerClass}>
          <div className="grid gap-6 lg:grid-cols-[0.96fr_1.04fr] lg:items-start">
            <div className="grid gap-5">
              <SectionHeading
                body={demo.privateDining.body}
                eyebrow={demo.navigation[2]?.label ?? demo.pageMeta.primaryCta}
                title={demo.privateDining.heading}
              />
              {demo.privateDining.cards.map((card) => (
                <Card
                  className="border-[color:var(--restaurant-line)] bg-[color:var(--restaurant-panel)] p-6"
                  key={card.title}
                  variant="dark"
                >
                  <h3 className="font-display text-[2rem] leading-[0.96] tracking-[-0.04em] text-[color:var(--restaurant-ink)]">
                    {card.title}
                  </h3>
                  <p className="mt-4 text-sm leading-7 text-[color:var(--restaurant-muted)]">
                    {card.body}
                  </p>
                  <div className="mt-5 grid gap-3">
                    {card.bullets.map((bullet) => (
                      <div className="flex items-start gap-3" key={bullet}>
                        <span className="mt-1 inline-flex h-7 w-7 items-center justify-center rounded-full bg-[color:var(--restaurant-accent-soft)] text-[color:var(--restaurant-accent-strong)]">
                          <Check className="h-4 w-4" />
                        </span>
                        <p className="text-sm leading-7 text-[color:var(--restaurant-muted)]">
                          {bullet}
                        </p>
                      </div>
                    ))}
                  </div>
                </Card>
              ))}
            </div>

            <Card className="border-[color:var(--restaurant-line)] bg-[color:var(--restaurant-panel-soft)]" id="visit" variant="dark">
              <SectionHeading
                body={demo.visit.body}
                eyebrow={demo.navigation[3]?.label ?? demo.pageMeta.sector}
                title={demo.visit.heading}
              />

              <div className="mt-8 grid gap-4 sm:grid-cols-3">
                <Card className="border-[color:var(--restaurant-line)] bg-[color:var(--restaurant-panel)] p-5" variant="dark">
                  <div className="flex items-start gap-3">
                    <span className="inline-flex h-10 w-10 items-center justify-center rounded-full bg-[color:var(--restaurant-accent-soft)] text-[color:var(--restaurant-accent-strong)]">
                      <MapPin className="h-4 w-4" />
                    </span>
                    <div>
                      <p className="text-[10px] uppercase tracking-[0.26em] text-[color:var(--restaurant-muted)]">
                        {uiCopy.address}
                      </p>
                      <p className="mt-2 text-sm leading-7 text-[color:var(--restaurant-ink)]">
                        {demo.visit.address}
                      </p>
                    </div>
                  </div>
                </Card>
                <Card className="border-[color:var(--restaurant-line)] bg-[color:var(--restaurant-panel)] p-5" variant="dark">
                  <div className="flex items-start gap-3">
                    <span className="inline-flex h-10 w-10 items-center justify-center rounded-full bg-[color:var(--restaurant-accent-soft)] text-[color:var(--restaurant-accent-strong)]">
                      <PhoneCall className="h-4 w-4" />
                    </span>
                    <div>
                      <p className="text-[10px] uppercase tracking-[0.26em] text-[color:var(--restaurant-muted)]">
                        {uiCopy.phone}
                      </p>
                      <p className="mt-2 text-sm leading-7 text-[color:var(--restaurant-ink)]">
                        {demo.visit.phone}
                      </p>
                    </div>
                  </div>
                </Card>
                <Card className="border-[color:var(--restaurant-line)] bg-[color:var(--restaurant-panel)] p-5" variant="dark">
                  <div className="flex items-start gap-3">
                    <span className="inline-flex h-10 w-10 items-center justify-center rounded-full bg-[color:var(--restaurant-accent-soft)] text-[color:var(--restaurant-accent-strong)]">
                      <Mail className="h-4 w-4" />
                    </span>
                    <div>
                      <p className="text-[10px] uppercase tracking-[0.26em] text-[color:var(--restaurant-muted)]">
                        {uiCopy.email}
                      </p>
                      <p className="mt-2 text-sm leading-7 text-[color:var(--restaurant-ink)]">
                        {demo.visit.email}
                      </p>
                    </div>
                  </div>
                </Card>
              </div>

              <div className="mt-6 grid gap-6 lg:grid-cols-[1fr_0.9fr]">
                <Card className="border-[color:var(--restaurant-line)] bg-[color:var(--restaurant-panel)] p-5" variant="dark">
                  <div className="flex items-center gap-2">
                    <Clock3 className="h-4 w-4 text-[color:var(--restaurant-accent-strong)]" />
                    <p className="text-[10px] uppercase tracking-[0.26em] text-[color:var(--restaurant-muted)]">
                      {uiCopy.openingHours}
                    </p>
                  </div>
                  <div className="mt-5 grid gap-4">
                    {demo.visit.hours.map((item) => (
                      <div className="flex items-start justify-between gap-4 border-b border-[color:var(--restaurant-line)] pb-4 last:border-b-0 last:pb-0" key={item.day}>
                        <p className="text-sm font-medium uppercase tracking-[0.12em] text-[color:var(--restaurant-ink)]">
                          {item.day}
                        </p>
                        <p className="text-right text-sm leading-7 text-[color:var(--restaurant-muted)]">
                          {item.value}
                        </p>
                      </div>
                    ))}
                  </div>
                </Card>

                <Card className="border-[color:var(--restaurant-line)] bg-[color:var(--restaurant-panel)] p-5" variant="dark">
                  <div className="flex items-center gap-2">
                    <CalendarDays className="h-4 w-4 text-[color:var(--restaurant-accent-strong)]" />
                    <p className="text-[10px] uppercase tracking-[0.26em] text-[color:var(--restaurant-muted)]">
                      {uiCopy.visitNotes}
                    </p>
                  </div>
                  <div className="mt-5 flex flex-wrap gap-2">
                    {demo.visit.badges.map((item) => (
                      <RestaurantBadge key={item}>{item}</RestaurantBadge>
                    ))}
                  </div>
                  <div className="mt-5 grid gap-3">
                    {demo.visit.directions.map((item) => (
                      <div className="flex items-start gap-3" key={item}>
                        <span className="mt-1 inline-flex h-7 w-7 items-center justify-center rounded-full bg-[color:var(--restaurant-accent-soft)] text-[color:var(--restaurant-accent-strong)]">
                          <Users className="h-4 w-4" />
                        </span>
                        <p className="text-sm leading-7 text-[color:var(--restaurant-muted)]">
                          {item}
                        </p>
                      </div>
                    ))}
                  </div>
                  <div className="mt-6 flex flex-wrap gap-3">
                    <Button data-cta="restaurant-map-open" href={demo.visit.mapHref} rel="noopener noreferrer" target="_blank">
                      {demo.visit.mapLabel}
                    </Button>
                    <Button href={contactHref} variant="secondary">
                      {demo.finalCta.secondaryLabel}
                    </Button>
                  </div>
                </Card>
              </div>
            </Card>
          </div>
        </div>
      </section>

      <section className={sectionClass}>
        <div className={containerClass}>
          <SectionHeading
            body={demo.faq.body}
            eyebrow="FAQ"
            title={demo.faq.heading}
          />

          <div className="mt-10 grid gap-4">
            {demo.faq.items.map((item) => (
              <details
                className="group rounded-[28px] border border-[color:var(--restaurant-line)] bg-[color:var(--restaurant-panel)] p-6 open:bg-[color:var(--restaurant-panel-soft)]"
                key={item.question}
              >
                <summary className="flex cursor-pointer list-none items-start justify-between gap-4">
                  <h3 className="font-display text-[1.8rem] leading-[0.96] tracking-[-0.04em] text-[color:var(--restaurant-ink)]">
                    {item.question}
                  </h3>
                  <span className="mt-1 inline-flex h-10 w-10 items-center justify-center rounded-full border border-[color:var(--restaurant-line)] bg-white/6 text-[color:var(--restaurant-muted)] transition duration-300 group-open:rotate-180 group-open:text-[color:var(--restaurant-ink)]">
                    <ChevronDown className="h-4 w-4" />
                  </span>
                </summary>
                <p className="mt-5 max-w-[58rem] text-sm leading-8 text-[color:var(--restaurant-muted)]">
                  {item.answer}
                </p>
              </details>
            ))}
          </div>
        </div>
      </section>

      <section className={sectionClass} id="booking">
        <div className={containerClass}>
          <div className="grid gap-6 xl:grid-cols-[0.76fr_1.24fr] xl:items-start">
            <Card className="border-[color:var(--restaurant-line)] bg-[color:var(--restaurant-panel-soft)]" variant="dark">
              <p className="text-[11px] uppercase tracking-[0.32em] text-[color:var(--restaurant-accent-strong)]">
                {demo.finalCta.primaryLabel}
              </p>
              <h2 className="mt-5 font-display text-[clamp(2.5rem,4vw,4rem)] leading-[0.9] tracking-[-0.055em] text-[color:var(--restaurant-ink)]">
                {demo.finalCta.heading}
              </h2>
              <p className="mt-5 text-base leading-8 text-[color:var(--restaurant-muted)]">
                {demo.finalCta.body}
              </p>
              <div className="mt-6 flex flex-wrap gap-2">
                {demo.finalCta.chips.map((chip) => (
                  <RestaurantBadge key={chip}>{chip}</RestaurantBadge>
                ))}
              </div>
              <div className="mt-8 grid gap-4 sm:grid-cols-2 xl:grid-cols-1">
                <Card className="border-[color:var(--restaurant-line)] bg-[color:var(--restaurant-panel)] p-5" variant="dark">
                  <p className="text-[10px] uppercase tracking-[0.26em] text-[color:var(--restaurant-accent-strong)]">
                    {demo.pageMeta.primaryCta}
                  </p>
                  <p className="mt-3 text-sm leading-7 text-[color:var(--restaurant-muted)]">
                    {demo.reservationForm.expectation}
                  </p>
                </Card>
                <Card className="border-[color:var(--restaurant-line)] bg-[color:var(--restaurant-panel)] p-5" variant="dark">
                  <p className="text-[10px] uppercase tracking-[0.26em] text-[color:var(--restaurant-accent-strong)]">
                    {demo.finalCta.secondaryLabel}
                  </p>
                  <div className="mt-4 flex flex-wrap gap-3">
                    <Button href={`tel:${demo.visit.phone.replace(/\s+/g, "")}`}>
                      {demo.visit.phone}
                    </Button>
                    <Button href={`mailto:${demo.visit.email}`} variant="secondary">
                      {demo.visit.email}
                    </Button>
                  </div>
                </Card>
              </div>
            </Card>

            <Card className="border-[color:var(--restaurant-line)] bg-[color:var(--restaurant-panel)]" variant="dark">
              <RestaurantReservationForm
                businessName={demo.pageMeta.businessName}
                copy={demo.reservationForm}
              />
            </Card>
          </div>
        </div>
      </section>

      <footer className="border-t border-[color:var(--restaurant-line)] py-10 sm:py-12">
        <div className={cn(containerClass, "flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between")}>
          <div>
            <p className="font-display text-[2rem] leading-[0.95] tracking-[-0.05em] text-[color:var(--restaurant-ink)]">
              {demo.pageMeta.businessName}
            </p>
            <p className="mt-4 max-w-3xl text-sm leading-7 text-[color:var(--restaurant-muted)]">
              {demo.footer.tagline}
            </p>
          </div>
          <div className="flex flex-wrap gap-5">
            {demo.footer.links.map((item) => (
              <FooterAnchor href={item.href} key={item.href} label={item.label} />
            ))}
          </div>
        </div>
      </footer>

      <CatalogDemoBridge
        backHref={demo.backHref}
        businessName={demo.pageMeta.businessName}
        quoteHref={demo.quoteHref}
        sector={demo.pageMeta.sector}
      />

      <div className="fixed inset-x-0 bottom-0 z-50 border-t border-[color:var(--restaurant-line)] bg-[rgba(17,11,9,0.94)] px-4 py-3 backdrop-blur-2xl sm:hidden">
        <div className="flex items-center justify-between gap-3">
          <div className="min-w-0">
            <p className="truncate text-[10px] uppercase tracking-[0.24em] text-[color:var(--restaurant-muted)]">
              {demo.pageMeta.businessName}
            </p>
            <p className="truncate text-sm font-medium text-[color:var(--restaurant-ink)]">
              {demo.pageMeta.primaryCta}
            </p>
          </div>
          <Button data-cta="restaurant-mobile-booking" href="#booking">
            <ArrowUpRight className="mr-2 h-4 w-4" />
            {demo.pageMeta.primaryCta}
          </Button>
        </div>
      </div>
      </main>
    </>
  );
}
