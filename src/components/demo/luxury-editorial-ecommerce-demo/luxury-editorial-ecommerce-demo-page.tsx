"use client";

import { useState, type CSSProperties, type ReactNode } from "react";
import Image from "next/image";
import Link from "next/link";
import {
  ArrowLeft,
  ArrowUpRight,
  ChevronRight,
  Menu,
  Minus,
  Plus,
  ShoppingBag,
  User,
  X
} from "lucide-react";

import { CatalogDemoBridge } from "@/components/demo/catalog-demo-bridge";
import { Reveal, RevealCta, RevealImage, RevealText } from "@/components/motion/reveal";
import {
  luxuryEditorialEcommerceDemo,
  type LuxuryCommerceProduct,
  type LuxuryEditorialEcommerceDemoDefinition
} from "@/lib/demo/luxury-editorial-ecommerce-demo";
import { cn } from "@/lib/utils";
import { useLocale } from "@/components/i18n/locale-provider";
import { localizeDemoNode } from "@/lib/i18n/demo-translations";

type LuxuryEditorialEcommerceDemoPageProps = {
  demo?: LuxuryEditorialEcommerceDemoDefinition;
  view?: "home" | "collection" | "product" | "about";
  basePath?: string;
};

const shellClass = "mx-auto w-full max-w-[1600px] px-4 sm:px-6 lg:px-8 xl:px-10";
const sectionClass = "py-16 sm:py-20 lg:py-28";
const serifClass = "[font-family:var(--auren-font-display)]";
const sansClass = "[font-family:var(--auren-font-body)]";

function getThemeStyle(demo: LuxuryEditorialEcommerceDemoDefinition): CSSProperties {
  return {
    ["--auren-bg" as string]: demo.palette.bg,
    ["--auren-paper" as string]: demo.palette.paper,
    ["--auren-panel" as string]: demo.palette.panel,
    ["--auren-panel-strong" as string]: demo.palette.panelStrong,
    ["--auren-line" as string]: demo.palette.line,
    ["--auren-ink" as string]: demo.palette.ink,
    ["--auren-muted" as string]: demo.palette.muted,
    ["--auren-soft" as string]: demo.palette.soft,
    ["--auren-accent" as string]: demo.palette.accent,
    ["--auren-accent-soft" as string]: demo.palette.accentSoft,
    ["--auren-inverted" as string]: demo.palette.inverted,
    ["--auren-font-display" as string]:
      "\"Iowan Old Style\", Baskerville, \"Palatino Linotype\", \"Book Antiqua\", Georgia, serif",
    ["--auren-font-body" as string]:
      "\"Avenir Next\", \"Helvetica Neue\", \"Plus Jakarta Sans\", sans-serif",
    colorScheme: "light"
  };
}

function ButtonLink({
  href,
  children,
  variant = "primary",
  className
}: {
  href: string;
  children: ReactNode;
  variant?: "primary" | "secondary" | "ghost";
  className?: string;
}) {
  const styles =
    variant === "primary"
      ? "border-transparent bg-[color:var(--auren-panel-strong)] text-[color:var(--auren-inverted)] hover:bg-black"
      : variant === "secondary"
        ? "border-[color:var(--auren-line)] bg-white/82 text-[color:var(--auren-ink)] hover:bg-white"
        : "border-transparent bg-transparent text-[color:var(--auren-muted)] hover:bg-white/70 hover:text-[color:var(--auren-ink)]";

  return (
    <Link
      className={cn(
        sansClass,
        "inline-flex min-h-12 items-center justify-center gap-2 rounded-full border px-5 text-sm tracking-[0.08em] transition duration-300",
        styles,
        className
      )}
      href={href}
    >
      {children}
    </Link>
  );
}

function Surface({
  className,
  children,
  dark = false
}: {
  className?: string;
  children: ReactNode;
  dark?: boolean;
}) {
  return (
    <div
      className={cn(
        "rounded-[28px] border shadow-[0_28px_90px_rgba(17,17,17,0.06)] backdrop-blur-xl",
        dark
          ? "border-white/10 bg-[color:var(--auren-panel-strong)] text-[color:var(--auren-inverted)] shadow-[0_40px_120px_rgba(17,17,17,0.22)]"
          : "border-[color:var(--auren-line)] bg-[color:var(--auren-panel)]",
        className
      )}
    >
      {children}
    </div>
  );
}

function SectionHeading({
  eyebrow,
  title,
  body,
  action,
  center = false
}: {
  eyebrow: string;
  title: string;
  body: string;
  action?: ReactNode;
  center?: boolean;
}) {
  return (
    <div className={cn("flex flex-col gap-4 lg:flex-row lg:items-end lg:justify-between", center ? "text-center" : "")}>
      <div className={cn("max-w-3xl", center ? "mx-auto" : "")}>
        <Reveal preset="metric">
          <p className="text-[11px] uppercase tracking-[0.34em] text-[color:var(--auren-muted)]">{eyebrow}</p>
        </Reveal>
        <RevealText
          as="h2"
          className={cn(
            serifClass,
            "mt-4 text-[clamp(2.4rem,5vw,4.9rem)] leading-[0.92] tracking-[-0.05em] text-[color:var(--auren-ink)]"
          )}
        >
          {title}
        </RevealText>
        <Reveal as="p" className="mt-4 max-w-[42rem] text-base leading-8 text-[color:var(--auren-muted)] sm:text-lg" delay={0.06} preset="text">
          {body}
        </Reveal>
      </div>
      {action ? <RevealCta className={cn(center ? "justify-center" : "")}>{action}</RevealCta> : null}
    </div>
  );
}

