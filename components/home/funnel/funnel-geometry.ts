/** Horizontal strip clip — left edge straight, right edge tapers (funnel narrowing right). */
export function getFunnelStripClip(index: number) {
  const rightTop = 100 - index * 2.5;
  const rightBottom = 100 - index * 5 - 4;
  return `polygon(0% 0%, ${rightTop}% 0%, ${rightBottom}% 100%, 0% 100%)`;
}

export const FUNNEL_STRIP_HEIGHT = 72;
export const FUNNEL_STRIP_GAP = 10;
export const FUNNEL_STRIP_WIDTH = 500;
