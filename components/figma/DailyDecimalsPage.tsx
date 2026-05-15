"use client";

import { FigmaScaleCanvas } from "@/components/layout/FigmaScaleCanvas";
import { design } from "@/lib/design-tokens";
import { DailyDecimalsWebsite } from "./DailyDecimalsWebsite";

/**
 * Page shell: scales the 1728×9634 Figma artboard.
 * UI markup lives in DailyDecimalsWebsite (Figma Make export).
 */
export function DailyDecimalsPage() {
  return (
    <FigmaScaleCanvas>
      <div
        className="relative w-full bg-[#f0f0f0]"
        style={{ height: design.canvasHeight }}
      >
        <DailyDecimalsWebsite />
      </div>
    </FigmaScaleCanvas>
  );
}