function ProductCard({
  product,
  href
}: {
  product: LuxuryCommerceProduct;
  href: string;
}) {
  return (
    <Reveal preset="card">
      <Link className="group block h-full" href={href}>
        <article className="flex h-full flex-col overflow-hidden rounded-[26px] border border-[color:var(--auren-line)] bg-white shadow-[0_18px_64px_rgba(17,17,17,0.05)] transition duration-300 hover:-translate-y-1">
          <div className="relative aspect-[0.83] overflow-hidden">
            <Image
              alt={product.alt}
              className="object-cover transition duration-700 group-hover:scale-[1.04]"
              fill
              sizes="(min-width: 1280px) 23vw, (min-width: 768px) 42vw, 92vw"
              src={product.image}
            />
            <div className="absolute left-4 top-4 rounded-full bg-black/80 px-3 py-1 text-[10px] uppercase tracking-[0.22em] text-white">
              {product.badge}
            </div>
          </div>
          <div className="flex flex-1 flex-col px-5 pb-5 pt-4 sm:px-6 sm:pb-6">
            <div className="flex items-start justify-between gap-4">
              <div>
                <p className="text-[10px] uppercase tracking-[0.26em] text-[color:var(--auren-muted)]">{product.category}</p>
                <h3 className={cn(serifClass, "mt-2 text-[1.8rem] leading-none tracking-[-0.04em] text-[color:var(--auren-ink)]")}>
                  {product.name}
                </h3>
              </div>
              <p className="text-sm text-[color:var(--auren-ink)]">{product.price}</p>
            </div>
            <p className="mt-3 text-sm leading-7 text-[color:var(--auren-muted)]">{product.description}</p>
            <div className="mt-5 flex items-center justify-between border-t border-[color:var(--auren-line)] pt-4 text-[11px] uppercase tracking-[0.2em] text-[color:var(--auren-muted)]">
              <span>{product.material}</span>
              <span className="inline-flex items-center gap-1 text-[color:var(--auren-ink)]">
                View
                <ArrowUpRight className="h-3.5 w-3.5" />
              </span>
            </div>
          </div>
        </article>
      </Link>
    </Reveal>
  );
}

function TopTicker({ items }: { items: string[] }) {
  const content = [...items, ...items];

  return (
    <div className="overflow-hidden border-b border-white/10 bg-black text-white">
      <div className="flex min-w-max items-center gap-8 whitespace-nowrap px-6 py-3 text-[11px] uppercase tracking-[0.22em] motion-safe:animate-[aurenTicker_28s_linear_infinite]">
        {content.map((item, index) => (
          <span className="inline-flex items-center gap-8" key={`${item}-${index}`}>
            <span>{item}</span>
            <span className="h-1 w-1 rounded-full bg-white/50" />
          </span>
        ))}
      </div>
    </div>
  );
}

function SharedHeader({
  demo,
  view,
  basePath
}: {
  demo: LuxuryEditorialEcommerceDemoDefinition;
  view: NonNullable<LuxuryEditorialEcommerceDemoPageProps["view"]>;
  basePath: string;
}) {
  const [menuOpen, setMenuOpen] = useState(false);
  const links = [
    { label: "Home", href: basePath, key: "home" },
    { label: "Shop", href: `${basePath}/collection`, key: "collection" },
    { label: "Product", href: `${basePath}/product`, key: "product" },
    { label: "About", href: `${basePath}/about`, key: "about" }
  ] as const;

  return (
    <>
      <div className="sticky top-0 z-40 bg-[color:var(--auren-paper)]/92 backdrop-blur-xl">
        <div className={shellClass}>
          <div className="flex items-center justify-between gap-3 border-b border-[color:var(--auren-line)] py-4">
            <div className="flex items-center gap-4">
              <Link
                className={cn(
                  sansClass,
                  "hidden items-center gap-2 text-sm tracking-[0.08em] text-[color:var(--auren-muted)] transition hover:text-[color:var(--auren-ink)] lg:inline-flex"
                )}
                href={demo.backHref}
              >
                <ArrowLeft className="h-4 w-4" />
                Volver al catalogo
              </Link>
              <Link className={cn(serifClass, "text-[2rem] leading-none tracking-[0.16em] text-[color:var(--auren-ink)]")} href={basePath}>
                {demo.pageMeta.businessName.toUpperCase()}
              </Link>
            </div>

            <nav className="hidden items-center gap-8 lg:flex">
              {links.map((item) => {
                const isActive = item.key === view;

                return (
                  <Link
                    className={cn(
                      sansClass,
                      "text-sm tracking-[0.08em] transition",
                      isActive ? "text-[color:var(--auren-ink)]" : "text-[color:var(--auren-muted)] hover:text-[color:var(--auren-ink)]"
                    )}
                    href={item.href}
                    key={item.key}
                  >
                    {item.label}
                  </Link>
                );
              })}
            </nav>

            <div className="flex items-center gap-2 sm:gap-3">
              <button
                aria-label="Open navigation"
                className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-[color:var(--auren-line)] text-[color:var(--auren-ink)] lg:hidden"
                onClick={() => setMenuOpen(true)}
                type="button"
              >
                <Menu className="h-5 w-5" />
              </button>
              <span className="hidden h-11 w-11 items-center justify-center rounded-full border border-[color:var(--auren-line)] text-[color:var(--auren-ink)] sm:inline-flex">
                <User className="h-4.5 w-4.5" />
              </span>
              <span className="hidden h-11 w-11 items-center justify-center rounded-full border border-[color:var(--auren-line)] text-[color:var(--auren-ink)] sm:inline-flex">
                <ShoppingBag className="h-4.5 w-4.5" />
              </span>
              <ButtonLink className="hidden sm:inline-flex" href={demo.quoteHref} variant="secondary">
                Pedir propuesta
              </ButtonLink>
            </div>
          </div>
        </div>
      </div>

      {menuOpen ? (
        <div className="fixed inset-0 z-50 bg-black/40 px-4 py-4 backdrop-blur-sm lg:hidden">
          <div className="mx-auto max-w-xl rounded-[28px] border border-[color:var(--auren-line)] bg-[color:var(--auren-paper)] p-6 shadow-[0_28px_90px_rgba(17,17,17,0.18)]">
            <div className="flex items-center justify-between">
              <p className={cn(serifClass, "text-[1.8rem] tracking-[0.14em] text-[color:var(--auren-ink)]")}>
                {demo.pageMeta.businessName.toUpperCase()}
              </p>
              <button
                aria-label="Close navigation"
                className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-[color:var(--auren-line)] text-[color:var(--auren-ink)]"
                onClick={() => setMenuOpen(false)}
                type="button"
              >
                <X className="h-5 w-5" />
              </button>
            </div>
            <div className="mt-6 grid gap-3">
              {links.map((item) => (
                <Link
                  className="rounded-[20px] border border-[color:var(--auren-line)] px-4 py-4 text-sm tracking-[0.08em] text-[color:var(--auren-ink)]"
                  href={item.href}
                  key={item.key}
                  onClick={() => setMenuOpen(false)}
                >
                  {item.label}
                </Link>
              ))}
            </div>
            <div className="mt-5 flex flex-col gap-3">
              <ButtonLink href={demo.quoteHref}>Pedir propuesta</ButtonLink>
              <ButtonLink href={demo.backHref} variant="ghost">
                Volver al catalogo
              </ButtonLink>
            </div>
          </div>
        </div>
      ) : null}
    </>
  );
}

