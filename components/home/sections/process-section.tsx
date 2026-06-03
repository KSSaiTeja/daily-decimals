"use client";

import { ProcessSectionFrame } from "@/components/home/generated/figma-home.generated";
import { useProcessSectionAnimations } from "@/components/home/process/section-animations";
import { sectionLayout } from "@/lib/design/section-layout";
import { useRef } from "react";

export function ProcessSection() {
  const trackRef = useRef<HTMLDivElement>(null);
  const stickyRef = useRef<HTMLDivElement>(null);

  useProcessSectionAnimations({ trackRef, stickyRef });

  return (
    <div
      ref={trackRef}
      id="process"
      data-process-pin-track
      className="absolute left-0 z-20 w-[1728px]"
      style={{
        top: sectionLayout.process,
        minHeight: sectionLayout.processPinTrackHeight,
      }}
    >
      <div
        ref={stickyRef}
        data-process-sticky-viewport
        className="flex min-h-screen w-full items-center justify-center"
      >
        <ProcessSectionFrame />
      </div>
    </div>
  );
}
