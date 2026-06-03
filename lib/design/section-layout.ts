/**
 * Vertical section anchors on the 1728px Figma artboard.
 * Gaps are scaled from the original export for better breathing space.
 */

const HERO_END_Y = 1026;

/** Original pixel gaps between section start anchors (Figma export). */
const ORIGINAL_GAPS = [
  61, // hero → ribbon bars
  339, // ribbon bars → about
  948, // about → services
  984, // services → process
  1207, // process → testimonials
  640, // testimonials → advantages (extra room for quote + nav)
  1375.45, // advantages → contact block
  872,
  1071,
] as const;

/** 1 = original Figma spacing, 2 = doubled spacing. */
const SECTION_GAP_MULTIPLIER = 1.2;

function buildAnchors() {
  const anchors: number[] = [HERO_END_Y];
  let y = HERO_END_Y;
  for (const gap of ORIGINAL_GAPS) {
    y += gap * SECTION_GAP_MULTIPLIER;
    anchors.push(y);
  }
  return anchors;
}

const anchors = buildAnchors();

/** Artboard scroll length for pinned methodology reveals (~2.75 viewport heights at scale 1). */
export const PROCESS_PIN_TRACK_HEIGHT = 4800;

const processY = anchors[4];
const processPinEndY = processY + PROCESS_PIN_TRACK_HEIGHT;
const testimonialGapAfterPin = 100;

/** Sections after process keep their original spacing from testimonials onward. */
const testimonialsY = processPinEndY + testimonialGapAfterPin;
const advantagesY = testimonialsY + (anchors[6] - anchors[5]);

/** Artboard stack from advantages top through bento (matches export layout). */
const ADVANTAGES_CONTENT_HEIGHT = 1310;
/** Gap between advantages block and Let's Connect. */
const ADVANTAGES_TO_CONTACT_GAP = 80;

const contactY = advantagesY + ADVANTAGES_CONTENT_HEIGHT + ADVANTAGES_TO_CONTACT_GAP;
/** Figma gap index 7: contact block → footer (anchors only has indices 0–8). */
const contactToFooterGap = ORIGINAL_GAPS[7] * SECTION_GAP_MULTIPLIER;
const footerY = contactY + contactToFooterGap;

/**
 * Artboard height of the custom Let's Connect contact card (px).
 * Keep in sync with `components/home/sections/contact-section.tsx` layout.
 */
export const CONTACT_BLOCK_ARTBOARD_HEIGHT = 1008;

/** Footer card (564px) + desktop wrapper padding (8px × 2). */
export const FOOTER_CARD_ARTBOARD_HEIGHT = 580;

/** Visual gap between contact card bottom and footer card top. */
const gapAboveFooter = Math.max(
  0,
  contactToFooterGap - CONTACT_BLOCK_ARTBOARD_HEIGHT,
);

/** Space reclaimed vs old layout (unused FAQ band + tighter advantages gap). */
const contactPullUpPx =
  ORIGINAL_GAPS[6] * SECTION_GAP_MULTIPLIER + (96 - ADVANTAGES_TO_CONTACT_GAP);

const container126Y = contactY;
const container143Y = contactY;
const container158Y = footerY;

const baseCanvasHeight = Math.ceil(
  9634 +
    ORIGINAL_GAPS.reduce(
      (sum, gap) => sum + gap * (SECTION_GAP_MULTIPLIER - 1),
      0,
    ),
);

/** Extra artboard height from expanding the process pin track vs the original process→testimonials gap. */
const processPinCanvasDelta =
  processPinEndY + testimonialGapAfterPin - anchors[5];

/** Tighter tail vs raw Figma (contact follows advantages, footer follows contact). */
const tailLayoutDelta =
  contactY - (advantagesY + (anchors[7] - anchors[6]) * SECTION_GAP_MULTIPLIER);

/** Footer bottom + matching tail pad (balanced with gap above the footer). */
const footerTailCanvasHeight =
  footerY + FOOTER_CARD_ARTBOARD_HEIGHT + gapAboveFooter;

const legacyCanvasHeight =
  baseCanvasHeight + processPinCanvasDelta + tailLayoutDelta - contactPullUpPx;

export const sectionLayout = {
  ribbonBars: anchors[1],
  about: anchors[2],
  services: anchors[3],
  process: processY,
  processPinTrackHeight: PROCESS_PIN_TRACK_HEIGHT,
  testimonials: testimonialsY,
  advantages: advantagesY,
  faq: contactY,
  contact: contactY,
  container126: container126Y,
  container143: container143Y,
  container158: container158Y,
  footer: footerY,
  /** Footnote sits just below ribbon anchor in the hero transition. */
  footnote: anchors[1] + 5,
  canvasHeight: Math.max(legacyCanvasHeight, footerTailCanvasHeight),
  gapAboveFooter,
  footerTailPad: gapAboveFooter,
} as const;

/** Pin track height in artboard px for a given viewport scale (keeps ~2.75vh of document scroll). */
export function getProcessPinTrackHeight(
  viewportHeight: number,
  artboardScale: number,
) {
  const scale = artboardScale > 0 ? artboardScale : 1;
  return Math.round((2.75 * viewportHeight) / scale);
}
