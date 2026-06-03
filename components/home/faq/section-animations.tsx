"use client";

import gsap from "gsap";
import { usePreloaderReady } from "@/components/preloader";
import { useLayoutEffect, useRef } from "react";
import { masks } from "@/lib/svg/masks";

function prefersReducedMotion() {
  return window.matchMedia("(prefers-reduced-motion: reduce)").matches;
}

const MOTION = {
  easePrimary: "power4.out",
  easeSecondary: "power3.out",
  easeSoft: "power2.out",
} as const;

const REVEAL_VISIBLE_RATIO = 0.22;
const REVEAL_ROOT_MARGIN = "-12% 0px -18% 0px";

function splitHeadingChars(el: HTMLElement) {
  if (el.querySelector("[data-faq-heading-char]")) return;
  const raw = el.textContent ?? "";
  if (!raw.trim()) return;

  el.textContent = "";
  for (const char of raw) {
    const span = document.createElement("span");
    span.dataset.faqHeadingChar = "true";
    span.textContent = char === " " ? "\u00a0" : char;
    span.style.display = "inline-block";
    el.appendChild(span);
  }
}

function shouldReveal(entry: IntersectionObserverEntry) {
  if (!entry.isIntersecting) return false;
  if (entry.intersectionRatio < REVEAL_VISIBLE_RATIO) return false;

  const rect = entry.boundingClientRect;
  const vh = window.innerHeight || document.documentElement.clientHeight;
  return rect.top <= vh * 0.68 && rect.bottom >= vh * 0.2;
}

export function useFaqSectionAnimations() {
  const sectionRef = useRef<HTMLDivElement>(null);
  const ready = usePreloaderReady();
  const hasPlayedRef = useRef(false);

  useLayoutEffect(() => {
    const section = sectionRef.current;
    if (!section || !ready) return;

    let observer: IntersectionObserver | null = null;

    const ctx = gsap.context(() => {
      const eyebrow = section.querySelector<HTMLElement>("[data-faq-eyebrow]");
      const heading = section.querySelector<HTMLElement>("[data-faq-heading]");
      const headingMask = section.querySelector<HTMLElement>("[data-faq-heading-mask]");
      const subtitle = section.querySelector<HTMLElement>("[data-faq-subtitle]");
      const items = section.querySelectorAll<HTMLElement>("[data-faq-item]");
      const revealTarget =
        section.querySelector<HTMLElement>("[data-faq-reveal-target]") ?? section;

      if (heading) splitHeadingChars(heading);
      const headingChars =
        heading?.querySelectorAll<HTMLElement>("[data-faq-heading-char]") ?? [];

      const reduce = prefersReducedMotion();

      if (reduce) {
        if (eyebrow) gsap.set(eyebrow, { autoAlpha: 1, y: 0 });
        if (headingChars.length) gsap.set(headingChars, { autoAlpha: 1, y: 0, filter: "blur(0px)" });
        if (headingMask) {
          gsap.set(headingMask, {
            WebkitMaskSize: "100% 140%",
            maskSize: "100% 140%",
          });
        }
        if (subtitle) gsap.set(subtitle, { autoAlpha: 1, y: 0 });
        if (items.length) gsap.set(items, { autoAlpha: 1, y: 0, filter: "blur(0px)" });
        return;
      }

      if (eyebrow) gsap.set(eyebrow, { autoAlpha: 0, y: 12 });
      if (headingChars.length) {
        gsap.set(headingChars, { autoAlpha: 0, y: 18, filter: "blur(10px)" });
      }
      if (headingMask) {
        gsap.set(headingMask, {
          WebkitMaskImage: masks.fadeVerticalText,
          maskImage: masks.fadeVerticalText,
          WebkitMaskSize: "100% 42%",
          maskSize: "100% 42%",
          WebkitMaskPosition: "center bottom",
          maskPosition: "center bottom",
        });
      }
      if (subtitle) gsap.set(subtitle, { autoAlpha: 0, y: 14 });
      if (items.length) {
        gsap.set(items, { autoAlpha: 0, y: 28, filter: "blur(8px)" });
      }

      const runTimeline = () => {
        if (hasPlayedRef.current) return;
        hasPlayedRef.current = true;
        observer?.disconnect();
        observer = null;

        const tl = gsap.timeline({
          defaults: {
            ease: MOTION.easeSecondary,
            force3D: true,
            overwrite: "auto",
          },
        });

        if (eyebrow) {
          tl.to(
            eyebrow,
            { autoAlpha: 1, y: 0, duration: 0.65, ease: MOTION.easePrimary },
            0,
          );
        }

        if (headingMask) {
          tl.to(
            headingMask,
            {
              WebkitMaskSize: "100% 140%",
              maskSize: "100% 140%",
              duration: 1.08,
              ease: MOTION.easeSoft,
            },
            0.06,
          );
        }

        if (headingChars.length) {
          tl.to(
            headingChars,
            {
              autoAlpha: 1,
              y: 0,
              filter: "blur(0px)",
              duration: 0.78,
              stagger: 0.028,
              ease: MOTION.easePrimary,
            },
            0.12,
          );
        }

        if (subtitle) {
          tl.to(
            subtitle,
            { autoAlpha: 1, y: 0, duration: 0.72, ease: MOTION.easeSoft },
            0.42,
          );
        }

        if (items.length) {
          tl.to(
            items,
            {
              autoAlpha: 1,
              y: 0,
              filter: "blur(0px)",
              duration: 0.82,
              stagger: 0.09,
              ease: MOTION.easePrimary,
            },
            0.52,
          );
        }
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
          threshold: [0, 0.1, REVEAL_VISIBLE_RATIO, 0.3, 0.45],
        },
      );

      observer.observe(revealTarget);

      return () => {
        observer?.disconnect();
        observer = null;
      };
    }, section);

    return () => {
      observer?.disconnect();
      ctx.revert();
    };
  }, [ready]);

  return { sectionRef };
}
