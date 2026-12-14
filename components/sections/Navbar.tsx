// components/sections/Navbar.tsx
// Minimalist sticky header with Dark/Light ThemeToggle in top-right.
"use client";

import { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { cn } from "@/lib/utils";
import { ThemeToggle } from "@/components/ui/ThemeToggle";
import { VariableFontHover } from "@/components/ui/variable-font-hover";

const NAV_ITEMS = [
  { label: "Home", href: "/#home" },
  { label: "About", href: "/#about" },
  { label: "Services", href: "/#services" },
  { label: "Work", href: "/#work" },
  { label: "Experience", href: "/#experience" },
  { label: "Contact", href: "/#contact" },
];

export function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <header
      className="fixed top-0 inset-x-0 z-50 backdrop-blur-md transition-colors duration-200"
      style={{
        background: "var(--color-nav-bg)",
        borderBottom: "1px solid var(--color-border)",
      }}
    >
      <nav
        className="mx-auto max-w-6xl px-6 h-16 flex items-center justify-between"
        aria-label="Main navigation"
      >
        {/* Brand logo + Wordmark */}
        <Link
          href="/#home"
          className="inline-flex items-center gap-2.5 font-semibold tracking-tight transition-colors duration-150"
          style={{ color: "var(--color-text)" }}
          aria-label="Ahmad Farhan — home"
        >
          <Image
            src="/images/logo-af28.jpg"
            alt="AF28 logo"
            width={34}
            height={34}
            className="brand-logo h-8 w-8 object-contain"
            priority
          />
          <span>Ahmad Farhan</span>
        </Link>

        {/* Desktop nav */}
        <ul className="hidden md:flex items-center gap-7" role="list">
          {NAV_ITEMS.map((item) => (
            <li key={item.href}>
              <Link
                href={item.href}
                className="text-sm transition-colors duration-150 hover:text-[var(--color-text)]"
                style={{ color: "var(--color-muted)" }}
              >
                <VariableFontHover
                  label={item.label}
                  fromFontVariationSettings="'wght' 400"
                  toFontVariationSettings="'wght' 700"
                  staggerDuration={0.03}
                  staggerFrom="center"
                  className="cursor-pointer"
                />
              </Link>
            </li>
          ))}
        </ul>

        {/* Right actions: Theme toggle + CTA + Mobile menu */}
        <div className="flex items-center gap-3">
          <ThemeToggle />

          <Link
            href="/#contact"
            className="hidden md:inline-flex items-center px-4 py-1.5 rounded-md text-sm font-medium border transition-colors duration-150"
            style={{
              borderColor: "var(--color-accent)",
              color: "var(--color-accent)",
            }}
            onMouseEnter={(e) => {
              (e.currentTarget as HTMLAnchorElement).style.background = "var(--color-accent)";
              (e.currentTarget as HTMLAnchorElement).style.color = "var(--color-bg)";
            }}
            onMouseLeave={(e) => {
              (e.currentTarget as HTMLAnchorElement).style.background = "transparent";
              (e.currentTarget as HTMLAnchorElement).style.color = "var(--color-accent)";
            }}
          >
            Hire Me
          </Link>

          {/* Mobile menu toggle */}
          <button
            className="md:hidden p-2 rounded"
            onClick={() => setMenuOpen((v) => !v)}
            aria-expanded={menuOpen}
            aria-label="Toggle menu"
          >
            <span className="block w-5 h-0.5 mb-1" style={{ background: "var(--color-text)" }} />
            <span className="block w-5 h-0.5 mb-1" style={{ background: "var(--color-text)" }} />
            <span
              className={cn("block h-0.5 transition-all", menuOpen ? "w-3" : "w-5")}
              style={{ background: "var(--color-text)" }}
            />
          </button>
        </div>
      </nav>

      {/* Mobile menu */}
      {menuOpen && (
        <div
          className="md:hidden px-6 pb-4"
          style={{
            background: "var(--color-nav-mobile)",
            borderTop: "1px solid var(--color-border)",
          }}
        >
          <ul className="flex flex-col gap-1 pt-3" role="list">
            {NAV_ITEMS.map((item) => (
              <li key={item.href}>
                <Link
                  href={item.href}
                  className="block py-2 text-sm transition-colors duration-150 hover:text-[var(--color-text)]"
                  style={{ color: "var(--color-muted)" }}
                  onClick={() => setMenuOpen(false)}
                >
                  {item.label}
                </Link>
              </li>
            ))}
            <li className="pt-2">
              <Link
                href="/#contact"
                className="inline-flex px-4 py-2 rounded-md text-sm font-medium border"
                style={{ borderColor: "var(--color-accent)", color: "var(--color-accent)" }}
                onClick={() => setMenuOpen(false)}
              >
                Hire Me
              </Link>
            </li>
          </ul>
        </div>
      )}
    </header>
  );
}
