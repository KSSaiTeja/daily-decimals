"use client";

import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { usePreloaderReady } from "@/components/preloader";
import {
  PROCESS_PIN_TRACK_HEIGHT,
  getProcessPinTrackHeight,
} from "@/lib/design/section-layout";
import { useLayoutEffect, type RefObject } from "react";

gsap.registerPlugin(ScrollTrigger);

function prefersReducedMotion() {
  return window.matchMedia("(prefers-reduced-motion: reduce)").matches;
}

function getArtboardScale() {
  const artboard = document.querySelector("[data-figma-artboard]");
  const canvas = artboard?.parentElement;
  if (!canvas) return 1;

  const transform = getComputedStyle(canvas).transform;
  if (!transform || transform === "none") return 1;

  if (transform.startsWith("matrix3d(")) {
    const values = transform
      .slice(9, -1)
      .split(",")
      .map((part) => Number.parseFloat(part.trim()));
    return values[0] ?? 1;
  }

  if (transform.startsWith("matrix(")) {
    const values = transform
      .slice(7, -1)
      .split(",")
      .map((part) => Number.parseFloat(part.trim()));
    return values[0] ?? 1;
  }

  return 1;
}

function splitChars(el: HTMLElement) {
  if (el.querySelector("[data-process-char]")) return;
  const text = el.textContent ?? "";
  if (!text) return;

  el.textContent = "";
  for (const char of text) {
    const span = document.createElement("span");
    span.dataset.processChar = "true";
    span.textContent = char === " " ? "\u00a0" : char;
    span.style.display = "inline-block";
    el.appendChild(span);
  }
}

function clamp01(value: number) {
  return Math.max(0, Math.min(1, value));
}

function mapRange(value: number, start: number, end: number) {
  if (end <= start) return value >= end ? 1 : 0;
  return clamp01((value - start) / (end - start));
}

function applyCardOpacity(
  cards: NodeListOf<HTMLElement>,
  progress: number,
  hasInteracted: boolean,
) {
  cards.forEach((card, index) => {
    if (!hasInteracted) {
      gsap.set(card, { autoAlpha: 0 });
      return;
    }

    // First card is visible by default once the section interaction begins.
    if (index === 0) {
      gsap.set(card, { autoAlpha: 1 });
      return;
    }

    const normalizedIndex = index - 1;
    const start = 0.12 + normalizedIndex * 0.12;
    const end = start + 0.16;
    const local = mapRange(progress, start, end);
    gsap.set(card, { autoAlpha: local });
  });
}

type ProcessAnimationRefs = {
  trackRef: RefObject<HTMLDivElement | null>;
  stickyRef: RefObject<HTMLDivElement | null>;
};

export function useProcessSectionAnimations({
  trackRef,
  stickyRef,
}: ProcessAnimationRefs) {
  const ready = usePreloaderReady();

  useLayoutEffect(() => {
    const track = trackRef.current;
    const sticky = stickyRef.current;
    const section = sticky?.querySelector<HTMLElement>("[data-process-section]");
    if (!track || !sticky || !section || !ready) return;

    let pinTrigger: ScrollTrigger | null = null;
    let hasInteracted = false;
    let textRevealTl: gsap.core.Timeline | null = null;

    const ctx = gsap.context(() => {
      const title = section.querySelector<HTMLElement>("[data-process-title]");
      const subtitle = section.querySelector<HTMLElement>("[data-process-subtitle]");
      const cards = section.querySelectorAll<HTMLElement>("[data-process-card]");
      const footnoteStar = section.querySelector<HTMLElement>("[data-process-footnote-star]");
      const footnoteText = section.querySelector<HTMLElement>("[data-process-footnote-text]");

      if (title) splitChars(title);
      const chars = title?.querySelectorAll<HTMLElement>("[data-process-char]") ?? [];

      const applyProgress = (progress: number) => {
        applyCardOpacity(cards, progress, hasInteracted);
      };

      const setFinalState = () => {
        if (chars.length) gsap.set(chars, { autoAlpha: 1, y: 0 });
        if (subtitle) gsap.set(subtitle, { autoAlpha: 1, y: 0 });
        if (cards.length) gsap.set(cards, { autoAlpha: 1 });
        if (footnoteStar) gsap.set(footnoteStar, { autoAlpha: 1, y: 0 });
        if (footnoteText) gsap.set(footnoteText, { autoAlpha: 1, y: 0 });
      };

      const setInitialState = () => {
        if (chars.length) gsap.set(chars, { autoAlpha: 0, y: 8 });
        if (subtitle) gsap.set(subtitle, { autoAlpha: 0, y: 10 });
        if (cards.length) gsap.set(cards, { autoAlpha: 0 });
        if (footnoteStar) gsap.set(footnoteStar, { autoAlpha: 0, y: 10 });
        if (footnoteText) gsap.set(footnoteText, { autoAlpha: 0, y: 14 });
      };

      const revealTextOnInteraction = () => {
        if (hasInteracted) return;
        hasInteracted = true;

        textRevealTl?.kill();
        textRevealTl = gsap.timeline({
          defaults: {
            ease: "power3.out",
            overwrite: "auto",
          },
        });

        if (chars.length) {
          textRevealTl.to(
            chars,
            {
              autoAlpha: 1,
              y: 0,
              duration: 0.52,
              stagger: 0.028,
            },
            0,
          );
        }

        if (subtitle) {
          textRevealTl.to(
            subtitle,
            {
              autoAlpha: 1,
              y: 0,
              duration: 0.48,
            },
            0.1,
          );
        }

        if (footnoteStar) {
          textRevealTl.to(
            footnoteStar,
            {
              autoAlpha: 1,
              y: 0,
              duration: 0.42,
            },
            0.24,
          );
        }

        if (footnoteText) {
          textRevealTl.to(
            footnoteText,
            {
              autoAlpha: 1,
              y: 0,
              duration: 0.48,
            },
            0.28,
          );
        }
      };

      const reduce = prefersReducedMotion();
      if (reduce) {
        track.style.height = "auto";
        hasInteracted = true;
        setFinalState();
        return;
      }

      const syncTrackHeight = () => {
        const scale = getArtboardScale();
        const vh = window.innerHeight || document.documentElement.clientHeight;
        const height = Math.max(
          PROCESS_PIN_TRACK_HEIGHT,
          getProcessPinTrackHeight(vh, scale),
        );
        track.style.height = `${height}px`;
      };

      const setup = () => {
        syncTrackHeight();
        hasInteracted = false;
        setInitialState();

        pinTrigger?.kill();
        pinTrigger = ScrollTrigger.create({
          trigger: track,
          start: "top top",
          end: "bottom bottom",
          pin: sticky,
          pinReparent: true,
          pinSpacing: false,
          anticipatePin: 1,
          invalidateOnRefresh: true,
          onUpdate: (self) => applyProgress(self.progress),
          onEnter: () => {
            revealTextOnInteraction();
            applyProgress(0);
          },
          onLeave: () => applyProgress(1),
          onEnterBack: () => {
            revealTextOnInteraction();
            applyProgress(0);
          },
        });

        ScrollTrigger.refresh();
      };

      setup();

      const onResize = () => {
        setup();
      };

      window.addEventListener("resize", onResize);

      return () => {
        textRevealTl?.kill();
        window.removeEventListener("resize", onResize);
        pinTrigger?.kill();
        pinTrigger = null;
      };
    }, section);

    return () => {
      textRevealTl?.kill();
      pinTrigger?.kill();
      ctx.revert();
    };
  }, [ready, trackRef, stickyRef]);
}
