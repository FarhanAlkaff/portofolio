"use client";

import * as React from "react";
import {
  RiBrainAi3Fill,
  RiDatabase2Fill,
  RiGeminiFill,
  RiGoogleFill,
  RiMetaFill,
  RiNextjsFill,
  RiOpenaiFill,
  RiReactjsFill,
  RiSparkling2Fill,
  RiTailwindCssFill,
  RiThreadsFill,
  RiVercelFill,
} from "@remixicon/react";

type IconProps = { className?: string };

function PhotoshopIcon({ className }: IconProps) {
  return (
    <svg viewBox="0 0 24 24" className={className} aria-hidden="true">
      <rect x="2" y="2" width="20" height="20" rx="4" fill="currentColor" />
      <text
        x="12"
        y="16"
        textAnchor="middle"
        fontSize="11.5"
        fontWeight="800"
        fontFamily="system-ui, sans-serif"
        fill="var(--color-bg)"
      >
        Ps
      </text>
    </svg>
  );
}

function TypeScriptIcon({ className }: IconProps) {
  return (
    <svg viewBox="0 0 24 24" className={className} aria-hidden="true">
      <rect x="2" y="2" width="20" height="20" rx="3.5" fill="currentColor" />
      <text
        x="13.5"
        y="17.5"
        textAnchor="middle"
        fontSize="10.5"
        fontWeight="800"
        fontFamily="system-ui, sans-serif"
        fill="var(--color-bg)"
      >
        TS
      </text>
    </svg>
  );
}

function LaravelIcon({ className }: IconProps) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.5"
      strokeLinejoin="round"
      className={className}
      aria-hidden="true"
    >
      <path d="M4 6.5L7.5 4.5L11 6.5V13.5L14.5 11.5V7.5L18 5.5L21.5 7.5V11.5L18 13.5V17.5L11 21.5L4 17.5V6.5Z" />
      <path d="M4 6.5L7.5 8.5L11 6.5M7.5 8.5V15.5L11 17.5M14.5 11.5L18 13.5M14.5 7.5L18 9.5L21.5 7.5M18 9.5V13.5M11 13.5L14.5 15.5L18 13.5M11 17.5V21.5" />
    </svg>
  );
}

function CodeIgniterIcon({ className }: IconProps) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" className={className} aria-hidden="true">
      <path d="M12.6 2c.2 2.4-1.3 4.3-2.9 5.8C8.1 9.3 6.5 11 6.5 13.8c0 3.3 2.5 6.2 5.9 6.2 3.4 0 5.6-2.5 5.6-5.7 0-2.5-1.5-4.3-2.6-5.6-.3 1.4-1.3 2.3-2.4 2.3-.2-2-.9-3.9-.4-9zm-.4 16.4c-1.5 0-2.7-1.1-2.7-2.6 0-1.3.8-2.2 1.8-2.9-.2 1 .4 1.8 1.2 1.8.8 0 1.3-.7 1.3-1.5 0-.4-.1-.8-.3-1.1 1.2.8 1.9 2 1.9 3.4 0 1.7-1.4 2.9-3.2 2.9z" />
    </svg>
  );
}

function AppScriptIcon({ className }: IconProps) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" className={className} aria-hidden="true">
      <path d="M18.5 3.5a2.5 2.5 0 0 0-3.2 1.4l-4.2 11a2.5 2.5 0 0 0 4.6 1.8l4.2-11a2.5 2.5 0 0 0-1.4-3.2zm-1.1 3.1a1.1 1.1 0 1 1 0-2.2 1.1 1.1 0 0 1 0 2.2zm-4 10.6a1.1 1.1 0 1 1 0-2.2 1.1 1.1 0 0 1 0 2.2z" />
      <path d="M10.4 3.5a2.3 2.3 0 0 0-2 3l3.1 9.5L13.8 9l-1-3.9a2.3 2.3 0 0 0-2.4-1.6zm.1 3.2a1 1 0 1 1 0-2 1 1 0 0 1 0 2z" />
      <path d="M4.6 7.8a2.3 2.3 0 0 0-.6 3.2l6.2 7.2-1.8-5.8-1-3.8a2.3 2.3 0 0 0-2.8-.8zm.9 2.7a1 1 0 1 1 0-2 1 1 0 0 1 0 2z" />
      <path d="M3.2 15.2A2.3 2.3 0 0 0 5.5 18h6.2l-5.7-4.4a2.3 2.3 0 0 0-2.8 1.6zm2.3 1.4a1 1 0 1 1 0-2 1 1 0 0 1 0 2z" />
    </svg>
  );
}

