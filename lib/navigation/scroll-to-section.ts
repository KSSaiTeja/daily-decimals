import { getLenis } from "@/lib/scroll/lenis-instance";

const SCROLL_OFFSET = 48;

const NAV_SCROLL_OPTIONS = {
  offset: -SCROLL_OFFSET,
  duration: 1.6,
  easing: (t: number) => 1 - Math.pow(1 - t, 4),
} as const;

function prefersReducedMotion() {
  return window.matchMedia("(prefers-reduced-motion: reduce)").matches;
}

/** Scroll the document to a section within the scaled artboard. */
export function scrollToSection(sectionId: string) {
  const target = document.getElementById(sectionId);
  if (!target) return;

  const lenis = getLenis();
  if (lenis && !prefersReducedMotion()) {
    lenis.scrollTo(target, NAV_SCROLL_OPTIONS);
    return;
  }

  const y = target.getBoundingClientRect().top + window.scrollY - SCROLL_OFFSET;

  window.scrollTo({
    top: Math.max(0, y),
    behavior: "auto",
  });
}

export function scrollToTop() {
  const lenis = getLenis();
  if (lenis && !prefersReducedMotion()) {
    lenis.scrollTo(0, { duration: 1.4, easing: (t) => 1 - Math.pow(1 - t, 4) });
    return;
  }

  window.scrollTo({ top: 0, behavior: "auto" });
}
