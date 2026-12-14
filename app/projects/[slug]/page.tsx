// app/projects/[slug]/page.tsx — Project detail / case study page
import fs from "fs";
import path from "path";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { projects } from "@/data/projects";
import { Navbar } from "@/components/sections/Navbar";
import { Footer } from "@/components/sections/Footer";
import Endless from "@/components/ui/endless";
import { ExternalLink, ArrowLeft } from "lucide-react";

interface Props {
  params: Promise<{ slug: string }>;
}

export async function generateStaticParams() {
  return projects.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const project = projects.find((p) => p.slug === slug);
  if (!project) return {};
  return {
    title: project.title,
    description: project.summary,
    openGraph: {
      title: project.title,
      description: project.summary,
    },
  };
}

export default async function ProjectPage({ params }: Props) {
  const { slug } = await params;
  const project = projects.find((p) => p.slug === slug);
  if (!project) notFound();

  if (project.category === "design") {
    const desainDir = path.join(process.cwd(), "public", "images", "desain");
    let designImages: string[] = [];
    try {
      designImages = fs
        .readdirSync(desainDir)
        .filter((file) => /\.(jpe?g|png|webp|gif)$/i.test(file))
        .sort()
        .map((file) => `/images/desain/${encodeURIComponent(file)}`);
    } catch {
      designImages = [];
    }

    return (
      <>
        <Navbar />
        <main
          className="relative h-screen w-full overflow-hidden transition-colors duration-200"
          style={{ background: "var(--color-bg)", color: "var(--color-text)" }}
        >
          <Link
            href="/#work"
            className="fixed left-6 top-20 z-[60] inline-flex items-center gap-2 rounded-full border px-3.5 py-1.5 text-xs font-medium backdrop-blur-md transition-colors duration-150 hover:border-[var(--color-accent)] hover:text-[var(--color-text)]"
            style={{
              borderColor: "var(--color-border)",
              background: "color-mix(in oklab, var(--color-surface) 80%, transparent)",
              color: "var(--color-muted)",
            }}
          >
            <ArrowLeft size={14} aria-hidden="true" />
            Back to work
          </Link>

          <Endless
            images={designImages.length > 0 ? designImages : undefined}
            eyebrow="AF28 · Design"
            title={
              project.slug === "livestream-visual-package"
                ? "Live Visuals"
                : "Visual Archive"
            }
            subtitle={project.title}
            caption={project.tools.join(" · ")}
          />
        </main>
      </>
    );
  }

  return (
    <>
      <Navbar />
      <main className="pt-24 pb-32 mx-auto max-w-3xl px-6">
        {/* Back link */}
        <div className="mb-8">
          <Link
            href="/#work"
            className="inline-flex items-center gap-2 text-sm transition-colors duration-150 hover:text-[var(--color-text)]"
            style={{ color: "var(--color-muted)" }}
          >
            <ArrowLeft size={14} aria-hidden="true" />
            Back to work
          </Link>
        </div>

        {/* Category */}
        <span
          className="block font-mono text-xs uppercase tracking-widest"
          style={{ color: "var(--color-accent)" }}
        >
          {project.categoryLabel}
        </span>

        {/* Title */}
        <h1 className="mt-3 text-3xl md:text-4xl font-bold tracking-tight leading-tight" style={{ color: "var(--color-text)" }}>
          {project.title}
        </h1>

        {/* Meta row */}
        <div className="mt-4 flex flex-wrap items-center gap-x-6 gap-y-2 text-sm" style={{ color: "var(--color-muted)" }}>
          <span>{project.year}</span>
          <span>{project.role}</span>
          {project.url && (
            <a
              href={project.url}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-1 transition-colors duration-150 hover:text-[var(--color-text)]"
            >
              Visit site
              <ExternalLink size={12} aria-hidden="true" />
            </a>
          )}
        </div>

        {/* Tools */}
        <ul className="mt-4 flex flex-wrap gap-2" aria-label="Tools used">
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

        {/* Thumbnail */}
        <div className="mt-8 relative w-full aspect-video rounded-lg overflow-hidden border-subtle" style={{ background: "var(--color-surface-2)" }}>
          <Image
            src={project.thumbnail}
            alt={`${project.title} thumbnail`}
            fill
            className="object-cover"
            priority
            sizes="(max-width: 768px) 100vw, 768px"
          />
        </div>

        {/* Case study body */}
        <div className="mt-12 flex flex-col gap-10">
          <section>
            <h2 className="text-lg font-semibold mb-3" style={{ color: "var(--color-text)" }}>Challenge</h2>
            <p className="text-base leading-relaxed" style={{ color: "var(--color-muted)" }}>
              {project.challenge}
            </p>
          </section>

          <section>
            <h2 className="text-lg font-semibold mb-3" style={{ color: "var(--color-text)" }}>Solution</h2>
            <p className="text-base leading-relaxed" style={{ color: "var(--color-muted)" }}>
              {project.solution}
            </p>
          </section>

          <section>
            <h2 className="text-lg font-semibold mb-3" style={{ color: "var(--color-text)" }}>Outcome</h2>
            <p className="text-base leading-relaxed" style={{ color: "var(--color-muted)" }}>
              {project.outcome}
            </p>
          </section>
        </div>

        {/* Back */}
        <div className="mt-16 pt-8 border-t" style={{ borderColor: "var(--color-border)" }}>
          <Link
            href="/#work"
            className="inline-flex items-center gap-2 text-sm transition-colors duration-150 hover:text-[var(--color-text)]"
            style={{ color: "var(--color-muted)" }}
          >
            <ArrowLeft size={14} aria-hidden="true" />
            All projects
          </Link>
        </div>
      </main>
      <Footer />
    </>
  );
}
