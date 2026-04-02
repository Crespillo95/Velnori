"use client";

import Link from "next/link";
import {
  startTransition,
  useDeferredValue,
  useEffect,
  useState,
  type CSSProperties,
  type ReactNode
} from "react";
import {
  ArrowLeft,
  ArrowUpRight,
  BookOpen,
  Bookmark,
  Check,
  ChevronLeft,
  ChevronRight,
  Mail,
  Search,
  Sparkles,
  Star
} from "lucide-react";

import { CatalogDemoBridge } from "@/components/demo/catalog-demo-bridge";
import { Reveal, RevealCta, RevealText } from "@/components/motion/reveal";
import {
  curatedLibraryDemo,
  type CuratedLibraryDemoDefinition
} from "@/lib/demo/curated-library-demo";
import {
  getSimilarRequestHrefFromQuoteHref,
  shouldUseDocumentNavigationHref
} from "@/lib/marketing/similar-request";
import { cn } from "@/lib/utils";
import { useLocale } from "@/components/i18n/locale-provider";
import { localizeDemoNode } from "@/lib/i18n/demo-translations";

type CuratedLibraryDemoPageProps = {
  demo?: CuratedLibraryDemoDefinition;
};

const containerClass = "mx-auto w-full max-w-[1600px] px-4 sm:px-6 lg:px-8";
const sectionClass = "relative py-16 sm:py-20 lg:py-24";
const displayFontClass = "[font-family:var(--library-font-display)]";
const bodyFontClass = "[font-family:var(--library-font-body)]";
const panelClass =
  "rounded-[34px] border border-[color:var(--library-line)] bg-[color:var(--library-panel)] shadow-[0_32px_110px_rgba(105,72,34,0.14)] backdrop-blur-xl";
const softPanelClass =
  "rounded-[28px] border border-[color:var(--library-line)] bg-[color:var(--library-panel-soft)] shadow-[0_18px_70px_rgba(105,72,34,0.09)] backdrop-blur-xl";

function getThemeStyle(): CSSProperties {
  return {
    ["--library-bg" as string]: "#f4eddc",
    ["--library-bg-soft" as string]: "#fbf7ef",
    ["--library-panel" as string]: "rgba(255, 249, 238, 0.88)",
    ["--library-panel-soft" as string]: "rgba(255, 252, 245, 0.76)",
    ["--library-line" as string]: "rgba(111, 81, 46, 0.16)",
    ["--library-line-strong" as string]: "rgba(111, 81, 46, 0.28)",
    ["--library-ink" as string]: "#442b18",
    ["--library-muted" as string]: "rgba(68, 43, 24, 0.68)",
    ["--library-accent" as string]: "#c28738",
    ["--library-accent-strong" as string]: "#8a5f2a",
    ["--library-accent-soft" as string]: "rgba(194, 135, 56, 0.12)",
    ["--library-font-display" as string]:
      "\"Baskerville\", \"Iowan Old Style\", \"Palatino Linotype\", Georgia, serif",
    ["--library-font-body" as string]:
      "\"Avenir Next\", \"Segoe UI\", \"Helvetica Neue\", Arial, sans-serif"
  };
}

