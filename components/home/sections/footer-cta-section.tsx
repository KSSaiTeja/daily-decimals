"use client";

import { FooterCtaSectionFrame } from "@/components/home/generated/figma-home.generated";
import { useFooterSectionAnimations } from "@/components/home/footer/section-animations";

export function FooterCtaSection() {
  const { sectionRef } = useFooterSectionAnimations();

  return <FooterCtaSectionFrame sectionRef={sectionRef} />;
}
