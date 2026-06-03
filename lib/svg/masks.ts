/**
 * CSS mask-image values for Figma mask layers.
 * Prefer these over inline SVG data URLs — same visual, smaller bundle, easier to tune.
 */
export const masks = {
  /** Circular avatar / collage clip (56.5125px artboard unit). */
  circle: "radial-gradient(circle, #000 99.9%, transparent 100%)",
  /** Horizontal edge fade — narrow band (12.5%–87.5% opaque). */
  fadeHorizontalNarrow:
    "linear-gradient(to right, transparent, #000 12.5%, #000 87.5%, transparent)",
  /** Horizontal edge fade — wide section. */
  fadeHorizontalWide:
    "linear-gradient(to right, transparent, #000 12.5%, #000 87.5%, transparent)",
  /** Horizontal edge fade — compact bar. */
  fadeHorizontalCompact:
    "linear-gradient(to right, transparent, #000 12.5%, #000 87.5%, transparent)",
  /** Vertical text box fade (bottom 45% visible). */
  fadeVerticalText: "linear-gradient(to bottom, transparent, #000 45%)",
  /** Large heading on dark cards — strong at top, dissolves into the section below. */
  contactHeadingFade:
    "linear-gradient(to bottom, #000 0%, #000 28%, rgba(0,0,0,0.55) 58%, transparent 92%)",
  /** Header bar vignette (matches Figma linear stops). */
  headerBarFade:
    "linear-gradient(to right, transparent 4%, #d9d9d9 50%, transparent 85%)",
} as const;

export type MaskName = keyof typeof masks;
