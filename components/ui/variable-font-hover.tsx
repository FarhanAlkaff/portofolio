"use client";

import * as React from "react";
import { motion, useReducedMotion, type Transition } from "motion/react";
import { cn } from "@/lib/utils";

export interface VariableFontHoverProps {
  label: string;
  fromFontVariationSettings: string;
  toFontVariationSettings: string;
  transition?: Transition;
  staggerDuration?: number;
  staggerFrom?: "first" | "last" | "center" | number;
  className?: string;
  onClick?: () => void;
}

export function VariableFontHover({
  label,
  fromFontVariationSettings,
  toFontVariationSettings,
  transition = { type: "spring", duration: 0.45, bounce: 0 },
  staggerDuration = 0.03,
  staggerFrom = "center",
  className,
  onClick,
}: VariableFontHoverProps) {
  const [hovered, setHovered] = React.useState(false);
  const reduced = useReducedMotion();
  const chars = React.useMemo(() => label.split(""), [label]);

  const getDelay = (index: number) => {
    if (reduced) return 0;
    const len = chars.length;
    if (staggerFrom === "first") return index * staggerDuration;
    if (staggerFrom === "last") return (len - 1 - index) * staggerDuration;
    if (staggerFrom === "center") {
      const center = (len - 1) / 2;
      return Math.abs(index - center) * staggerDuration;
    }
    return Math.abs(index - staggerFrom) * staggerDuration;
  };

  return (
    <span
      className={cn("inline-flex items-center whitespace-pre", className)}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      onClick={onClick}
    >
      <span className="sr-only">{label}</span>
      <span aria-hidden="true" className="inline-flex">
        {chars.map((char, i) => (
          <motion.span
            key={`${i}-${char}`}
            className="inline-block"
            initial={{ fontVariationSettings: fromFontVariationSettings }}
            animate={{
              fontVariationSettings: hovered
                ? toFontVariationSettings
                : fromFontVariationSettings,
            }}
            transition={{
              ...transition,
              delay: getDelay(i),
            }}
          >
            {char === " " ? "\u00A0" : char}
          </motion.span>
        ))}
      </span>
    </span>
  );
}
