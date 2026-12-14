// components/sections/AboutSection.tsx
// Professional About section featuring the interactive 3D LanyardBadge ID card.
// Follows PRD scope (strictly web, design, multimedia & AI — no committee fluff) and kill-ai-slop.
"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import { motion, AnimatePresence } from "motion/react";
import LanyardBadge from "@/components/ui/lanyard-badge";
import { MotionSection } from "@/components/ui/MotionSection";
import { profile } from "@/data/profile";

const ease = [0.22, 1, 0.36, 1] as const;

export function AboutSection() {
  const [isLight, setIsLight] = useState(false);
  const [hasDragged, setHasDragged] = useState(false);
  const [hasFlipped, setHasFlipped] = useState(false);

  useEffect(() => {
    const check = () =>
      setIsLight(
        document.documentElement.getAttribute("data-theme") === "light" ||
          document.documentElement.classList.contains("light")
      );
    check();
    const obs = new MutationObserver(check);
    obs.observe(document.documentElement, {
      attributes: true,
      attributeFilter: ["data-theme", "class"],
    });
    return () => obs.disconnect();
  }, []);

  const strapColor = isLight ? "#e4e4e7" : "#141417";
  const inkColor = isLight ? "#0891b2" : "#22d3ee";
  const cardColor = isLight ? "#ffffff" : "#18181b";

  const cardFront = (
    <div
      className="relative h-full w-full flex flex-col justify-between p-5 pt-8 select-none rounded-[inherit]"
      style={{
        background: "var(--color-surface)",
        border: "1px solid var(--color-border)",
        color: "var(--color-text)",
      }}
    >
      <div
        className="flex items-center justify-between font-mono text-[10px] uppercase tracking-widest"
        style={{ color: "var(--color-muted)" }}
      >
        <span style={{ color: "var(--color-accent)" }}>ID · AF-28</span>
        <span>Palembang, ID</span>
      </div>

      <div
        className="relative w-full aspect-square rounded-md overflow-hidden my-3"
        style={{
          background: "var(--color-surface-2)",
          border: "1px solid var(--color-border)",
        }}
      >
        <Image
          src={profile.avatar}
          alt={profile.name}
          fill
          className="object-cover object-top pointer-events-none select-none"
          sizes="220px"
        />
      </div>

      <div>
        <div
          className="text-lg font-bold tracking-tight leading-tight"
          style={{ color: "var(--color-text)" }}
        >
          {profile.name}
        </div>
        <div
          className="mt-1 font-mono text-[10px] uppercase tracking-wider leading-snug"
          style={{ color: "var(--color-muted)" }}
        >
          Web · Design · Video · AI
        </div>
      </div>
    </div>
  );

  const cardBack = (
    <div
      className="relative h-full w-full flex flex-col justify-between p-5 pt-8 select-none rounded-[inherit] overflow-hidden"
      style={{
        background: isLight ? "#f4f4f5" : "#111114",
        border: "1px solid var(--color-border)",
        color: "var(--color-text)",
      }}
    >
      {/* Subtle AF28 logo watermark */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 flex items-center justify-center translate-y-9"
      >
        <div className="relative h-40 w-40">
          <Image
            src="/images/logo-af28.jpg"
            alt=""
            fill
            sizes="176px"
            className={
              isLight
                ? "object-contain opacity-[0.07] mix-blend-multiply"
                : "object-contain opacity-[0.08] invert mix-blend-screen"
            }
          />
        </div>
      </div>

      <div className="relative z-10">
        <span
          className="font-mono text-[10px] uppercase tracking-widest"
          style={{ color: "var(--color-accent)" }}
        >
          Core Stack
        </span>
        <ul
          className="mt-3 flex flex-col gap-2 text-xs"
          style={{ color: "var(--color-muted)" }}
        >
          <li>Next.js · Laravel · CodeIgniter</li>
          <li>Photoshop · Canva</li>
          <li>CapCut Pro · OBS Studio</li>
          <li>AI Prompting &amp; Apps Script</li>
        </ul>
      </div>

      <div
        className="relative z-10 pt-3"
        style={{ borderTop: "1px solid var(--color-border)" }}
      >
        <div className="flex items-center gap-2">
          <span
            className="w-1.5 h-1.5 rounded-full"
            style={{ background: "var(--color-accent)" }}
          />
          <span
            className="font-mono text-[10px] uppercase tracking-widest"
            style={{ color: "var(--color-muted)" }}
          >
            Open for remote work
          </span>
        </div>
        <p
          className="mt-2 font-mono text-[10px] truncate"
          style={{ color: "var(--color-muted-2)" }}
        >
          {profile.contact.email}
        </p>
      </div>
    </div>
  );

  return (
    <section id="about" className="section-pad mx-auto max-w-6xl px-6 relative">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-8 items-center">
        {/* Information column — Right on desktop, first on mobile */}
        <MotionSection className="order-1 lg:order-2 lg:col-span-7 flex flex-col gap-6">
          <div>
            <span className="font-code text-xs uppercase tracking-widest text-accent">
              About
            </span>
            <h2
              className="mt-3 text-3xl md:text-4xl font-bold tracking-tight"
              style={{ color: "var(--color-text)" }}
            >
              Cross-disciplinary builder, from code to broadcast.
            </h2>
          </div>

          <div
            className="flex flex-col gap-4 text-base leading-relaxed max-w-xl"
            style={{ color: "var(--color-muted)" }}
          >
            <p>
              I&apos;m <strong className="font-semibold" style={{ color: "var(--color-text)" }}>{profile.name}</strong>,
              a web developer, visual designer, video editor, and AI workflow practitioner based in{" "}
              {profile.location}.
            </p>
            <p>
              My work bridges engineering and creative production—building and maintaining
              institutional websites, event registration portals, and Moodle LMS platforms, while
              producing live-stream visual systems, multi-camera OBS broadcasts, and AI-assisted
              automation pipelines.
            </p>
          </div>

          {/* Factual details grid — solid surface, clean hairlines */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-2 max-w-xl">
            <div className="rounded-lg border-subtle bg-surface p-4">
              <span className="font-code text-[11px] uppercase tracking-widest text-accent">
                Based in
              </span>
              <p className="mt-1 text-sm font-medium" style={{ color: "var(--color-text)" }}>
                {profile.location}
              </p>
            </div>
            <div className="rounded-lg border-subtle bg-surface p-4">
              <span className="font-code text-[11px] uppercase tracking-widest text-accent">
                Availability
              </span>
              <p className="mt-1 text-sm font-medium" style={{ color: "var(--color-text)" }}>
                Remote projects &amp; collaborations
              </p>
            </div>
          </div>
        </MotionSection>

        {/* Interactive LanyardBadge ID Card — Left on desktop, second on mobile */}
        <div className="order-2 lg:order-1 lg:col-span-5 relative z-20 flex flex-col items-center">
          <div
            className="relative -mx-6 w-[calc(100%+3rem)] lg:mx-0 lg:w-full flex justify-center"
            style={{ borderTop: "1px solid var(--color-border)" }}
          >
            {/* Mounting bar so the lanyard visibly hangs from the rail */}
            <div
              aria-hidden="true"
              className="absolute -top-px left-1/2 -translate-x-1/2 w-32 h-1.5 rounded-b-full z-10"
              style={{
                background: "var(--color-surface-2)",
                borderLeft: "1px solid var(--color-border)",
                borderRight: "1px solid var(--color-border)",
                borderBottom: "1px solid var(--color-border)",
              }}
            />
            <LanyardBadge
              front={cardFront}
              back={cardBack}
              strapText="ahmad farhan"
              strapLabel="WEB · DESIGN · VIDEO · AI"
              strapColor={strapColor}
              inkColor={inkColor}
              cardColor={cardColor}
              cardWidth={215}
              height="490px"
              anchorY={0.14}
              allowOverflow={true}
              flipButton={false}
              onDragInteraction={() => setHasDragged(true)}
              onFlipInteraction={() => setHasFlipped(true)}
            />
          </div>

          <AnimatePresence>
            {!(hasDragged && hasFlipped) && (
              <motion.p
                initial={{ opacity: 1 }}
                exit={{ opacity: 0, y: -4 }}
                transition={{ duration: 0.35, ease }}
                className="mt-1 font-mono text-[11px] uppercase tracking-widest"
                style={{ color: "var(--color-muted-2)" }}
              >
                Drag to swing · Tap to flip
              </motion.p>
            )}
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
}
