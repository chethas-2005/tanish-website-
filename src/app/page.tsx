import { HeroSection } from "@/sections/hero-section";
import { WhyChooseSection } from "@/sections/why-choose-section";
import { OurProcessSection } from "@/sections/our-process-section";
import { ContactSection } from "@/sections/contact-section";

/**
 * Tanish — Single-page scrollable layered experience.
 * Architecture:
 *   PAGE 1: Hero (Landing)
 *   PAGE 2: Sector Overview (Front Cloth / Cover)
 *     └─> Cloth / Thread Tearing Reveal ──> PAGE 5: Detailed Sectors (Hidden Layer Behind Page 2)
 *   PAGE 3: Process Overview (Front Cloth / Cover)
 *     └─> Cloth / Thread Tearing Reveal ──> PAGE 6: Detailed Process (Hidden Layer Behind Page 3)
 *   PAGE 4: Contact & Front-Level Content
 */
export default function Home() {
  return (
    <main className="w-full overflow-x-hidden">
      {/* PAGE 1 — Hero / Landing */}
      <HeroSection />

      {/* PAGE 2 + PAGE 5 — Sector Overview (Cloth Cover) + Detailed Sectors Behind */}
      <WhyChooseSection />

      {/* PAGE 3 + PAGE 6 — Process Overview (Cloth Cover) + Detailed Process Behind */}
      <OurProcessSection />

      {/* PAGE 4 — Contact & Front-Level Content */}
      <ContactSection />
    </main>
  );
}
