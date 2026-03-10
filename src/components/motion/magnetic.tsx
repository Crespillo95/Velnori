"use client";

import { motion, useMotionValue, useSpring, useTransform } from "framer-motion";
import type { ReactNode } from "react";

export function Magnetic({
  children,
  className
}: {
  children: ReactNode;
  className?: string;
}) {
  const x = useMotionValue(0);
  const y = useMotionValue(0);

  const springX = useSpring(x, { stiffness: 180, damping: 18, mass: 0.45 });
  const springY = useSpring(y, { stiffness: 180, damping: 18, mass: 0.45 });
  const rotateX = useTransform(springY, [-24, 24], [6, -6]);
  const rotateY = useTransform(springX, [-24, 24], [-6, 6]);

  return (
    <motion.div
      className={className}
      onMouseLeave={() => {
        x.set(0);
        y.set(0);
      }}
      onMouseMove={(event) => {
        const rect = event.currentTarget.getBoundingClientRect();
        const dx = event.clientX - rect.left - rect.width / 2;
        const dy = event.clientY - rect.top - rect.height / 2;
        x.set(dx * 0.1);
        y.set(dy * 0.1);
      }}
      style={{ x: springX, y: springY, rotateX, rotateY, transformStyle: "preserve-3d" }}
    >
      {children}
    </motion.div>
  );
}