function ObsIcon({ className }: IconProps) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" className={className} aria-hidden="true">
      <path d="M12,24C5.383,24,0,18.617,0,12S5.383,0,12,0s12,5.383,12,12S18.617,24,12,24z M12,1.109 C5.995,1.109,1.11,5.995,1.11,12C1.11,18.005,5.995,22.89,12,22.89S22.89,18.005,22.89,12C22.89,5.995,18.005,1.109,12,1.109z M6.182,5.99c0.352-1.698,1.503-3.229,3.05-3.996c-0.269,0.273-0.595,0.483-0.844,0.78c-1.02,1.1-1.48,2.692-1.199,4.156 c0.355,2.235,2.455,4.06,4.732,4.028c1.765,0.079,3.485-0.937,4.348-2.468c1.848,0.063,3.645,1.017,4.7,2.548 c0.54,0.799,0.962,1.736,0.991,2.711c-0.342-1.295-1.202-2.446-2.375-3.095c-1.135-0.639-2.529-0.802-3.772-0.425 c-1.56,0.448-2.849,1.723-3.293,3.293c-0.377,1.25-0.216,2.628,0.377,3.772c-0.825,1.429-2.315,2.449-3.932,2.756 c-1.244,0.261-2.551,0.059-3.709-0.464c1.036,0.302,2.161,0.355,3.191-0.011c1.381-0.457,2.522-1.567,3.024-2.935 c0.556-1.49,0.345-3.261-0.591-4.54c-0.7-1.007-1.803-1.717-3.002-1.969c-0.38-0.068-0.764-0.098-1.148-0.134 c-0.611-1.231-0.834-2.66-0.528-3.996L6.182,5.99z" />
    </svg>
  );
}

function AntigravityIcon({ className }: IconProps) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" className={className} aria-hidden="true">
      <path d="M12 3.5c2.7 0 4.3 2.7 5.7 6.8 1.1 3.2 2.3 6.5 3.7 8.8.6 1-.3 2-1.4 1.6-2-.7-3.4-2.8-4.7-4.9-1-1.6-2-2.7-3.3-2.7s-2.3 1.1-3.3 2.7c-1.3 2.1-2.7 4.2-4.7 4.9-1.1.4-2-.6-1.4-1.6 1.4-2.3 2.6-5.6 3.7-8.8C7.7 6.2 9.3 3.5 12 3.5z" />
    </svg>
  );
}

function CapCutIcon({ className }: IconProps) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2.4"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      aria-hidden="true"
    >
      <path d="M20 7L4 17a2 2 0 0 1-2-1.7V8.7A2 2 0 0 1 4 7h11.5a2 2 0 0 1 2 2v1.2" />
      <path d="M20 17L4 7" />
      <path d="M4 17h11.5a2 2 0 0 0 2-2v-1.2" />
    </svg>
  );
}

