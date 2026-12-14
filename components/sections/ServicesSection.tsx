// components/sections/ServicesSection.tsx
// Bento Grid 4 kapabilitas utama with refined visual hierarchy, wide-card illustrations, and motion/react interactions.
"use client";

import { useRef, useState } from "react";
import { Monitor, Palette, Video, Cpu } from "lucide-react";
import { cn } from "@/lib/utils";
import {
  AnimatePresence,
  motion,
  useReducedMotion,
  useScroll,
  useTransform,
} from "motion/react";

const ease = [0.22, 1, 0.36, 1] as const;

type ServiceVisual = "browser" | "workflow" | undefined;

const services = [
  {
    icon: Monitor,
    title: "Web Development & Maintenance",
    description:
      "Institutional websites, event registration portals, and Moodle LMS deployments built on Next.js, Laravel, and CodeIgniter — with ongoing performance and security maintenance.",
    tools: ["Next.js", "Laravel", "CodeIgniter", "MySQL"],
    span: "md:col-span-2",
    visual: "browser" as ServiceVisual,
    featured: false,
  },
  {
    icon: Palette,
    title: "Visual & Live-Stream Design",
    description:
      "Event graphics, brand identity, and complete live-streaming overlay packages for Instagram, YouTube, and TikTok broadcasts.",
    tools: ["Photoshop", "Canva"],
    span: "md:col-span-1",
    visual: undefined as ServiceVisual,
    featured: false,
  },
  {
    icon: Video,
    title: "Video Production & Live Broadcast",
    description:
      "End-to-end video work — shooting, editing, CapCut Pro templates — and multi-camera live event operations with OBS Studio.",
    tools: ["CapCut Pro", "OBS Studio"],
    span: "md:col-span-1",
    visual: undefined as ServiceVisual,
    featured: false,
  },
  {
    icon: Cpu,
    title: "AI Prompting & Digital Workflows",
    description:
      "AI-assisted production pipelines, Google Apps Script automations, and digital workflow design that cuts repetitive work at scale.",
    tools: ["AI Prompting", "Apps Script", "Antigravity"],
    span: "md:col-span-2",
    visual: "workflow" as ServiceVisual,
    featured: true,
  },
];

function BrowserWireframeIllustration() {
  return (
    <div
      aria-hidden="true"
      className="rounded-xl border border-zinc-200/80 bg-zinc-50/70 p-3.5 shadow-[inset_0_1px_0_rgba(255,255,255,0.7)] [[data-theme='dark']_&]:border-white/10 [[data-theme='dark']_&]:bg-white/[0.03] [[data-theme='dark']_&]:shadow-none"
    >
      {/* Top browser bar */}
      <div className="flex items-center justify-between border-b border-zinc-200/70 pb-2.5 [[data-theme='dark']_&]:border-white/10">
        <div className="flex items-center gap-1.5">
          <span className="h-2 w-2 rounded-full bg-zinc-300 [[data-theme='dark']_&]:bg-white/20" />
          <span className="h-2 w-2 rounded-full bg-zinc-300 [[data-theme='dark']_&]:bg-white/20" />
          <span className="h-2 w-2 rounded-full bg-zinc-300 [[data-theme='dark']_&]:bg-white/20" />
        </div>
        <span className="inline-flex items-center gap-1.5 rounded-full border border-cyan-200/90 bg-cyan-50 px-2 py-0.5 font-mono text-[10px] font-medium text-cyan-700 [[data-theme='dark']_&]:border-cyan-500/30 [[data-theme='dark']_&]:bg-cyan-500/10 [[data-theme='dark']_&]:text-cyan-300">
          <span className="h-1.5 w-1.5 rounded-full bg-cyan-500" />
          Live / Maintained
        </span>
      </div>

      {/* Minimalist wireframe lines */}
      <div className="mt-3 space-y-2.5">
        <div className="flex items-center gap-2">
          <div className="h-2.5 w-14 rounded-full bg-cyan-500/25" />
          <div className="h-2.5 w-24 rounded-full bg-zinc-200/90 [[data-theme='dark']_&]:bg-white/10" />
        </div>
        <div className="grid grid-cols-3 gap-2 pt-0.5">
          <div className="h-10 rounded-lg border border-zinc-200/80 bg-white/90 p-2 [[data-theme='dark']_&]:border-white/10 [[data-theme='dark']_&]:bg-white/[0.04]">
            <div className="h-1.5 w-8 rounded-full bg-zinc-200 [[data-theme='dark']_&]:bg-white/15" />
            <div className="mt-1.5 h-1.5 w-5 rounded-full bg-cyan-500/35" />
          </div>
          <div className="h-10 rounded-lg border border-zinc-200/80 bg-white/90 p-2 [[data-theme='dark']_&]:border-white/10 [[data-theme='dark']_&]:bg-white/[0.04]">
            <div className="h-1.5 w-7 rounded-full bg-zinc-200 [[data-theme='dark']_&]:bg-white/15" />
            <div className="mt-1.5 h-1.5 w-6 rounded-full bg-zinc-300/80 [[data-theme='dark']_&]:bg-white/15" />
          </div>
          <div className="h-10 rounded-lg border border-zinc-200/80 bg-white/90 p-2 [[data-theme='dark']_&]:border-white/10 [[data-theme='dark']_&]:bg-white/[0.04]">
            <div className="h-1.5 w-9 rounded-full bg-zinc-200 [[data-theme='dark']_&]:bg-white/15" />
            <div className="mt-1.5 h-1.5 w-4 rounded-full bg-zinc-300/80 [[data-theme='dark']_&]:bg-white/15" />
          </div>
        </div>
        <div className="h-2 w-4/5 rounded-full bg-zinc-200/75 [[data-theme='dark']_&]:bg-white/10" />
      </div>
    </div>
  );
}

