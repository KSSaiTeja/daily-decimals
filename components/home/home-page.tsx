"use client";

import dynamic from "next/dynamic";
import { ScaledArtboardCanvas } from "@/components/layout/scaled-artboard-canvas";
import { design } from "@/lib/design/tokens";

const HomePageContent = dynamic(
  () =>
    import("./home-page-content").then((mod) => ({
      default: mod.HomePageContent,
    })),
  { ssr: true },
);

/**
 * Scales the 1728px design artboard on smaller viewports.
 * Full-page markup lives in {@link HomePageContent}.
 */
export function HomePage() {
  return (
    <ScaledArtboardCanvas>
      <div
        className="relative w-full bg-surface"
        style={{ height: design.canvasHeight }}
        data-figma-artboard
      >
        <HomePageContent />
      </div>
    </ScaledArtboardCanvas>
  );
}
