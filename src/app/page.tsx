"use client";

import { SectionBridge } from "@/components/graphic/SectionBridge";
import { HeroSequence } from "@/components/sections/HeroSequence";
import { KineticHeadings } from "@/components/layout/KineticHeadings";
import { Footer } from "@/components/layout/Footer";
import { ParadigmSection } from "@/components/sections/ParadigmSection";
import { AboutSection } from "@/components/sections/AboutSection";
import { HardwareSection } from "@/components/sections/HardwareSection";
import { EnquiriesSection } from "@/components/sections/EnquiriesSection";
import { CareersSection } from "@/components/sections/CareersSection";

export default function HomePage() {
  return (
    <div className="flex flex-col w-full overflow-hidden">
      {/* 1. HERO — scroll-driven assembly film */}
      <HeroSequence />
      <KineticHeadings />

      {/* 2. THE PARADIGM */}
      <ParadigmSection />

      {/* OTHER SECTIONS — small scroll-driven robotics scenes fill the gaps between them */}
      <SectionBridge variant="trace" />
      <AboutSection />
      <SectionBridge variant="peek" />
      <HardwareSection />
      <SectionBridge variant="gears" />
      <CareersSection />
      <SectionBridge variant="signal" />
      <EnquiriesSection />

      {/* FOOTER */}
      <Footer />
    </div>
  );
}
