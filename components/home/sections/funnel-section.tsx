"use client";

import { FunnelStickyView } from "@/components/home/funnel/funnel-sticky-view";
import { useFunnelSectionAnimations } from "@/components/home/funnel/section-animations";
import { sectionLayout } from "@/lib/design/section-layout";
import { useRef } from "react";

export function FunnelSection() {
  const trackRef = useRef<HTMLDivElement>(null);
  const stickyRef = useRef<HTMLDivElement>(null);

  useFunnelSectionAnimations({ trackRef, stickyRef });

  return (
    <div
      ref={trackRef}
      id="funnel"
      data-funnel-pin-track
      className="absolute left-0 z-10 w-[1728px]"
      style={{
        top: sectionLayout.funnel,
        minHeight: sectionLayout.funnelPinTrackHeight,
      }}
      data-name="Section - Funnel"
    >
      <div
        ref={stickyRef}
        data-funnel-sticky-viewport
        className="flex min-h-screen w-full items-center justify-center px-[64px]"
      >
        <FunnelStickyView />
      </div>
    </div>
  );
}
