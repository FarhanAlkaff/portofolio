// components/sections/Footer.tsx
// Minimal footer with adaptive AF28 logo.
import Link from "next/link";
import Image from "next/image";

export function Footer() {
  const year = new Date().getFullYear();
  return (
    <footer
      className="border-t"
      style={{ borderColor: "var(--color-border)" }}
    >
      <div className="mx-auto max-w-6xl px-6 py-8 flex flex-col sm:flex-row items-center justify-between gap-4">
        <div className="flex items-center gap-2.5">
          <Image
            src="/images/logo-af28.jpg"
            alt="AF28 logo"
            width={24}
            height={24}
            className="brand-logo h-6 w-6 object-contain"
          />
          <p className="text-sm" style={{ color: "var(--color-muted)" }}>
            © {year} Ahmad Farhan
          </p>
        </div>
        <Link
          href="/#home"
          className="text-sm transition-colors duration-150 hover:text-[var(--color-text)]"
          style={{ color: "var(--color-muted)" }}
          aria-label="Back to top"
        >
          Back to top ↑
        </Link>
      </div>
    </footer>
  );
}
