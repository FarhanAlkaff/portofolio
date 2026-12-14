// app/not-found.tsx
import Link from "next/link";

export default function NotFound() {
  return (
    <main className="min-h-screen flex items-center justify-center px-6">
      <div className="text-center">
        <p className="font-mono text-xs uppercase tracking-widest mb-4" style={{ color: "var(--color-accent)" }}>
          404
        </p>
        <h1 className="text-3xl font-bold mb-3" style={{ color: "var(--color-text)" }}>Page not found.</h1>
        <p className="text-sm mb-8" style={{ color: "var(--color-muted)" }}>
          The page you&apos;re looking for doesn&apos;t exist.
        </p>
        <Link
          href="/"
          className="inline-flex px-5 py-2.5 rounded text-sm font-medium transition-colors duration-150"
          style={{ background: "var(--color-accent)", color: "var(--color-bg)" }}
        >
          Go home
        </Link>
      </div>
    </main>
  );
}
