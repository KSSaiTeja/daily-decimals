"use client";

import { RibbonBarsSection } from "@/components/home/ribbon/bars-section";
import {
  AboutSection,
  IndustriesSection,
  AdvantagesSection,
  ContactSection,
  FooterCtaSection,
  FunnelSection,
  ProcessSection,
  ServicesSection,
  TestimonialsSection,
} from "@/components/home/sections";

/** Scaled artboard sections (hero + header render outside the canvas). */
export function HomePageContent() {
  return (
    <div className="relative size-full">
      <RibbonBarsSection />
      <AboutSection />
      <IndustriesSection />
      <FunnelSection />
      <ServicesSection />
      <AdvantagesSection />
      <ProcessSection />
      <TestimonialsSection />
      <ContactSection />
      <FooterCtaSection />
    </div>
  );
}
