import Image from "next/image";
import {
  Bath,
  BedDouble,
  CalendarDays,
  Clock3,
  Mail,
  MapPin,
  Phone,
  ShieldCheck,
  Sparkles,
  Star,
  Trees,
  Users,
  UtensilsCrossed,
  Waves,
  Wifi
} from "lucide-react";

import { AnimatedGrid } from "@/components/motion/stagger";
import { Reveal, RevealCta, RevealImage, RevealText } from "@/components/motion/reveal";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import type { Locale } from "@/lib/i18n/config";
import type { BoutiqueHotelDemoDefinition } from "@/lib/demo/boutique-hotel-demo";
import { cn } from "@/lib/utils";

const containerClass = "mx-auto w-full max-w-[1460px] px-4 sm:px-6 lg:px-8";

function SectionIntro({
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
    <div className={cn("max-w-3xl", align === "center" ? "mx-auto text-center" : undefined)}>
      <Reveal preset="metric" className="text-xs font-semibold uppercase tracking-[0.32em] text-[#c89c66]">
        {eyebrow}
      </Reveal>
      <RevealText as="h2" className="mt-4 font-display text-[clamp(2.3rem,5vw,4.8rem)] leading-[0.9] tracking-[-0.05em] text-white" delay={0.04}>
        {title}
      </RevealText>
      <Reveal as="p" className="mt-4 text-base leading-8 text-[#d9d0c4] sm:text-lg" delay={0.08} preset="text">
        {body}
      </Reveal>
    </div>
  );
}

