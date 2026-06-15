import type { FunnelStage } from "./data";

type FunnelContentPanelProps = {
  stage: FunnelStage;
  index: number;
};

export function FunnelContentPanel({ stage, index }: FunnelContentPanelProps) {
  return (
    <div
      data-funnel-content
      data-funnel-content-index={index}
      className="absolute inset-0 flex flex-col justify-center gap-[24px] will-change-[opacity,transform,filter]"
    >
      <div className="flex items-center gap-[16px]">
        <span data-funnel-content-number className="type-accent-number">
          {stage.number}
        </span>
        <span className="h-px w-[48px] bg-brand/35" aria-hidden />
      </div>

      <p className="type-kicker">{stage.title}</p>

      <h3 data-funnel-content-heading className="type-quote max-w-[540px]">
        {stage.heading}
      </h3>

      <p
        data-funnel-content-description
        className="type-lead max-w-[500px]"
      >
        {stage.description}
      </p>
    </div>
  );
}
