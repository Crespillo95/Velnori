"use client";

import Image from "next/image";
import { AnimatePresence, motion } from "framer-motion";
import { Flame, X } from "lucide-react";
import { useEffect } from "react";

import { premiumEase } from "@/components/motion/reveal";
import type {
  SushiBuffetDemoDefinition,
  SushiBuffetMenuCategoryId,
  SushiBuffetMenuItem
} from "@/lib/demo/sushi-buffet-demo";
import { cn } from "@/lib/utils";

type SushiBuffetNumberedMenuProps = {
  demo: SushiBuffetDemoDefinition;
  selectedCategory: SushiBuffetMenuCategoryId;
  selectedItem: SushiBuffetMenuItem;
  selectedItemId: string;
  isMobilePreviewOpen: boolean;
  onCategoryChange: (category: SushiBuffetMenuCategoryId) => void;
  onItemSelect: (item: SushiBuffetMenuItem) => void;
  onClosePreview: () => void;
};

function renderSpicyLevel(level: SushiBuffetMenuItem["spicyLevel"]) {
  if (!level) {
    return null;
  }

  return (
    <div aria-label={`Picante ${level} de 3`} className="inline-flex items-center gap-1 text-[11px] uppercase tracking-[0.2em] text-[var(--sushi-accent)]">
      <Flame className="h-3 w-3" />
      <div className="flex items-center gap-1">
        {Array.from({ length: 3 }).map((_, index) => (
          <span
            className={cn(
              "h-1.5 w-4 rounded-full",
              index < level ? "bg-[var(--sushi-accent)]" : "bg-[var(--sushi-border-strong)]"
            )}
            key={index}
          />
        ))}
      </div>
    </div>
  );
}

function SushiBuffetPreviewContent({
  demo,
  item,
  onClose
}: {
  demo: SushiBuffetDemoDefinition;
  item: SushiBuffetMenuItem;
  onClose?: () => void;
}) {
  const category = demo.menu.categories.find((entry) => entry.id === item.category);

  return (
    <AnimatePresence mode="wait">
      <motion.div
        animate={{ opacity: 1, y: 0 }}
        className="space-y-5"
        exit={{ opacity: 0, y: -12 }}
        initial={{ opacity: 0, y: 12 }}
        key={item.id}
        transition={{ duration: 0.28, ease: premiumEase }}
      >
        <div className="flex items-start justify-between gap-4">
          <div className="space-y-2">
            <div className="inline-flex items-center gap-2 rounded-full border border-[var(--sushi-border)] bg-[var(--sushi-surface-soft)] px-3 py-1.5 text-[11px] uppercase tracking-[0.24em] text-[var(--sushi-muted)]">
              <span className="inline-flex h-7 w-7 items-center justify-center rounded-full bg-[var(--sushi-text)] text-[11px] font-semibold tracking-[0.18em] text-[var(--sushi-surface)]">
                {item.number}
              </span>
              {category?.label ?? "Selección"}
            </div>
            <div>
              <p className="text-sm font-medium text-[var(--sushi-muted)]">Vista previa del plato</p>
              <h3
                className="mt-1 text-safe font-display text-[clamp(2rem,3vw,2.8rem)] leading-[0.92] tracking-[-0.045em] text-[var(--sushi-text)]"
                id={onClose ? "sushi-preview-title" : undefined}
              >
                {item.name}
              </h3>
            </div>
          </div>
          {onClose ? (
            <button
              aria-label="Cerrar vista previa"
              className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-[var(--sushi-border)] bg-white/80 text-[var(--sushi-text)] transition hover:bg-white"
              onClick={onClose}
              type="button"
            >
              <X className="h-4 w-4" />
            </button>
          ) : null}
        </div>

        <div className="relative aspect-[1.18/1] overflow-hidden rounded-[28px] border border-[var(--sushi-border)] bg-[var(--sushi-surface-soft)]">
          <Image
            alt={`Foto placeholder de ${item.name}`}
            className="object-cover"
            fill
            sizes="(min-width: 1024px) 38vw, 100vw"
            src={item.image}
          />
          <div className="absolute inset-0 bg-[linear-gradient(180deg,rgba(8,12,16,0.04),rgba(8,12,16,0.1)_42%,rgba(8,12,16,0.42)_100%)]" />
        <div className="absolute inset-x-4 bottom-4 flex items-end justify-between gap-4">
          <div className="rounded-[22px] border border-white/18 bg-[rgba(15,21,26,0.72)] px-4 py-3 text-sm text-white shadow-[0_8px_24px_rgba(0,0,0,0.22)] backdrop-blur-xl">
            Pídelo como <span className="font-semibold text-white">{item.number}</span>
          </div>
          {item.portionNote ? (
            <div className="rounded-full border border-white/18 bg-[rgba(15,21,26,0.72)] px-4 py-2 text-[11px] uppercase tracking-[0.22em] text-white shadow-[0_8px_24px_rgba(0,0,0,0.22)] backdrop-blur-xl">
              {item.portionNote}
            </div>
          ) : null}
        </div>
        </div>

        <div className="grid gap-4 sm:grid-cols-[minmax(0,1fr)_auto] sm:items-start">
          <p className="text-base leading-8 text-[var(--sushi-muted)]">{item.description}</p>
          <div className="flex flex-wrap gap-2 sm:justify-end">
            {item.tags.map((tag) => (
              <span
                className="rounded-full border border-[var(--sushi-border)] bg-[var(--sushi-surface-soft)] px-3 py-1.5 text-[11px] uppercase tracking-[0.2em] text-[var(--sushi-muted)]"
                key={tag}
              >
                {tag}
              </span>
            ))}
          </div>
        </div>

        <div className="grid gap-4 md:grid-cols-[minmax(0,1fr)_auto]">
          <div className="rounded-[24px] border border-[var(--sushi-border)] bg-[var(--sushi-surface-soft)] p-5">
            <p className="text-[11px] uppercase tracking-[0.24em] text-[var(--sushi-muted)]">Ingredientes principales</p>
            <div className="mt-4 flex flex-wrap gap-2">
              {item.ingredients.map((ingredient) => (
                <span
                  className="rounded-full border border-[var(--sushi-border)] bg-white px-3 py-1.5 text-sm text-[var(--sushi-text)]"
                  key={ingredient}
                >
                  {ingredient}
                </span>
              ))}
            </div>
          </div>
          <div className="rounded-[24px] border border-[var(--sushi-border)] bg-[var(--sushi-surface-soft)] p-5 md:min-w-[220px]">
            <p className="text-[11px] uppercase tracking-[0.24em] text-[var(--sushi-muted)]">Lectura rápida</p>
            <div className="mt-4 space-y-3 text-sm text-[var(--sushi-text)]">
              <div className="flex items-center justify-between gap-3">
                <span>Disponible</span>
                <span className={cn("inline-flex h-2.5 w-2.5 rounded-full", item.available ? "bg-[var(--sushi-jade)]" : "bg-[var(--sushi-accent)]")} />
              </div>
              <div className="flex items-center justify-between gap-3">
                <span>Número</span>
                <strong className="font-semibold">{item.number}</strong>
              </div>
              {item.portionNote ? (
                <div className="flex items-center justify-between gap-3">
                  <span>Ración</span>
                  <strong className="font-semibold">{item.portionNote}</strong>
                </div>
              ) : null}
              {renderSpicyLevel(item.spicyLevel)}
            </div>
          </div>
        </div>
      </motion.div>
    </AnimatePresence>
  );
}

