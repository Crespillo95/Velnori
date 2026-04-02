"use client";

import { useEffect, useMemo, useState } from "react";

type ScrollTargetId = number | string;

const defaultThreshold = [0.2, 0.4, 0.6, 0.8];

export function useActiveScrollTarget<T extends ScrollTargetId>({
  items,
  attribute,
  initialActiveId,
  rootMargin = "-38% 0px -32% 0px",
  threshold = defaultThreshold
}: {
  items: readonly T[];
  attribute: string;
  initialActiveId?: T;
  rootMargin?: string;
  threshold?: number | number[];
}) {
  const itemsKey = useMemo(() => items.map((item) => String(item)).join("|"), [items]);
  const [activeId, setActiveId] = useState<T | undefined>(initialActiveId ?? items[0]);

  useEffect(() => {
    if (items.length === 0) {
      setActiveId(undefined);
      return;
    }

    if (activeId === undefined || !items.includes(activeId)) {
      setActiveId(initialActiveId ?? items[0]);
    }
  }, [activeId, initialActiveId, items, itemsKey]);

  useEffect(() => {
    if (items.length === 0 || typeof IntersectionObserver === "undefined") {
      return;
    }

    const itemMap = new Map(items.map((item) => [String(item), item] as const));
    const visibilityMap = new Map<string, number>();
    const observedElements = items
      .map((item) => document.querySelector<HTMLElement>(`[${attribute}='${String(item)}']`))
      .filter((element): element is HTMLElement => Boolean(element));

    if (observedElements.length === 0) {
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          const key = entry.target.getAttribute(attribute);

          if (!key) {
            return;
          }

          if (entry.isIntersecting) {
            visibilityMap.set(key, entry.intersectionRatio);
          } else {
            visibilityMap.delete(key);
          }
        });

        const bestVisible = [...visibilityMap.entries()].sort((left, right) => right[1] - left[1])[0];

        if (!bestVisible) {
          return;
        }

        const nextId = itemMap.get(bestVisible[0]);

        if (nextId !== undefined) {
          setActiveId((current) => (current === nextId ? current : nextId));
        }
      },
      {
        rootMargin,
        threshold
      }
    );

    observedElements.forEach((element) => observer.observe(element));

    return () => observer.disconnect();
  }, [attribute, items, itemsKey, rootMargin, threshold]);

  useEffect(() => {
    if (items.length === 0 || typeof window === "undefined") {
      return;
    }

    const observedElements = items
      .map((item) => {
        const element = document.querySelector<HTMLElement>(`[${attribute}='${String(item)}']`);
        return element ? { id: item, element } : null;
      })
      .filter((entry): entry is { id: T; element: HTMLElement } => Boolean(entry));

    if (observedElements.length === 0) {
      return;
    }

    let ticking = false;

    const updateActiveFromScroll = () => {
      ticking = false;

      const viewportMiddle = window.innerHeight * 0.5;
      let bestCandidate = observedElements[0];
      let bestDistance = Number.POSITIVE_INFINITY;

      for (const entry of observedElements) {
        const rect = entry.element.getBoundingClientRect();
        const intersectsViewport = rect.bottom > 0 && rect.top < window.innerHeight;

        if (!intersectsViewport) {
          continue;
        }

        if (rect.top <= viewportMiddle && rect.bottom >= viewportMiddle) {
          bestCandidate = entry;
          bestDistance = 0;
          break;
        }

        const rectMiddle = rect.top + rect.height / 2;
        const distance = Math.abs(rectMiddle - viewportMiddle);

        if (distance < bestDistance) {
          bestCandidate = entry;
          bestDistance = distance;
        }
      }

      setActiveId((current) => (current === bestCandidate.id ? current : bestCandidate.id));
    };

    const requestUpdate = () => {
      if (ticking) {
        return;
      }

      ticking = true;
      window.requestAnimationFrame(updateActiveFromScroll);
    };

    requestUpdate();
    window.addEventListener("scroll", requestUpdate, { passive: true });
    window.addEventListener("resize", requestUpdate);

    return () => {
      window.removeEventListener("scroll", requestUpdate);
      window.removeEventListener("resize", requestUpdate);
    };
  }, [attribute, items, itemsKey]);

  return [activeId, setActiveId] as const;
}
