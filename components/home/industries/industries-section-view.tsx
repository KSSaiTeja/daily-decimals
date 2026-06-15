"use client";

import { SectionHeadingOffset } from "@/components/home/section-heading";
import { sectionShell } from "@/lib/design/section-typography";
import { IndustriesList } from "./industries-list";
import { IndustriesSectionHeader } from "./industries-section-header";

export function IndustriesSectionView() {
  return (
    <div
      data-industries-section
      className={`${sectionShell.content} ${sectionShell.sectionGap} ${sectionShell.topPad}`}
    >
      <IndustriesSectionHeader />

      <div className="flex w-full items-start">
        <SectionHeadingOffset />
        <div
          data-industries-panel
          className="relative min-w-0 flex-1 overflow-hidden rounded-[20px] px-[72px] py-[64px] ring-1 ring-ink/[0.08]"
          style={{
            background:
              "linear-gradient(152deg, #181818 0%, #131313 52%, #17130f 100%)",
          }}
        >
          <div
            className="pointer-events-none absolute -right-[6%] -top-[20%] h-[380px] w-[380px] rounded-full opacity-[0.12]"
            aria-hidden
            style={{
              background:
                "radial-gradient(circle, rgba(255,77,0,0.55) 0%, transparent 68%)",
            }}
          />

          <div
            className="pointer-events-none absolute left-[72px] top-0 h-[4px] w-[88px] bg-brand"
            aria-hidden
          />

          <div className="relative">
            <IndustriesList />
          </div>
        </div>
      </div>
    </div>
  );
}
