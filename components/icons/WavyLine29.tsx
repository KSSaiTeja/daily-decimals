import svgPaths from "@/lib/svg-paths";

type WavyLine29Props = {
  className?: string;
};

/** Figma symbol 16:2035 — sun accent in hero headline */
export function WavyLine29({ className }: WavyLine29Props) {
  return (
    <div
      className={className ?? "relative size-[71.174px] overflow-clip"}
      aria-hidden
    >
      <svg
        className="absolute inset-0 size-full"
        viewBox="0 0 20.5311 27.6215"
        fill="none"
        preserveAspectRatio="none"
      >
        <path d={svgPaths.pe371b80} fill="#FF4D00" />
      </svg>
    </div>
  );
}
