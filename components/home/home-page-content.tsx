"use client";

import { RibbonBarsSection } from "@/components/home/ribbon/bars-section";
import {
  AboutSection,
  AdvantagesSection,
  ContactSection,
  FooterCtaSection,
  HeroSection,
  HomeHeader,
  HomeNotch,
  ProcessSection,
  ServicesSection,
  TestimonialsSection,
} from "@/components/home/sections";

/** High-level page composition. Section internals live under `home/sections` + `home/internal`. */
export function HomePageContent() {
  return (
    <div className="bg-surface relative size-full" data-name="Daily Decimals Website">
      <HomeHeader />
      <HomeNotch />
      <HeroSection />
      <RibbonBarsSection />
      <AboutSection />
      <ServicesSection />
      <ProcessSection />
      <TestimonialsSection />
      <ContactSection />
      <FooterCtaSection />
      <AdvantagesSection />
    </div>
  );
}
