import { sectionLayout } from "@/lib/design/section-layout";

/** Figma artboard: Daily Decimals Website (node 15:2278) */
export const design = {
  canvasWidth: 1728,
  canvasHeight: sectionLayout.artboardCanvasHeight,
  contentInset: 64,
  contentWidth: 1600,
  colors: {
    surface: "#f0f0f0",
    surfaceElevated: "#f1f1f1",
    brand: "#ff4d00",
    ink: "#131313",
    inkMuted: "#53555a",
    inkSubtle: "#5c5c5c",
    inkFaint: "#6f6f6f",
    inkCaption: "#828487",
    line: "#d6dbdc",
    availableDot: "#61c554",
    slotsAvailable: "#09c300",
  },
  fonts: {
    heroDisplay: "'Inter', sans-serif", // SF Pro Rounded fallback in export
    sans: "'Inter', sans-serif",
    display: "'Cal Sans', 'Inter', sans-serif",
  },
} as const;
