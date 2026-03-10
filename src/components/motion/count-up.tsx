"use client";

import { animate, useMotionValue, useMotionValueEvent } from "framer-motion";
import { useEffect, useState } from "react";

export function CountUp({
  value,
  suffix = ""
}: {
  value: number;
  suffix?: string;
}) {
  const motionValue = useMotionValue(0);
  const [display, setDisplay] = useState("0");

  useMotionValueEvent(motionValue, "change", (latest) => {
    setDisplay(Math.round(latest).toString());
  });

  useEffect(() => {
    const controls = animate(motionValue, value, {
      duration: 1.4,
      ease: [0.22, 1, 0.36, 1]
    });

    return () => controls.stop();
  }, [motionValue, value]);

  return <span>{display}{suffix}</span>;
}
