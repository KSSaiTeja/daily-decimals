/**
 * Shared section heading layout — keep all major blocks on the same grid.
 * Matches the Figma artboard offset used across About, Funnel, Industries, etc.
 */
export const SECTION_HEADING_OFFSET_PX = 395.75;

export const sectionHeadingLayout = {
  offset: "w-[395.75px]",
  blockGap: "gap-[64px]",
  contentGap: "gap-[20px]",
  topPad: "pt-[40px]",
  maxWidth: "max-w-[1920px]",
} as const;

/** Shared artboard section shell — padding, width, vertical rhythm between heading + body */
export const sectionShell = {
  artboard: "absolute left-0 flex w-[1728px] flex-col items-center px-[64px]",
  content: "flex w-full max-w-[1920px] flex-col",
  sectionGap: "gap-[56px]",
  topPad: "pt-[16px]",
} as const;
