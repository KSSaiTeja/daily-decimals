import { SectionHeadingOffset } from "@/components/home/section-heading";

export function ProcessSectionHeader() {
  return (
    <div
      data-process-header
      className="flex w-full max-w-[1920px] shrink-0 flex-col gap-[18px]"
    >
      <div className="flex w-full flex-col items-start pt-[8px]">
        <p className="type-eyebrow-inverse" data-process-eyebrow>
          Our process
        </p>
      </div>

      <div className="flex w-full items-start">
        <SectionHeadingOffset />
        <div className="flex min-w-0 flex-1 flex-col gap-[12px]">
          <h2
            className="flex flex-nowrap items-baseline gap-[0.22em] whitespace-nowrap font-sans text-[clamp(2.25rem,3.6vw,4.25rem)] leading-[1.05] tracking-[-0.05em] text-white"
            data-process-title
          >
            <span className="font-semibold" data-process-title-lead>
              How we
            </span>
            <span className="font-bold" data-process-title-emphasis>
              work together
            </span>
          </h2>
          <p
            className="type-lead-inverse max-w-[520px] text-[clamp(1rem,1.25vw,1.25rem)] font-medium text-white/70"
            data-process-subtitle
          >
            A clear path from idea to launch.
          </p>
          <div
            className="mt-0.5 h-px w-full max-w-[520px] bg-gradient-to-r from-white/30 via-white/12 to-transparent"
            aria-hidden
          />
        </div>
      </div>
    </div>
  );
}
