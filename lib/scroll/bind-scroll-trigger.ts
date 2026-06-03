import type Lenis from "lenis";
import { ScrollTrigger } from "gsap/ScrollTrigger";

/** Keeps ScrollTrigger in sync with Lenis animated scroll (process pin, etc.). */
export function bindLenisScrollTrigger(lenis: Lenis) {
  const root = document.documentElement;

  ScrollTrigger.scrollerProxy(root, {
    scrollTop(value) {
      if (typeof value === "number") {
        lenis.scrollTo(value, { immediate: true });
      }
      return lenis.scroll;
    },
    getBoundingClientRect() {
      return {
        top: 0,
        left: 0,
        width: window.innerWidth,
        height: window.innerHeight,
      };
    },
  });

  return lenis.on("scroll", ScrollTrigger.update);
}

export function unbindLenisScrollTrigger() {
  ScrollTrigger.scrollerProxy(document.documentElement, {});
  ScrollTrigger.clearScrollMemory();
  ScrollTrigger.refresh();
}
