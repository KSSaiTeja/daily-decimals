import type { FunnelStage } from "./data";
import { FUNNEL_STRIP_HEIGHT, FUNNEL_STRIP_WIDTH, getFunnelStripClip } from "./funnel-geometry";

type FunnelStripProps = {
  stage: FunnelStage;
  index: number;
};

export function FunnelStrip({ stage, index }: FunnelStripProps) {
  const stripWidth = FUNNEL_STRIP_WIDTH - index * 42;

  return (
    <div
      data-funnel-strip
      data-funnel-strip-index={index}
      className="relative flex items-center will-change-transform"
      style={{
        height: FUNNEL_STRIP_HEIGHT,
        width: stripWidth,
        clipPath: getFunnelStripClip(index),
      }}
    >
      <div
        data-funnel-strip-fill
        className="absolute inset-0 rounded-[2px]"
        aria-hidden
      />
      <div className="relative z-10 flex items-center gap-[18px] px-[30px]">
        <span data-funnel-strip-number className="type-title font-semibold leading-none">
          {stage.number}
        </span>
        <span data-funnel-strip-label className="type-kicker text-[0.75rem] tracking-[0.14em]">
          {stage.title}
        </span>
      </div>
    </div>
  );
}
