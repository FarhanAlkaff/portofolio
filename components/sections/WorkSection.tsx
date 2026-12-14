// components/sections/WorkSection.tsx
// Interactive GlassFolder showcase grouped by Web Dev, Design, Video & Live, and AI & Digital.
"use client";

import { useEffect, useState } from "react";
import { projects, type Category } from "@/data/projects";
import { MotionSection } from "@/components/ui/MotionSection";
import GlassFolder, { type ArtPreset, type FolderFile } from "@/components/ui/glass-folder-cards";

const FOLDERS: Array<{
  category: Category;
  label: string;
  art: ArtPreset;
  seed: number;
  sheetArt: ArtPreset;
}> = [
  { category: "web", label: "Web Dev", art: "aurora", seed: 3, sheetArt: "glacier" },
  { category: "design", label: "Design", art: "dusk", seed: 7, sheetArt: "aurora" },
  { category: "video", label: "Video & Live", art: "ember", seed: 11, sheetArt: "dusk" },
  { category: "ai", label: "AI & Digital", art: "verdant", seed: 15, sheetArt: "verdant" },
];

export function WorkSection() {
  const [isLight, setIsLight] = useState(false);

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

  const tone = isLight ? "light" : "dark";

  return (
    <section id="work" className="section-pad mx-auto max-w-6xl px-6">
      <MotionSection className="mb-14">
        <span className="font-code text-xs uppercase tracking-widest text-accent">
          Selected Work
        </span>
        <h2
          className="mt-3 text-3xl md:text-4xl font-bold tracking-tight"
          style={{ color: "var(--color-text)" }}
        >
          Projects worth talking about.
        </h2>
        <p className="mt-3 max-w-xl text-base leading-relaxed text-muted">
          Organized by discipline—hover a folder to peek inside, click to open, and select any project to read its case study.
        </p>
      </MotionSection>

      {/* 4 Interactive Glass Folders */}
      <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 items-end justify-items-center gap-x-8 gap-y-14">
        {FOLDERS.map((folder, i) => {
          const items: FolderFile[] = projects
            .filter((p) => p.category === folder.category)
            .map((p, idx) => ({
              name: p.title,
              meta: p.tools.slice(0, 2).join(" · "),
              href: `/projects/${p.slug}`,
              art: idx === 0 ? folder.sheetArt : undefined,
            }));

          return (
            <GlassFolder
              key={folder.category}
              label={folder.label}
              meta={`${items.length} ${items.length === 1 ? "project" : "projects"}`}
              tone={tone}
              art={folder.art}
              seed={folder.seed}
              files={items}
              action="none"
              width={250}
              appearDelay={i * 110}
            />
          );
        })}
      </div>

      <p
        className="mt-12 text-center font-mono text-[11px] uppercase tracking-[0.18em]"
        style={{ color: "var(--color-muted-2)" }}
      >
        Hover to lean · Click folder to open · Click project to view
      </p>
    </section>
  );
}