export function SushiBuffetNumberedMenu({
  demo,
  selectedCategory,
  selectedItem,
  selectedItemId,
  isMobilePreviewOpen,
  onCategoryChange,
  onItemSelect,
  onClosePreview
}: SushiBuffetNumberedMenuProps) {
  const visibleItems = demo.menu.items.filter((item) => item.category === selectedCategory);

  useEffect(() => {
    if (!isMobilePreviewOpen) {
      return;
    }

    const previousOverflow = document.body.style.overflow;

    const handleEscape = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        onClosePreview();
      }
    };

    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", handleEscape);

    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", handleEscape);
    };
  }, [isMobilePreviewOpen, onClosePreview]);

  return (
    <>
      <div className="grid gap-6 lg:grid-cols-[minmax(0,0.9fr)_minmax(360px,0.7fr)] lg:items-start">
        <div className="overflow-hidden rounded-[32px] border border-[var(--sushi-border)] bg-[var(--sushi-surface)] shadow-[var(--sushi-shadow)]">
          <div className="border-b border-[var(--sushi-border)] px-5 py-5 sm:px-6">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div>
                <p className="text-[11px] uppercase tracking-[0.24em] text-[var(--sushi-muted)]">Carta por categorías</p>
                <p className="mt-2 text-sm leading-7 text-[var(--sushi-muted)]">{demo.menu.helper}</p>
              </div>
              <div className="rounded-full border border-[var(--sushi-border)] bg-[var(--sushi-surface-soft)] px-4 py-2 text-[11px] uppercase tracking-[0.24em] text-[var(--sushi-muted)]">
                {visibleItems.length} platos
              </div>
            </div>
            <div className="-mx-1 mt-5 flex gap-2 overflow-x-auto px-1 pb-1">
              {demo.menu.categories.map((category) => (
                <button
                  aria-pressed={selectedCategory === category.id}
                  className={cn(
                    "shrink-0 rounded-full border px-4 py-2.5 text-sm font-medium transition focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--sushi-accent)]",
                    selectedCategory === category.id
                      ? "border-[var(--sushi-text)] bg-[var(--sushi-text)] text-[var(--sushi-surface)]"
                      : "border-[var(--sushi-border)] bg-[var(--sushi-surface-soft)] text-[var(--sushi-muted)] hover:border-[var(--sushi-border-strong)] hover:text-[var(--sushi-text)]"
                  )}
                  key={category.id}
                  onClick={() => onCategoryChange(category.id)}
                  type="button"
                >
                  {category.label}
                </button>
              ))}
            </div>
          </div>

          <div className="max-h-[820px] overflow-y-auto px-4 py-4 sm:px-5">
            <div className="space-y-3">
              {visibleItems.map((item) => (
                <button
                  aria-pressed={selectedItemId === item.id}
                  className={cn(
                    "group flex w-full items-start gap-4 rounded-[26px] border px-4 py-4 text-left transition focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--sushi-accent)] sm:px-5",
                    selectedItemId === item.id
                      ? "border-[var(--sushi-text)] bg-[var(--sushi-surface-strong)] shadow-[0_18px_50px_rgba(16,22,28,0.08)]"
                      : "border-[var(--sushi-border)] bg-white hover:border-[var(--sushi-border-strong)] hover:bg-[var(--sushi-surface-soft)]"
                  )}
                  key={item.id}
                  onClick={() => onItemSelect(item)}
                  type="button"
                >
                  <span
                    className={cn(
                      "inline-flex h-14 w-14 shrink-0 items-center justify-center rounded-[18px] text-lg font-semibold tracking-[0.14em] transition",
                      selectedItemId === item.id
                        ? "bg-[var(--sushi-text)] text-[var(--sushi-surface)]"
                        : "bg-[var(--sushi-surface-soft)] text-[var(--sushi-text)] group-hover:bg-[var(--sushi-text)] group-hover:text-[var(--sushi-surface)]"
                    )}
                  >
                    {item.number}
                  </span>

                  <span className="min-w-0 flex-1">
                    <span className="flex flex-wrap items-center gap-2">
                      <span className="text-safe text-lg font-semibold text-[var(--sushi-text)]">{item.name}</span>
                      {item.bestseller ? (
                        <span className="rounded-full bg-[var(--sushi-accent-soft)] px-2.5 py-1 text-[11px] uppercase tracking-[0.2em] text-[var(--sushi-accent)]">
                          Bestseller
                        </span>
                      ) : null}
                    </span>
                    <span className="mt-2 block text-sm leading-7 text-[var(--sushi-muted)]">{item.description}</span>
                    <span className="mt-3 flex flex-wrap gap-2">
                      {item.tags.map((tag) => (
                        <span
                          className="rounded-full border border-[var(--sushi-border)] bg-[var(--sushi-surface-soft)] px-2.5 py-1 text-[11px] uppercase tracking-[0.18em] text-[var(--sushi-muted)]"
                          key={tag}
                        >
                          {tag}
                        </span>
                      ))}
                    </span>
                  </span>

                  <span className="hidden shrink-0 text-right sm:block">
                    {item.portionNote ? <span className="block text-[11px] uppercase tracking-[0.2em] text-[var(--sushi-muted)]">{item.portionNote}</span> : null}
                    <span className="mt-3 block text-sm font-medium text-[var(--sushi-text)]">Ver pieza</span>
                  </span>
                </button>
              ))}
            </div>
          </div>
        </div>

        <aside aria-live="polite" className="hidden lg:block">
          <div className="sticky top-24 rounded-[32px] border border-[var(--sushi-border)] bg-[var(--sushi-surface)] p-6 shadow-[var(--sushi-shadow)]">
            <SushiBuffetPreviewContent demo={demo} item={selectedItem} />
          </div>
        </aside>
      </div>

      <AnimatePresence>
        {isMobilePreviewOpen ? (
          <motion.div
            animate={{ opacity: 1 }}
            className="fixed inset-0 z-50 lg:hidden"
            exit={{ opacity: 0 }}
            initial={{ opacity: 0 }}
            transition={{ duration: 0.24, ease: premiumEase }}
          >
            <button
              aria-label="Cerrar vista previa"
              className="absolute inset-0 bg-[rgba(12,18,24,0.52)] backdrop-blur-sm"
              onClick={onClosePreview}
              type="button"
            />
            <motion.div
              animate={{ y: 0, opacity: 1 }}
              aria-labelledby="sushi-preview-title"
              aria-modal="true"
              className="absolute inset-x-3 bottom-3 max-h-[86vh] overflow-y-auto rounded-[32px] border border-[var(--sushi-border)] bg-[var(--sushi-surface)] p-5 shadow-[0_30px_80px_rgba(15,20,25,0.2)]"
              exit={{ y: 24, opacity: 0 }}
              initial={{ y: 24, opacity: 0 }}
              role="dialog"
              transition={{ duration: 0.28, ease: premiumEase }}
            >
              <SushiBuffetPreviewContent demo={demo} item={selectedItem} onClose={onClosePreview} />
            </motion.div>
          </motion.div>
        ) : null}
      </AnimatePresence>
    </>
  );
}