function LibraryButton({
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
  const classes =
    variant === "primary"
      ? "border-transparent bg-[color:var(--library-ink)] text-[color:var(--library-bg-soft)] shadow-[0_16px_40px_rgba(68,43,24,0.18)] hover:-translate-y-0.5"
      : variant === "secondary"
        ? "border border-[color:var(--library-line-strong)] bg-white/70 text-[color:var(--library-ink)] hover:-translate-y-0.5 hover:bg-white"
        : "border border-transparent bg-transparent text-[color:var(--library-muted)] hover:bg-white/70 hover:text-[color:var(--library-ink)]";

  const classNames = cn(
    "inline-flex min-h-12 items-center justify-center gap-2 rounded-full px-6 text-sm font-medium tracking-[0.03em] transition duration-300",
    classes,
    className
  );

  if (shouldUseDocumentNavigationHref(href)) {
    return (
      <a className={classNames} href={href}>
        {children}
      </a>
    );
  }

  return (
    <Link className={classNames} href={href}>
      {children}
    </Link>
  );
}

function StatCard({ value, label }: { value: string; label: string }) {
  return (
    <div className={cn(softPanelClass, "h-full p-5 sm:p-6")}>
      <p className={cn(displayFontClass, "text-[2.4rem] leading-[0.9] tracking-[-0.05em] text-[color:var(--library-ink)]")}>{value}</p>
      <p className={cn(bodyFontClass, "mt-3 text-sm leading-7 text-[color:var(--library-muted)]")}>{label}</p>
    </div>
  );
}

function BookCover({
  book,
  className,
  compact = false
}: {
  book: CuratedLibraryDemoDefinition["books"][number];
  className?: string;
  compact?: boolean;
}) {
  return (
    <div
      className={cn(
        "relative aspect-[0.72] overflow-hidden rounded-[28px] border border-black/10 shadow-[0_28px_60px_rgba(24,16,9,0.22)]",
        compact ? "rounded-[24px]" : "",
        className
      )}
      style={{
        background: `radial-gradient(circle at 18% 16%, ${book.cover.glow}66, transparent 28%), linear-gradient(160deg, ${book.cover.base}, ${book.cover.accent})`
      }}
    >
      <div className="absolute inset-0 opacity-80" style={{ background: "linear-gradient(180deg, transparent, rgba(0,0,0,0.18))" }} />
      <div
        className="absolute right-[-10%] top-[18%] h-[46%] w-[46%] rounded-full blur-[2px]"
        style={{ background: `${book.cover.glow}22` }}
      />
      <div className="absolute left-5 top-5 rounded-full border border-white/18 bg-white/12 px-3 py-1.5 text-[10px] uppercase tracking-[0.22em] text-white/88">
        {book.shelf}
      </div>
      <div className="absolute right-5 top-5 h-11 w-11 rounded-full border border-white/16 bg-white/10" />
      <div className="absolute bottom-0 left-0 right-0 px-5 pb-5 pt-20">
        <p
          className={cn(
            displayFontClass,
            compact ? "text-[1.6rem] leading-[0.92]" : "text-[2.3rem] leading-[0.9]",
            "tracking-[-0.05em]"
          )}
          style={{ color: book.cover.ink }}
        >
          {book.title}
        </p>
        <p className="mt-3 text-sm uppercase tracking-[0.18em] text-white/78">{book.author}</p>
      </div>
    </div>
  );
}

function TopBar({
  demo,
  query,
  onQueryChange,
  requestHref
}: {
  demo: CuratedLibraryDemoDefinition;
  query: string;
  onQueryChange: (value: string) => void;
  requestHref: string;
}) {
  return (
    <div className="sticky top-0 z-40 px-3 pt-3 sm:px-6 sm:pt-5 lg:px-8">
      <div className={containerClass}>
        <div className="flex items-center justify-between gap-3 rounded-full border border-[color:var(--library-line)] bg-[rgba(251,247,239,0.84)] px-3 py-3 shadow-[0_18px_52px_rgba(120,88,44,0.12)] backdrop-blur-2xl sm:px-5">
          <div className="flex min-w-0 items-center gap-3">
            <Link
              className="inline-flex min-h-10 items-center gap-2 rounded-full px-3 text-sm text-[color:var(--library-muted)] transition duration-300 hover:bg-white/70 hover:text-[color:var(--library-ink)]"
              href={demo.backHref}
            >
              <ArrowLeft className="h-4 w-4" />
              Volver
            </Link>
            <div className="min-w-0">
              <p className="truncate text-[11px] uppercase tracking-[0.28em] text-[color:var(--library-accent-strong)]">Aster Archive</p>
              <p className={cn(displayFontClass, "truncate text-lg text-[color:var(--library-ink)]")}>Curated books for modern thinkers</p>
            </div>
          </div>

          <nav className="hidden items-center gap-2 lg:flex">
            {demo.navigation.map((item) => (
              <Link
                className="rounded-full px-4 py-2 text-[11px] uppercase tracking-[0.22em] text-[color:var(--library-muted)] transition duration-300 hover:bg-white/70 hover:text-[color:var(--library-ink)]"
                href={item.href}
                key={item.href}
              >
                {item.label}
              </Link>
            ))}
          </nav>

          <div className="flex items-center gap-2">
            <label className="hidden min-w-[300px] items-center gap-3 rounded-full border border-[color:var(--library-line)] bg-white/72 px-4 py-2.5 md:flex">
              <Search className="h-4 w-4 text-[color:var(--library-muted)]" />
              <input
                className="w-full bg-transparent text-sm text-[color:var(--library-ink)] outline-none placeholder:text-[color:var(--library-muted)]"
                onChange={(event) => onQueryChange(event.target.value)}
                placeholder={demo.hero.searchPlaceholder}
                type="search"
                value={query}
              />
            </label>

            <LibraryButton className="min-h-10 px-4 text-xs sm:px-5 sm:text-sm" href={requestHref} variant="secondary">
              Contacto
            </LibraryButton>
          </div>
        </div>
      </div>
    </div>
  );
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
        <div className="inline-flex items-center gap-2 rounded-full border border-[color:var(--library-line)] bg-white/70 px-4 py-2 text-[10px] uppercase tracking-[0.28em] text-[color:var(--library-accent-strong)]">
          <Sparkles className="h-3.5 w-3.5" />
          {eyebrow}
        </div>
      </Reveal>
      <RevealText as="h2" className={cn(displayFontClass, "mt-5 max-w-[12ch] text-[clamp(2.8rem,5vw,5.1rem)] leading-[0.9] tracking-[-0.06em] text-[color:var(--library-ink)]")}>
        {title}
      </RevealText>
      <Reveal as="p" className={cn(bodyFontClass, "mt-5 text-base leading-8 text-[color:var(--library-muted)] sm:text-lg")} delay={0.08} preset="text">
        {body}
      </Reveal>
    </div>
  );
}