function WorkflowNodeIllustration() {
  const nodes = ["Prompt", "Automation", "Output"];
  return (
    <div
      aria-hidden="true"
      className="rounded-xl border border-cyan-200/60 bg-white/80 p-4 shadow-[inset_0_1px_0_rgba(255,255,255,0.8)] [[data-theme='dark']_&]:border-cyan-500/20 [[data-theme='dark']_&]:bg-white/[0.03] [[data-theme='dark']_&]:shadow-none"
    >
      <div className="flex items-center justify-between gap-1.5">
        {nodes.map((label, idx) => (
          <div key={label} className="flex items-center gap-1.5 flex-1 last:flex-none">
            <div
              className={cn(
                "rounded-lg border px-2.5 py-2 text-center font-mono text-[11px] font-medium whitespace-nowrap transition-colors duration-200",
                idx === 1
                  ? "border-cyan-300/80 bg-cyan-50 text-cyan-800 [[data-theme='dark']_&]:border-cyan-500/40 [[data-theme='dark']_&]:bg-cyan-500/15 [[data-theme='dark']_&]:text-cyan-200"
                  : "border-zinc-200/90 bg-white text-zinc-700 [[data-theme='dark']_&]:border-white/15 [[data-theme='dark']_&]:bg-white/[0.04] [[data-theme='dark']_&]:text-zinc-200"
              )}
            >
              {label}
            </div>
            {idx < nodes.length - 1 && (
              <div className="flex-1 min-w-3 border-t border-dashed border-cyan-400/70" />
            )}
          </div>
        ))}
      </div>
      <div className="mt-3 flex items-center justify-between font-mono text-[10px] text-zinc-500 [[data-theme='dark']_&]:text-zinc-400">
        <span>Pipeline Ready</span>
        <span className="text-cyan-700 [[data-theme='dark']_&]:text-cyan-300">
          3-Stage Flow
        </span>
      </div>
    </div>
  );
}

