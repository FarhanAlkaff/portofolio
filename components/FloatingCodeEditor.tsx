"use client";

import { useEffect, useRef, useState } from "react";
import { Check, Copy } from "lucide-react";

const CODE_STRING = `const developer = {
  name: "Ahmad Farhan",
  role: "IT & Digital Enthusiast",
  interests: [
    "Web Development",
    "Artificial Intelligence",
    "Creative Technology"
  ],
  status: "Building & Exploring"
};`;

type CodeToken = {
  text: string;
  className: string;
};

const CODE_LINES: CodeToken[][] = [
  [
    { text: "const", className: "text-[#22C7E8]" },
    { text: " ", className: "" },
    { text: "developer", className: "text-slate-100" },
    { text: " = {", className: "text-slate-400" },
  ],
  [
    { text: "  ", className: "" },
    { text: "name", className: "text-slate-300" },
    { text: ": ", className: "text-slate-400" },
    { text: '"Ahmad Farhan"', className: "text-[#7BE3F6]" },
    { text: ",", className: "text-slate-400" },
  ],
  [
    { text: "  ", className: "" },
    { text: "role", className: "text-slate-300" },
    { text: ": ", className: "text-slate-400" },
    { text: '"IT & Digital Enthusiast"', className: "text-[#7BE3F6]" },
    { text: ",", className: "text-slate-400" },
  ],
  [
    { text: "  ", className: "" },
    { text: "interests", className: "text-slate-300" },
    { text: ": [", className: "text-slate-400" },
  ],
  [
    { text: "    ", className: "" },
    { text: '"Web Development"', className: "text-[#7BE3F6]" },
    { text: ",", className: "text-slate-400" },
  ],
  [
    { text: "    ", className: "" },
    { text: '"Artificial Intelligence"', className: "text-[#7BE3F6]" },
    { text: ",", className: "text-slate-400" },
  ],
  [
    { text: "    ", className: "" },
    { text: '"Creative Technology"', className: "text-[#7BE3F6]" },
  ],
  [
    { text: "  ", className: "" },
    { text: "],", className: "text-slate-400" },
  ],
  [
    { text: "  ", className: "" },
    { text: "status", className: "text-slate-300" },
    { text: ": ", className: "text-slate-400" },
    { text: '"Building & Exploring"', className: "text-[#7BE3F6]" },
  ],
  [{ text: "};", className: "text-slate-400" }],
];

const TOTAL_CHARS = CODE_LINES.reduce(
  (sum, line) => sum + line.reduce((lineSum, tok) => lineSum + tok.text.length, 0),
  0
);

