"use client";

import { TestimonialsSectionView } from "@/components/home/testimonials/testimonials-section-view";
import { sectionLayout } from "@/lib/design/section-layout";

export function TestimonialsSection() {
  return (
    <div
      id="testimonials"
      className="absolute left-0 right-0 flex w-full flex-col items-center overflow-visible"
      style={{ top: sectionLayout.testimonials }}
      data-name="Section - Testimonials"
    >
      <TestimonialsSectionView />
    </div>
  );
}
