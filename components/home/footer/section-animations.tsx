"use client";

import gsap from "gsap";
import { usePreloaderReady } from "@/components/preloader";
import { useLayoutEffect, useRef } from "react";

function prefersReducedMotion() {
  return window.matchMedia("(prefers-reduced-motion: reduce)").matches;
}

const MOTION = {
  ease: "power2.out",
} as const;

const REVEAL_VISIBLE_RATIO = 0.12;
const REVEAL_ROOT_MARGIN = "-8% 0px -12% 0px";

const REVEAL_FROM = {
  autoAlpha: 0,
  y: 24,
  filter: "blur(8px)",
} as const;

const REVEAL_TO = {
  autoAlpha: 1,
  y: 0,
  filter: "blur(0px)",
} as const;

function shouldReveal(entry: IntersectionObserverEntry) {
  if (!entry.isIntersecting) return false;
  if (entry.intersectionRatio < REVEAL_VISIBLE_RATIO) return false;

  const rect = entry.boundingClientRect;
  const vh = window.innerHeight || document.documentElement.clientHeight;
  return rect.top <= vh * 0.82 && rect.bottom >= vh * 0.12;
}

export function useFooterSectionAnimations() {
  const sectionRef = useRef<HTMLDivElement>(null);
  const ready = usePreloaderReady();
  const hasPlayedRef = useRef(false);

  useLayoutEffect(() => {
    const section = sectionRef.current;
    if (!section || !ready) return;

    let observer: IntersectionObserver | null = null;

    const ctx = gsap.context(() => {
      const revealTarget =
        section.querySelector<HTMLElement>("[data-footer-reveal-target]") ?? section;
      const revealItems = section.querySelectorAll<HTMLElement>("[data-footer-animate]");

      const reduce = prefersReducedMotion();

      if (reduce) {
        gsap.set(revealItems, REVEAL_TO);
        return;
      }

      gsap.set(revealItems, REVEAL_FROM);

      const runTimeline = () => {
        if (hasPlayedRef.current) return;
        hasPlayedRef.current = true;
        observer?.disconnect();
        observer = null;

        gsap.timeline({
          defaults: {
            ease: MOTION.ease,
            duration: 0.88,
            force3D: true,
            overwrite: "auto",
          },
        }).to(revealItems, { ...REVEAL_TO, stagger: 0.11 }, 0);
      };

      observer = new IntersectionObserver(
        (entries) => {
          const entry = entries[0];
          if (!entry || !shouldReveal(entry)) return;
          runTimeline();
        },
        {
          root: null,
          rootMargin: REVEAL_ROOT_MARGIN,
          threshold: [0, 0.06, REVEAL_VISIBLE_RATIO, 0.2, 0.35],
        },
      );

      observer.observe(revealTarget);

      return () => observer?.disconnect();
    }, section);

    return () => {
      observer?.disconnect();
      ctx.revert();
    };
  }, [ready]);

  return { sectionRef };
}