function CanvaIcon({ className }: IconProps) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" className={className} aria-hidden="true">
      <path d="M12 0C5.373 0 0 5.373 0 12s5.373 12 12 12 12-5.373 12-12S18.627 0 12 0zM6.962 7.68c.754 0 1.337.549 1.405 1.2.069.583-.171 1.097-.822 1.406-.343.171-.48.172-.549.069-.034-.069 0-.137.069-.206.617-.514.617-.926.548-1.508-.034-.378-.308-.618-.583-.618-1.2 0-2.914 2.674-2.674 4.629.103.754.549 1.646 1.509 1.646.308 0 .65-.103.96-.24.5-.264.799-.47 1.097-.8-.073-.885.704-2.046 1.851-2.046.515 0 .926.205.96.583.068.514-.377.582-.514.582s-.378-.034-.378-.17c-.034-.138.309-.07.275-.378-.035-.206-.24-.274-.446-.274-.72 0-1.131.994-1.029 1.611.035.275.172.549.447.549.205 0 .514-.31.617-.755.068-.308.343-.514.583-.514.102 0 .17.034.205.171v.138c-.034.137-.137.548-.102.651 0 .069.034.171.17.171.092 0 .436-.18.777-.459.117-.59.253-1.298.253-1.357.034-.24.137-.48.617-.48.103 0 .171.034.205.171v.138l-.136.617c.445-.583 1.097-.994 1.508-.994.172 0 .309.102.309.274 0 .103 0 .274-.069.446-.137.377-.309.96-.412 1.474 0 .137.035.274.207.274.171 0 .685-.206 1.096-.754l.007-.004c-.002-.068-.007-.134-.007-.202 0-.411.035-.754.104-.994.068-.274.411-.514.617-.514.103 0 .205.069.205.171 0 .035 0 .103-.034.137-.137.446-.24.857-.24 1.269 0 .24.034.582.102.788 0 .034.035.069.07.069.068 0 .548-.445.89-1.028-.308-.206-.48-.549-.48-.96 0-.72.446-1.097.858-1.097.343 0 .617.24.617.72 0 .308-.103.65-.274.96h.102a.77.77 0 0 0 .584-.24.293.293 0 0 1 .134-.117c.335-.425.83-.74 1.41-.74.48 0 .924.205.959.582.068.515-.378.618-.515.618l-.002-.002c-.138 0-.377-.035-.377-.172 0-.137.309-.068.274-.376-.034-.206-.24-.275-.446-.275-.686 0-1.13.891-1.028 1.611.034.275.171.583.445.583.206 0 .515-.308.652-.754.068-.274.343-.514.583-.514.103 0 .17.034.205.171 0 .069 0 .206-.137.652-.17.308-.171.48-.137.617.034.274.171.48.309.583.034.034.068.102.068.102 0 .069-.034.138-.137.138-.034 0-.068 0-.103-.035-.514-.205-.72-.548-.789-.891-.205.24-.445.377-.72.377-.445 0-.89-.411-.96-.926a1.609 1.609 0 0 1 .075-.649c-.203.13-.422.203-.623.203h-.17c-.447.652-.927 1.098-1.27 1.303a.896.896 0 0 1-.377.104c-.068 0-.171-.035-.205-.104-.095-.152-.156-.392-.193-.667-.481.527-1.145.805-1.453.805-.343 0-.548-.206-.582-.55v-.376c.102-.754.377-1.2.377-1.337a.074.074 0 0 0-.069-.07c-.24 0-1.028.824-1.166 1.373l-.103.445c-.068.309-.377.515-.582.515-.103 0-.172-.035-.206-.172v-.137l.046-.233c-.435.31-.87.508-1.075.508-.308 0-.48-.172-.514-.412-.206.274-.445.412-.754.412-.352 0-.696-.24-.862-.593-.244.275-.523.553-.852.764-.48.309-1.028.549-1.68.549-.582 0-1.097-.309-1.371-.583-.412-.377-.651-.96-.686-1.509-.205-1.68.823-3.84 2.4-4.8.378-.205.755-.343 1.132-.343zm9.77 3.291c-.104 0-.172.172-.172.343 0 .274.137.583.309.755a1.74 1.74 0 0 0 .102-.583c0-.343-.137-.515-.24-.515z" />
    </svg>
  );
}

