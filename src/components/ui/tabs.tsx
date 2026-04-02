"use client";

import {
  createContext,
  useContext,
  useId,
  useMemo,
  useState,
  type ReactNode
} from "react";

import { cn } from "@/lib/utils";

type TabsContextValue = {
  contentBaseId: string;
  setValue: (value: string) => void;
  triggerBaseId: string;
  value: string;
};

const TabsContext = createContext<TabsContextValue | null>(null);

function useTabsContext() {
  const context = useContext(TabsContext);

  if (!context) {
    throw new Error("Tabs components must be used within <Tabs />.");
  }

  return context;
}

export function Tabs({
  children,
  className,
  defaultValue
}: {
  children: ReactNode;
  className?: string;
  defaultValue: string;
}) {
  const baseId = useId();
  const [value, setValue] = useState(defaultValue);
  const contextValue = useMemo<TabsContextValue>(
    () => ({
      contentBaseId: `${baseId}-content`,
      setValue,
      triggerBaseId: `${baseId}-trigger`,
      value
    }),
    [baseId, value]
  );

  return (
    <TabsContext.Provider value={contextValue}>
      <div className={className}>{children}</div>
    </TabsContext.Provider>
  );
}

export function TabsList({
  children,
  className
}: {
  children: ReactNode;
  className?: string;
}) {
  return (
    <div
      className={cn(
        "inline-flex flex-wrap gap-2 rounded-full border border-white/10 bg-[linear-gradient(180deg,rgba(255,255,255,0.08),rgba(255,255,255,0.04))] p-2 shadow-[0_20px_44px_rgba(2,8,17,0.14)] backdrop-blur-xl",
        className
      )}
      role="tablist"
    >
      {children}
    </div>
  );
}

export function TabsTrigger({
  children,
  className,
  value
}: {
  children: ReactNode;
  className?: string;
  value: string;
}) {
  const context = useTabsContext();
  const selected = context.value === value;

  return (
    <button
      aria-controls={`${context.contentBaseId}-${value}`}
      aria-selected={selected}
      className={cn(
        "motion-pill relative inline-flex min-h-11 items-center justify-center overflow-hidden rounded-full px-4 py-2.5 text-sm font-medium transition-[transform,box-shadow,background-color,border-color,color] duration-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#d5a35d]/40",
        selected
          ? "bg-[linear-gradient(135deg,#f5e5cd,#dfbe92)] text-[#1f1810] shadow-[0_18px_38px_rgba(17,12,8,0.18)]"
          : "text-white/74 hover:bg-white/8 hover:text-white",
        className
      )}
      id={`${context.triggerBaseId}-${value}`}
      onClick={() => context.setValue(value)}
      role="tab"
      type="button"
    >
      {children}
    </button>
  );
}

export function TabsContent({
  children,
  className,
  value
}: {
  children: ReactNode;
  className?: string;
  value: string;
}) {
  const context = useTabsContext();
  const selected = context.value === value;

  return (
    <div
      aria-hidden={!selected}
      aria-labelledby={`${context.triggerBaseId}-${value}`}
      className={cn(selected ? "premium-animate-in block" : "hidden", className)}
      id={`${context.contentBaseId}-${value}`}
      role="tabpanel"
      tabIndex={selected ? 0 : -1}
    >
      {children}
    </div>
  );
}
