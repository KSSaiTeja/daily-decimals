"use client";

import { SectionHeading, SectionHeadingOffset } from "@/components/home/section-heading";
import { sectionShell } from "@/lib/design/section-typography";
import { useCallback, useRef, useState } from "react";
import { TESTIMONIALS } from "./data";
import { NavArrow } from "./nav-arrow";
import { TestimonialQuoteMark } from "./quote-mark";
import { useTestimonialsSectionAnimations } from "./section-animations";

export function TestimonialsSectionView() {
  const [index, setIndex] = useState(0);
  const slideRef = useRef<HTMLDivElement>(null);
  const { sectionRef, animateTestimonialSlide } = useTestimonialsSectionAnimations({
    slideRef,
  });

  const testimonial = TESTIMONIALS[index];
  const total = TESTIMONIALS.length;

  const goTo = useCallback(
    (nextIndex: number) => {
      setIndex(((nextIndex % total) + total) % total);
      requestAnimationFrame(() => {
        requestAnimationFrame(() => animateTestimonialSlide());
      });
    },
    [animateTestimonialSlide, total],
  );

  const goPrev = useCallback(() => goTo(index - 1), [goTo, index]);
  const goNext = useCallback(() => goTo(index + 1), [goTo, index]);

  return (
    <div
      ref={sectionRef}
      data-testimonials-section
      className={`${sectionShell.content} ${sectionShell.sectionGap} ${sectionShell.topPad}`}
    >
      <SectionHeading
        eyebrow="Client voices"
        titleLead="Proof from"
        titleEmphasis="real partners"
        subtitle="Feedback that fuels our work."
        eyebrowDataAttr="data-testimonials-eyebrow"
        titleLeadDataAttr="data-testimonials-title-lead"
        titleEmphasisDataAttr="data-testimonials-title-emphasis"
        titleWrapperDataAttr="data-testimonials-title"
        subtitleDataAttr="data-testimonials-subtitle"
      />

      <div className="flex w-full flex-col gap-[10px]">
        <div
          ref={slideRef}
          data-testimonials-slide
          className="flex w-full items-start gap-[10px]"
        >
          <SectionHeadingOffset />

          <div
            data-testimonials-person
            className="w-[310px] shrink-0 pt-[66px]"
          >
            <div className="flex w-[310px] flex-col gap-[16px]">
              <div
                className="flex aspect-square w-[96px] items-center justify-center overflow-hidden rounded-full"
                style={{ background: testimonial.avatarGradient }}
                aria-hidden
              >
                <span className="type-title font-semibold text-white">
                  {testimonial.initials}
                </span>
              </div>
              <div className="flex flex-col">
                <p className="type-body-md whitespace-nowrap font-semibold">
                  {testimonial.name}
                </p>
                <p className="type-caption font-medium">
                  {testimonial.role}, {testimonial.company}
                </p>
              </div>
            </div>
          </div>

          <div
            data-testimonials-copy
            className="flex min-w-0 flex-1 flex-col gap-[22px]"
          >
            <TestimonialQuoteMark />
            <div className="flex w-full flex-col gap-[36px]">
              <div className="max-w-full pr-[48px]">
                <p key={`${testimonial.id}-quote`} className="type-quote">
                  {testimonial.quote}
                </p>
              </div>
              <p key={`${testimonial.id}-context`} className="type-lead max-w-[670px]">
                {testimonial.context}
              </p>
            </div>
          </div>
        </div>

        <div
          data-testimonials-nav
          className="flex w-full items-center gap-[10px] pt-[50px]"
        >
          <SectionHeadingOffset />
          <div className="flex gap-[20px]">
            <NavArrow direction="prev" label="Previous testimonial" onClick={goPrev} />
            <NavArrow direction="next" label="Next testimonial" onClick={goNext} />
          </div>
        </div>
      </div>
    </div>
  );
}
