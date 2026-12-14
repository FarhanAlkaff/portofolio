"use client";

import { useEffect, useRef } from "react";
import { gsap } from "gsap";

const DEFAULT_IMAGE_URLS = [
  "/images/desain/Bahasa%20Arab.webp",
  "/images/desain/Baliho%20Hari%20Guru%202025.webp",
  "/images/desain/Baliho%20Nisfu%20Sya'ban.webp",
  "/images/desain/Baliho%20Ramadhan.webp",
  "/images/desain/Batik%202024.webp",
  "/images/desain/Batik%202025%20(1).webp",
  "/images/desain/Dirgahayu.webp",
  "/images/desain/Flayer%20Eid.webp",
  "/images/desain/Flayer%20Idul%20Adha.webp",
  "/images/desain/Flayer%20Lebaran.webp",
  "/images/desain/Flayer%20Ramadhan.webp",
  "/images/desain/Hari%20Pramuka%202025.webp",
  "/images/desain/Hari%20Pramuka.webp",
  "/images/desain/Hitam%20Ilustrasi%20Ucapan%20Selamat%20Tahun%20Baru%20Islam%20Instagram%20Story%20(1).webp",
  "/images/desain/Hitam%20Moderen%20Donasi%20Instagram%20Story%20(6).webp",
  "/images/desain/Idul%20Adha%202025.webp",
  "/images/desain/Kesaktian%20Pancasila%202024.webp",
  "/images/desain/Memperingati%20Hari.webp",
  "/images/desain/Oranye%20Ucapan%20Selamat%20Hari%20Sumpah%20Pemuda%20Instagram%20Story%20(1).webp",
  "/images/desain/Standing%20Banner%20SHINE%20IT.webp",
  "/images/desain/Tambahkan%20judul.webp",
  "/images/desain/the%20living%20(8).webp",
];

const Z_FAR = -2400;
const Z_NEAR = 780;
const RANGE = Z_NEAR - Z_FAR;
const FADE_IN = 0.06;
const FADE_OUT = 0.04;

const css = `
.endless-root,
.endless-root *,
.endless-root *::before,
.endless-root *::after {
  box-sizing: border-box;
  margin: 0;
  padding: 0;
}

.endless-root {
  position: relative;
  width: 100%;
  height: 100vh;
  overflow: hidden;
  background-color: var(--color-bg, #000000);
  color: var(--color-text, #ffffff);
  font-family: inherit;
  user-select: none;
  pointer-events: none;
  transition: background-color 0.2s ease, color 0.2s ease;
}

.endless-root .endless-scene {
  position: absolute;
  inset: 0;
  -webkit-perspective: 1100px;
  perspective: 1100px;
  -webkit-perspective-origin: 50% 50%;
  perspective-origin: 50% 50%;
  -webkit-transform-style: preserve-3d;
  transform-style: preserve-3d;
}

.endless-root .endless-world {
  position: absolute;
  inset: 0;
  -webkit-transform: translate3d(0, 0, 0);
  transform: translate3d(0, 0, 0);
  -webkit-transform-style: preserve-3d;
  transform-style: preserve-3d;
}

.endless-root .endless-plane {
  position: absolute;
  top: 50%;
  left: 50%;
  background-color: var(--color-bg, #000000);
  -webkit-transform-style: preserve-3d;
  transform-style: preserve-3d;
  transform-origin: 50% 50%;
  -webkit-backface-visibility: hidden;
  backface-visibility: hidden;
  will-change: transform;
}

.endless-root .endless-plane img {
  display: block;
  width: 100%;
  height: 100%;
  object-fit: cover;
  pointer-events: none;
  -webkit-transform: translateZ(0);
  transform: translateZ(0);
}

.endless-root .endless-center {
  position: absolute;
  top: 50%;
  left: 50%;
  z-index: 50;
  transform: translate(-50%, -50%);
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 0.45rem;
  text-align: center;
  max-width: min(36vw, 240px);
  padding: 0.75rem 1rem;
  border-radius: 1rem;
  background: color-mix(in oklab, var(--color-bg, #000000) 72%, transparent);
  backdrop-filter: blur(8px);
}

.endless-root .endless-eyebrow {
  font-family: var(--font-mono, monospace);
  font-size: 0.65rem;
  font-weight: 600;
  letter-spacing: 0.16em;
  text-transform: uppercase;
  color: var(--color-accent, #22c7e8);
}

.endless-root .endless-title {
  color: var(--color-text, #ffffff);
  font-family: inherit;
  font-size: 1rem;
  font-weight: 700;
  letter-spacing: -0.02em;
  line-height: 1.15;
}

.endless-root .endless-subtitle {
  color: var(--color-muted, #a1a1aa);
  font-family: inherit;
  font-size: 0.72rem;
  font-weight: 400;
  line-height: 1.35;
}

@media (min-width: 768px) {
  .endless-root .endless-title {
    font-size: 1.35rem;
  }
  .endless-root .endless-subtitle {
    font-size: 0.8rem;
  }
}

@media (min-width: 1200px) {
  .endless-root .endless-title {
    font-size: 1.65rem;
  }
}

.endless-root .endless-footer {
  position: absolute;
  bottom: 2.5rem;
  left: 50%;
  z-index: 50;
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 0.5rem;
  transform: translateX(-50%);
  color: var(--color-muted, #a1a1aa);
}

@media (min-width: 768px) {
  .endless-root .endless-footer {
    bottom: 2rem;
  }
}

.endless-root .endless-globe {
  display: block;
  flex-shrink: 0;
}

.endless-root .endless-caption {
  color: var(--color-muted, #a1a1aa);
  font-family: inherit;
  font-size: 0.875rem;
  font-weight: 500;
  letter-spacing: 0.04em;
  line-height: 1.3;
  text-align: center;
  max-width: 90vw;
}

/* iOS WebKit flattens nested 3D when an ancestor uses overflow: hidden. */
@supports (-webkit-touch-callout: none) {
  .endless-root {
    overflow: visible;
    -webkit-clip-path: inset(0);
    clip-path: inset(0);
  }
}
`;

