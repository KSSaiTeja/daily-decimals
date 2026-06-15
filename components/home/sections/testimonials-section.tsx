"use client";

import { TestimonialsSectionView } from "@/components/home/testimonials/testimonials-section-view";
import {
  TESTIMONIALS_SECTION_ARTBOARD_HEIGHT,
  sectionLayout,
} from "@/lib/design/section-layout";
import { sectionShell } from "@/lib/design/section-typography";

export function TestimonialsSection() {
  return (
    <div
      id="testimonials"
      className={`${sectionShell.artboard} relative z-30 overflow-visible bg-surface`}
      style={{
        top: sectionLayout.testimonials,
        minHeight: TESTIMONIALS_SECTION_ARTBOARD_HEIGHT,
      }}
      data-name="Section - Testimonials"
    >
      <TestimonialsSectionView />
    </div>
  );
}