export function CuratedLibraryDemoPage({ demo = curatedLibraryDemo }: CuratedLibraryDemoPageProps) {
    const { locale: demoLocale } = useLocale();
const [query, setQuery] = useState("");
  const [selectedShelf, setSelectedShelf] = useState("All shelves");
  const [selectedTheme, setSelectedTheme] = useState("All themes");
  const [selectedAuthor, setSelectedAuthor] = useState("All authors");
  const [activeSlug, setActiveSlug] = useState(demo.books[0]?.slug ?? "");
  const [savedSlugs, setSavedSlugs] = useState<string[]>([]);

  const deferredQuery = useDeferredValue(query);
  const shelves = ["All shelves", ...new Set(demo.books.map((book) => book.shelf))];
  const themes = ["All themes", ...new Set(demo.books.flatMap((book) => book.themes))];
  const authors = ["All authors", ...new Set(demo.books.map((book) => book.author))];

  const filteredBooks = demo.books.filter((book) => {
    const matchesQuery =
      !deferredQuery.trim() ||
      [book.title, book.author, book.summary, book.discipline, book.shelf, ...book.themes]
        .join(" ")
        .toLowerCase()
        .includes(deferredQuery.trim().toLowerCase());
    const matchesShelf = selectedShelf === "All shelves" || book.shelf === selectedShelf;
    const matchesTheme = selectedTheme === "All themes" || book.themes.includes(selectedTheme);
    const matchesAuthor = selectedAuthor === "All authors" || book.author === selectedAuthor;

    return matchesQuery && matchesShelf && matchesTheme && matchesAuthor;
  });

  useEffect(() => {
    if (!filteredBooks.length) {
      return;
    }

    if (!filteredBooks.some((book) => book.slug === activeSlug)) {
      setActiveSlug(filteredBooks[0].slug);
    }
  }, [activeSlug, filteredBooks]);

  const activeBook =
    filteredBooks.find((book) => book.slug === activeSlug) ??
    filteredBooks[0] ??
    demo.books.find((book) => book.slug === activeSlug) ??
    demo.books[0] ??
    null;
  const activeIndex = activeBook ? filteredBooks.findIndex((book) => book.slug === activeBook.slug) : -1;
  const requestHref = getSimilarRequestHrefFromQuoteHref(demo.quoteHref, {
    modelName: demo.model.name,
    modelDescription: demo.model.description
  });
  const isSaved = activeBook ? savedSlugs.includes(activeBook.slug) : false;

  function selectBook(slug: string) {
    startTransition(() => {
      setActiveSlug(slug);
    });
  }

  function shiftBook(direction: 1 | -1) {
    if (!filteredBooks.length || activeIndex === -1) {
      return;
    }

    const nextIndex = (activeIndex + direction + filteredBooks.length) % filteredBooks.length;
    selectBook(filteredBooks[nextIndex].slug);
  }

  function toggleSaved(slug: string) {
    startTransition(() => {
      setSavedSlugs((current) => (current.includes(slug) ? current.filter((item) => item !== slug) : [...current, slug]));
    });
  }

  return localizeDemoNode( (
    <main
      className="min-h-screen overflow-x-hidden bg-[color:var(--library-bg)] text-[color:var(--library-ink)] [background-image:radial-gradient(circle_at_top_left,rgba(194,135,56,0.14),transparent_24%),radial-gradient(circle_at_88%_12%,rgba(255,255,255,0.82),transparent_22%),linear-gradient(180deg,#f4eddc,#f7f1e4_36%,#efe6d3_100%)]"
      style={getThemeStyle()}
    >
      <div className="pointer-events-none absolute inset-0 overflow-hidden">
        <div className="absolute left-[-6rem] top-[10rem] h-[24rem] w-[24rem] rounded-full bg-[radial-gradient(circle,rgba(194,135,56,0.14),transparent_66%)] blur-3xl" />
        <div className="absolute right-[-8rem] top-[28rem] h-[28rem] w-[28rem] rounded-full bg-[radial-gradient(circle,rgba(255,255,255,0.7),transparent_68%)] blur-3xl" />
      </div>

      <TopBar
        demo={demo}
        onQueryChange={setQuery}
        query={query}
        requestHref={requestHref}
      />

      <section className={sectionClass}>
        <div className={containerClass}>
          <div className="grid gap-8 xl:grid-cols-[0.82fr_1.18fr] xl:items-end">
            <div>
              <Reveal className="text-[11px] uppercase tracking-[0.34em] text-[color:var(--library-accent-strong)]" preset="metric">
                {demo.hero.eyebrow}
              </Reveal>
              <RevealText as="h1" className={cn(displayFontClass, "mt-6 max-w-[9ch] text-[clamp(3.5rem,8vw,7rem)] leading-[0.84] tracking-[-0.075em] text-[color:var(--library-ink)]")}>
                {demo.hero.title}
              </RevealText>
              <Reveal as="p" className={cn(bodyFontClass, "mt-6 max-w-[46rem] text-lg leading-8 text-[color:var(--library-ink)]/84")} preset="text">
                {demo.hero.statement}
              </Reveal>
              <Reveal as="p" className={cn(bodyFontClass, "mt-5 max-w-[44rem] text-sm leading-8 text-[color:var(--library-muted)]")} delay={0.06} preset="text">
                {demo.hero.description}
              </Reveal>

              <Reveal className="mt-8 flex flex-wrap gap-3" delay={0.12} preset="card">
                <LibraryButton href="#library">{demo.pageMeta.secondaryCta}</LibraryButton>
                <LibraryButton href={requestHref} variant="secondary">
                  Contacto
                </LibraryButton>
              </Reveal>

              <Reveal className="mt-8 flex flex-wrap gap-2.5" delay={0.16} preset="card">
                {demo.hero.badges.map((badge) => (
                  <span
                    className="rounded-full border border-[color:var(--library-line)] bg-white/68 px-4 py-2 text-[11px] uppercase tracking-[0.22em] text-[color:var(--library-muted)]"
                    key={badge}
                  >
                    {badge}
                  </span>
                ))}
              </Reveal>
            </div>

            <div className="grid gap-4 lg:grid-cols-3">
              {demo.hero.stats.map((stat, index) => (
                <Reveal delay={0.08 + index * 0.05} key={stat.label} preset="card">
                  <StatCard label={stat.label} value={stat.value} />
                </Reveal>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="relative pb-16 sm:pb-20" id="detail">
        <div className={containerClass}>
          <Reveal preset="card">
            <div className="relative">
              <div className="pointer-events-none absolute inset-x-[12%] top-[8%] h-28 rounded-full bg-[radial-gradient(circle,rgba(194,135,56,0.2),transparent_72%)] blur-3xl" />
              <div className="relative overflow-hidden rounded-[42px] border border-[color:var(--library-line)] bg-[linear-gradient(180deg,rgba(255,251,245,0.98),rgba(248,241,229,0.96))] shadow-[0_42px_120px_rgba(116,83,41,0.18)]">
                {activeBook ? (
                  <div className="grid lg:grid-cols-[0.88fr_1.12fr]">
                    <div className="relative border-b border-[color:var(--library-line)] bg-[linear-gradient(180deg,rgba(255,250,244,0.98),rgba(247,239,226,0.98))] p-6 sm:p-8 lg:border-b-0 lg:border-r lg:p-10">
                      <div className="pointer-events-none absolute right-0 top-8 hidden h-[72%] w-px bg-[linear-gradient(180deg,transparent,rgba(113,81,46,0.22),transparent)] lg:block" />
                      <div className="flex items-center justify-between gap-4">
                        <div>
                          <p className="text-[10px] uppercase tracking-[0.28em] text-[color:var(--library-accent-strong)]">{activeBook.shelf}</p>
                          <p className={cn(bodyFontClass, "mt-2 text-sm text-[color:var(--library-muted)]")}>{activeBook.discipline}</p>
                        </div>
                        <div className="rounded-full border border-[color:var(--library-line)] bg-white/70 px-3 py-1.5 text-[10px] uppercase tracking-[0.22em] text-[color:var(--library-muted)]">
                          {activeBook.year}
                        </div>
                      </div>

                      <div className="mx-auto mt-8 max-w-[280px]">
                        <BookCover book={activeBook} />
                      </div>

                      <div className="mx-auto mt-8 max-w-[28rem] text-center">
                        <h2 className={cn(displayFontClass, "text-[clamp(2.4rem,4vw,3.7rem)] leading-[0.92] tracking-[-0.055em] text-[color:var(--library-ink)]")}>
                          {activeBook.title}
                        </h2>
                        <p className={cn(bodyFontClass, "mt-3 text-sm uppercase tracking-[0.18em] text-[color:var(--library-muted)]")}>by {activeBook.author}</p>

                        <div className="mt-5 flex flex-wrap items-center justify-center gap-3 text-sm text-[color:var(--library-muted)]">
                          <div className="inline-flex items-center gap-1.5 rounded-full border border-[color:var(--library-line)] bg-white/72 px-4 py-2">
                            {Array.from({ length: 5 }).map((_, index) => (
                              <Star className="h-3.5 w-3.5 fill-[color:var(--library-accent)] text-[color:var(--library-accent)]" key={index} />
                            ))}
                            <span>{activeBook.rating}</span>
                            <span className="text-[color:var(--library-muted)]">({activeBook.reviews})</span>
                          </div>
                          <span className="rounded-full border border-[color:var(--library-line)] bg-white/72 px-4 py-2">{activeBook.pages}</span>
                        </div>

                        <p className={cn(bodyFontClass, "mt-5 text-sm leading-8 text-[color:var(--library-muted)]")}>{activeBook.summary}</p>

                        <div className="mt-6 flex flex-wrap justify-center gap-3">
                          <LibraryButton href="#library">Explore shelf</LibraryButton>
                          <button
                            className="inline-flex min-h-12 items-center justify-center gap-2 rounded-full border border-[color:var(--library-line-strong)] bg-white/72 px-6 text-sm font-medium tracking-[0.03em] text-[color:var(--library-ink)] transition duration-300 hover:-translate-y-0.5 hover:bg-white"
                            onClick={() => toggleSaved(activeBook.slug)}
                            type="button"
                          >
                            <Bookmark className={cn("h-4 w-4", isSaved ? "fill-[color:var(--library-accent)] text-[color:var(--library-accent)]" : "")} />
                            {isSaved ? "Saved to your shelf" : "Save this title"}
                          </button>
                        </div>
                      </div>

                      <div className="mt-8 text-center text-[11px] uppercase tracking-[0.28em] text-[color:var(--library-accent-strong)]">
                        Entry {activeIndex + 1 > 0 ? activeIndex + 1 : 1} / {filteredBooks.length || demo.books.length}
                      </div>
                    </div>

                    <div className="relative bg-[linear-gradient(180deg,rgba(253,248,240,0.98),rgba(247,239,226,0.98))] p-6 sm:p-8 lg:p-10">
                      <div className="pointer-events-none absolute bottom-0 right-0 h-36 w-36 translate-x-10 translate-y-10 rotate-12 bg-[linear-gradient(135deg,rgba(255,255,255,0.94),rgba(214,194,166,0.18)_62%,rgba(179,153,113,0.38))] shadow-[-10px_-8px_18px_rgba(111,81,46,0.12)]" />
                      <div className="relative grid gap-6 xl:grid-cols-[1.06fr_0.94fr]">
                        <div>
                          <p className="text-[10px] uppercase tracking-[0.28em] text-[color:var(--library-accent-strong)]">Why this book</p>
                          <h3 className={cn(displayFontClass, "mt-4 max-w-[12ch] text-[clamp(2.2rem,4.4vw,3.8rem)] leading-[0.92] tracking-[-0.055em] text-[color:var(--library-ink)]")}>
                            A fuller reading note inside the catalogue.
                          </h3>
                          <p className={cn(bodyFontClass, "mt-5 text-sm leading-8 text-[color:var(--library-muted)]")}>{activeBook.whyRead}</p>

                          <div className={cn(softPanelClass, "mt-6 p-5")}>
                            <p className="text-[10px] uppercase tracking-[0.26em] text-[color:var(--library-accent-strong)]">Curator note</p>
                            <p className={cn(bodyFontClass, "mt-4 text-sm leading-8 text-[color:var(--library-muted)]")}>{activeBook.curatorNote}</p>
                          </div>
                        </div>

                        <div className="grid gap-4">
                          <div className={cn(softPanelClass, "p-5 sm:p-6")}>
                            <p className="text-[10px] uppercase tracking-[0.26em] text-[color:var(--library-accent-strong)]">Brief review</p>
                            <p className={cn(bodyFontClass, "mt-4 text-sm leading-8 text-[color:var(--library-muted)]")}>{activeBook.review}</p>
                          </div>

                          <div className={cn(softPanelClass, "p-5 sm:p-6")}>
                            <p className="text-[10px] uppercase tracking-[0.26em] text-[color:var(--library-accent-strong)]">Key ideas</p>
                            <div className="mt-4 space-y-3">
                              {activeBook.takeaways.map((item) => (
                                <div className="flex items-start gap-3" key={item}>
                                  <span className="mt-1 inline-flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-[color:var(--library-accent-soft)] text-[color:var(--library-accent-strong)]">
                                    <Check className="h-3.5 w-3.5" />
                                  </span>
                                  <p className={cn(bodyFontClass, "text-sm leading-7 text-[color:var(--library-muted)]")}>{item}</p>
                                </div>
                              ))}
                            </div>
                          </div>

                          <div className={cn(softPanelClass, "p-5 sm:p-6")}>
                            <p className="text-[10px] uppercase tracking-[0.26em] text-[color:var(--library-accent-strong)]">Themes</p>
                            <div className="mt-4 flex flex-wrap gap-2">
                              {activeBook.themes.map((theme) => (
                                <span
                                  className="rounded-full border border-[color:var(--library-line)] bg-white/75 px-3 py-1.5 text-[11px] uppercase tracking-[0.2em] text-[color:var(--library-muted)]"
                                  key={theme}
                                >
                                  {theme}
                                </span>
                              ))}
                            </div>
                          </div>
                        </div>
                      </div>

                      <div className="relative mt-8 flex flex-wrap items-center justify-between gap-4 border-t border-[color:var(--library-line)] pt-6">
                        <div className="text-[11px] uppercase tracking-[0.28em] text-[color:var(--library-accent-strong)]">
                          Page {activeIndex + 1 > 0 ? activeIndex + 1 : 1} / {filteredBooks.length || demo.books.length}
                        </div>
                        <div className="flex items-center gap-3">
                          <button
                            className="inline-flex h-12 w-12 items-center justify-center rounded-full border border-[color:var(--library-line-strong)] bg-white/70 text-[color:var(--library-ink)] transition duration-300 hover:-translate-y-0.5 hover:bg-white"
                            onClick={() => shiftBook(-1)}
                            type="button"
                          >
                            <ChevronLeft className="h-4 w-4" />
                          </button>
                          <button
                            className="inline-flex h-12 w-12 items-center justify-center rounded-full border border-[color:var(--library-line-strong)] bg-white/70 text-[color:var(--library-ink)] transition duration-300 hover:-translate-y-0.5 hover:bg-white"
                            onClick={() => shiftBook(1)}
                            type="button"
                          >
                            <ChevronRight className="h-4 w-4" />
                          </button>
                        </div>
                      </div>
                    </div>
                  </div>
                ) : (
                  <div className="p-10 text-center">
                    <p className={cn(bodyFontClass, "text-sm leading-8 text-[color:var(--library-muted)]")}>
                      No titles match the current filters. Reset the shelf, author, or theme to continue browsing.
                    </p>
                  </div>
                )}
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      <section className={sectionClass} id="library">
        <div className={containerClass}>
          <Reveal className={cn(panelClass, "p-6 sm:p-8")} preset="card">
            <div className="grid gap-6 xl:grid-cols-[0.9fr_1.1fr] xl:items-end">
              <div>
                <p className="text-[10px] uppercase tracking-[0.28em] text-[color:var(--library-accent-strong)]">Browse the library</p>
                <h2 className={cn(displayFontClass, "mt-4 max-w-[11ch] text-[clamp(2.4rem,4.4vw,4rem)] leading-[0.92] tracking-[-0.055em] text-[color:var(--library-ink)]")}>
                  Search by title, author, shelf, or theme without losing the editorial tone.
                </h2>
                <p className={cn(bodyFontClass, "mt-4 max-w-[48rem] text-sm leading-8 text-[color:var(--library-muted)]")}>
                  The catalogue behaves like a guided recommendation surface. Filters stay compact, the cards remain visual, and each click feeds the detail spread above.
                </p>
              </div>

              <div className="grid gap-4">
                <label className="flex items-center gap-3 rounded-full border border-[color:var(--library-line)] bg-white/72 px-4 py-3 md:hidden">
                  <Search className="h-4 w-4 text-[color:var(--library-muted)]" />
                  <input
                    className="w-full bg-transparent text-sm text-[color:var(--library-ink)] outline-none placeholder:text-[color:var(--library-muted)]"
                    onChange={(event) => setQuery(event.target.value)}
                    placeholder={demo.hero.searchPlaceholder}
                    type="search"
                    value={query}
                  />
                </label>

                <div className="flex flex-wrap gap-2">
                  {shelves.map((shelf) => (
                    <button
                      className={cn(
                        "rounded-full border px-4 py-2 text-[11px] uppercase tracking-[0.22em] transition duration-300",
                        selectedShelf === shelf
                          ? "border-[color:var(--library-line-strong)] bg-[color:var(--library-ink)] text-[color:var(--library-bg-soft)]"
                          : "border-[color:var(--library-line)] bg-white/66 text-[color:var(--library-muted)] hover:bg-white hover:text-[color:var(--library-ink)]"
                      )}
                      key={shelf}
                      onClick={() => setSelectedShelf(shelf)}
                      type="button"
                    >
                      {shelf}
                    </button>
                  ))}
                </div>

                <div className="grid gap-4 xl:grid-cols-[1fr_260px]">
                  <div className="flex flex-wrap gap-2">
                    {themes.map((theme) => (
                      <button
                        className={cn(
                          "rounded-full border px-4 py-2 text-[11px] uppercase tracking-[0.22em] transition duration-300",
                          selectedTheme === theme
                            ? "border-[color:var(--library-line-strong)] bg-[color:var(--library-accent-soft)] text-[color:var(--library-accent-strong)]"
                            : "border-[color:var(--library-line)] bg-white/66 text-[color:var(--library-muted)] hover:bg-white hover:text-[color:var(--library-ink)]"
                        )}
                        key={theme}
                        onClick={() => setSelectedTheme(theme)}
                        type="button"
                      >
                        {theme}
                      </button>
                    ))}
                  </div>

                  <label className="rounded-[20px] border border-[color:var(--library-line)] bg-white/70 px-4 py-3">
                    <span className="text-[10px] uppercase tracking-[0.24em] text-[color:var(--library-accent-strong)]">Author</span>
                    <select
                      className="mt-2 w-full bg-transparent text-sm text-[color:var(--library-ink)] outline-none"
                      onChange={(event) => setSelectedAuthor(event.target.value)}
                      value={selectedAuthor}
                    >
                      {authors.map((author) => (
                        <option key={author} value={author}>
                          {author}
                        </option>
                      ))}
                    </select>
                  </label>
                </div>
              </div>
            </div>

            <div className="mt-6 flex flex-wrap items-center gap-3 text-[11px] uppercase tracking-[0.24em] text-[color:var(--library-muted)]">
              <span>Showing {filteredBooks.length} titles</span>
              <span className="h-1 w-1 rounded-full bg-[color:var(--library-accent)]" />
              <span>Saved {savedSlugs.length}</span>
            </div>
          </Reveal>

          {filteredBooks.length ? (
            <div className="mt-8 grid gap-4 md:grid-cols-2 xl:grid-cols-4" id="library-grid">
              {filteredBooks.map((book, index) => {
                const selected = activeBook?.slug === book.slug;
                const saved = savedSlugs.includes(book.slug);

                return (
                  <Reveal delay={index * 0.03} key={book.slug} preset="card">
                    <button
                      className={cn(
                        panelClass,
                        "group h-full w-full overflow-hidden p-3 text-left transition duration-300 hover:-translate-y-1",
                        selected ? "border-[color:var(--library-line-strong)] shadow-[0_30px_90px_rgba(116,83,41,0.18)]" : ""
                      )}
                      onClick={() => selectBook(book.slug)}
                      type="button"
                    >
                      <BookCover book={book} compact className="transition duration-300 group-hover:scale-[1.01]" />
                      <div className="space-y-3 p-4 pb-3">
                        <div className="flex items-start justify-between gap-3">
                          <div>
                            <p className="text-[10px] uppercase tracking-[0.24em] text-[color:var(--library-accent-strong)]">{book.shelf}</p>
                            <h3 className={cn(displayFontClass, "mt-2 text-[1.9rem] leading-[0.96] tracking-[-0.045em] text-[color:var(--library-ink)]")}>
                              {book.title}
                            </h3>
                            <p className={cn(bodyFontClass, "mt-2 text-sm text-[color:var(--library-muted)]")}>by {book.author}</p>
                          </div>
                          <div className="text-right">
                            <div className="inline-flex items-center gap-1 rounded-full bg-[color:var(--library-accent-soft)] px-3 py-1.5 text-[11px] text-[color:var(--library-accent-strong)]">
                              <Star className="h-3.5 w-3.5 fill-current" />
                              {book.rating}
                            </div>
                            {saved ? (
                              <p className="mt-2 text-[10px] uppercase tracking-[0.2em] text-[color:var(--library-accent-strong)]">Saved</p>
                            ) : null}
                          </div>
                        </div>

                        <p className={cn(bodyFontClass, "text-sm leading-7 text-[color:var(--library-muted)]")}>{book.summary}</p>

                        <div className="flex flex-wrap gap-2">
                          {book.themes.map((theme) => (
                            <span
                              className="rounded-full border border-[color:var(--library-line)] bg-white/70 px-3 py-1 text-[10px] uppercase tracking-[0.2em] text-[color:var(--library-muted)]"
                              key={theme}
                            >
                              {theme}
                            </span>
                          ))}
                        </div>
                      </div>
                    </button>
                  </Reveal>
                );
              })}
            </div>
          ) : (
            <Reveal className={cn(panelClass, "mt-8 p-8 text-center")} preset="card">
              <p className={cn(displayFontClass, "text-[2.4rem] leading-[0.94] tracking-[-0.05em] text-[color:var(--library-ink)]")}>No books match this exact combination.</p>
              <p className={cn(bodyFontClass, "mx-auto mt-4 max-w-[40rem] text-sm leading-8 text-[color:var(--library-muted)]")}>
                Reset the active shelf, author, or theme and the library will open back up around the full editorial selection.
              </p>
              <div className="mt-6 flex justify-center">
                <button
                  className="inline-flex min-h-12 items-center justify-center rounded-full border border-[color:var(--library-line-strong)] bg-white/72 px-6 text-sm font-medium text-[color:var(--library-ink)] transition duration-300 hover:-translate-y-0.5 hover:bg-white"
                  onClick={() => {
                    setSelectedShelf("All shelves");
                    setSelectedTheme("All themes");
                    setSelectedAuthor("All authors");
                    setQuery("");
                  }}
                  type="button"
                >
                  Reset filters
                </button>
              </div>
            </Reveal>
          )}
        </div>
      </section>

      <section className={sectionClass} id="principles">
        <div className={containerClass}>
          <SectionIntro
            body={demo.principles.body}
            eyebrow={demo.principles.eyebrow}
            title={demo.principles.heading}
          />

          <div className="mt-8 grid gap-4 lg:grid-cols-3">
            {demo.principles.items.map((item, index) => (
              <Reveal className={cn(panelClass, "h-full p-6 sm:p-7")} delay={index * 0.05} key={item.title} preset="card">
                <p className="text-[10px] uppercase tracking-[0.26em] text-[color:var(--library-accent-strong)]">{`Principle 0${index + 1}`}</p>
                <h3 className={cn(displayFontClass, "mt-4 text-[2.2rem] leading-[0.94] tracking-[-0.05em] text-[color:var(--library-ink)]")}>{item.title}</h3>
                <p className={cn(bodyFontClass, "mt-4 text-sm leading-8 text-[color:var(--library-muted)]")}>{item.body}</p>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className={sectionClass}>
        <div className={containerClass}>
          <SectionIntro
            body={demo.readingPaths.body}
            eyebrow={demo.readingPaths.eyebrow}
            title={demo.readingPaths.heading}
          />

          <div className="mt-8 grid gap-4 lg:grid-cols-3">
            {demo.readingPaths.items.map((item, index) => (
              <Reveal className={cn(softPanelClass, "h-full p-6 sm:p-7")} delay={index * 0.05} key={item.title} preset="card">
                <p className="text-[10px] uppercase tracking-[0.26em] text-[color:var(--library-accent-strong)]">{`Path 0${index + 1}`}</p>
                <h3 className={cn(displayFontClass, "mt-4 text-[2.1rem] leading-[0.95] tracking-[-0.05em] text-[color:var(--library-ink)]")}>{item.title}</h3>
                <p className={cn(bodyFontClass, "mt-4 text-sm leading-8 text-[color:var(--library-muted)]")}>{item.note}</p>

                <div className="mt-6 space-y-3 border-t border-[color:var(--library-line)] pt-5">
                  {item.books.map((book) => (
                    <div className="flex items-center justify-between gap-3" key={book}>
                      <div className="flex items-center gap-3">
                        <span className="inline-flex h-9 w-9 items-center justify-center rounded-full bg-[color:var(--library-accent-soft)] text-[color:var(--library-accent-strong)]">
                          <BookOpen className="h-4 w-4" />
                        </span>
                        <span className={cn(bodyFontClass, "text-sm text-[color:var(--library-ink)]")}>{book}</span>
                      </div>
                      <ArrowUpRight className="h-4 w-4 text-[color:var(--library-muted)]" />
                    </div>
                  ))}
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className={sectionClass} id="subscribe">
        <div className={containerClass}>
          <Reveal className={cn(panelClass, "overflow-hidden p-6 sm:p-8 lg:p-10")} preset="card">
            <div className="grid gap-8 xl:grid-cols-[0.94fr_1.06fr] xl:items-end">
              <div>
                <p className="text-[10px] uppercase tracking-[0.28em] text-[color:var(--library-accent-strong)]">{demo.membership.eyebrow}</p>
                <h2 className={cn(displayFontClass, "mt-4 max-w-[11ch] text-[clamp(2.5rem,4.8vw,4.6rem)] leading-[0.92] tracking-[-0.06em] text-[color:var(--library-ink)]")}>
                  {demo.membership.heading}
                </h2>
                <p className={cn(bodyFontClass, "mt-5 max-w-[44rem] text-sm leading-8 text-[color:var(--library-muted)]")}>{demo.membership.body}</p>

                <div className="mt-7 flex flex-wrap gap-3">
                  <LibraryButton href={requestHref}>Contacto</LibraryButton>
                  <LibraryButton href="/contact" variant="secondary">
                    {demo.membership.secondaryCta}
                  </LibraryButton>
                </div>
              </div>

              <div className="grid gap-4">
                {demo.membership.bullets.map((bullet, index) => (
                  <Reveal className={cn(softPanelClass, "p-5")} delay={index * 0.04} key={bullet} preset="card">
                    <div className="flex items-start gap-4">
                      <span className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-[color:var(--library-accent-soft)] text-[color:var(--library-accent-strong)]">
                        {index === 2 ? <Mail className="h-4 w-4" /> : <Check className="h-4 w-4" />}
                      </span>
                      <p className={cn(bodyFontClass, "text-sm leading-8 text-[color:var(--library-muted)]")}>{bullet}</p>
                    </div>
                  </Reveal>
                ))}
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      <footer className="pb-8 pt-2 sm:pb-12">
        <div className={containerClass}>
          <Reveal className="flex flex-col gap-6 border-t border-[color:var(--library-line)] pt-6 lg:flex-row lg:items-end lg:justify-between" preset="text">
            <div>
              <p className={cn(displayFontClass, "text-[2rem] leading-none text-[color:var(--library-ink)]")}>Aster Archive</p>
              <p className={cn(bodyFontClass, "mt-3 max-w-[42rem] text-sm leading-8 text-[color:var(--library-muted)]")}>{demo.footer.tagline}</p>
            </div>

            <div className="flex flex-wrap gap-3">
              {demo.footer.links.map((link) => (
                <Link
                  className="rounded-full border border-[color:var(--library-line)] bg-white/68 px-4 py-2 text-[11px] uppercase tracking-[0.22em] text-[color:var(--library-muted)] transition duration-300 hover:bg-white hover:text-[color:var(--library-ink)]"
                  href={link.href}
                  key={link.href}
                >
                  {link.label}
                </Link>
              ))}
            </div>
          </Reveal>
        </div>
      </footer>

      <RevealCta delay={0.08}>
        <CatalogDemoBridge
          backHref="/catalogo"
          businessName={demo.pageMeta.businessName}
          className="pt-2"
          quoteHref={demo.quoteHref}
          sector={demo.pageMeta.sector}
        />
      </RevealCta>
    </main>
  ), { locale: demoLocale });
}