function opacityForProgress(progress: number) {
  if (progress < FADE_IN) return Math.max(0, progress / FADE_IN);
  if (progress > 1 - FADE_OUT) return Math.max(0, (1 - progress) / FADE_OUT);
  return 1;
}

function getLayout() {
  const width = window.innerWidth;
  const planeW = width < 768 ? Math.min(width * 0.28, 200) : Math.min(width * 0.26, 440);
  return {
    planeW,
    planeH: planeW * (4 / 3),
    offsetX: width * 0.33,
    angle: 24,
  };
}

export interface EndlessProps {
  images?: string[];
  eyebrow?: string;
  title?: string;
  subtitle?: string;
  caption?: string;
}

export default function Endless({
  images = DEFAULT_IMAGE_URLS,
  eyebrow = "AF28 · Archive",
  title = "Visual Works",
  subtitle,
  caption = "Graphic Design & Visual Systems",
}: EndlessProps) {
  const worldRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const world = worldRef.current;
    if (!world || images.length === 0) return;

    const planes = Array.from(world.querySelectorAll<HTMLElement>(".endless-plane"));
    const total = planes.length;
    const duration = Math.max(16, total * 1.15);
    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const tweens: gsap.core.Tween[] = [];

    gsap.ticker.lagSmoothing(0);
    gsap.set(world, { force3D: true });

    const applyLayout = () => {
      const { planeW, planeH, offsetX, angle } = getLayout();
      planes.forEach((plane, index) => {
        const isLeft = index % 2 === 0;
        plane.style.width = `${planeW}px`;
        plane.style.height = `${planeH}px`;
        gsap.set(plane, {
          xPercent: -50,
          yPercent: -50,
          x: isLeft ? -offsetX : offsetX,
          y: 0,
          rotationY: isLeft ? angle : -angle,
          force3D: true,
        });
      });
    };

    applyLayout();

    planes.forEach((plane, index) => {
      const img = plane.querySelector("img") as HTMLImageElement | null;
      if (!img) return;
      const startProgress = index / total;

      gsap.set(plane, { z: Z_FAR + startProgress * RANGE });
      img.style.opacity = String(opacityForProgress(startProgress));
      plane.style.zIndex = String(Math.round(startProgress * 1000));

      if (reduceMotion) return;

      const tween = gsap.fromTo(
        plane,
        { z: Z_FAR },
        {
          z: Z_NEAR,
          duration,
          ease: "none",
          repeat: -1,
          immediateRender: false,
          onUpdate() {
            const progress = this.progress();
            img.style.opacity = String(opacityForProgress(progress));
            plane.style.zIndex = String(Math.round(progress * 1000));
          },
        }
      );

      tween.progress(startProgress);
      tweens.push(tween);
    });

    window.addEventListener("resize", applyLayout);

    return () => {
      window.removeEventListener("resize", applyLayout);
      tweens.forEach((tween) => tween.kill());
      gsap.killTweensOf(planes);
    };
  }, [images]);

  return (
    <section className="endless-root" aria-label="Endless 3D image corridor">
      <style>{css}</style>
      <div className="endless-scene">
        <div className="endless-world" ref={worldRef}>
          {images.map((url) => (
            <div className="endless-plane" key={url}>
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={url} alt="" loading="eager" decoding="async" />
            </div>
          ))}
        </div>
      </div>
      <div className="endless-center">
        {eyebrow && <span className="endless-eyebrow">{eyebrow}</span>}
        <h1 className="endless-title">{title}</h1>
        {subtitle && <p className="endless-subtitle">{subtitle}</p>}
      </div>
      <div className="endless-footer">
        <span className="endless-eyebrow" style={{ opacity: 0.75 }}>
          {images.length} Works
        </span>
        <p className="endless-caption">{caption}</p>
      </div>
    </section>
  );
}

export { Endless as Component };
