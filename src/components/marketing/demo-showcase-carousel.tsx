"use client";

import { useEffect, useId, useRef, useState, type FocusEvent, type KeyboardEvent } from "react";

import { DemoShowcaseCard } from "@/components/marketing/demo-showcase-card";
import { cn } from "@/lib/utils";
import type { DemoShowcaseItem } from "@/lib/marketing/demo-showcase";

type DemoShowcaseCarouselProps = {
  items: DemoShowcaseItem[];
  className?: string;
};

type ScrollReason = "auto" | "button" | "keyboard" | "dot" | "resize";

const AUTOPLAY_DELAY_MS = 4600;
const RESUME_AFTER_INTERACTION_MS = 6200;

function getSlidesPerView(width: number) {
  if (width >= 1280) {
    return 3;
  }

  if (width >= 768) {
    return 2;
  }

  return 1;
}

function prefersReducedMotion() {
  if (typeof window === "undefined" || typeof window.matchMedia !== "function") {
    return false;
  }

  return window.matchMedia("(prefers-reduced-motion: reduce)").matches;
}

export function DemoShowcaseCarousel({ items, className }: DemoShowcaseCarouselProps) {
  const regionId = useId();
  const trackId = `${regionId}-track`;
  const instructionsId = `${regionId}-instructions`;
  const rootRef = useRef<HTMLDivElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);
  const activeIndexRef = useRef(0);
  const slidesPerViewRef = useRef(1);
  const resumeAtRef = useRef(0);
  const programmaticScrollUntilRef = useRef(0);
  const [activeIndex, setActiveIndex] = useState(0);
  const [slidesPerView, setSlidesPerView] = useState(1);
  const [isHovered, setIsHovered] = useState(false);
  const [isFocusWithin, setIsFocusWithin] = useState(false);
  const canNavigate = items.length > slidesPerView;
  const visibleEnd = Math.min(items.length, activeIndex + slidesPerView);

  function getSlides() {
    return Array.from(trackRef.current?.querySelectorAll<HTMLElement>("[data-demo-slide]") ?? []);
  }

  function getMaxStartIndex(visibleCount = slidesPerViewRef.current) {
    return Math.max(0, items.length - visibleCount);
  }

  function commitActiveIndex(requestedIndex: number, visibleCount = slidesPerViewRef.current) {
    const clampedIndex = Math.max(0, Math.min(requestedIndex, getMaxStartIndex(visibleCount)));

    activeIndexRef.current = clampedIndex;
    setActiveIndex((current) => (current === clampedIndex ? current : clampedIndex));

    return clampedIndex;
  }

  function pauseAutoplay(duration = RESUME_AFTER_INTERACTION_MS) {
    resumeAtRef.current = Date.now() + duration;
  }

  function scrollToIndex(requestedIndex: number, reason: ScrollReason) {
    const track = trackRef.current;
    const slides = getSlides();

    if (!track || !slides.length) {
      return;
    }

    const targetIndex = commitActiveIndex(requestedIndex);
    const targetSlide = slides[targetIndex] ?? slides[slides.length - 1];

    if (!targetSlide) {
      return;
    }

    if (reason !== "auto" && reason !== "resize") {
      pauseAutoplay();
    }

    programmaticScrollUntilRef.current = Date.now() + 700;
    track.scrollTo({
      left: targetSlide.offsetLeft,
      behavior: reason === "resize" || prefersReducedMotion() ? "auto" : "smooth"
    });
  }

  function syncFromScroll() {
    const track = trackRef.current;
    const slides = getSlides();

    if (!track || !slides.length) {
      return;
    }

    let nearestIndex = 0;
    let nearestDistance = Number.POSITIVE_INFINITY;

    for (const [index, slide] of slides.entries()) {
      const distance = Math.abs(slide.offsetLeft - track.scrollLeft);

      if (distance < nearestDistance) {
        nearestDistance = distance;
        nearestIndex = index;
      }
    }

    commitActiveIndex(nearestIndex);

    if (Date.now() > programmaticScrollUntilRef.current) {
      pauseAutoplay();
    }
  }

  function syncLayout() {
    const track = trackRef.current;

    if (!track) {
      return;
    }

    const nextSlidesPerView = getSlidesPerView(track.clientWidth);
    slidesPerViewRef.current = nextSlidesPerView;
    setSlidesPerView((current) => (current === nextSlidesPerView ? current : nextSlidesPerView));

    const nextIndex = commitActiveIndex(activeIndexRef.current, nextSlidesPerView);
    const slides = getSlides();
    const targetSlide = slides[nextIndex];

    if (!targetSlide) {
      return;
    }

    programmaticScrollUntilRef.current = Date.now() + 350;
    track.scrollTo({
      left: targetSlide.offsetLeft,
      behavior: "auto"
    });
  }

  useEffect(() => {
    const track = trackRef.current;

    if (!track) {
      return;
    }

    syncLayout();

    const handleScroll = () => syncFromScroll();
    track.addEventListener("scroll", handleScroll, { passive: true });

    const resizeObserver =
      typeof ResizeObserver === "undefined"
        ? null
        : new ResizeObserver(() => {
            syncLayout();
          });

    resizeObserver?.observe(track);
    getSlides().forEach((slide) => resizeObserver?.observe(slide));

    return () => {
      track.removeEventListener("scroll", handleScroll);
      resizeObserver?.disconnect();
    };
  }, [items.length]);

  useEffect(() => {
    if (!canNavigate || prefersReducedMotion()) {
      return;
    }

    let timeoutId: number | undefined;

    const schedule = () => {
      const now = Date.now();

      if (isHovered || isFocusWithin) {
        timeoutId = window.setTimeout(schedule, 320);
        return;
      }

      const waitTime = now < resumeAtRef.current ? resumeAtRef.current - now : AUTOPLAY_DELAY_MS;

      timeoutId = window.setTimeout(() => {
        if (isHovered || isFocusWithin || Date.now() < resumeAtRef.current) {
          schedule();
          return;
        }

        const maxStartIndex = getMaxStartIndex();
        const nextIndex = activeIndexRef.current >= maxStartIndex ? 0 : activeIndexRef.current + slidesPerViewRef.current;

        scrollToIndex(Math.min(nextIndex, maxStartIndex), "auto");
        schedule();
      }, waitTime);
    };

    schedule();

    return () => {
      if (timeoutId) {
        window.clearTimeout(timeoutId);
      }
    };
  }, [canNavigate, isFocusWithin, isHovered]);

  function handlePrevious() {
    if (!canNavigate) {
      return;
    }

    const maxStartIndex = getMaxStartIndex();
    const targetIndex =
      activeIndexRef.current <= 0 ? maxStartIndex : Math.max(0, activeIndexRef.current - slidesPerViewRef.current);

    scrollToIndex(targetIndex, "button");
  }

  function handleNext() {
    if (!canNavigate) {
      return;
    }

    const maxStartIndex = getMaxStartIndex();
    const targetIndex =
      activeIndexRef.current >= maxStartIndex ? 0 : Math.min(maxStartIndex, activeIndexRef.current + slidesPerViewRef.current);

    scrollToIndex(targetIndex, "button");
  }

  function handleKeyDown(event: KeyboardEvent<HTMLDivElement>) {
    if (event.key === "ArrowLeft") {
      event.preventDefault();
      handlePrevious();
    }

    if (event.key === "ArrowRight") {
      event.preventDefault();
      handleNext();
    }

    if (event.key === "Home") {
      event.preventDefault();
      scrollToIndex(0, "keyboard");
    }

    if (event.key === "End") {
      event.preventDefault();
      scrollToIndex(getMaxStartIndex(), "keyboard");
    }
  }

  function handleBlurCapture(event: FocusEvent<HTMLDivElement>) {
    if (rootRef.current?.contains(event.relatedTarget)) {
      return;
    }

    setIsFocusWithin(false);
    pauseAutoplay(1600);
  }

  return (
    <div
      aria-describedby={instructionsId}
      aria-label="Carrusel de demos activas"
      aria-roledescription="carousel"
      className={cn("relative", className)}
      onBlurCapture={handleBlurCapture}
      onFocusCapture={() => setIsFocusWithin(true)}
      onKeyDown={handleKeyDown}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => {
        setIsHovered(false);
        pauseAutoplay(1600);
      }}
      ref={rootRef}
      role="region"
    >
      <p className="sr-only" id={instructionsId}>
        Usa las flechas, el teclado o el gesto de arrastre para recorrer las demos activas.
      </p>

      <div
        className="mobile-scroll-row flex gap-4 overflow-x-auto overscroll-x-contain scroll-smooth snap-x snap-mandatory pb-1 touch-pan-x"
        id={trackId}
        onPointerDown={() => pauseAutoplay()}
        onTouchStart={() => pauseAutoplay()}
        ref={trackRef}
        tabIndex={0}
      >
        {items.map((item, index) => (
          <div
            aria-label={`${index + 1} de ${items.length}`}
            aria-roledescription="slide"
            className="min-w-0 shrink-0 basis-full snap-center md:basis-[calc((100%-1rem)/2)] md:snap-start xl:basis-[calc((100%-2rem)/3)]"
            data-demo-slide
            key={item.id}
            role="group"
          >
            <div className="mx-auto h-full max-w-[23.5rem] md:max-w-none">
              <DemoShowcaseCard item={item} priority={index < 3} />
            </div>
          </div>
        ))}
      </div>

      {canNavigate ? (
        <div className="mt-5 flex items-center justify-between gap-4">
          <div className="text-[11px] uppercase tracking-[0.24em] text-white/44">
            {slidesPerView === 1 ? `${activeIndex + 1} / ${items.length}` : `${activeIndex + 1}-${visibleEnd} de ${items.length}`}
          </div>

          <div className="hidden text-[11px] uppercase tracking-[0.24em] text-white/38 md:block">
            Arrastra o usa teclado
          </div>

          <div className="flex items-center gap-1.5 md:hidden">
            {items.length <= 8 ? (
              items.map((item, index) => {
                const isActive = index === activeIndex;

                return (
                  <button
                    aria-label={`Ir a la demo ${index + 1}`}
                    className={cn(
                      "h-2.5 rounded-full transition-all duration-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/32",
                      isActive ? "w-6 bg-white/84" : "w-2.5 bg-white/22"
                    )}
                    key={item.slug}
                    onClick={() => scrollToIndex(index, "dot")}
                    type="button"
                  />
                );
              })
            ) : (
              <span className="text-[11px] uppercase tracking-[0.24em] text-white/38">Desliza</span>
            )}
          </div>
        </div>
      ) : null}
    </div>
  );
}