function HomeView({ demo, basePath }: { demo: LuxuryEditorialEcommerceDemoDefinition; basePath: string }) {
  const featuredProducts = demo.products.filter((product) => demo.selection.featuredIds.includes(product.id));

  return (
    <>
      <section className="px-4 pb-8 pt-4 sm:px-6 lg:px-8">
        <div className={shellClass}>
          <RevealImage>
            <div className="relative overflow-hidden rounded-[36px] border border-[color:var(--auren-line)] bg-black">
              <div className="relative min-h-[72vh] sm:min-h-[78vh]">
                <Image
                  alt={demo.hero.alt}
                  className="object-cover object-center"
                  fill
                  priority
                  sizes="100vw"
                  src={demo.hero.image}
                />
                <div className="absolute inset-0 bg-[linear-gradient(180deg,rgba(12,12,12,0.18),rgba(12,12,12,0.42))]" />
                <div className="absolute inset-0 flex items-center justify-center px-6 text-center">
                  <div className="max-w-[60rem] text-white">
                    <Reveal preset="metric">
                      <p className="text-[11px] uppercase tracking-[0.34em] text-white/80">{demo.hero.eyebrow}</p>
                    </Reveal>
                    <RevealText
                      as="h1"
                      className={cn(
                        serifClass,
                        "mx-auto mt-5 max-w-[10ch] text-[clamp(3.5rem,8vw,7.8rem)] leading-[0.88] tracking-[-0.06em] text-white"
                      )}
                    >
                      {demo.hero.title}
                    </RevealText>
                    <Reveal as="p" className="mx-auto mt-5 max-w-[44rem] text-lg leading-8 text-white/88 sm:text-xl" delay={0.05} preset="text">
                      {demo.hero.description}
                    </Reveal>
                    <RevealCta className="mt-8 flex flex-wrap items-center justify-center gap-3">
                      <Link
                        className={cn(
                          sansClass,
                          "inline-flex min-h-12 items-center justify-center rounded-full bg-[color:var(--auren-panel-strong)] px-5 text-sm tracking-[0.08em] text-[color:var(--auren-inverted)] transition duration-300 hover:bg-black"
                        )}
                        href={`${basePath}/collection`}
                      >
                        {demo.pageMeta.primaryCta}
                      </Link>
                      <Link
                        className={cn(
                          sansClass,
                          "inline-flex min-h-12 items-center justify-center rounded-full border border-white/28 bg-white/10 px-5 text-sm tracking-[0.08em] text-white transition duration-300 hover:bg-white/18"
                        )}
                        href={`${basePath}/about`}
                      >
                        {demo.pageMeta.secondaryCta}
                      </Link>
                    </RevealCta>
                  </div>
                </div>

                <div className="absolute bottom-5 left-5 right-5 sm:bottom-7 sm:left-7 sm:right-auto sm:max-w-[26rem]">
                  <Surface className="bg-white/14 p-5 text-white shadow-[0_24px_70px_rgba(0,0,0,0.18)] backdrop-blur-2xl">
                    <p className="text-[10px] uppercase tracking-[0.32em] text-white/60">{demo.hero.note.label}</p>
                    <p className={cn(serifClass, "mt-3 text-[1.9rem] leading-[0.94] tracking-[-0.04em]")}>{demo.hero.note.title}</p>
                    <p className="mt-3 text-sm leading-7 text-white/76">{demo.hero.note.body}</p>
                  </Surface>
                </div>
              </div>
            </div>
          </RevealImage>

          <div className="mt-6 grid gap-4 md:grid-cols-3">
            {demo.hero.stats.map((stat, index) => (
              <Reveal className="h-full" delay={0.04 * index} key={stat.label} preset="metric">
                <Surface className="h-full px-5 py-5 sm:px-6">
                  <p className="text-[10px] uppercase tracking-[0.3em] text-[color:var(--auren-muted)]">{stat.label}</p>
                  <p className={cn(serifClass, "mt-3 text-[2rem] leading-none tracking-[-0.05em] text-[color:var(--auren-ink)]")}>
                    {stat.value}
                  </p>
                </Surface>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className={sectionClass}>
        <div className={shellClass}>
          <SectionHeading
            action={
              <ButtonLink href={`${basePath}/collection`} variant="ghost">
                View all
                <ChevronRight className="h-4 w-4" />
              </ButtonLink>
            }
            body={demo.selection.body}
            eyebrow={demo.selection.eyebrow}
            title={demo.selection.title}
          />
          <div className="mt-10 grid gap-5 md:grid-cols-2 xl:grid-cols-4">
            {featuredProducts.map((product) => (
              <ProductCard href={`${basePath}/product`} key={product.id} product={product} />
            ))}
          </div>
        </div>
      </section>

      <section className="bg-[color:var(--auren-paper)] py-16 sm:py-20 lg:py-24">
        <div className={shellClass}>
          <SectionHeading body={demo.featuredCollection.body} eyebrow={demo.featuredCollection.eyebrow} title={demo.featuredCollection.title} />
          <div className="mt-10 grid gap-5 lg:grid-cols-[1.15fr_0.85fr]">
            <RevealImage>
              <div className="relative overflow-hidden rounded-[32px]">
                <div className="relative aspect-[1.12]">
                  <Image
                    alt={demo.featuredCollection.hero.alt}
                    className="object-cover"
                    fill
                    sizes="(min-width: 1024px) 58vw, 100vw"
                    src={demo.featuredCollection.hero.image}
                  />
                  <div className="absolute inset-0 bg-[linear-gradient(180deg,transparent_40%,rgba(12,12,12,0.72))]" />
                  <div className="absolute inset-x-6 bottom-6 sm:inset-x-8 sm:bottom-8">
                    <p className="text-[10px] uppercase tracking-[0.34em] text-white/62">Feature edit</p>
                    <h3 className={cn(serifClass, "mt-3 max-w-[10ch] text-[clamp(2.4rem,4vw,4.2rem)] leading-[0.92] tracking-[-0.05em] text-white")}>
                      {demo.featuredCollection.hero.title}
                    </h3>
                    <p className="mt-4 max-w-[28rem] text-sm leading-7 text-white/76 sm:text-base">
                      {demo.featuredCollection.hero.body}
                    </p>
                  </div>
                </div>
              </div>
            </RevealImage>

            <div className="grid gap-5">
              {demo.featuredCollection.supporting.map((item, index) => (
                <Reveal className="h-full" delay={0.05 * index} key={item.title} preset="card">
                  <Surface className="flex h-full flex-col overflow-hidden">
                    <div className="relative aspect-[1.2] overflow-hidden">
                      <Image alt={item.alt} className="object-cover" fill sizes="(min-width: 1024px) 34vw, 100vw" src={item.image} />
                    </div>
                    <div className="px-5 pb-5 pt-4 sm:px-6 sm:pb-6">
                      <h3 className={cn(serifClass, "text-[1.8rem] leading-[0.96] tracking-[-0.04em] text-[color:var(--auren-ink)]")}>
                        {item.title}
                      </h3>
                      <p className="mt-3 text-sm leading-7 text-[color:var(--auren-muted)]">{item.body}</p>
                    </div>
                  </Surface>
                </Reveal>
              ))}

              <Reveal preset="card">
                <Surface className="px-5 py-5 sm:px-6 sm:py-6" dark>
                  <p className="text-[10px] uppercase tracking-[0.32em] text-white/52">Why this structure works</p>
                  <div className="mt-4 grid gap-3">
                    {demo.featuredCollection.bullets.map((bullet) => (
                      <div className="flex items-start gap-3 text-sm leading-7 text-white/76" key={bullet}>
                        <span className="mt-[0.7rem] h-1.5 w-1.5 rounded-full bg-[color:var(--auren-accent)]" />
                        <span>{bullet}</span>
                      </div>
                    ))}
                  </div>
                </Surface>
              </Reveal>
            </div>
          </div>
        </div>
      </section>

      <section className={sectionClass}>
        <div className={shellClass}>
          <Surface className="overflow-hidden p-6 sm:p-8 lg:p-10" dark>
            <div className="grid gap-8 lg:grid-cols-[0.98fr_1.02fr] lg:items-center">
              <div>
                <SectionHeading body={demo.story.body} eyebrow={demo.story.eyebrow} title={demo.story.title} />
                <div className="mt-8 grid gap-3 sm:grid-cols-3">
                  {demo.story.metrics.map((metric, index) => (
                    <Reveal className="h-full" delay={0.04 * index} key={metric.label} preset="metric">
                      <div className="rounded-[22px] border border-white/10 bg-white/[0.05] px-4 py-5">
                        <p className="text-[10px] uppercase tracking-[0.26em] text-white/48">{metric.label}</p>
                        <p className={cn(serifClass, "mt-3 text-[1.8rem] leading-none tracking-[-0.04em] text-white")}>{metric.value}</p>
                      </div>
                    </Reveal>
                  ))}
                </div>
                <Reveal className="mt-8 rounded-[24px] border border-white/10 bg-white/[0.05] px-5 py-5 sm:px-6" delay={0.18} preset="card">
                  <p className={cn(serifClass, "text-[1.5rem] leading-[1.08] tracking-[-0.04em] text-white")}>“{demo.story.quote.body}”</p>
                  <p className="mt-4 text-[11px] uppercase tracking-[0.26em] text-white/48">
                    {demo.story.quote.name} · {demo.story.quote.role}
                  </p>
                </Reveal>
              </div>

              <RevealImage>
                <div className="relative overflow-hidden rounded-[28px]">
                  <div className="relative aspect-[0.96]">
                    <Image alt={demo.story.alt} className="object-cover" fill sizes="(min-width: 1024px) 50vw, 100vw" src={demo.story.image} />
                  </div>
                </div>
              </RevealImage>
            </div>
          </Surface>
        </div>
      </section>

      <section className="bg-[color:var(--auren-paper)] py-16 sm:py-20 lg:py-24">
        <div className={shellClass}>
          <SectionHeading body={demo.servicePillars.body} center eyebrow={demo.servicePillars.eyebrow} title={demo.servicePillars.title} />
          <div className="mt-10 grid gap-5 lg:grid-cols-3">
            {demo.servicePillars.items.map((item, index) => (
              <Reveal className="h-full" delay={0.05 * index} key={item.title} preset="card">
                <Surface className="h-full px-5 py-6 sm:px-6">
                  <p className="text-[10px] uppercase tracking-[0.3em] text-[color:var(--auren-muted)]">Service</p>
                  <h3 className={cn(serifClass, "mt-4 text-[2rem] leading-[0.94] tracking-[-0.04em] text-[color:var(--auren-ink)]")}>
                    {item.title}
                  </h3>
                  <p className="mt-4 text-sm leading-7 text-[color:var(--auren-muted)]">{item.body}</p>
                </Surface>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className={sectionClass}>
        <div className={shellClass}>
          <SectionHeading body={demo.journal.body} eyebrow={demo.journal.eyebrow} title={demo.journal.title} />
          <div className="mt-10 grid gap-5 lg:grid-cols-3">
            {demo.journal.items.map((item, index) => (
              <Reveal className="h-full" delay={0.05 * index} key={item.title} preset="card">
                <Surface className="flex h-full flex-col overflow-hidden">
                  <div className="relative aspect-[1.1] overflow-hidden">
                    <Image alt={item.alt} className="object-cover" fill sizes="(min-width: 1024px) 30vw, 100vw" src={item.image} />
                  </div>
                  <div className="flex flex-1 flex-col px-5 pb-5 pt-4 sm:px-6 sm:pb-6">
                    <p className="text-[10px] uppercase tracking-[0.3em] text-[color:var(--auren-muted)]">{item.category}</p>
                    <h3 className={cn(serifClass, "mt-3 text-[2rem] leading-[0.94] tracking-[-0.04em] text-[color:var(--auren-ink)]")}>
                      {item.title}
                    </h3>
                    <p className="mt-3 text-sm leading-7 text-[color:var(--auren-muted)]">{item.body}</p>
                  </div>
                </Surface>
              </Reveal>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}

function matchesFilter(product: LuxuryCommerceProduct, filter: string) {
  if (filter === "All pieces") {
    return true;
  }

  if (filter === "Accessories") {
    return product.category === "Accessories" || product.category === "Leather goods";
  }

  return product.category === filter;
}

function CollectionView({
  demo,
  basePath
}: {
  demo: LuxuryEditorialEcommerceDemoDefinition;
  basePath: string;
}) {
  const [activeFilter, setActiveFilter] = useState(demo.collectionPage.filters[0]);
  const visibleProducts = demo.products.filter((product) => matchesFilter(product, activeFilter));

  return (
    <>
      <section className="px-4 pb-8 pt-6 sm:px-6 lg:px-8">
        <div className={shellClass}>
          <div className="grid gap-6 lg:grid-cols-[0.86fr_1.14fr] lg:items-end">
            <div className="py-6">
              <SectionHeading body={demo.collectionPage.body} eyebrow={demo.collectionPage.eyebrow} title={demo.collectionPage.title} />
              <RevealCta className="mt-8 flex flex-wrap gap-3">
                <ButtonLink href={`${basePath}/product`}>Open product view</ButtonLink>
                <ButtonLink href={demo.quoteHref} variant="secondary">
                  Request this direction
                </ButtonLink>
              </RevealCta>
            </div>
            <RevealImage>
              <div className="relative overflow-hidden rounded-[32px]">
                <div className="relative aspect-[1.28]">
                  <Image
                    alt={demo.collectionPage.highlight.alt}
                    className="object-cover"
                    fill
                    priority
                    sizes="(min-width: 1024px) 58vw, 100vw"
                    src={demo.collectionPage.highlight.image}
                  />
                  <div className="absolute inset-0 bg-[linear-gradient(180deg,rgba(10,10,10,0.08),rgba(10,10,10,0.56))]" />
                  <div className="absolute inset-x-6 bottom-6 max-w-[26rem] rounded-[26px] border border-white/20 bg-white/14 p-5 text-white backdrop-blur-xl sm:inset-x-8 sm:bottom-8">
                    <p className="text-[10px] uppercase tracking-[0.32em] text-white/62">Current drop</p>
                    <h2 className={cn(serifClass, "mt-3 text-[2rem] leading-[0.92] tracking-[-0.05em]")}>{demo.collectionPage.highlight.title}</h2>
                    <p className="mt-3 text-sm leading-7 text-white/74">{demo.collectionPage.highlight.body}</p>
                  </div>
                </div>
              </div>
            </RevealImage>
          </div>
        </div>
      </section>

      <section className="pb-16 sm:pb-20 lg:pb-24">
        <div className={shellClass}>
          <Reveal className="flex flex-wrap gap-2.5" preset="metric">
            {demo.collectionPage.filters.map((filter) => (
              <button
                className={cn(
                  sansClass,
                  "rounded-full border px-4 py-2 text-[11px] uppercase tracking-[0.22em] transition duration-300",
                  activeFilter === filter
                    ? "border-transparent bg-[color:var(--auren-panel-strong)] text-[color:var(--auren-inverted)]"
                    : "border-[color:var(--auren-line)] bg-white text-[color:var(--auren-muted)] hover:text-[color:var(--auren-ink)]"
                )}
                key={filter}
                onClick={() => setActiveFilter(filter)}
                type="button"
              >
                {filter}
              </button>
            ))}
          </Reveal>

          <div className="mt-10 grid gap-5 md:grid-cols-2 xl:grid-cols-3">
            {visibleProducts.map((product) => (
              <ProductCard href={`${basePath}/product`} key={product.id} product={product} />
            ))}
          </div>
        </div>
      </section>
    </>
  );
}

function ProductView({
  demo,
  basePath
}: {
  demo: LuxuryEditorialEcommerceDemoDefinition;
  basePath: string;
}) {
  const product = demo.products.find((item) => item.id === demo.productPage.productId) ?? demo.products[0];
  const [activeImage, setActiveImage] = useState(0);
  const [selectedSize, setSelectedSize] = useState(demo.productPage.sizes[2] ?? demo.productPage.sizes[0]);
  const [quantity, setQuantity] = useState(1);

  return (
    <>
      <section className="px-4 pb-10 pt-6 sm:px-6 lg:px-8 lg:pb-14">
        <div className={shellClass}>
          <div className="grid gap-8 lg:grid-cols-[1.05fr_0.95fr] lg:items-start">
            <div className="grid gap-4">
              <RevealImage>
                <div className="relative overflow-hidden rounded-[32px] border border-[color:var(--auren-line)]">
                  <div className="relative aspect-[0.92]">
                    <Image
                      alt={demo.productPage.gallery[activeImage]?.alt ?? product.alt}
                      className="object-cover"
                      fill
                      priority
                      sizes="(min-width: 1024px) 54vw, 100vw"
                      src={demo.productPage.gallery[activeImage]?.image ?? product.image}
                    />
                  </div>
                </div>
              </RevealImage>
              <div className="grid grid-cols-3 gap-3">
                {demo.productPage.gallery.map((item, index) => (
                  <button
                    className={cn(
                      "relative overflow-hidden rounded-[22px] border transition duration-300",
                      activeImage === index ? "border-[color:var(--auren-ink)]" : "border-[color:var(--auren-line)]"
                    )}
                    key={item.image}
                    onClick={() => setActiveImage(index)}
                    type="button"
                  >
                    <div className="relative aspect-[0.92]">
                      <Image alt={item.alt} className="object-cover" fill sizes="(min-width: 1024px) 18vw, 30vw" src={item.image} />
                    </div>
                  </button>
                ))}
              </div>
            </div>

            <div className="lg:sticky lg:top-28">
              <Reveal preset="metric">
                <p className="text-[11px] uppercase tracking-[0.34em] text-[color:var(--auren-muted)]">{demo.productPage.eyebrow}</p>
              </Reveal>
              <RevealText
                as="h1"
                className={cn(
                  serifClass,
                  "mt-4 max-w-[10ch] text-[clamp(3rem,4.8vw,4.8rem)] leading-[0.92] tracking-[-0.05em] text-[color:var(--auren-ink)]"
                )}
              >
                {product.name}
              </RevealText>
              <Reveal as="p" className="mt-4 text-base leading-8 text-[color:var(--auren-muted)] sm:text-lg" delay={0.05} preset="text">
                {product.description}
              </Reveal>
              <Reveal className="mt-6 flex items-center gap-3" delay={0.08} preset="metric">
                <span className="rounded-full border border-[color:var(--auren-line)] bg-white px-4 py-2 text-[10px] uppercase tracking-[0.24em] text-[color:var(--auren-muted)]">
                  {product.category}
                </span>
                <span className="rounded-full border border-[color:var(--auren-line)] bg-white px-4 py-2 text-[10px] uppercase tracking-[0.24em] text-[color:var(--auren-muted)]">
                  {product.badge}
                </span>
              </Reveal>
              <Reveal as="p" className={cn(serifClass, "mt-6 text-[3rem] leading-none tracking-[-0.05em] text-[color:var(--auren-ink)]")} delay={0.1} preset="text">
                {product.price}
              </Reveal>
              <Reveal as="p" className="mt-4 text-base leading-8 text-[color:var(--auren-muted)]" delay={0.12} preset="text">
                {demo.productPage.body}
              </Reveal>

              <Reveal className="mt-8" delay={0.14} preset="card">
                <Surface className="px-5 py-5 sm:px-6">
                  <div className="flex items-center justify-between">
                    <p className="text-[10px] uppercase tracking-[0.3em] text-[color:var(--auren-muted)]">Size</p>
                    <p className="text-sm text-[color:var(--auren-muted)]">Selected: {selectedSize}</p>
                  </div>
                  <div className="mt-4 flex flex-wrap gap-2.5">
                    {demo.productPage.sizes.map((size) => (
                      <button
                        className={cn(
                          "min-w-12 rounded-full border px-4 py-2 text-sm transition",
                          selectedSize === size
                            ? "border-transparent bg-[color:var(--auren-panel-strong)] text-[color:var(--auren-inverted)]"
                            : "border-[color:var(--auren-line)] bg-white text-[color:var(--auren-ink)]"
                        )}
                        key={size}
                        onClick={() => setSelectedSize(size)}
                        type="button"
                      >
                        {size}
                      </button>
                    ))}
                  </div>

                  <div className="mt-6 flex items-center justify-between">
                    <p className="text-[10px] uppercase tracking-[0.3em] text-[color:var(--auren-muted)]">Quantity</p>
                    <div className="inline-flex items-center rounded-full border border-[color:var(--auren-line)] bg-white">
                      <button
                        className="inline-flex h-11 w-11 items-center justify-center text-[color:var(--auren-ink)]"
                        onClick={() => setQuantity((current) => Math.max(1, current - 1))}
                        type="button"
                      >
                        <Minus className="h-4 w-4" />
                      </button>
                      <span className="min-w-10 text-center text-sm text-[color:var(--auren-ink)]">{quantity}</span>
                      <button
                        className="inline-flex h-11 w-11 items-center justify-center text-[color:var(--auren-ink)]"
                        onClick={() => setQuantity((current) => current + 1)}
                        type="button"
                      >
                        <Plus className="h-4 w-4" />
                      </button>
                    </div>
                  </div>

                  <div className="mt-6 flex flex-col gap-3 sm:flex-row">
                    <ButtonLink className="flex-1" href={demo.quoteHref}>
                      Add to cart
                    </ButtonLink>
                    <ButtonLink className="flex-1" href="/contact" variant="secondary">
                      Private client service
                    </ButtonLink>
                  </div>
                </Surface>
              </Reveal>

              <Reveal className="mt-6 grid gap-3 sm:grid-cols-2" delay={0.18} preset="card">
                {demo.productPage.details.map((detail) => (
                  <Surface className="px-4 py-4 sm:px-5" key={detail.label}>
                    <p className="text-[10px] uppercase tracking-[0.28em] text-[color:var(--auren-muted)]">{detail.label}</p>
                    <p className="mt-3 text-sm leading-7 text-[color:var(--auren-ink)]">{detail.value}</p>
                  </Surface>
                ))}
              </Reveal>

              <Reveal className="mt-6 rounded-[28px] border border-[color:var(--auren-line)] bg-white px-5 py-5 sm:px-6" delay={0.2} preset="card">
                <p className={cn(serifClass, "text-[1.6rem] leading-[0.98] tracking-[-0.04em] text-[color:var(--auren-ink)]")}>Atelier notes</p>
                <div className="mt-4 grid gap-3">
                  {demo.productPage.notes.map((note) => (
                    <div className="flex items-start gap-3 text-sm leading-7 text-[color:var(--auren-muted)]" key={note}>
                      <span className="mt-[0.7rem] h-1.5 w-1.5 rounded-full bg-[color:var(--auren-accent)]" />
                      <span>{note}</span>
                    </div>
                  ))}
                </div>
                <div className="mt-5 flex flex-wrap gap-2.5">
                  {demo.productPage.shipping.map((item) => (
                    <span
                      className="rounded-full border border-[color:var(--auren-line)] bg-[color:var(--auren-accent-soft)] px-4 py-2 text-[10px] uppercase tracking-[0.22em] text-[color:var(--auren-ink)]"
                      key={item}
                    >
                      {item}
                    </span>
                  ))}
                </div>
              </Reveal>
            </div>
          </div>
        </div>
      </section>

      <section className="pb-16 sm:pb-20 lg:pb-24">
        <div className={shellClass}>
          <SectionHeading
            action={
              <ButtonLink href={`${basePath}/collection`} variant="ghost">
                Explore collection
                <ChevronRight className="h-4 w-4" />
              </ButtonLink>
            }
            body="The product view should close the immediate sale while still quietly pointing back to the wider wardrobe."
            eyebrow="Related pieces"
            title="The surrounding collection stays in sight."
          />
          <div className="mt-10 grid gap-5 md:grid-cols-2 xl:grid-cols-3">
            {demo.products
              .filter((item) => item.id !== product.id)
              .slice(0, 3)
              .map((item) => (
                <ProductCard href={`${basePath}/product`} key={item.id} product={item} />
              ))}
          </div>
        </div>
      </section>
    </>
  );
}

function AboutView({
  demo
}: {
  demo: LuxuryEditorialEcommerceDemoDefinition;
}) {
  return (
    <>
      <section className="px-4 pb-10 pt-6 sm:px-6 lg:px-8 lg:pb-14">
        <div className={shellClass}>
          <div className="grid gap-8 lg:grid-cols-[0.92fr_1.08fr] lg:items-center">
            <div className="py-6">
              <SectionHeading body={demo.aboutPage.body} eyebrow={demo.aboutPage.eyebrow} title={demo.aboutPage.title} />
            </div>
            <RevealImage>
              <div className="relative overflow-hidden rounded-[32px]">
                <div className="relative aspect-[1.02]">
                  <Image alt={demo.aboutPage.alt} className="object-cover" fill priority sizes="(min-width: 1024px) 56vw, 100vw" src={demo.aboutPage.image} />
                </div>
              </div>
            </RevealImage>
          </div>
        </div>
      </section>

      <section className="pb-16 sm:pb-20 lg:pb-24">
        <div className={shellClass}>
          <div className="grid gap-5 lg:grid-cols-3">
            {demo.aboutPage.values.map((value, index) => (
              <Reveal className="h-full" delay={0.05 * index} key={value.title} preset="card">
                <Surface className="h-full px-5 py-5 sm:px-6 sm:py-6">
                  <p className="text-[10px] uppercase tracking-[0.3em] text-[color:var(--auren-muted)]">Value</p>
                  <h3 className={cn(serifClass, "mt-4 text-[1.9rem] leading-[0.96] tracking-[-0.04em] text-[color:var(--auren-ink)]")}>
                    {value.title}
                  </h3>
                  <p className="mt-4 text-sm leading-7 text-[color:var(--auren-muted)]">{value.body}</p>
                </Surface>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-[color:var(--auren-paper)] py-16 sm:py-20 lg:py-24">
        <div className={shellClass}>
          <Surface className="overflow-hidden p-6 sm:p-8 lg:p-10" dark>
            <div className="grid gap-8 lg:grid-cols-[0.9fr_1.1fr]">
              <div>
                <p className="text-[10px] uppercase tracking-[0.32em] text-white/48">Timeline</p>
                <h2 className={cn(serifClass, "mt-5 max-w-[9ch] text-[clamp(2.6rem,4.8vw,5rem)] leading-[0.9] tracking-[-0.05em] text-white")}>
                  How the house matured.
                </h2>
              </div>
              <div className="grid gap-4">
                {demo.aboutPage.timeline.map((item, index) => (
                  <Reveal className="rounded-[24px] border border-white/10 bg-white/[0.05] px-5 py-5 sm:px-6" delay={0.05 * index} key={item.year} preset="card">
                    <p className="text-[10px] uppercase tracking-[0.3em] text-[color:var(--auren-accent)]">{item.year}</p>
                    <h3 className={cn(serifClass, "mt-3 text-[1.8rem] leading-[0.96] tracking-[-0.04em] text-white")}>{item.title}</h3>
                    <p className="mt-3 text-sm leading-7 text-white/72">{item.body}</p>
                  </Reveal>
                ))}
              </div>
            </div>
          </Surface>
        </div>
      </section>

      <section className={sectionClass}>
        <div className={shellClass}>
          <SectionHeading body={demo.boutiques.body} eyebrow={demo.boutiques.eyebrow} title={demo.boutiques.title} />
          <div className="mt-10 grid gap-5 lg:grid-cols-3">
            {demo.boutiques.items.map((item, index) => (
              <Reveal className="h-full" delay={0.05 * index} key={item.city} preset="card">
                <Surface className="h-full overflow-hidden">
                  <div className="relative aspect-[1.08] overflow-hidden">
                    <Image alt={item.alt} className="object-cover" fill sizes="(min-width: 1024px) 30vw, 100vw" src={item.image} />
                  </div>
                  <div className="px-5 pb-5 pt-4 sm:px-6 sm:pb-6">
                    <p className="text-[10px] uppercase tracking-[0.28em] text-[color:var(--auren-muted)]">{item.address}</p>
                    <h3 className={cn(serifClass, "mt-3 text-[2rem] leading-none tracking-[-0.04em] text-[color:var(--auren-ink)]")}>{item.city}</h3>
                    <p className="mt-3 text-sm leading-7 text-[color:var(--auren-muted)]">{item.body}</p>
                  </div>
                </Surface>
              </Reveal>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}

function FinalCta({
  demo,
  basePath
}: {
  demo: LuxuryEditorialEcommerceDemoDefinition;
  basePath: string;
}) {
  return (
    <section className="pb-10 pt-6 sm:pb-14 lg:pb-16">
      <div className={shellClass}>
        <Surface className="overflow-hidden px-6 py-8 sm:px-8 sm:py-10 lg:px-10">
          <div className="grid gap-8 lg:grid-cols-[1.02fr_0.98fr] lg:items-end">
            <div>
              <p className="text-[10px] uppercase tracking-[0.32em] text-[color:var(--auren-muted)]">Luxury ecommerce direction</p>
              <h2 className={cn(serifClass, "mt-5 max-w-[10ch] text-[clamp(2.7rem,5vw,5.2rem)] leading-[0.9] tracking-[-0.05em] text-[color:var(--auren-ink)]")}>
                Need this level of polish for your own brand?
              </h2>
              <p className="mt-5 max-w-[44rem] text-base leading-8 text-[color:var(--auren-muted)] sm:text-lg">
                This demo is intentionally close to a real luxury fashion storefront: campaign-led, commercially clear, and ready to adapt to an actual collection.
              </p>
            </div>

            <div className="rounded-[26px] border border-[color:var(--auren-line)] bg-white px-5 py-5 sm:px-6">
              <p className="text-[10px] uppercase tracking-[0.32em] text-[color:var(--auren-muted)]">Recommended next step</p>
              <p className="mt-4 text-sm leading-7 text-[color:var(--auren-muted)]">
                Request a tailored version with your positioning, your categories, your purchase path, and the exact visual register your brand needs.
              </p>
              <div className="mt-6 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
                <ButtonLink href={demo.quoteHref}>Pedir propuesta</ButtonLink>
                <ButtonLink href={`${basePath}/collection`} variant="secondary">
                  Review collection
                </ButtonLink>
              </div>
            </div>
          </div>
        </Surface>
      </div>
    </section>
  );
}

function Footer({ demo, basePath }: { demo: LuxuryEditorialEcommerceDemoDefinition; basePath: string }) {
  return (
    <footer className="px-4 pb-10 pt-2 sm:px-6 lg:px-8 lg:pb-14">
      <div className={shellClass}>
        <div className="grid gap-8 border-t border-[color:var(--auren-line)] pt-8 lg:grid-cols-[1fr_auto] lg:items-end">
          <div>
            <Link href={basePath}>
              <p className={cn(serifClass, "text-[2rem] leading-none tracking-[0.16em] text-[color:var(--auren-ink)]")}>
                {demo.pageMeta.businessName.toUpperCase()}
              </p>
            </Link>
            <p className="mt-4 max-w-[40rem] text-sm leading-7 text-[color:var(--auren-muted)]">{demo.footer.tagline}</p>
          </div>

          <div className="flex flex-wrap gap-x-6 gap-y-3 text-sm text-[color:var(--auren-muted)]">
            {demo.footer.links.map((link) => (
              <Link className="transition hover:text-[color:var(--auren-ink)]" href={link.href} key={link.label}>
                {link.label}
              </Link>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
}

export function LuxuryEditorialEcommerceDemoPage({
  demo = luxuryEditorialEcommerceDemo,
  view = "home",
  basePath = "/demos/tiendas-online/tienda-online-moda-premium"
}: LuxuryEditorialEcommerceDemoPageProps) {
    const { locale: demoLocale } = useLocale();
return localizeDemoNode( (
    <main
      className={cn(
        sansClass,
        "min-h-screen overflow-x-hidden bg-[color:var(--auren-bg)] text-[color:var(--auren-ink)]"
      )}
      style={getThemeStyle(demo)}
    >
      <style jsx global>{`
        @keyframes aurenTicker {
          0% {
            transform: translateX(0);
          }

          100% {
            transform: translateX(-50%);
          }
        }
      `}</style>

      <div className="pointer-events-none fixed inset-0 z-0 bg-[radial-gradient(circle_at_top,rgba(159,133,102,0.12),transparent_28%),linear-gradient(180deg,rgba(255,255,255,0.42),transparent_36%)]" />

      <div className="relative z-[1]">
        <TopTicker items={demo.ticker} />
        <SharedHeader basePath={basePath} demo={demo} view={view} />

        {view === "home" ? <HomeView basePath={basePath} demo={demo} /> : null}
        {view === "collection" ? <CollectionView basePath={basePath} demo={demo} /> : null}
        {view === "product" ? <ProductView basePath={basePath} demo={demo} /> : null}
        {view === "about" ? <AboutView demo={demo} /> : null}

        <FinalCta basePath={basePath} demo={demo} />
        <Footer basePath={basePath} demo={demo} />
        <CatalogDemoBridge
          backHref={demo.backHref}
          businessName={demo.pageMeta.businessName}
          quoteHref={demo.quoteHref}
          sector={demo.pageMeta.sector}
        />
      </div>
    </main>
  ), { locale: demoLocale });
}
