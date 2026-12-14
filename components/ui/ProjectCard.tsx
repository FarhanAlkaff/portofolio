// components/ui/ProjectCard.tsx
// 3D tilt card for portfolio showcase.
// Kill-ai-slop: no gradient backgrounds per card (rule 06),
// no springy scale (rule 26), no badge spam (rule 23), tight shadow (rule 20).
"use client";

import { useRef } from "react";
import Image from "next/image";
import Link from "next/link";
import { cn } from "@/lib/utils";
import type { Project } from "@/data/projects";

interface ProjectCardProps {
  project: Project;
  className?: string;
}

export function ProjectCard({ project, className }: ProjectCardProps) {
  const cardRef = useRef<HTMLDivElement>(null);

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const card = cardRef.current;
    if (!card) return;
    const rect = card.getBoundingClientRect();
    const x = (e.clientX - rect.left) / rect.width - 0.5;
    const y = (e.clientY - rect.top) / rect.height - 0.5;
    card.style.transform = `perspective(900px) rotateX(${-y * 6}deg) rotateY(${x * 6}deg)`;
  };

  const handleMouseLeave = () => {
    const card = cardRef.current;
    if (!card) return;
    card.style.transform = "perspective(900px) rotateX(0deg) rotateY(0deg)";
  };

  return (
    <div
      ref={cardRef}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      className={cn(
        "group relative rounded-lg overflow-hidden border-subtle bg-surface",
        "transition-shadow duration-200",
        "hover:shadow-[0_4px_16px_0_rgba(0,0,0,0.6)]",
        className
      )}
      style={{ willChange: "transform", transitionProperty: "box-shadow" }}
    >
      {/* Thumbnail */}
      <div className="relative w-full aspect-video overflow-hidden" style={{ background: "var(--color-surface-2)" }}>
        <Image
          src={project.thumbnail}
          alt={project.title}
          fill
          className="object-cover transition-opacity duration-200 group-hover:opacity-90"
          sizes="(max-width: 768px) 100vw, 50vw"
        />
      </div>

      {/* Content */}
      <div className="p-5">
        {/* Category tag — real info, not decoration (rule 23) */}
        <span
          className="font-mono text-xs uppercase tracking-widest"
          style={{ color: "var(--color-accent)" }}
        >
          {project.categoryLabel}
        </span>

        <h3 className="mt-2 text-base font-semibold leading-snug" style={{ color: "var(--color-text)" }}>
          {project.title}
        </h3>
        <p className="mt-1.5 text-sm leading-relaxed" style={{ color: "var(--color-muted)" }}>
          {project.summary}
        </p>

        {/* Tools */}
        <ul className="mt-3 flex flex-wrap gap-1.5" aria-label="Tools used">
          {project.tools.map((t) => (
            <li
              key={t}
              className="font-mono text-xs px-2 py-0.5 rounded border-subtle"
              style={{ color: "var(--color-muted)" }}
            >
              {t}
            </li>
          ))}
        </ul>

        <Link
          href={`/projects/${project.slug}`}
          className="mt-4 inline-flex items-center gap-1.5 text-sm font-medium transition-colors duration-150"
          style={{ color: "var(--color-accent)" }}
        >
          View case study
          <span aria-hidden="true">→</span>
        </Link>
      </div>
    </div>
  );
}
