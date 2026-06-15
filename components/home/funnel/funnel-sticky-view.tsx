"use client";

import { sectionShell } from "@/lib/design/section-typography";
import { FUNNEL_STAGES } from "./data";
import { FUNNEL_STRIP_GAP } from "./funnel-geometry";
import { FunnelContentPanel } from "./funnel-content-panel";
import { FunnelSectionHeader } from "./funnel-section-header";
import { FunnelStrip } from "./funnel-strip";

export function FunnelStickyView() {
  return (
    <div
      data-funnel-section
      className={`${sectionShell.content} ${sectionShell.sectionGap} ${sectionShell.topPad}`}
    >
      <FunnelSectionHeader />

      <div className="grid w-full grid-cols-[minmax(0,500px)_1fr] items-center gap-[112px]">
        <div
          data-funnel-strips
          className="flex flex-col"
          style={{ gap: FUNNEL_STRIP_GAP }}
        >
          {FUNNEL_STAGES.map((stage, index) => (
            <FunnelStrip key={stage.number} stage={stage} index={index} />
          ))}
        </div>

        <div className="relative min-h-[440px] border-l border-line/70 pl-[80px]">
          <div
            data-funnel-progress
            className="absolute -left-px top-1/2 h-[220px] w-[3px] -translate-y-1/2 overflow-hidden rounded-full bg-[#d8d6d2]"
            aria-hidden
          >
            <div
              data-funnel-progress-fill
              className="absolute left-0 top-0 w-full rounded-full bg-brand"
              style={{ height: "20%" }}
            />
          </div>

          <p
            data-funnel-stage-counter
            className="mb-[40px] font-sans text-[13px] font-semibold uppercase tracking-[0.16em] text-ink-muted"
          >
            Stage 01 of 05
          </p>

          <div data-funnel-content-stage className="relative min-h-[360px]">
            {FUNNEL_STAGES.map((stage, index) => (
              <FunnelContentPanel key={stage.number} stage={stage} index={index} />
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
