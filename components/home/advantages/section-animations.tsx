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
  easeSoft: "power2.out",
} as const;

/** Min share of the reveal target that must be visible before playing. */
const REVEAL_VISIBLE_RATIO = 0.28;

/**
 * Shrinks the viewport band so the sequence starts only after the user
 * has scrolled the advantages block into the middle of the screen.
 */
const REVEAL_ROOT_MARGIN = "-14% 0px -22% 0px";

function splitWords(el: HTMLElement) {
  if (el.querySelector("[data-advantages-word]")) return;
  const raw = (el.textContent ?? "").replace(/\s+/g, " ").trim();
  if (!raw) return;

  const words = raw.split(" ");
  el.textContent = "";
  words.forEach((word, index) => {
    const span = document.createElement("span");
    span.dataset.advantagesWord = "true";
    span.textContent = word;
    span.style.display = "inline-block";
    span.style.whiteSpace = "pre";
    el.appendChild(span);
    if (index < words.length - 1) {
      el.appendChild(document.createTextNode(" "));
    }
  });
}

function randomDirection(index: number) {
  const pool = ["left", "right", "bottom"] as const;
  return pool[index % pool.length];
}

function shouldReveal(entry: IntersectionObserverEntry) {
  if (!entry.isIntersecting) return false;
  if (entry.intersectionRatio < REVEAL_VISIBLE_RATIO) return false;

  const rect = entry.boundingClientRect;
  const vh = window.innerHeight || document.documentElement.clientHeight;
  // Title area should be in view, not only a sliver at the bottom edge.
  return rect.top <= vh * 0.62 && rect.bottom >= vh * 0.18;
}

export function useAdvantagesSectionAnimations() {
  const sectionRef = useRef<HTMLDivElement>(null);
  const ready = usePreloaderReady();
  const hasPlayedRef = useRef(false);

  useLayoutEffect(() => {
    const section = sectionRef.current;
    if (!section || !ready) return;

    let observer: IntersectionObserver | null = null;

    const ctx = gsap.context(() => {
      const eyebrow = section.querySelector<HTMLElement>("[data-advantages-eyebrow]");
      const subtitle = section.querySelector<HTMLElement>("[data-advantages-subtitle]");
      const revealTarget =
        section.querySelector<HTMLElement>("[data-advantages-reveal-target]") ?? section;
      const imageNodes = section.querySelectorAll<HTMLElement>("[data-advantages-image]");
      const wordGroups = section.querySelectorAll<HTMLElement>("[data-advantages-word-group]");

      const titleChars = splitTitleLines(
        section,
        "[data-advantages-title-lead]",
        "[data-advantages-title-emphasis]",
        "advantages-char",
      );

      wordGroups.forEach((group) => {
        const lines = group.querySelectorAll<HTMLElement>("p");
        lines.forEach((line) => splitWords(line));
      });

      const firstSplitGroup = section.querySelector<HTMLElement>(
        '[data-advantages-word-group="first-split"]',
      );
      const standardGroups = Array.from(wordGroups).filter((group) => group !== firstSplitGroup);

      const reduce = prefersReducedMotion();

      if (reduce) {
        if (eyebrow) gsap.set(eyebrow, { autoAlpha: 1, y: 0, filter: "blur(0px)" });
        if (subtitle) gsap.set(subtitle, { autoAlpha: 1, y: 0, filter: "blur(0px)" });
        if (titleChars.length) gsap.set(titleChars, { autoAlpha: 1, y: 0, filter: "blur(0px)" });
        if (imageNodes.length) gsap.set(imageNodes, { autoAlpha: 1, scale: 1, filter: "blur(0px)" });
        wordGroups.forEach((group) => {
          const words = group.querySelectorAll<HTMLElement>("[data-advantages-word]");
          if (words.length) gsap.set(words, { autoAlpha: 1, x: 0, y: 0, filter: "blur(0px)" });
        });
        return;
      }

      if (eyebrow) gsap.set(eyebrow, { autoAlpha: 0, y: 10, filter: "blur(6px)" });
      if (subtitle) gsap.set(subtitle, { autoAlpha: 0, y: 12, filter: "blur(6px)" });
      if (titleChars.length) gsap.set(titleChars, { autoAlpha: 0, y: 14, filter: "blur(10px)" });
      if (imageNodes.length) {
        gsap.set(imageNodes, { autoAlpha: 0, scale: 1.085, filter: "blur(14px)" });
      }

      if (firstSplitGroup) {
        const words = firstSplitGroup.querySelectorAll<HTMLElement>("[data-advantages-word]");
        words.forEach((word, index) => {
          gsap.set(word, {
            autoAlpha: 0,
            x: index % 2 === 0 ? -20 : 20,
            y: 0,
            filter: "blur(8px)",
          });
        });
      }

      standardGroups.forEach((group, groupIndex) => {
        const words = group.querySelectorAll<HTMLElement>("[data-advantages-word]");
        const direction = randomDirection(groupIndex);
        words.forEach((word) => {
          gsap.set(word, {
            autoAlpha: 0,
            x: direction === "left" ? -16 : direction === "right" ? 16 : 0,
            y: direction === "bottom" ? 16 : 0,
            filter: "blur(8px)",
          });
        });
      });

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
            { autoAlpha: 1, y: 0, filter: "blur(0px)", duration: 0.48, ease: MOTION.easePrimary },
            0,
          );
        }

        if (titleChars.length) {
          tl.to(
            titleChars,
            {
              autoAlpha: 1,
              y: 0,
              filter: "blur(0px)",
              duration: 0.56,
              stagger: 0.016,
              ease: MOTION.easePrimary,
            },
            0.08,
          );
        }

        if (subtitle) {
          tl.to(
            subtitle,
            { autoAlpha: 1, y: 0, filter: "blur(0px)", duration: 0.72, ease: MOTION.easePrimary },
            0.18,
          );
        }

        if (imageNodes.length) {
          tl.to(
            imageNodes,
            {
              autoAlpha: 1,
              scale: 1,
              filter: "blur(0px)",
              duration: 1.02,
              stagger: 0.08,
              ease: MOTION.easePrimary,
            },
            0.2,
          );
        }

        if (firstSplitGroup) {
          const words = firstSplitGroup.querySelectorAll<HTMLElement>("[data-advantages-word]");
          words.forEach((word, index) => {
            tl.to(
              word,
              {
                autoAlpha: 1,
                x: 0,
                y: 0,
                filter: "blur(0px)",
                duration: 0.45,
                ease: MOTION.easeSoft,
              },
              0.6 + index * 0.08,
            );
          });
        }

        standardGroups.forEach((group, groupIndex) => {
          const words = group.querySelectorAll<HTMLElement>("[data-advantages-word]");
          words.forEach((word, wordIndex) => {
            tl.to(
              word,
              {
                autoAlpha: 1,
                x: 0,
                y: 0,
                filter: "blur(0px)",
                duration: 0.4,
                ease: MOTION.easeSoft,
              },
              0.82 + groupIndex * 0.17 + wordIndex * 0.045,
            );
          });
        });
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
          threshold: [0, 0.12, 0.2, REVEAL_VISIBLE_RATIO, 0.35, 0.5],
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
