/**
 * Service Lottie configuration — one entry per services tab.
 *
 * Swap `src` / `background` per tab when dedicated animations are ready.
 * Shared mask settings apply to every tab automatically.
 */

export type ServiceLottieLabel =
  | "Strategy"
  | "Design"
  | "Content"
  | "Performance"
  | "Product"
  | "Media";

export type ServiceLottieConfig = {
  src: string;
  background: string;
  inset: string;
  bottomClipPercent: number;
  fadeLengthPercent: number;
};

const LOTTIE_MASK = {
  bottomClipPercent: 18,
  fadeLengthPercent: 42,
} as const;

/** Source files in `public/lottie/` — reuse until per-tab assets exist. */
const LOTTIE_ASSETS = {
  webDesign: {
    src: "/lottie/Web%20Design.json",
    background: "#E9E9E9",
    inset: "2%",
  },
  brandDesign: {
    src: "/lottie/Branding.json",
    background: "#F5F5F5",
    inset: "2%",
  },
} as const;

function lottieForTab(asset: keyof typeof LOTTIE_ASSETS): ServiceLottieConfig {
  return { ...LOTTIE_ASSETS[asset], ...LOTTIE_MASK };
}

/** Per-tab Lottie presentation. Placeholder tabs reuse the two current exports. */
export const SERVICE_LOTTIE: Record<ServiceLottieLabel, ServiceLottieConfig> = {
  Strategy: lottieForTab("webDesign"),
  Design: lottieForTab("brandDesign"),
  Content: lottieForTab("brandDesign"),
  Performance: lottieForTab("webDesign"),
  Product: lottieForTab("webDesign"),
  Media: lottieForTab("brandDesign"),
};

export const SERVICE_LOTTIE_LABELS = Object.keys(SERVICE_LOTTIE) as ServiceLottieLabel[];

export function isServiceLottieLabel(label: string): label is ServiceLottieLabel {
  return label in SERVICE_LOTTIE;
}

export function getServiceLottieSources() {
  return [...new Set(Object.values(SERVICE_LOTTIE).map((config) => config.src))];
}

/** Extra overlay strength (+0–1) applied across the fade for a tighter blend. */
const MASK_INTENSITY_BOOST = 0.08;

/** Ease-out opacity stops within the bottom blend band (position 0–1, overlay strength 0–1). */
const BLEND_STOPS_BASE: ReadonlyArray<readonly [number, number]> = [
  [0, 0],
  [0.08, 0.02],
  [0.18, 0.06],
  [0.3, 0.12],
  [0.42, 0.2],
  [0.54, 0.32],
  [0.64, 0.45],
  [0.73, 0.58],
  [0.8, 0.7],
  [0.86, 0.8],
  [0.91, 0.88],
  [0.95, 0.94],
  [1, 1],
];

function blendOpacity(opacity: number) {
  if (opacity <= 0) return 0;
  return Math.min(1, opacity + MASK_INTENSITY_BOOST);
}

const BLEND_STOPS: ReadonlyArray<readonly [number, number]> = BLEND_STOPS_BASE.map(
  ([position, opacity]) => [position, blendOpacity(opacity)] as const,
);

function alphaHex(opacity: number) {
  return Math.round(opacity * 255)
    .toString(16)
    .padStart(2, "0");
}

function blendBandHeight(clipPercent: number, fadeLength: number) {
  return clipPercent + fadeLength;
}

/** Overlay gradient inside the bottom band — transparent → background. */
export function lottieBottomBlendGradient(background: string) {
  const stops = BLEND_STOPS.map(([position, opacity]) => {
    if (opacity <= 0) return `transparent ${position * 100}%`;
    return `${background}${alphaHex(opacity)} ${position * 100}%`;
  });

  return `linear-gradient(to bottom, ${stops.join(", ")})`;
}

/** Full-height mask synced with the overlay for a sharper, smoother dissolve. */
export function lottieAnimationMask(clipPercent: number, fadeLength: number) {
  const band = blendBandHeight(clipPercent, fadeLength);
  const visibleUntil = 100 - band;

  const fadeStops = BLEND_STOPS.map(([position, overlayStrength]) => {
    const y = visibleUntil + position * band;
    const visibility = 1 - overlayStrength;
    return `rgba(0,0,0,${visibility.toFixed(3)}) ${y.toFixed(2)}%`;
  });

  return `linear-gradient(to bottom, #000 0%, #000 ${visibleUntil}%, ${fadeStops.join(", ")})`;
}

export function lottieBlendBandHeight(clipPercent: number, fadeLength: number) {
  return blendBandHeight(clipPercent, fadeLength);
}
