"use client";

import { motion, useReducedMotion } from "framer-motion";
import { Children, type ReactNode } from "react";

import { premiumEase, premiumViewport, revealItemVariants } from "@/components/motion/reveal";
import { cn } from "@/lib/utils";

export function RevealStagger({
  children,
  className,
  delay = 0,
  stagger = 0.08
}: {
  children: ReactNode;
  className?: string;
  delay?: number;
  stagger?: number;
}) {
  const reduceMotion = useReducedMotion();

  return (
    <motion.div
      className={cn(className)}
      initial={reduceMotion ? false : "hidden"}
      variants={{
        hidden: {},
        show: {
          transition: reduceMotion
            ? { duration: 0.12 }
            : { delayChildren: delay, staggerChildren: stagger, ease: premiumEase }
        }
      }}
      viewport={premiumViewport}
      whileInView={reduceMotion ? undefined : "show"}
    >
      {children}
    </motion.div>
  );
}

export function RevealStaggerItem({
  children,
  className,
  preset = "card"
}: {
  children: ReactNode;
  className?: string;
  preset?: keyof typeof revealItemVariants;
}) {
  const reduceMotion = useReducedMotion();

  return (
    <motion.div
      className={cn(className)}
      variants={reduceMotion ? { hidden: { opacity: 0 }, show: { opacity: 1 } } : revealItemVariants[preset]}
    >
      {children}
    </motion.div>
  );
}

export function AnimatedGrid({
  children,
  className,
  itemClassName,
  delay = 0,
  stagger = 0.08,
  preset = "card"
}: {
  children: ReactNode;
  className?: string;
  itemClassName?: string;
  delay?: number;
  stagger?: number;
  preset?: keyof typeof revealItemVariants;
}) {
  return (
    <RevealStagger className={className} delay={delay} stagger={stagger}>
      {Children.map(children, (child, index) => (
        <RevealStaggerItem className={itemClassName} key={index} preset={preset}>
          {child}
        </RevealStaggerItem>
      ))}
    </RevealStagger>
  );
}

export const Stagger = RevealStagger;
export const StaggerItem = RevealStaggerItem;