export function ServicesSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const [hoveredIndex, setHoveredIndex] = useState<number | null>(null);
  const shouldReduceMotion = useReducedMotion();

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start end", "end start"],
  });
  const contourY = useTransform(
    scrollYProgress,
    [0, 1],
    shouldReduceMotion ? [0, 0] : [-20, 20]
  );

  return (
    <section
      id="services"
      ref={sectionRef}
      className="section-pad mx-auto max-w-6xl px-6 relative overflow-hidden"
    >
      {/* Subtle topographic contour SVG background with vertical parallax */}
      <motion.div
        aria-hidden="true"
        style={{ y: contourY }}
        className="pointer-events-none absolute -inset-y-8 inset-x-0 -z-10 flex items-center justify-center opacity-[0.045] [[data-theme='dark']_&]:opacity-[0.055]"
      >
        <svg
          viewBox="0 0 1200 600"
          fill="none"
          className="h-full w-full min-w-[900px]"
          style={{ color: "var(--color-text)" }}
        >
          <path
            d="M-60 140C120 70 260 220 440 160C620 100 720 30 920 90C1080 138 1170 210 1260 150"
            stroke="currentColor"
            strokeWidth="1.2"
          />
          <path
            d="M-60 220C140 150 280 290 470 230C660 170 760 100 950 165C1100 216 1180 275 1260 225"
            stroke="currentColor"
            strokeWidth="1.2"
          />
          <path
            d="M-60 305C150 245 310 370 500 305C690 240 790 185 980 245C1120 290 1190 345 1260 300"
            stroke="currentColor"
            strokeWidth="1.2"
          />
          <path
            d="M-60 395C160 340 340 450 530 385C720 320 820 270 1005 330C1140 374 1200 420 1260 380"
            stroke="currentColor"
            strokeWidth="1.2"
          />
          <path
            d="M-60 485C170 435 370 525 560 465C750 405 850 355 1030 415C1155 456 1210 495 1260 460"
            stroke="currentColor"
            strokeWidth="1.2"
          />
          <ellipse
            cx="280"
            cy="240"
            rx="145"
            ry="75"
            stroke="currentColor"
            strokeWidth="1"
          />
          <ellipse
            cx="910"
            cy="355"
            rx="165"
            ry="82"
            stroke="currentColor"
            strokeWidth="1"
          />
        </svg>
      </motion.div>

      <motion.div
        className="mb-12"
        initial={shouldReduceMotion ? false : { opacity: 0, y: 16 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.2 }}
        transition={{
          duration: shouldReduceMotion ? 0 : 0.45,
          ease,
        }}
      >
        <span className="font-code text-xs uppercase tracking-widest text-accent">
          Core Expertise
        </span>
        <h2
          className="mt-3 text-3xl md:text-4xl font-bold tracking-tight"
          style={{ color: "var(--color-text)" }}
        >
          Four disciplines, one workflow.
        </h2>
        <p className="mt-3 max-w-xl text-base leading-relaxed text-muted text-balance">
          From code to camera to AI pipeline — work that covers the full production chain.
        </p>
      </motion.div>

      <div
        className="grid grid-cols-1 md:grid-cols-3 gap-4"
        onMouseLeave={() => setHoveredIndex(null)}
      >
        {services.map(
          ({ icon: Icon, title, description, tools, span, visual, featured }, i) => {
            const isHovered = hoveredIndex === i;

            return (
              <motion.div
                key={title}
                onMouseEnter={() => setHoveredIndex(i)}
                className={cn(
                  "group relative rounded-xl border p-6 backdrop-blur-sm shadow-[0_2px_12px_rgba(0,0,0,0.03)] transition-all duration-200 hover:border-cyan-500/40",
                  featured
                    ? "bg-gradient-to-br from-cyan-50/60 via-white to-white border-cyan-200/70 [[data-theme='dark']_&]:from-cyan-950/30 [[data-theme='dark']_&]:via-[var(--color-surface)]/90 [[data-theme='dark']_&]:to-[var(--color-surface)]/90 [[data-theme='dark']_&]:border-cyan-500/25"
                    : "bg-white/85 border-zinc-200/80 [[data-theme='dark']_&]:bg-[var(--color-surface)]/85 [[data-theme='dark']_&]:border-[var(--color-border)]",
                  !shouldReduceMotion && "hover:-translate-y-0.5",
                  span
                )}
                initial={shouldReduceMotion ? false : { opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{
                  duration: shouldReduceMotion ? 0 : 0.45,
                  delay: shouldReduceMotion ? 0 : (i + 1) * 0.08,
                  ease,
                }}
              >
                {/* Aceternity-style sliding hover highlight */}
                <AnimatePresence>
                  {isHovered && (
                    <motion.span
                      layoutId="expertiseHover"
                      aria-hidden="true"
                      className="pointer-events-none absolute inset-0 rounded-[inherit] bg-cyan-50/50 [[data-theme='dark']_&]:bg-cyan-500/[0.07]"
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      exit={{ opacity: 0 }}
                      transition={
                        shouldReduceMotion
                          ? { duration: 0 }
                          : { type: "spring", stiffness: 380, damping: 32 }
                      }
                    />
                  )}
                </AnimatePresence>

                <div
                  className={cn(
                    "relative z-10 h-full",
                    visual
                      ? "grid grid-cols-1 md:grid-cols-[1.15fr_0.85fr] gap-6 items-center"
                      : "flex flex-col gap-5"
                  )}
                >
                  {/* Main text & tools column */}
                  <div className="flex flex-col gap-5 h-full">
                    <div className="w-10 h-10 rounded-xl bg-cyan-50/80 border border-cyan-100 flex items-center justify-center transition-all duration-200 group-hover:bg-cyan-50 group-hover:scale-110 [[data-theme='dark']_&]:bg-cyan-500/10 [[data-theme='dark']_&]:border-cyan-500/20 [[data-theme='dark']_&]:group-hover:bg-cyan-500/20">
                      <Icon
                        size={20}
                        strokeWidth={1.6}
                        aria-hidden="true"
                        style={{ color: "var(--color-accent)" }}
                      />
                    </div>

                    <div className="flex-1">
                      <h3
                        className="text-base font-semibold leading-snug"
                        style={{ color: "var(--color-text)" }}
                      >
                        {title}
                      </h3>
                      <p className="mt-2 text-sm leading-relaxed text-muted">
                        {description}
                      </p>
                    </div>

                    {/* Tool tags */}
                    <ul className="flex flex-wrap gap-1.5" aria-label="Tools">
                      {tools.map((t) => (
                        <li
                          key={t}
                          className="bg-zinc-50 border border-zinc-200/80 text-zinc-700 font-mono text-xs px-2.5 py-0.5 rounded transition-colors duration-200 group-hover:border-cyan-200 group-hover:text-cyan-800 group-hover:bg-cyan-50/40 [[data-theme='dark']_&]:bg-white/[0.04] [[data-theme='dark']_&]:border-white/10 [[data-theme='dark']_&]:text-zinc-300 [[data-theme='dark']_&]:group-hover:border-cyan-500/30 [[data-theme='dark']_&]:group-hover:text-cyan-300 [[data-theme='dark']_&]:group-hover:bg-cyan-500/10"
                        >
                          {t}
                        </li>
                      ))}
                    </ul>
                  </div>

                  {/* Right visual column for wide cards */}
                  {visual === "browser" && <BrowserWireframeIllustration />}
                  {visual === "workflow" && <WorkflowNodeIllustration />}
                </div>
              </motion.div>
            );
          }
        )}
      </div>
    </section>
  );
}