const logos = [
  { name: "Next.js", Icon: RiNextjsFill },
  { name: "React.js", Icon: RiReactjsFill },
  { name: "TypeScript", Icon: TypeScriptIcon },
  { name: "Tailwind CSS", Icon: RiTailwindCssFill },
  { name: "Laravel", Icon: LaravelIcon },
  { name: "CodeIgniter", Icon: CodeIgniterIcon },
  { name: "MySQL", Icon: RiDatabase2Fill },
  { name: "AppScript", Icon: AppScriptIcon },
  { name: "Vercel", Icon: RiVercelFill },
  { name: "Google Workspace", Icon: RiGoogleFill },
  { name: "Threads", Icon: RiThreadsFill },
  { name: "Meta Ads", Icon: RiMetaFill },
  { name: "LLM", Icon: RiBrainAi3Fill },
  { name: "Gemini", Icon: RiGeminiFill },
  { name: "GPT", Icon: RiOpenaiFill },
  { name: "AI Prompting Workflows", Icon: RiSparkling2Fill },
  { name: "Antigravity", Icon: AntigravityIcon },
  { name: "Adobe Photoshop", Icon: PhotoshopIcon },
  { name: "CapCut Pro", Icon: CapCutIcon },
  { name: "Canva", Icon: CanvaIcon },
  { name: "OBS Studio", Icon: ObsIcon },
];

export default function LogoCloudBlock() {
  const trackRef = React.useRef<HTMLDivElement>(null);
  const targetRateRef = React.useRef(1);
  const currentRateRef = React.useRef(1);
  const rafRef = React.useRef<number>(0);

  const animateRate = React.useCallback((targetRate: number) => {
    targetRateRef.current = targetRate;
    cancelAnimationFrame(rafRef.current);

    const step = () => {
      const next =
        currentRateRef.current + (targetRateRef.current - currentRateRef.current) * 0.12;
      const settled = Math.abs(next - targetRateRef.current) < 0.005;
      currentRateRef.current = settled ? targetRateRef.current : next;

      trackRef.current?.getAnimations().forEach((anim) => {
        anim.playbackRate = currentRateRef.current;
      });

      if (!settled) {
        rafRef.current = requestAnimationFrame(step);
      }
    };

    rafRef.current = requestAnimationFrame(step);
  }, []);

  React.useEffect(() => {
    return () => cancelAnimationFrame(rafRef.current);
  }, []);

  return (
    <section
      aria-label="Tools and technologies"
      className="flex w-full flex-col items-center px-6 py-20"
      style={{
        background: "color-mix(in oklab, var(--color-bg) 78%, transparent)",
        color: "var(--color-text)",
        borderTop: "1px solid var(--color-border)",
        borderBottom: "1px solid var(--color-border)",
      }}
    >
      <style>{`
        @keyframes logo-cloud-marquee {
          from { transform: translateX(0); }
          to { transform: translateX(-50%); }
        }
        .logo-cloud-track {
          animation: logo-cloud-marquee 42s linear infinite;
        }
        @media (prefers-reduced-motion: reduce) {
          .logo-cloud-track {
            animation: none;
          }
        }
      `}</style>

      <div className="w-full max-w-6xl text-center">
        <p
          className="font-mono text-xs font-medium tracking-widest uppercase"
          style={{ color: "var(--color-muted)" }}
        >
          Tools, Platforms &amp; Technologies
        </p>

        <div
          className="logo-cloud-mask relative mt-10 overflow-hidden [mask-image:linear-gradient(to_right,transparent,black_12%,black_88%,transparent)]"
          onMouseEnter={() => animateRate(0.22)}
          onMouseLeave={() => animateRate(1)}
        >
          <div ref={trackRef} className="logo-cloud-track flex w-max items-center">
            {[...logos, ...logos].map(({ name, Icon }, index) => (
              <div
                key={`${name}-${index}`}
                className="flex shrink-0 items-center gap-2.5 px-8 transition-colors duration-200 hover:text-[var(--color-text)]"
                style={{ color: "var(--color-muted)" }}
                aria-hidden={index >= logos.length ? "true" : undefined}
              >
                <Icon className="h-6 w-6" aria-hidden="true" />
                <span className="text-lg font-semibold tracking-tight whitespace-nowrap">
                  {name}
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
