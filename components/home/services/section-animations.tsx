"use client";

import gsap from "gsap";
import { splitTitleLines } from "@/lib/animation/split-chars";
import { usePreloaderReady } from "@/components/preloader";
import { useLayoutEffect, useRef } from "react";

function prefersReducedMotion() {
  return window.matchMedia("(prefers-reduced-motion: reduce)").matches;
}

const MOTION = {
  easePrimary: "power4.out",
  easeSecondary: "power3.out",
} as const;

export function useServicesSectionAnimations() {
  const sectionRef = useRef<HTMLDivElement>(null);
  const ready = usePreloaderReady();
  const hasPlayedRef = useRef(false);

  useLayoutEffect(() => {
    const section = sectionRef.current;
    if (!section || !ready) return;

    let rafId = 0;
    const reduce = prefersReducedMotion();

    const ctx = gsap.context(() => {
      const chars = splitTitleLines(
        section,
        "[data-services-title-lead]",
        "[data-services-title-emphasis]",
        "services-char",
      );
      const eyebrow = section.querySelector<HTMLElement>("[data-services-eyebrow]");
      const imageBox = section.querySelector<HTMLElement>("[data-services-image-box]");
      const marqueeTrack = section.querySelector<HTMLElement>("[data-services-marquee-track]");

      if (reduce) {
        if (chars.length) gsap.set(chars, { autoAlpha: 1, y: 0, filter: "blur(0px)" });
        if (eyebrow) gsap.set(eyebrow, { autoAlpha: 1, y: 0, filter: "blur(0px)" });
        if (imageBox) gsap.set(imageBox, { autoAlpha: 1, y: 0, scale: 1, filter: "blur(0px)" });
        return;
      }

      if (chars.length) gsap.set(chars, { autoAlpha: 0, y: 14, filter: "blur(8px)" });
      if (eyebrow) gsap.set(eyebrow, { autoAlpha: 0, y: 24, filter: "blur(4px)" });
      if (imageBox) gsap.set(imageBox, { autoAlpha: 0, y: 18, scale: 0.985, filter: "blur(12px)" });

      const runTimeline = () => {
        if (hasPlayedRef.current) return;
        hasPlayedRef.current = true;

        const tl = gsap.timeline({
          defaults: {
            ease: MOTION.easeSecondary,
            force3D: true,
            overwrite: "auto",
          },
        });

        if (chars.length) {
          tl.to(
            chars,
            {
              autoAlpha: 1,
              y: 0,
              filter: "blur(0px)",
              duration: 0.7,
              stagger: 0.075,
              ease: MOTION.easePrimary,
            },
            0,
          );
        }

        if (eyebrow) {
          tl.to(
            eyebrow,
            {
              autoAlpha: 1,
              y: 0,
              filter: "blur(0px)",
              duration: 0.85,
              ease: MOTION.easePrimary,
            },
            0.2,
          );
        }

        if (imageBox) {
          tl.to(
            imageBox,
            {
              autoAlpha: 1,
              y: 0,
              scale: 1,
              filter: "blur(0px)",
              duration: 0.95,
              ease: MOTION.easePrimary,
            },
            0.32,
          );
        }

        if (marqueeTrack) {
          gsap.fromTo(
            marqueeTrack,
            { xPercent: -50 },
            {
              xPercent: 0,
              duration: 96,
              ease: "sine.inOut",
              repeat: -1,
            },
          );
        }
      };

      const evaluateViewport = () => {
        if (hasPlayedRef.current) return;
        const rect = section.getBoundingClientRect();
        const vh = window.innerHeight || document.documentElement.clientHeight;
        const inBand = rect.top <= vh * 0.72 && rect.bottom >= vh * 0.32;
        if (inBand) runTimeline();
      };

      const onScrollOrResize = () => {
        if (rafId) return;
        rafId = window.requestAnimationFrame(() => {
          rafId = 0;
          evaluateViewport();
        });
      };

      evaluateViewport();
      window.addEventListener("scroll", onScrollOrResize, { passive: true });
      window.addEventListener("resize", onScrollOrResize);

      return () => {
        if (rafId) window.cancelAnimationFrame(rafId);
        window.removeEventListener("scroll", onScrollOrResize);
        window.removeEventListener("resize", onScrollOrResize);
      };
    }, section);

    return () => ctx.revert();
  }, [ready]);

  return { sectionRef };
}
