"use client";

import dynamic from "next/dynamic";
import { ScaledArtboardCanvas } from "@/components/layout/scaled-artboard-canvas";
import { ScaledHeroCanvas } from "@/components/layout/scaled-hero-canvas";
import { HeroSection, HomeHeader, HomeNotch } from "@/components/home/sections";
import { design } from "@/lib/design/tokens";

const HomePageContent = dynamic(
  () =>
    import("./home-page-content").then((mod) => ({
      default: mod.HomePageContent,
    })),
  { ssr: true },
);

/**
 * Hero uses its own scaled 1728×1026 canvas so the Figma layout
 * (bottom-left copy, upper-right cards) stays pixel-identical while
 * shrinking proportionally on smaller viewports.
 */
export function HomePage() {
  return (
    <div className="bg-surface" data-name="Daily Decimals Website">
      <ScaledHeroCanvas>
        <div className="relative size-full">
          <HomeHeader />
          <HomeNotch />
          <HeroSection />
        </div>
      </ScaledHeroCanvas>

      <ScaledArtboardCanvas>
        <div
          className="relative w-full bg-surface"
          style={{ height: design.canvasHeight }}
          data-figma-artboard
        >
          <HomePageContent />
        </div>
      </ScaledArtboardCanvas>
    </div>
  );
}