function buildStayMailto(email: string, locale: Locale) {
  const subject =
    locale === "en" ? "Check availability at Casa Mares" : "Consultar disponibilidad en Casa Marés";
  const body =
    locale === "en"
      ? "Hello, I would like to check availability for an upcoming stay."
      : "Hola, me gustaría consultar disponibilidad para una próxima estancia.";

  return `mailto:${email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
}

export function BoutiqueHotelDemoPage({
  demo,
  locale
}: {
  demo: BoutiqueHotelDemoDefinition;
  locale: Locale;
}) {
  const content = demo.content[locale];
  const availabilityMailto = buildStayMailto(demo.contact.email, locale);
  const contactHref =
    locale === "en"
      ? `/contact?subject=${encodeURIComponent("Boutique hotel enquiry")}&message=${encodeURIComponent("I would like to ask about rooms, amenities, and direct booking options.")}`
      : `/contact?subject=${encodeURIComponent("Consulta hotel boutique")}&message=${encodeURIComponent("Quiero preguntar por habitaciones, servicios y opciones de reserva directa.")}`;
  const roomCta = locale === "en" ? "Book this room" : "Reservar esta categoría";
  const planLabel = locale === "en" ? "Plan your stay" : "Planificar estancia";
  const locationMeta = [
    { icon: MapPin, label: content.locationLabel },
    { icon: CalendarDays, label: content.booking.items[2]?.value ?? "" }
  ];
  const amenityIcons = [Waves, UtensilsCrossed, Sparkles, Wifi];

  return (
    <div className="bg-[#120f0b] text-white">
      <div className="fixed inset-x-0 bottom-0 z-40 border-t border-white/10 bg-[rgba(14,11,8,0.94)] px-4 py-3 backdrop-blur-xl md:hidden">
        <div className="mx-auto flex max-w-[720px] gap-3">
          <Button
            className="flex-1 border-[#d7b387]/30 bg-[linear-gradient(135deg,#f1dcc0,#d4a56f)] text-[#21170f] hover:bg-[linear-gradient(135deg,#f5e5cd,#dbb281)]"
            data-cta="hotel-mobile-availability"
            href="#booking"
            variant="light"
          >
            {content.availability.ctaPrimary}
          </Button>
          <Button
            className="flex-1 border-white/14 bg-white/8 text-white hover:bg-white/12"
            data-cta="hotel-mobile-contact"
            href={availabilityMailto}
            variant="secondary"
          >
            {content.finalCta.secondary}
          </Button>
        </div>
      </div>

      <section className="relative overflow-hidden pb-16 pt-10 sm:pb-20 lg:pb-28 lg:pt-14">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_left,rgba(210,164,107,0.2),transparent_28%),radial-gradient(circle_at_86%_12%,rgba(85,109,127,0.24),transparent_24%),linear-gradient(180deg,rgba(16,12,9,0.12),rgba(16,12,9,0.92))]" />
        <div className="absolute inset-x-0 top-0 h-[38rem] bg-[url('data:image/svg+xml,%3Csvg xmlns=%22http://www.w3.org/2000/svg%22 width=%22240%22 height=%22240%22 fill=%22none%22%3E%3Cg opacity=%220.08%22%3E%3Cpath d=%22M0 120h240M120 0v240%22 stroke=%22%23f2ddc0%22/%3E%3C/g%3E%3C/svg%3E')]" />

        <div className={cn(containerClass, "relative z-[1]")}>
          <div className="grid gap-8 lg:grid-cols-[minmax(0,1.06fr)_minmax(320px,0.94fr)] lg:items-center">
            <div className="max-w-[44rem]">
              <Reveal className="flex flex-wrap items-center gap-3" preset="metric">
                <Badge className="border-[#d7b387]/26 bg-[#f2ddc0]/12 text-[#f1dcc0]">{content.hero.eyebrow}</Badge>
                {locationMeta.map((item) => (
                  <span
                    className="motion-pill inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/[0.05] px-4 py-2 text-xs uppercase tracking-[0.24em] text-white/68"
                    key={item.label}
                  >
                    <item.icon className="h-3.5 w-3.5 text-[#d7b387]" />
                    {item.label}
                  </span>
                ))}
              </Reveal>

              <RevealText as="h1" className="mt-6 max-w-[13ch] font-display text-[clamp(3.2rem,7vw,7.2rem)] leading-[0.84] tracking-[-0.065em] text-[#f8f1e8]" delay={0.04}>
                {content.hero.title}
              </RevealText>
              <Reveal as="p" className="mt-6 max-w-[40rem] text-base leading-8 text-[#ded1c1] sm:text-lg" delay={0.08} preset="text">
                {content.hero.description}
              </Reveal>

              <RevealCta className="mt-7 flex flex-wrap gap-3" delay={0.14}>
                <Button
                  className="border-[#d7b387]/35 bg-[linear-gradient(135deg,#f4e1c7,#d8a56a)] text-[#20150e] hover:bg-[linear-gradient(135deg,#f6e7d1,#ddb47e)]"
                  data-cta="hotel-hero-availability"
                  href="#booking"
                  variant="light"
                >
                  {content.availability.ctaPrimary}
                </Button>
                <Button
                  className="border-white/14 bg-white/[0.05] text-white hover:bg-white/[0.1]"
                  data-cta="hotel-hero-book"
                  href={availabilityMailto}
                  variant="secondary"
                >
                  {content.finalCta.primary}
                </Button>
              </RevealCta>

              <Reveal className="mt-7 flex flex-wrap gap-2.5" delay={0.18} preset="metric">
                {content.hero.badges.map((badge) => (
                  <span
                    className="motion-pill rounded-full border border-white/10 bg-white/[0.04] px-4 py-2 text-xs leading-6 text-white/72"
                    key={badge}
                  >
                    {badge}
                  </span>
                ))}
              </Reveal>

              <AnimatedGrid className="mt-10 grid gap-4 sm:grid-cols-3" delay={0.2} preset="metric">
                {content.stats.map((item) => (
                  <Card className="border-white/10 bg-[linear-gradient(180deg,rgba(29,24,18,0.84),rgba(16,12,9,0.82))] p-5 text-white" key={item.label} variant="dark">
                    <p className="text-[10px] uppercase tracking-[0.28em] text-white/56">{item.label}</p>
                    <p className="mt-3 font-display text-[2rem] leading-[0.92] tracking-[-0.05em] text-[#f4e1c7]">
                      {item.value}
                    </p>
                  </Card>
                ))}
              </AnimatedGrid>
            </div>

            <div className="grid gap-4 sm:grid-cols-[minmax(0,1fr)_220px] lg:grid-cols-[minmax(0,1fr)_240px]">
              <RevealImage className="motion-media relative min-h-[440px] overflow-hidden rounded-[34px] border border-white/10 bg-[#1a1510] shadow-[0_40px_120px_rgba(0,0,0,0.32)]">
                <Image
                  alt={demo.pageMeta.businessName}
                  className="object-cover"
                  fill
                  priority
                  sizes="(max-width: 1024px) 100vw, 42vw"
                  src={demo.pageMeta.heroImage}
                />
                <div className="absolute inset-0 bg-[linear-gradient(180deg,rgba(9,7,5,0.08),rgba(9,7,5,0.72))]" />
              </RevealImage>

              <AnimatedGrid className="flex flex-col gap-4" delay={0.12} preset="card">
                <Card className="border-[#d7b387]/18 bg-[linear-gradient(180deg,rgba(244,228,206,0.95),rgba(227,207,179,0.84))] p-5 text-[#241912]">
                  <p className="text-[10px] uppercase tracking-[0.28em] text-[#6f5441]">{content.availability.badge}</p>
                  <p className="mt-3 font-display text-[2rem] leading-[0.92] tracking-[-0.05em]">
                    {content.availability.summaryValue}
                  </p>
                  <p className="mt-3 text-sm leading-7 text-[#5d4839]">{content.availability.body}</p>
                  <div className="mt-5">
                    <p className="text-[10px] uppercase tracking-[0.28em] text-[#7b5c46]">
                      {content.availability.summaryLabel}
                    </p>
                  </div>
                </Card>

                <div className="grid gap-4">
                  {[
                    { icon: Waves, label: content.locationLabel },
                    { icon: Star, label: locale === "en" ? "Direct-booking focused UX" : "UX enfocada a reserva directa" }
                  ].map((item) => (
                    <Card
                      className="border-white/10 bg-[linear-gradient(180deg,rgba(29,24,18,0.82),rgba(17,13,10,0.86))] p-5 text-white"
                      key={item.label}
                      variant="dark"
                    >
                      <item.icon className="h-4 w-4 text-[#d7b387]" />
                      <p className="mt-3 text-sm leading-7 text-white/72">{item.label}</p>
                    </Card>
                  ))}
                </div>
              </AnimatedGrid>
            </div>
          </div>
        </div>
      </section>

      <section className="pb-16 sm:pb-20 lg:pb-24" id="rooms">
        <div className={containerClass}>
          <SectionIntro body={content.rooms.body} eyebrow={content.rooms.eyebrow} title={content.rooms.title} />

          <Tabs className="mt-10" defaultValue={content.rooms.items[0].id}>
            <TabsList className="w-full justify-start overflow-x-auto rounded-[26px] bg-white/[0.04] p-2">
              {content.rooms.items.map((room) => (
                <TabsTrigger key={room.id} value={room.id}>
                  {room.name}
                </TabsTrigger>
              ))}
            </TabsList>

            {content.rooms.items.map((room) => (
              <TabsContent className="mt-6" key={room.id} value={room.id}>
                <Card className="overflow-hidden border-white/10 bg-[linear-gradient(180deg,rgba(22,18,14,0.95),rgba(16,12,9,0.92))] p-0 text-white" variant="dark">
                  <div className="grid gap-0 lg:grid-cols-[1.12fr_0.88fr]">
                    <div className="relative min-h-[360px]">
                      <Image
                        alt={room.name}
                        className="object-cover"
                        fill
                        sizes="(max-width: 1024px) 100vw, 52vw"
                        src={room.image}
                      />
                      <div className="absolute inset-0 bg-[linear-gradient(180deg,rgba(15,11,8,0.08),rgba(15,11,8,0.48))]" />
                    </div>

                    <div className="p-6 sm:p-8">
                      <div className="flex flex-wrap items-center gap-3">
                        <Badge className="border-[#d7b387]/24 bg-[#d7b387]/12 text-[#f3dcc1]">{room.rate}</Badge>
                        <span className="text-xs uppercase tracking-[0.24em] text-white/50">{demo.pageMeta.businessName}</span>
                      </div>

                      <h3 className="mt-5 font-display text-[2.6rem] leading-[0.9] tracking-[-0.05em] text-[#f7efe4]">
                        {room.name}
                      </h3>
                      <p className="mt-4 text-base leading-8 text-white/72">{room.summary}</p>

                      <div className="mt-6 grid gap-3 sm:grid-cols-3">
                        {room.details.map((detail, index) => {
                          const Icon = index === 0 ? Users : index === 1 ? BedDouble : Bath;

                          return (
                            <div className="rounded-[24px] border border-white/10 bg-white/[0.04] p-4" key={detail.label}>
                              <Icon className="h-4 w-4 text-[#d7b387]" />
                              <p className="mt-3 text-[10px] uppercase tracking-[0.24em] text-white/50">{detail.label}</p>
                              <p className="mt-2 text-sm font-medium text-white">{detail.value}</p>
                            </div>
                          );
                        })}
                      </div>

                      <div className="mt-6 flex flex-wrap gap-2.5">
                        {room.features.map((feature) => (
                          <span
                            className="rounded-full border border-white/10 bg-white/[0.05] px-4 py-2 text-xs text-white/72"
                            key={feature}
                          >
                            {feature}
                          </span>
                        ))}
                      </div>

                      <div className="mt-8 flex flex-wrap gap-3">
                        <Button
                          className="border-[#d7b387]/30 bg-[linear-gradient(135deg,#f2ddc0,#d5a56f)] text-[#22170f]"
                          data-cta={`hotel-room-${room.id}`}
                          href={availabilityMailto}
                          variant="light"
                        >
                          {roomCta}
                        </Button>
                        <Button
                          className="border-white/14 bg-white/[0.05] text-white"
                          data-cta={`hotel-room-plan-${room.id}`}
                          href="#booking"
                          variant="secondary"
                        >
                          {planLabel}
                        </Button>
                      </div>
                    </div>
                  </div>
                </Card>
              </TabsContent>
            ))}
          </Tabs>
        </div>
      </section>

      <section className="pb-16 sm:pb-20 lg:pb-24" id="amenities">
        <div className={containerClass}>
          <SectionIntro body={content.amenities.body} eyebrow={content.amenities.eyebrow} title={content.amenities.title} />

          <AnimatedGrid className="mt-10 grid gap-4 md:grid-cols-2 xl:grid-cols-4" preset="card">
            {content.amenities.items.map((item, index) => {
              const Icon = amenityIcons[index] ?? Sparkles;

              return (
                <Card
                  className="border-white/10 bg-[linear-gradient(180deg,rgba(248,239,227,0.96),rgba(226,210,186,0.82))] text-[#231811]"
                  key={item.title}
                >
                  <Icon className="h-5 w-5 text-[#9b6c3f]" />
                  <h3 className="mt-5 font-display text-[2rem] leading-[0.94] tracking-[-0.04em]">{item.title}</h3>
                  <p className="mt-4 text-sm leading-7 text-[#5f4939]">{item.body}</p>
                </Card>
              );
            })}
          </AnimatedGrid>
        </div>
      </section>

      <section className="pb-16 sm:pb-20 lg:pb-24" id="gallery">
        <div className={containerClass}>
          <SectionIntro align="center" body={content.gallery.body} eyebrow={content.gallery.eyebrow} title={content.gallery.title} />

          <div className="mt-10 grid gap-4 md:grid-cols-2">
            {content.gallery.items.map((item, index) => (
              <RevealImage
                className={cn(
                  "motion-media relative overflow-hidden rounded-[32px] border border-white/10",
                  index === 0 || index === 3 ? "md:min-h-[420px]" : "md:min-h-[340px]"
                )}
                key={item.title}
              >
                <Image
                  alt={item.title}
                  className="object-cover"
                  fill
                  sizes="(max-width: 768px) 100vw, 48vw"
                  src={item.image}
                />
                <div className="absolute inset-0 bg-[linear-gradient(180deg,rgba(9,7,5,0.08),rgba(9,7,5,0.74))]" />
                <div className="absolute inset-x-0 bottom-0 p-6 sm:p-7">
                  <p className="text-[10px] uppercase tracking-[0.28em] text-[#e0c19a]">{item.title}</p>
                  <p className="mt-3 max-w-[34rem] text-sm leading-7 text-white/74">{item.caption}</p>
                </div>
              </RevealImage>
            ))}
          </div>
        </div>
      </section>

      <section className="pb-16 sm:pb-20 lg:pb-24" id="destination">
        <div className={containerClass}>
          <div className="grid gap-8 lg:grid-cols-[minmax(0,0.92fr)_minmax(0,1.08fr)] lg:items-start">
            <SectionIntro body={content.destination.body} eyebrow={content.destination.eyebrow} title={content.destination.title} />

            <div className="grid gap-4">
              {content.destination.places.map((place) => (
                <Card className="border-white/10 bg-[linear-gradient(180deg,rgba(23,18,14,0.88),rgba(15,12,9,0.92))] text-white" key={place.name} variant="dark">
                  <div className="flex flex-wrap items-center justify-between gap-4">
                    <div>
                      <p className="text-[10px] uppercase tracking-[0.28em] text-[#d7b387]">{place.distance}</p>
                      <h3 className="mt-3 font-display text-[2rem] leading-[0.94] tracking-[-0.04em] text-[#f7efe4]">
                        {place.name}
                      </h3>
                    </div>
                    <Trees className="h-5 w-5 text-[#d7b387]" />
                  </div>
                  <p className="mt-4 text-sm leading-7 text-white/72">{place.detail}</p>
                </Card>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="pb-16 sm:pb-20 lg:pb-24" id="reviews">
        <div className={containerClass}>
          <SectionIntro align="center" body={content.reviews.body} eyebrow={content.reviews.eyebrow} title={content.reviews.title} />

          <AnimatedGrid className="mt-10 grid gap-4 lg:grid-cols-3" preset="card">
            {content.reviews.items.map((review) => (
              <Card
                className="border-[#d7b387]/18 bg-[linear-gradient(180deg,rgba(244,228,206,0.95),rgba(228,212,191,0.84))] text-[#231811]"
                key={`${review.author}-${review.role}`}
              >
                <Star className="h-5 w-5 text-[#9b6c3f]" />
                <p className="mt-5 text-base leading-8 text-[#3c2c21]">“{review.quote}”</p>
                <div className="mt-6 border-t border-[#b58a61]/18 pt-4">
                  <p className="text-sm font-semibold text-[#231811]">{review.author}</p>
                  <p className="mt-1 text-sm text-[#6a5342]">{review.role}</p>
                </div>
              </Card>
            ))}
          </AnimatedGrid>
        </div>
      </section>

      <section className="pb-16 sm:pb-20 lg:pb-24" id="booking">
        <div className={containerClass}>
          <div className="grid gap-6 lg:grid-cols-[minmax(0,1.08fr)_minmax(320px,0.92fr)]">
            <Card className="border-white/10 bg-[linear-gradient(180deg,rgba(18,15,12,0.96),rgba(12,10,8,0.96))] text-white" variant="dark">
              <SectionIntro body={content.booking.body} eyebrow={content.booking.eyebrow} title={content.booking.title} />

              <div className="mt-8 grid gap-4 sm:grid-cols-3">
                {content.booking.items.map((item) => (
                  <div className="rounded-[24px] border border-white/10 bg-white/[0.04] p-4" key={item.label}>
                    <p className="text-[10px] uppercase tracking-[0.24em] text-white/50">{item.label}</p>
                    <p className="mt-3 text-sm font-medium text-white">{item.value}</p>
                  </div>
                ))}
              </div>

              <div className="mt-8 grid gap-3">
                {content.booking.assurances.map((assurance) => (
                  <div className="flex items-start gap-3 rounded-[24px] border border-white/10 bg-white/[0.04] px-4 py-4" key={assurance}>
                    <ShieldCheck className="mt-0.5 h-4 w-4 shrink-0 text-[#d7b387]" />
                    <p className="text-sm leading-7 text-white/72">{assurance}</p>
                  </div>
                ))}
              </div>

              <p className="mt-8 text-sm leading-7 text-[#d9cdbf]">{content.booking.note}</p>
            </Card>

            <Card className="border-[#d7b387]/18 bg-[linear-gradient(180deg,rgba(244,228,206,0.96),rgba(226,208,185,0.86))] text-[#22170f]">
              <p className="text-[10px] uppercase tracking-[0.3em] text-[#8d6646]">{content.availability.badge}</p>
              <h3 className="mt-4 font-display text-[2.4rem] leading-[0.9] tracking-[-0.05em]">
                {content.availability.ctaPrimary}
              </h3>
              <p className="mt-4 text-sm leading-7 text-[#5f4939]">{content.availability.body}</p>

              <div className="mt-6 space-y-4 rounded-[26px] border border-[#b58a61]/16 bg-white/55 p-5">
                <div>
                  <p className="text-[10px] uppercase tracking-[0.24em] text-[#8d6646]">{content.contact.stayLabel}</p>
                  <p className="mt-2 text-sm font-medium text-[#2a1d14]">
                    {locale === "en" ? "3 nights, shoulder season, wellness add-on" : "3 noches, temporada media, wellness añadido"}
                  </p>
                </div>
                <div>
                  <p className="text-[10px] uppercase tracking-[0.24em] text-[#8d6646]">{content.contact.addressLabel}</p>
                  <p className="mt-2 text-sm font-medium text-[#2a1d14]">{demo.contact.address}</p>
                </div>
                <div>
                  <p className="text-[10px] uppercase tracking-[0.24em] text-[#8d6646]">{content.contact.phoneLabel}</p>
                  <p className="mt-2 text-sm font-medium text-[#2a1d14]">{demo.contact.phone}</p>
                </div>
                <div>
                  <p className="text-[10px] uppercase tracking-[0.24em] text-[#8d6646]">{content.contact.emailLabel}</p>
                  <p className="mt-2 text-sm font-medium text-[#2a1d14]">{demo.contact.email}</p>
                </div>
              </div>

              <div className="mt-8 flex flex-wrap gap-3">
                <Button
                  className="border-[#d7b387]/28 bg-[linear-gradient(135deg,#f3e0c5,#d7a56d)] text-[#20160e]"
                  data-cta="hotel-booking-primary"
                  href={availabilityMailto}
                  variant="light"
                >
                  {content.finalCta.primary}
                </Button>
                <Button
                  className="border-[#8d6646]/18 bg-white/70 text-[#2a1d14] hover:bg-white"
                  data-cta="hotel-booking-secondary"
                  href={contactHref}
                  variant="light"
                >
                  {content.finalCta.secondary}
                </Button>
              </div>
            </Card>
          </div>
        </div>
      </section>

      <section className="pb-16 sm:pb-20 lg:pb-24" id="faq">
        <div className={containerClass}>
          <SectionIntro align="center" body={content.faq.body} eyebrow={content.faq.eyebrow} title={content.faq.title} />

          <div className="mt-10 grid gap-4 lg:grid-cols-2">
            {content.faq.items.map((item) => (
              <details
                className="group rounded-[28px] border border-white/10 bg-[linear-gradient(180deg,rgba(23,18,14,0.88),rgba(15,12,9,0.92))] p-6"
                key={item.question}
              >
                <summary className="flex cursor-pointer list-none items-center justify-between gap-4">
                  <span className="font-display text-[1.6rem] leading-[0.96] tracking-[-0.04em] text-[#f7efe4]">
                    {item.question}
                  </span>
                  <Clock3 className="h-4 w-4 shrink-0 text-[#d7b387] transition duration-200 group-open:rotate-45" />
                </summary>
                <p className="mt-4 text-sm leading-7 text-white/70">{item.answer}</p>
              </details>
            ))}
          </div>
        </div>
      </section>

      <section className="pb-24 md:pb-16 lg:pb-24">
        <div className={containerClass}>
          <Card className="border-[#d7b387]/18 bg-[linear-gradient(135deg,rgba(244,228,206,0.98),rgba(229,211,187,0.88))] text-[#241912]">
            <div className="grid gap-6 lg:grid-cols-[minmax(0,1fr)_auto] lg:items-end">
              <div>
                <p className="text-[10px] uppercase tracking-[0.3em] text-[#8d6646]">{demo.pageMeta.businessName}</p>
                <h2 className="mt-4 max-w-[16ch] font-display text-[clamp(2.4rem,4.5vw,4.6rem)] leading-[0.9] tracking-[-0.05em]">
                  {content.finalCta.title}
                </h2>
                <p className="mt-4 max-w-[48rem] text-base leading-8 text-[#5f4939]">{content.finalCta.body}</p>
              </div>

              <div className="flex flex-wrap gap-3">
                <Button
                  className="border-[#d7b387]/28 bg-[linear-gradient(135deg,#f3e0c5,#d7a56d)] text-[#20160e]"
                  data-cta="hotel-final-primary"
                  href={availabilityMailto}
                  variant="light"
                >
                  {content.finalCta.primary}
                </Button>
                <Button
                  className="border-[#8d6646]/18 bg-white/72 text-[#2a1d14]"
                  data-cta="hotel-final-secondary"
                  href={contactHref}
                  variant="light"
                >
                  {content.finalCta.secondary}
                </Button>
              </div>
            </div>

            <div className="mt-8 grid gap-4 border-t border-[#b58a61]/16 pt-6 md:grid-cols-4">
              {[
                { icon: MapPin, label: content.contact.addressLabel, value: demo.contact.address },
                { icon: Phone, label: content.contact.phoneLabel, value: demo.contact.phone },
                { icon: Mail, label: content.contact.emailLabel, value: demo.contact.email },
                { icon: CalendarDays, label: content.contact.stayLabel, value: locale === "en" ? "Long weekend / 3 nights" : "Escapada larga / 3 noches" }
              ].map((item) => (
                <div key={item.label}>
                  <item.icon className="h-4 w-4 text-[#8d6646]" />
                  <p className="mt-3 text-[10px] uppercase tracking-[0.24em] text-[#8d6646]">{item.label}</p>
                  <p className="mt-2 text-sm font-medium leading-7 text-[#2a1d14]">{item.value}</p>
                </div>
              ))}
            </div>
          </Card>
        </div>
      </section>
    </div>
  );
}
