import svgPaths from "@/lib/svg-paths";

export function AvailabilityPill() {
  return (
    <div className="relative flex h-[36px] w-full justify-center">
      <div className="relative flex h-[36px] w-[342px] items-center justify-center">
        <svg
          className="absolute inset-0 size-full"
          viewBox="0 0 342 36"
          fill="none"
          preserveAspectRatio="none"
          aria-hidden
        >
          <path d={svgPaths.p2cbc6d00} fill="rgba(12,12,12,0.82)" />
        </svg>
        <span
          className="absolute left-[77px] top-[15px] size-[8px] rounded-full bg-[#61c554]"
          aria-hidden
        />
        <p className="relative z-10 pl-2 text-[14px] leading-[20px] tracking-[-0.14px] text-white">
          Available for New Projects
        </p>
      </div>
    </div>
  );
}
