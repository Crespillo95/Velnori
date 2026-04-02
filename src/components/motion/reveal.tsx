"use client";

import { motion, useReducedMotion, type MotionProps, type Variants } from "framer-motion";
import { useMemo, type ElementType, type ReactNode } from "react";

import { cn } from "@/lib/utils";

export const premiumEase = [0.22, 1, 0.36, 1] as const;
export const premiumEntranceEase = [0.16, 1, 0.3, 1] as const;
export const premiumViewport = { once: true, margin: "-8% 0px -8% 0px" } as const;
export const premiumHoverTransition = { duration: 0.42, ease: premiumEase } as const;

type RevealPreset = "default" | "text" | "image" | "card" | "cta" | "metric" | "scale" | "hero" | "hero-media";

type RevealProps = MotionProps & {
  children: ReactNode;
  className?: string;
  as?: ElementType;
  delay?: number;
  distance?: number;
  duration?: number;
  preset?: RevealPreset;
};

function getRevealState(preset: RevealPreset, distance: number) {
  switch (preset) {
    case "text":
      return {
        initial: { opacity: 0, y: distance, filter: "blur(10px)" },
        whileInView: { opacity: 1, y: 0, filter: "blur(0px)" }
      };
    case "image":
      return {
        initial: { opacity: 0, y: distance * 0.7, scale: 0.97, filter: "blur(8px)" },
        whileInView: { opacity: 1, y: 0, scale: 1, filter: "blur(0px)" }
      };
    case "card":
      return {
        initial: { opacity: 0, y: distance, scale: 0.985, filter: "blur(8px)" },
        whileInView: { opacity: 1, y: 0, scale: 1, filter: "blur(0px)" }
      };
    case "cta":
      return {
        initial: { opacity: 0, y: distance * 0.65, scale: 0.98 },
        whileInView: { opacity: 1, y: 0, scale: 1 }
      };
    case "metric":
      return {
        initial: { opacity: 0, y: distance * 0.55, scale: 0.96 },
        whileInView: { opacity: 1, y: 0, scale: 1 }
      };
    case "scale":
      return {
        initial: { opacity: 0, scale: 0.94, filter: "blur(8px)" },
        whileInView: { opacity: 1, scale: 1, filter: "blur(0px)" }
      };
    case "hero":
      return {
        initial: { opacity: 0, y: distance * 1.1, scale: 0.985, filter: "blur(14px)" },
        whileInView: { opacity: 1, y: 0, scale: 1, filter: "blur(0px)" }
      };
    case "hero-media":
      return {
        initial: { opacity: 0, y: distance * 0.8, scale: 0.96, rotateX: 4, filter: "blur(12px)" },
        whileInView: { opacity: 1, y: 0, scale: 1, rotateX: 0, filter: "blur(0px)" }
      };
    case "default":
    default:
      return {
        initial: { opacity: 0, y: distance, filter: "blur(10px)" },
        whileInView: { opacity: 1, y: 0, filter: "blur(0px)" }
      };
  }
}

export function Reveal({
  children,
  className,
  as: Component = "div",
  delay = 0,
  distance = 24,
  duration = 0.72,
  preset = "default",
  initial,
  style,
  transition,
  viewport,
  whileInView,
  ...props
}: RevealProps) {
  const MotionComponent = useMemo(() => motion.create(Component), [Component]);
  const reduceMotion = useReducedMotion();
  const state = getRevealState(preset, distance);
  const resolvedInitial = reduceMotion ? false : initial ?? state.initial;
  const resolvedWhileInView = reduceMotion ? undefined : whileInView ?? state.whileInView;
  const resolvedTransition = {
    duration: reduceMotion ? 0.18 : duration,
    ease: preset === "hero" || preset === "hero-media" ? premiumEntranceEase : premiumEase,
    delay,
    ...transition
  };

  return (
    <MotionComponent
      className={cn(className)}
      initial={resolvedInitial}
      style={{ willChange: reduceMotion ? undefined : "transform, opacity, filter", ...style }}
      transition={resolvedTransition}
      viewport={viewport ?? premiumViewport}
      whileInView={resolvedWhileInView}
      {...props}
    >
      {children}
    </MotionComponent>
  );
}

export function RevealText(props: Omit<RevealProps, "preset">) {
  return <Reveal preset="text" {...props} />;
}

export function RevealImage(props: Omit<RevealProps, "preset">) {
  return <Reveal preset="image" {...props} />;
}

export function RevealScale(props: Omit<RevealProps, "preset">) {
  return <Reveal preset="scale" {...props} />;
}

export function RevealHero(props: Omit<RevealProps, "preset">) {
  return <Reveal preset="hero" {...props} />;
}

export function RevealHeroMedia(props: Omit<RevealProps, "preset">) {
  return <Reveal preset="hero-media" {...props} />;
}

export function RevealCta(props: Omit<RevealProps, "preset">) {
  return <Reveal preset="cta" {...props} />;
}

export function RevealMetric(props: Omit<RevealProps, "preset">) {
  return <Reveal preset="metric" {...props} />;
}

export const revealListVariants: Variants = {
  hidden: {},
  show: {
    transition: {
      staggerChildren: 0.08,
      delayChildren: 0.04
    }
  }
};

export const revealItemVariants: Record<RevealPreset, Variants> = {
  default: {
    hidden: { opacity: 0, y: 22, filter: "blur(10px)" },
    show: { opacity: 1, y: 0, filter: "blur(0px)", transition: { duration: 0.7, ease: premiumEase } }
  },
  text: {
    hidden: { opacity: 0, y: 16, filter: "blur(8px)" },
    show: { opacity: 1, y: 0, filter: "blur(0px)", transition: { duration: 0.66, ease: premiumEase } }
  },
  image: {
    hidden: { opacity: 0, y: 18, scale: 0.97, filter: "blur(8px)" },
    show: { opacity: 1, y: 0, scale: 1, filter: "blur(0px)", transition: { duration: 0.72, ease: premiumEase } }
  },
  card: {
    hidden: { opacity: 0, y: 20, scale: 0.985, filter: "blur(8px)" },
    show: { opacity: 1, y: 0, scale: 1, filter: "blur(0px)", transition: { duration: 0.72, ease: premiumEase } }
  },
  cta: {
    hidden: { opacity: 0, y: 14, scale: 0.98 },
    show: { opacity: 1, y: 0, scale: 1, transition: { duration: 0.6, ease: premiumEase } }
  },
  metric: {
    hidden: { opacity: 0, y: 10, scale: 0.96 },
    show: { opacity: 1, y: 0, scale: 1, transition: { duration: 0.52, ease: premiumEase } }
  },
  scale: {
    hidden: { opacity: 0, scale: 0.94, filter: "blur(8px)" },
    show: { opacity: 1, scale: 1, filter: "blur(0px)", transition: { duration: 0.68, ease: premiumEase } }
  },
  hero: {
    hidden: { opacity: 0, y: 28, scale: 0.985, filter: "blur(14px)" },
    show: { opacity: 1, y: 0, scale: 1, filter: "blur(0px)", transition: { duration: 0.86, ease: premiumEntranceEase } }
  },
  "hero-media": {
    hidden: { opacity: 0, y: 22, scale: 0.96, rotateX: 4, filter: "blur(12px)" },
    show: { opacity: 1, y: 0, scale: 1, rotateX: 0, filter: "blur(0px)", transition: { duration: 0.82, ease: premiumEntranceEase } }
  }
};
