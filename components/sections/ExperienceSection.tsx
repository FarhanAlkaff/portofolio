// components/sections/ExperienceSection.tsx
// Sticky scroll-driven + interactive Split-View Domain Tabs for Experience highlights.
"use client";

import { useRef, useState } from "react";
import { Monitor, Palette, Video, Cpu, ChevronRight, ArrowLeft, ArrowRight } from "lucide-react";
import {
  AnimatePresence,
  motion,
  useMotionValueEvent,
  useReducedMotion,
  useScroll,
} from "motion/react";
import { experiences } from "@/data/experience";
import { cn } from "@/lib/utils";

const ease = [0.22, 1, 0.36, 1] as const;

const DOMAIN_ICONS: Record<string, typeof Monitor> = {
  web: Monitor,
  design: Palette,
  video: Video,
  ai: Cpu,
};

export function ExperienceSection() {
  const trackRef = useRef<HTMLDivElement>(null);
  const [activeIndex, setActiveIndex] = useState(0);
  const shouldReduceMotion = useReducedMotion();
  const activeExp = experiences[activeIndex];
  const ActiveIcon = DOMAIN_ICONS[activeExp.id] ?? Monitor;

  const { scrollYProgress } = useScroll({
    target: trackRef,
    offset: ["start start", "end end"],
  });

  useMotionValueEvent(scrollYProgress, "change", (latest) => {
    const track = trackRef.current;
    if (!track || track.offsetHeight <= window.innerHeight + 100) return;

    const nextIdx = Math.min(
      experiences.length - 1,
      Math.max(0, Math.floor(latest * experiences.length))
    );
    if (nextIdx !== activeIndex) {
      setActiveIndex(nextIdx);
    }
  });

  const selectTab = (idx: number) => {
    setActiveIndex(idx);
    const track = trackRef.current;
    if (!track) return;

    const scrollableDistance = track.offsetHeight - window.innerHeight;
    if (scrollableDistance > 100) {
      const trackTop = track.getBoundingClientRect().top + window.scrollY;
      const targetProgress = (idx + 0.35) / experiences.length;
      window.scrollTo({
        top: trackTop + scrollableDistance * targetProgress,
        behavior: shouldReduceMotion ? "auto" : "smooth",
      });
    }
  };

  const handleKeyDown = (e: React.KeyboardEvent, idx: number) => {
    if (e.key === "ArrowDown" || e.key === "ArrowRight") {
      e.preventDefault();
      selectTab((idx + 1) % experiences.length);
    } else if (e.key === "ArrowUp" || e.key === "ArrowLeft") {
      e.preventDefault();
      selectTab((idx - 1 + experiences.length) % experiences.length);
    }
  };

  return (
    <section id="experience" className="section-pad mx-auto max-w-6xl px-6">
      {/* Scroll track on desktop (lg:min-h-[220vh]) so scrolling cycles through the 4 tabs */}
      <div ref={trackRef} className="relative lg:min-h-[220vh]">
        <div className="lg:sticky lg:top-20">
          {/* Header + compact step controls aligned horizontally */}
          <motion.div
            className="mb-7 flex flex-col sm:flex-row sm:items-end justify-between gap-4"
            initial={shouldReduceMotion ? false : { opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: shouldReduceMotion ? 0 : 0.45, ease }}
          >
            <div>
              <span className="font-code text-xs uppercase tracking-widest text-accent">
                Experience
              </span>
              <h2
                className="mt-2 text-3xl md:text-4xl font-bold tracking-tight"
                style={{ color: "var(--color-text)" }}
              >
                What I&apos;ve built and operated.
              </h2>
              <p className="mt-2 max-w-2xl text-sm sm:text-base leading-relaxed text-muted">
                Technical and creative contributions — scroll or select a discipline.
              </p>
            </div>

            <div className="flex items-center gap-2 font-mono text-xs shrink-0">
              <span className="mr-1 text-muted">
                0{activeIndex + 1} / 0{experiences.length}
              </span>
              <button
                type="button"
                aria-label="Previous experience"
                onClick={() =>
                  selectTab(
                    (activeIndex - 1 + experiences.length) % experiences.length
                  )
                }
                className="inline-flex h-8 w-8 items-center justify-center rounded-lg border transition-colors hover:border-[var(--color-accent)] hover:text-[var(--color-text)]"
                style={{
                  borderColor: "var(--color-border)",
                  color: "var(--color-muted)",
                }}
              >
                <ArrowLeft size={14} aria-hidden="true" />
              </button>
              <button
                type="button"
                aria-label="Next experience"
                onClick={() => selectTab((activeIndex + 1) % experiences.length)}
                className="inline-flex h-8 w-8 items-center justify-center rounded-lg border transition-colors hover:border-[var(--color-accent)] hover:text-[var(--color-text)]"
                style={{
                  borderColor: "var(--color-border)",
                  color: "var(--color-muted)",
                }}
              >
                <ArrowRight size={14} aria-hidden="true" />
              </button>
            </div>
          </motion.div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 lg:gap-6 items-stretch">
            {/* Left column: Interactive Domain Tabs */}
            <div
              role="tablist"
              aria-label="Experience domains"
              className="lg:col-span-5 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-1 gap-2.5 content-between"
            >
              {experiences.map((exp, idx) => {
                const isActive = idx === activeIndex;
                const Icon = DOMAIN_ICONS[exp.id] ?? Monitor;

                return (
                  <button
                    key={exp.id}
                    type="button"
                    role="tab"
                    id={`exp-tab-${exp.id}`}
                    aria-selected={isActive}
                    aria-controls={`exp-panel-${exp.id}`}
                    onClick={() => selectTab(idx)}
                    onKeyDown={(e) => handleKeyDown(e, idx)}
                    className={cn(
                      "group relative w-full text-left rounded-xl border px-4 py-3.5 transition-colors duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--color-accent)]",
                      isActive
                        ? "border-cyan-500/40"
                        : "border-zinc-200/80 bg-white/75 hover:border-cyan-500/30 [[data-theme='dark']_&]:border-[var(--color-border)] [[data-theme='dark']_&]:bg-[var(--color-surface)]/55"
                    )}
                  >
                    {isActive && (
                      <motion.span
                        layoutId="experienceActiveTab"
                        aria-hidden="true"
                        className="pointer-events-none absolute inset-0 rounded-[inherit] bg-cyan-50/75 [[data-theme='dark']_&]:bg-cyan-500/[0.08]"
                        transition={
                          shouldReduceMotion
                            ? { duration: 0 }
                            : { type: "spring", stiffness: 380, damping: 32 }
                        }
                      />
                    )}

                    <div className="relative z-10 flex items-center gap-3.5">
                      <div
                        className={cn(
                          "flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border transition-colors duration-200",
                          isActive
                            ? "border-cyan-200 bg-cyan-50 text-cyan-700 [[data-theme='dark']_&]:border-cyan-500/35 [[data-theme='dark']_&]:bg-cyan-500/15 [[data-theme='dark']_&]:text-cyan-300"
                            : "border-zinc-200/80 bg-zinc-50 text-zinc-500 group-hover:text-[var(--color-accent)] [[data-theme='dark']_&]:border-white/10 [[data-theme='dark']_&]:bg-white/[0.04] [[data-theme='dark']_&]:text-zinc-400"
                        )}
                      >
                        <Icon size={18} strokeWidth={1.6} aria-hidden="true" />
                      </div>

                      <div className="min-w-0 flex-1">
                        <span
                          className="block font-code text-[10px] uppercase tracking-widest truncate"
                          style={{
                            color: isActive ? "var(--color-accent)" : "var(--color-muted)",
                          }}
                        >
                          {exp.domain}
                        </span>
                        <span
                          className="mt-0.5 block text-sm font-semibold truncate"
                          style={{ color: "var(--color-text)" }}
                        >
                          {exp.title}
                        </span>
                      </div>

                      <ChevronRight
                        size={16}
                        aria-hidden="true"
                        className={cn(
                          "shrink-0 transition-transform duration-200",
                          isActive
                            ? "translate-x-0.5 text-[var(--color-accent)] opacity-100"
                            : "opacity-30 group-hover:translate-x-0.5 group-hover:opacity-70"
                        )}
                      />
                    </div>
                  </button>
                );
              })}

              {/* Scroll progress bar */}
              <div
                aria-hidden="true"
                className="hidden lg:block px-1 pt-0.5"
              >
                <div className="relative h-0.5 w-full overflow-hidden rounded-full bg-zinc-200/70 [[data-theme='dark']_&]:bg-white/10">
                  <motion.div
                    className="h-full origin-left rounded-full"
                    style={{
                      background: "var(--color-accent)",
                      scaleX: (activeIndex + 1) / experiences.length,
                    }}
                    transition={
                      shouldReduceMotion
                        ? { duration: 0 }
                        : { type: "spring", stiffness: 260, damping: 28 }
                    }
                  />
                </div>
              </div>
            </div>

            {/* Right column: Animated Detail Panel */}
            <div className="lg:col-span-7 flex">
              <AnimatePresence mode="wait">
                <motion.article
                  key={activeExp.id}
                  role="tabpanel"
                  id={`exp-panel-${activeExp.id}`}
                  aria-labelledby={`exp-tab-${activeExp.id}`}
                  initial={shouldReduceMotion ? false : { opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={shouldReduceMotion ? undefined : { opacity: 0, y: -8 }}
                  transition={{ duration: shouldReduceMotion ? 0 : 0.25, ease }}
                  className="flex w-full flex-col justify-between rounded-xl border border-zinc-200/80 bg-white/85 p-6 backdrop-blur-sm shadow-[0_2px_14px_rgba(0,0,0,0.03)] [[data-theme='dark']_&]:border-[var(--color-border)] [[data-theme='dark']_&]:bg-[var(--color-surface)]/85"
                >
                  <div>
                    <div className="flex items-start justify-between gap-4">
                      <div>
                        <span className="font-code text-[11px] uppercase tracking-widest text-accent">
                          {activeExp.domain}
                        </span>
                        <h3
                          className="mt-1.5 text-xl sm:text-2xl font-bold tracking-tight"
                          style={{ color: "var(--color-text)" }}
                        >
                          {activeExp.title}
                        </h3>
                      </div>

                      <div className="hidden sm:flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-cyan-100 bg-cyan-50/80 [[data-theme='dark']_&]:border-cyan-500/25 [[data-theme='dark']_&]:bg-cyan-500/10">
                        <ActiveIcon
                          size={19}
                          strokeWidth={1.6}
                          aria-hidden="true"
                          style={{ color: "var(--color-accent)" }}
                        />
                      </div>
                    </div>

                    <p className="mt-3 text-sm leading-relaxed text-muted">
                      {activeExp.description}
                    </p>

                    {/* Highlights */}
                    <div
                      className="mt-4 pt-4"
                      style={{ borderTop: "1px solid var(--color-border)" }}
                    >
                      <span
                        className="font-code text-[10px] uppercase tracking-widest"
                        style={{ color: "var(--color-muted)" }}
                      >
                        Key Highlights
                      </span>
                      <ul className="mt-2.5 flex flex-col gap-2">
                        {activeExp.highlights.map((h) => (
                          <li
                            key={h}
                            className="flex items-start gap-2.5 text-sm leading-snug"
                            style={{ color: "var(--color-text)" }}
                          >
                            <span
                              className="mt-1.5 h-1.5 w-1.5 rounded-full shrink-0"
                              style={{ background: "var(--color-accent)" }}
                              aria-hidden="true"
                            />
                            <span className="text-muted">{h}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>

                  {/* Tools */}
                  <ul
                    className="mt-5 pt-4 flex flex-wrap gap-1.5 border-t border-zinc-200/70 [[data-theme='dark']_&]:border-[var(--color-border)]"
                    aria-label="Tools used"
                  >
                    {activeExp.tools.map((t) => (
                      <li
                        key={t}
                        className="bg-zinc-50 border border-zinc-200/80 text-zinc-700 font-mono text-xs px-2.5 py-0.5 rounded [[data-theme='dark']_&]:bg-white/[0.04] [[data-theme='dark']_&]:border-white/10 [[data-theme='dark']_&]:text-zinc-300"
                      >
                        {t}
                      </li>
                    ))}
                  </ul>
                </motion.article>
              </AnimatePresence>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
