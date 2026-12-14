// components/ui/TracingBeam.tsx
// Vertical progress beam that traces scroll position.
// No glassmorphism, no colored shadows — kill-ai-slop rules 06, 19, 20.
"use client";

import { useEffect, useRef, useState } from "react";
import { cn } from "@/lib/utils";

interface TracingBeamProps {
  children: React.ReactNode;
  className?: string;
}

export function TracingBeam({ children, className }: TracingBeamProps) {
  const ref = useRef<HTMLDivElement>(null);
  const beamRef = useRef<HTMLDivElement>(null);
  const [dotY, setDotY] = useState(0);
  const [beamH, setBeamH] = useState(0);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const update = () => {
      const rect = el.getBoundingClientRect();
      const viewH = window.innerHeight;
      const progress = Math.max(0, Math.min(1, (viewH * 0.6 - rect.top) / rect.height));
      const h = rect.height * progress;
      setBeamH(h);
      setDotY(h);
    };

    window.addEventListener("scroll", update, { passive: true });
    window.addEventListener("resize", update, { passive: true });
    update();
    return () => {
      window.removeEventListener("scroll", update);
      window.removeEventListener("resize", update);
    };
  }, []);

  return (
    <div ref={ref} className={cn("relative", className)}>
      {/* Vertical track */}
      <div
        className="absolute left-6 top-0 bottom-0 w-px hidden md:block"
        style={{ background: "var(--color-border)" }}
        aria-hidden="true"
      />
      {/* Active beam */}
      <div
        ref={beamRef}
        className="absolute left-6 top-0 w-px hidden md:block transition-none"
        style={{
          height: beamH,
          background: "linear-gradient(to bottom, transparent, var(--color-accent), transparent)",
          opacity: 0.6,
        }}
        aria-hidden="true"
      />
      {/* Dot */}
      <div
        className="absolute left-6 -translate-x-1/2 w-2.5 h-2.5 rounded-full border border-current hidden md:block"
        style={{
          top: dotY,
          color: "var(--color-accent)",
          background: "var(--color-bg)",
          boxShadow: "none",  // no glow — rule 06
          transition: "top 0.1s linear",
        }}
        aria-hidden="true"
      />
      {/* Content */}
      <div className="md:pl-16">{children}</div>
    </div>
  );
}
