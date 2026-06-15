/**
 * Vertical section anchors on the 1728px Figma artboard.
 * Gaps are scaled from the original export for better breathing space.
 */

/** Hero block height on the original 1728px artboard (header + headline + cards + logos). */
export const HERO_ARTBOARD_HEIGHT = 1026;

const HERO_END_Y = HERO_ARTBOARD_HEIGHT;

/** Original pixel gaps between section start anchors (Figma export). */
const ORIGINAL_GAPS = [
  61, // hero → ribbon bars
  339, // ribbon bars → about
  948, // about → services (legacy; funnel now sits in this band)
  984, // services → advantages
  1207, // advantages → process (legacy index)
  640, // process → testimonials (legacy index)
  1375.45, // contact area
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

/**
 * About block height on the artboard.
 * Keep in sync with `AboutSectionFrame` in figma-home.generated.tsx.
 */
export const ABOUT_SECTION_ARTBOARD_HEIGHT = 980;

/** Pinned funnel scroll length (~2.75 viewport heights at scale 1). */
export const FUNNEL_PIN_TRACK_HEIGHT = 4200;

/**
 * Industries grid block below About.
 * Keep in sync with `components/home/industries/industries-section-view.tsx`.
 */
export const INDUSTRIES_SECTION_ARTBOARD_HEIGHT = 800;

const aboutY = anchors[2];
const aboutToIndustriesGap = 100;
const industriesY = aboutY + ABOUT_SECTION_ARTBOARD_HEIGHT + aboutToIndustriesGap;
const industriesToFunnelGap = 100;
const funnelY =
  industriesY + INDUSTRIES_SECTION_ARTBOARD_HEIGHT + industriesToFunnelGap;
const funnelPinEndY = funnelY + FUNNEL_PIN_TRACK_HEIGHT;
const funnelToServicesGap = 120;
const servicesY = funnelPinEndY + funnelToServicesGap;

const advantagesY = servicesY + ORIGINAL_GAPS[3] * SECTION_GAP_MULTIPLIER;

/**
 * Artboard stack from advantages top through bento.
 * Heading (~342px) + section gap (56px) + bento at 1600px width (aspect 1583/1007 ≈ 1017px).
 */
const ADVANTAGES_CONTENT_HEIGHT = 1415;
const ADVANTAGES_TO_PROCESS_GAP = 120;

const processY = advantagesY + ADVANTAGES_CONTENT_HEIGHT + ADVANTAGES_TO_PROCESS_GAP;
const processPinEndY = processY + PROCESS_PIN_TRACK_HEIGHT;
const PROCESS_TO_TESTIMONIALS_GAP = 120;

const testimonialsY = processPinEndY + PROCESS_TO_TESTIMONIALS_GAP;

/**
 * Measured stack height for the testimonials block (heading + slide + nav).
 * Keep in sync with `components/home/testimonials/testimonials-section-view.tsx`.
 */
export const TESTIMONIALS_SECTION_ARTBOARD_HEIGHT = 920;

/** Breathing room between testimonials content and the contact card. */
const TESTIMONIALS_TO_CONTACT_GAP = 120;

const contactY =
  testimonialsY + TESTIMONIALS_SECTION_ARTBOARD_HEIGHT + TESTIMONIALS_TO_CONTACT_GAP;

/** Figma gap index 7: contact block top → footer top. */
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

/** Balanced pad below the footer card (matches gap above footer visually). */
const FOOTER_TAIL_PAD = gapAboveFooter;

const container126Y = contactY;
const container143Y = contactY;
const container158Y = footerY;

/** Rebases artboard Y coords after the responsive hero lives outside the scaled canvas. */
function artboardY(y: number) {
  return y - HERO_ARTBOARD_HEIGHT;
}

const fullCanvasHeight =
  footerY + FOOTER_CARD_ARTBOARD_HEIGHT + FOOTER_TAIL_PAD;

export const sectionLayout = {
  ribbonBars: artboardY(anchors[1]),
  about: artboardY(aboutY),
  industries: artboardY(industriesY),
  funnel: artboardY(funnelY),
  funnelPinTrackHeight: FUNNEL_PIN_TRACK_HEIGHT,
  services: artboardY(servicesY),
  process: artboardY(processY),
  processPinTrackHeight: PROCESS_PIN_TRACK_HEIGHT,
  testimonials: artboardY(testimonialsY),
  advantages: artboardY(advantagesY),
  faq: artboardY(contactY),
  contact: artboardY(contactY),
  container126: artboardY(container126Y),
  container143: artboardY(container143Y),
  container158: artboardY(container158Y),
  footer: artboardY(footerY),
  footnote: artboardY(anchors[1] + 5),
  /** Height of the scaled artboard (everything below the responsive hero). */
  artboardCanvasHeight: artboardY(fullCanvasHeight),
  /** Original full-page artboard height including hero (legacy reference). */
  fullCanvasHeight,
  gapAboveFooter,
  footerTailPad: FOOTER_TAIL_PAD,
} as const;

/** Pin track height in artboard px for a given viewport scale (keeps ~2.75vh of document scroll). */
export function getProcessPinTrackHeight(
  viewportHeight: number,
  artboardScale: number,
) {
  const scale = artboardScale > 0 ? artboardScale : 1;
  return Math.round((2.75 * viewportHeight) / scale);
}

export function getFunnelPinTrackHeight(
  viewportHeight: number,
  artboardScale: number,
) {
  const scale = artboardScale > 0 ? artboardScale : 1;
  return Math.round((3.15 * viewportHeight) / scale);
}
