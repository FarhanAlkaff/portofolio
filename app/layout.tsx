// app/layout.tsx — Root layout with font, metadata, and global CSS
import type { Metadata, Viewport } from "next";
import { Bricolage_Grotesque, DM_Sans, JetBrains_Mono } from "next/font/google";
import "./globals.css";
import { profile } from "@/data/profile";
import { SmoothCursor } from "@/components/ui/smooth-cursor";

const bricolage = Bricolage_Grotesque({
  subsets: ["latin"],
  variable: "--font-display",
  display: "swap",
});

const dmSans = DM_Sans({
  subsets: ["latin"],
  variable: "--font-sans-custom",
  display: "swap",
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  weight: ["400", "500"],
  variable: "--font-mono-custom",
  display: "swap",
});

export const metadata: Metadata = {
  title: {
    default: `${profile.name} — ${profile.tagline}`,
    template: `%s — ${profile.name}`,
  },
  description:
    "Ahmad Farhan — Web Developer, Graphic Designer, Video Editor, and AI Enthusiast based in Palembang, Indonesia. Available for remote projects and collaborations.",
  authors: [{ name: profile.name }],
  creator: profile.name,
  keywords: [
    "Web Developer Palembang",
    "Ahmad Farhan",
    "Graphic Designer",
    "Video Editor",
    "AI Enthusiast",
    "Next.js",
    "Laravel",
    "Portfolio",
  ],
  openGraph: {
    type: "website",
    locale: "en_US",
    siteName: profile.name,
    title: `${profile.name} — ${profile.tagline}`,
    description:
      "Web Developer, Graphic Designer, Video Editor, and AI Enthusiast based in Palembang, Indonesia.",
  },
  twitter: {
    card: "summary_large_image",
    title: `${profile.name} — ${profile.tagline}`,
    description: "Web Developer, Graphic Designer, Video Editor, and AI Enthusiast.",
  },
  robots: { index: true, follow: true },
};

export const viewport: Viewport = {
  themeColor: "#09090b",
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${bricolage.variable} ${dmSans.variable} ${jetbrainsMono.variable}`}>
      <body>
        <SmoothCursor />
        {children}
      </body>
    </html>
  );
}
