"use client";

import { usePreloaderReady } from "@/components/preloader";
import { bindLenisScrollTrigger, unbindLenisScrollTrigger } from "@/lib/scroll/bind-scroll-trigger";
import {
  LENIS_LERP,
  LENIS_RESIZE_EVENT,
  LENIS_TOUCH_MULTIPLIER,
  LENIS_WHEEL_MULTIPLIER,
} from "@/lib/scroll/lenis-config";
import { clearLenis, getLenis, setLenis } from "@/lib/scroll/lenis-instance";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Lenis from "lenis";
import "lenis/dist/lenis.css";
import { useEffect, type ReactNode } from "react";

function prefersReducedMotion() {
  return window.matchMedia("(prefers-reduced-motion: reduce)").matches;
}

type SmoothScrollProviderProps = {
  children: ReactNode;
};

/**
 * Lenis smooth scroll (autoRaf) + GSAP ScrollTrigger scroller proxy.
 */
export function SmoothScrollProvider({ children }: SmoothScrollProviderProps) {
  const preloaderReady = usePreloaderReady();

  useEffect(() => {
    if (prefersReducedMotion()) return;

    const lenis = new Lenis({
      autoRaf: true,
      lerp: LENIS_LERP,
      wheelMultiplier: LENIS_WHEEL_MULTIPLIER,
      touchMultiplier: LENIS_TOUCH_MULTIPLIER,
      smoothWheel: true,
      syncTouch: true,
      syncTouchLerp: 0.06,
      prevent: (node) =>
        node instanceof Element &&
        (node.closest("[data-lenis-prevent]") !== null ||
          node.closest("[data-contact-form] textarea") !== null),
    });

    setLenis(lenis);
    lenis.stop();

    const unsubscribeScroll = bindLenisScrollTrigger(lenis);

    const onResize = () => {
      lenis.resize();
      ScrollTrigger.refresh();
    };

    window.addEventListener("resize", onResize);
    window.addEventListener(LENIS_RESIZE_EVENT, onResize);

    const motionQuery = window.matchMedia("(prefers-reduced-motion: reduce)");

    const destroy = () => {
      window.removeEventListener("resize", onResize);
      window.removeEventListener(LENIS_RESIZE_EVENT, onResize);
      unsubscribeScroll();
      lenis.destroy();
      clearLenis();
      unbindLenisScrollTrigger();
    };

    const onMotionChange = (event: MediaQueryListEvent) => {
      if (event.matches) destroy();
    };

    motionQuery.addEventListener("change", onMotionChange);

    return () => {
      motionQuery.removeEventListener("change", onMotionChange);
      destroy();
    };
  }, []);

  useEffect(() => {
    const lenis = getLenis();
    if (!lenis) return;

    if (preloaderReady) {
      lenis.start();
      requestAnimationFrame(() => {
        lenis.resize();
        ScrollTrigger.refresh();
      });
      return;
    }

    lenis.stop();
    lenis.scrollTo(0, { immediate: true });
  }, [preloaderReady]);

  return children;
}
