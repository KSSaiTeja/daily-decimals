"use client";

import { IndustriesSectionView } from "@/components/home/industries/industries-section-view";
import { useIndustriesSectionAnimations } from "@/components/home/industries/section-animations";
import { sectionLayout } from "@/lib/design/section-layout";
import { sectionShell } from "@/lib/design/section-typography";

export function IndustriesSection() {
  const { sectionRef } = useIndustriesSectionAnimations();

  return (
    <div
      ref={sectionRef}
      id="industries"
      className={sectionShell.artboard}
      style={{ top: sectionLayout.industries }}
      data-name="Section - Industries"
    >
      <IndustriesSectionView />
    </div>
  );
}
