// app/page.tsx — Main single-page experience
import { Navbar } from "@/components/sections/Navbar";
import { HeroSection } from "@/components/sections/HeroSection";
import { AboutSection } from "@/components/sections/AboutSection";
import { ServicesSection } from "@/components/sections/ServicesSection";
import { WorkSection } from "@/components/sections/WorkSection";
import { ExperienceSection } from "@/components/sections/ExperienceSection";
import { ToolsMarquee } from "@/components/sections/ToolsMarquee";
import { ContactSection } from "@/components/sections/ContactSection";
import { Footer } from "@/components/sections/Footer";
import { InwardContours } from "@/components/ui/inward-contours";

export default function HomePage() {
  return (
    <>
      <Navbar />
      <main className="overflow-x-clip">
        <HeroSection />
        {/* Post-home sections with subtle InwardContours background */}
        <div className="relative">
          <div
            aria-hidden="true"
            className="pointer-events-none sticky top-0 h-screen -mb-[100vh] z-0 overflow-hidden"
          >
            <InwardContours levels={10} speed={0.08} />
          </div>
          {/* Smooth top fade so InwardContours blends seamlessly from Home */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-x-0 top-0 h-24 z-[1]"
            style={{ background: "linear-gradient(to bottom, var(--color-bg), transparent)" }}
          />
          <div className="relative z-10 contour-readable">
            <AboutSection />
            <ServicesSection />
            <WorkSection />
            <ToolsMarquee />
            <ExperienceSection />
            <ContactSection />
          </div>
        </div>
      </main>
      <Footer />
    </>
  );
}
