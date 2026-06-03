import { svgPaths } from "@/lib/svg";

export function TestimonialQuoteMark() {
  return (
    <div className="flex h-[35px] w-[40px] shrink-0 flex-col items-start justify-center">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 40 35" aria-hidden>
        <path d={svgPaths.faqChevronGlow} fill="#FF4D00" opacity={0.2} />
      </svg>
    </div>
  );
}
