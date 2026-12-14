// components/ui/BackgroundBeams.tsx
// Pure-CSS radial glow blobs — zero canvas, zero JS, fully reliable SSR/CSR.
// No indigo/violet (kill-ai-slop rule 01). One cyan accent, deliberate placement.

export function BackgroundBeams({ className }: { className?: string }) {
  return (
    <div
      className={`absolute inset-0 overflow-hidden pointer-events-none ${className ?? ""}`}
      aria-hidden="true"
    >
      {/* Top-left subtle glow */}
      <div
        className="beam-1 absolute"
        style={{
          top: "-10%",
          left: "-5%",
          width: "55%",
          height: "70%",
          background: "radial-gradient(ellipse at center, rgba(34,211,238,0.07) 0%, transparent 65%)",
          filter: "blur(40px)",
        }}
      />
      {/* Top-right glow — slightly stronger, anchors the hero */}
      <div
        className="beam-2 absolute"
        style={{
          top: "-20%",
          right: "-10%",
          width: "60%",
          height: "80%",
          background: "radial-gradient(ellipse at center, rgba(34,211,238,0.055) 0%, transparent 60%)",
          filter: "blur(60px)",
        }}
      />
      {/* Center-bottom diffuse wash */}
      <div
        className="beam-3 absolute"
        style={{
          bottom: "0%",
          left: "25%",
          width: "50%",
          height: "50%",
          background: "radial-gradient(ellipse at center, rgba(34,211,238,0.035) 0%, transparent 70%)",
          filter: "blur(80px)",
        }}
      />
      {/* Subtle noise/grain overlay for depth */}
      <div
        className="absolute inset-0 opacity-[0.015]"
        style={{
          backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 256 256' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noise'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noise)'/%3E%3C/svg%3E")`,
          backgroundSize: "200px 200px",
        }}
      />
    </div>
  );
}
