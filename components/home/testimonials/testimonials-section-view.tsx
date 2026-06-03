"use client";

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
      className="flex w-full flex-col items-center overflow-visible"
    >
      <div className="flex w-full flex-col items-center px-[64px] pb-[40px]">
        <div className="flex w-full max-w-[1920px] flex-col gap-[20px] pt-[8px]">
          <div data-testimonials-heading className="overflow-visible">
            <p className="font-['Inter',sans-serif] text-[24px] font-bold leading-[28px] tracking-[-0.32px] text-black">
              WHAT CLIENTS ARE SAYING
            </p>
          </div>
          <div data-testimonials-subtitle className="max-w-[270px]">
            <p className="font-['Inter',sans-serif] text-[20px] font-medium leading-[22px] tracking-[-0.48px] text-[#828487]">
              Our clients&apos; feedback fuels our drive for excellence.
            </p>
          </div>
        </div>

        <div className="flex w-[1583px] max-w-[1920px] flex-col gap-[10px]">
          <div
            ref={slideRef}
            data-testimonials-slide
            className="flex w-full items-start justify-center gap-[10px] overflow-visible"
          >
            <div
              data-testimonials-person
              className="w-[393.25px] shrink-0 overflow-visible pt-[66px]"
            >
              <div className="flex w-[310.66px] min-w-[111px] flex-col gap-[16px]">
                <div
                  className="flex aspect-square w-[96px] items-center justify-center overflow-hidden rounded-full"
                  style={{ background: testimonial.avatarGradient }}
                  aria-hidden
                >
                  <span className="font-['Inter',sans-serif] text-[28px] font-semibold tracking-[-0.02em] text-white">
                    {testimonial.initials}
                  </span>
                </div>
                <div className="flex flex-col">
                  <p className="whitespace-nowrap font-['Inter',sans-serif] text-[16px] font-semibold leading-[22px] tracking-[-0.48px] text-black">
                    {testimonial.name}
                  </p>
                  <p className="font-['Inter',sans-serif] text-[16px] font-medium leading-[22px] tracking-[-0.48px] text-[#828487]">
                    {testimonial.role}, {testimonial.company}
                  </p>
                </div>
              </div>
            </div>

            <div
              data-testimonials-copy
              className="flex w-[1179.75px] flex-col gap-[22px] overflow-visible"
            >
              <TestimonialQuoteMark />
              <div className="flex w-full flex-col gap-[36px]">
                <div className="pr-[100px]">
                  <p
                    key={`${testimonial.id}-quote`}
                    className="font-['Inter',sans-serif] text-[42px] font-semibold leading-[52px] tracking-[-1.26px] text-black"
                  >
                    {testimonial.quote}
                  </p>
                </div>
                <div className="w-[670px] max-w-full">
                  <p
                    key={`${testimonial.id}-context`}
                    className="font-['Inter',sans-serif] text-[24px] font-medium leading-[32px] tracking-[-0.72px] text-[#828487]"
                  >
                    {testimonial.context}
                  </p>
                </div>
              </div>
            </div>
          </div>

          <div
            data-testimonials-nav
            className="flex w-full items-center justify-center gap-[10px] pt-[50px]"
          >
            <div className="h-[16px] w-[393.25px] shrink-0" aria-hidden />
            <div className="flex w-[1179.75px] gap-[20px]">
              <NavArrow direction="prev" label="Previous testimonial" onClick={goPrev} />
              <NavArrow direction="next" label="Next testimonial" onClick={goNext} />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