export function FloatingCodeEditor() {
  const wrapperRef = useRef<HTMLDivElement>(null);
  const cardRef = useRef<HTMLDivElement>(null);
  const codeLayerRef = useRef<HTMLDivElement>(null);
  const sheenRef = useRef<HTMLDivElement>(null);
  const [copied, setCopied] = useState(false);
  const [typedChars, setTypedChars] = useState(0);
  const [hasEntered, setHasEntered] = useState(false);

  useEffect(() => {
    const wrapper = wrapperRef.current;
    if (!wrapper) return;

    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduced) {
      setTypedChars(TOTAL_CHARS);
      setHasEntered(true);
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries.some((entry) => entry.isIntersecting)) {
          setHasEntered(true);
          observer.disconnect();
        }
      },
      { threshold: 0.2 }
    );

    observer.observe(wrapper);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (!hasEntered || typedChars >= TOTAL_CHARS) return;

    const flatText = CODE_LINES.map((line) => line.map((t) => t.text).join("")).join("");
    const nextChar = flatText[typedChars];
    const delay = nextChar === " " ? 8 : 22;

    const timer = window.setTimeout(() => {
      setTypedChars((prev) => Math.min(prev + 1, TOTAL_CHARS));
    }, delay);

    return () => window.clearTimeout(timer);
  }, [hasEntered, typedChars]);

  useEffect(() => {
    const wrapper = wrapperRef.current;
    const card = cardRef.current;
    const codeLayer = codeLayerRef.current;
    const sheen = sheenRef.current;
    if (!wrapper || !card || !codeLayer || !sheen) return;

    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduced) return;

    let targetRx = 0;
    let targetRy = 0;
    let currentRx = 0;
    let currentRy = 0;
    let targetSheenX = 50;
    let targetSheenY = 30;
    let currentSheenX = 50;
    let currentSheenY = 30;
    let targetSheenAlpha = 0.08;
    let currentSheenAlpha = 0.08;
    let raf = 0;
    const start = performance.now();

    const onPointerMove = (e: PointerEvent) => {
      const rect = wrapper.getBoundingClientRect();
      const nx = (e.clientX - rect.left) / rect.width - 0.5;
      const ny = (e.clientY - rect.top) / rect.height - 0.5;
      targetRy = nx * 10;
      targetRx = -ny * 10;
      targetSheenX = ((e.clientX - rect.left) / rect.width) * 100;
      targetSheenY = ((e.clientY - rect.top) / rect.height) * 100;
      targetSheenAlpha = 0.16;
    };

    const onPointerLeave = () => {
      targetRx = 0;
      targetRy = 0;
      targetSheenX = 50;
      targetSheenY = 30;
      targetSheenAlpha = 0.08;
    };

    const tick = (now: number) => {
      const t = (now - start) / 1000;
      // Smooth damped lerp
      const lerp = 0.08;
      currentRx += (targetRx - currentRx) * lerp;
      currentRy += (targetRy - currentRy) * lerp;
      currentSheenX += (targetSheenX - currentSheenX) * lerp;
      currentSheenY += (targetSheenY - currentSheenY) * lerp;
      currentSheenAlpha += (targetSheenAlpha - currentSheenAlpha) * lerp;

      // Gentle continuous vertical float
      const floatY = Math.sin(t * 1.4) * 6;

      card.style.transform = `perspective(1000px) translate3d(0, ${floatY.toFixed(2)}px, 0) rotateX(${currentRx.toFixed(2)}deg) rotateY(${currentRy.toFixed(2)}deg)`;
      codeLayer.style.transform = `translate3d(${(currentRy * 0.45).toFixed(2)}px, ${(-currentRx * 0.45).toFixed(2)}px, 0)`;
      sheen.style.background = `radial-gradient(320px circle at ${currentSheenX.toFixed(1)}% ${currentSheenY.toFixed(1)}%, rgba(34, 199, 232, ${currentSheenAlpha.toFixed(3)}), transparent 70%)`;

      raf = requestAnimationFrame(tick);
    };

    wrapper.addEventListener("pointermove", onPointerMove, { passive: true });
    wrapper.addEventListener("pointerleave", onPointerLeave);
    raf = requestAnimationFrame(tick);

    return () => {
      cancelAnimationFrame(raf);
      wrapper.removeEventListener("pointermove", onPointerMove);
      wrapper.removeEventListener("pointerleave", onPointerLeave);
    };
  }, []);

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(CODE_STRING);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 1800);
    } catch {
      // Ignore clipboard errors in restricted contexts
    }
  };

  return (
    <div
      ref={wrapperRef}
      className="relative mx-auto w-full max-w-[440px] bg-transparent py-4"
    >
      {/* Soft ambient cyan glow behind the card */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -inset-4 rounded-3xl opacity-25 blur-3xl"
        style={{
          background:
            "radial-gradient(circle at 50% 45%, rgba(34, 199, 232, 0.42), transparent 68%)",
        }}
      />

      {/* Floating 3D glassmorphism card */}
      <div
        ref={cardRef}
        className="relative rounded-2xl border border-white/12 bg-[#0A0E17]/90 backdrop-blur-xl shadow-2xl overflow-hidden"
        style={{ willChange: "transform" }}
      >
        {/* Top specular cyan highlight line */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 top-0 h-px"
          style={{
            background:
              "linear-gradient(90deg, transparent 10%, rgba(34, 199, 232, 0.75) 50%, transparent 90%)",
          }}
        />

        {/* Dynamic cursor-following specular sheen */}
        <div
          ref={sheenRef}
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 z-10"
        />

        {/* Editor Top Header */}
        <div className="relative z-20 flex items-center justify-between border-b border-white/10 px-4 py-2.5">
          {/* 3 minimal window dots */}
          <div className="flex items-center gap-1.5" aria-hidden="true">
            <span className="h-2.5 w-2.5 rounded-full bg-white/15" />
            <span className="h-2.5 w-2.5 rounded-full bg-white/15" />
            <span className="h-2.5 w-2.5 rounded-full bg-white/15" />
          </div>

          {/* Active file tab */}
          <div className="flex items-center gap-2 rounded-md border border-white/10 bg-white/[0.04] px-2.5 py-1">
            <span
              className="h-1.5 w-1.5 rounded-full bg-[#22C7E8]"
              style={{ boxShadow: "0 0 8px #22C7E8" }}
              aria-hidden="true"
            />
            <span className="font-mono text-[11px] text-slate-200 tracking-wide">
              profile.ts
            </span>
          </div>

          {/* Copy button */}
          <button
            type="button"
            onClick={handleCopy}
            aria-label={copied ? "Copied code" : "Copy code"}
            className="inline-flex items-center gap-1.5 rounded-md border border-white/10 bg-white/[0.03] px-2 py-1 font-mono text-[11px] text-slate-300 transition-colors hover:border-[#22C7E8]/50 hover:text-white"
          >
            {copied ? (
              <>
                <Check className="h-3 w-3 text-[#22C7E8]" aria-hidden="true" />
                <span>Copied</span>
              </>
            ) : (
              <>
                <Copy className="h-3 w-3" aria-hidden="true" />
                <span>Copy</span>
              </>
            )}
          </button>
        </div>

        {/* Code body with parallax */}
        <div
          ref={codeLayerRef}
          className="relative z-20 px-4 py-4 font-mono text-[12px] sm:text-[12.5px] leading-[1.7] select-text"
          style={{ willChange: "transform" }}
        >
          <div className="grid grid-cols-[1.5rem_1fr] gap-3">
            {/* Line numbers 1-10 */}
            <div
              aria-hidden="true"
              className="flex flex-col text-right text-slate-500 select-none"
            >
              {Array.from({ length: 10 }, (_, idx) => (
                <span key={idx}>{idx + 1}</span>
              ))}
            </div>

            {/* Syntax-highlighted lines with typing animation */}
            <pre className="overflow-x-auto text-slate-200">
              <code>
                {(() => {
                  let remaining = typedChars;
                  let cursorPlaced = false;

                  return CODE_LINES.map((tokens, lineIdx) => {
                    const lineLength = tokens.reduce(
                      (sum, tok) => sum + tok.text.length,
                      0
                    );
                    const charsInLine = Math.max(0, Math.min(remaining, lineLength));
                    remaining -= lineLength;

                    const isLastLine = lineIdx === CODE_LINES.length - 1;
                    const showCursorHere =
                      !cursorPlaced &&
                      (charsInLine < lineLength ||
                        (charsInLine === lineLength &&
                          (remaining <= 0 || isLastLine)));
                    if (showCursorHere) {
                      cursorPlaced = true;
                    }

                    let left = charsInLine;
                    return (
                      <span key={lineIdx} className="block min-h-[1.7em]">
                        {tokens.map((tok, tokIdx) => {
                          if (left <= 0) return null;
                          const slice = tok.text.slice(0, left);
                          left -= slice.length;
                          return tok.className ? (
                            <span key={tokIdx} className={tok.className}>
                              {slice}
                            </span>
                          ) : (
                            <span key={tokIdx}>{slice}</span>
                          );
                        })}
                        {showCursorHere && (
                          <span
                            aria-hidden="true"
                            className="ml-0.5 inline-block h-[1.05em] w-[2px] align-middle bg-[#22C7E8] animate-pulse"
                          />
                        )}
                      </span>
                    );
                  });
                })()}
              </code>
            </pre>
          </div>
        </div>

        {/* Bottom status bar */}
        <div className="relative z-20 flex items-center justify-between border-t border-white/10 bg-white/[0.02] px-4 py-2 font-mono text-[10.5px] text-slate-400">
          <div className="flex items-center gap-1.5">
            <span className="h-1.5 w-1.5 rounded-full bg-[#22C7E8]" aria-hidden="true" />
            <span>Ready</span>
          </div>
          <div className="flex items-center gap-3">
            <span>UTF-8</span>
            <span className="text-slate-300">TypeScript</span>
          </div>
        </div>
      </div>
    </div>
  );
}
