// components/sections/HeroSection.tsx
// Responsive 2-column Hero (7 cols typography & CTA left, 5 cols FloatingCodeEditor right).
"use client";

import Link from "next/link";
import { motion } from "motion/react";
import { GridPulse } from "@/components/ui/grid-pulse";
import { FloatingCodeEditor } from "@/components/FloatingCodeEditor";
import { profile } from "@/data/profile";

const ease = [0.22, 1, 0.36, 1] as const;

export function HeroSection() {
  return (
    <section
      id="home"
      className="relative overflow-hidden flex flex-col justify-center min-h-[100svh] pt-20 pb-12"
    >
      <GridPulse className="[mask-image:linear-gradient(to_bottom,#000_65%,transparent)]" />

      {/* Smooth bottom gradient fade into About section */}
      <div
        className="pointer-events-none absolute bottom-0 inset-x-0 h-32 z-[5]"
        style={{ background: "linear-gradient(to bottom, transparent, var(--color-bg))" }}
        aria-hidden="true"
      />

      <div className="relative z-10 mx-auto w-full max-w-6xl px-6 py-10 lg:py-16">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-8 items-center">
          {/* Left column — 7 cols: Headline, description, CTA */}
          <div className="lg:col-span-7">
            {/* Headline — 3 crisp lines with masked baseline reveal */}
            <h1
              data-grid-avoid
              className="text-3xl sm:text-4xl lg:text-[2.6rem] xl:text-[3rem] leading-[1.14] tracking-[-0.03em] [text-shadow:0_2px_12px_var(--color-background)]"
              style={{ color: "var(--color-text)" }}
            >
              <span className="block overflow-hidden">
                <motion.span
                  className="block font-medium"
                  initial={{ y: "110%", opacity: 0 }}
                  animate={{ y: "0%", opacity: 1 }}
                  transition={{ duration: 0.7, delay: 0.05, ease }}
                >
                  Building Digital Experiences,
                </motion.span>
              </span>
              <span className="block overflow-hidden">
                <motion.span
                  className="block font-bold"
                  style={{ color: "var(--color-accent)" }}
                  initial={{ y: "110%", opacity: 0 }}
                  animate={{ y: "0%", opacity: 1 }}
                  transition={{ duration: 0.7, delay: 0.14, ease }}
                >
                  Exploring AI &amp; Technology
                </motion.span>
              </span>
              <span className="block overflow-hidden">
                <motion.span
                  className="block font-semibold"
                  initial={{ y: "110%", opacity: 0 }}
                  animate={{ y: "0%", opacity: 1 }}
                  transition={{ duration: 0.7, delay: 0.23, ease }}
                >
                  Creating Things That Matter.
                </motion.span>
              </span>
            </h1>

            {/* Subtle accent rule that draws in */}
            <motion.div
              className="mt-6 h-px w-12 origin-left"
              style={{ background: "var(--color-accent)" }}
              initial={{ scaleX: 0, opacity: 0 }}
              animate={{ scaleX: 1, opacity: 0.75 }}
              transition={{ duration: 0.6, delay: 0.35, ease }}
              aria-hidden="true"
            />

            {/* Sub — concise, non-redundant (profile.ts on the right shows name, role & interests) */}
            <motion.p
              data-grid-avoid
              className="mt-5 text-sm sm:text-base leading-relaxed max-w-md [text-shadow:0_1px_10px_var(--color-background)]"
              style={{ color: "var(--color-muted)" }}
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.38, ease }}
            >
              Based in {profile.location} — turning ideas into fast, reliable digital products.
            </motion.p>

            {/* CTA row */}
            <motion.div
              className="mt-7 flex flex-wrap gap-3"
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.48, ease }}
            >
              <Link
                href="#work"
                className="group inline-flex items-center gap-2 px-6 py-3 rounded-md text-sm font-semibold transition-colors duration-150"
                style={{ background: "var(--color-accent)", color: "var(--color-bg)" }}
                onMouseEnter={(e) => {
                  (e.currentTarget as HTMLAnchorElement).style.background = "var(--color-accent-hover)";
                }}
                onMouseLeave={(e) => {
                  (e.currentTarget as HTMLAnchorElement).style.background = "var(--color-accent)";
                }}
              >
                Explore My Work
                <span
                  aria-hidden="true"
                  className="inline-block transition-transform duration-150 group-hover:translate-x-1"
                >
                  →
                </span>
              </Link>
              <Link
                href="#contact"
                className="inline-flex items-center px-6 py-3 rounded-md text-sm font-medium transition-colors duration-150"
                style={{ border: "1px solid var(--color-border)", color: "var(--color-muted)" }}
                onMouseEnter={(e) => {
                  const el = e.currentTarget as HTMLAnchorElement;
                  el.style.borderColor = "var(--color-accent)";
                  el.style.color = "var(--color-text)";
                }}
                onMouseLeave={(e) => {
                  const el = e.currentTarget as HTMLAnchorElement;
                  el.style.borderColor = "var(--color-border)";
                  el.style.color = "var(--color-muted)";
                }}
              >
                Contact Me
              </Link>
            </motion.div>

            {/* Scroll indicator */}
            <motion.div
              className="mt-14 hidden lg:flex items-center gap-3 select-none"
              aria-hidden="true"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.5, delay: 0.75 }}
            >
              <div
                className="w-5 h-9 rounded-full flex items-start justify-center pt-1.5"
                style={{ border: "1px solid var(--color-border)" }}
              >
                <div
                  className="w-0.5 h-2 rounded-full animate-scroll-dot"
                  style={{ background: "var(--color-accent)" }}
                />
              </div>
              <span
                className="font-mono text-[11px] uppercase tracking-widest"
                style={{ color: "var(--color-muted-2)" }}
              >
                scroll to explore
              </span>
            </motion.div>
          </div>

          {/* Right column — 5 cols: Interactive 3D Floating Code Editor (stacks below CTA on mobile) */}
          <motion.div
            className="lg:col-span-5 flex justify-center lg:justify-end"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.65, delay: 0.3, ease }}
          >
            <FloatingCodeEditor />
          </motion.div>
        </div>
      </div>
    </section>
  );
}
