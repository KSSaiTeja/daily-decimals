"use client";

import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { splitTitleLines } from "@/lib/animation/split-chars";
import { usePreloaderReady } from "@/components/preloader";
import {
  PROCESS_PIN_TRACK_HEIGHT,
  getProcessPinTrackHeight,
} from "@/lib/design/section-layout";
import { useLayoutEffect, type RefObject } from "react";

gsap.registerPlugin(ScrollTrigger);

const PROCESS_CARDS_NATURAL_HEIGHT = 851;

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
  if (!hasInteracted) {
    cards.forEach((card) => {
      gsap.set(card, { autoAlpha: 0 });
    });
    return;
  }

  const revealCount = Math.max(1, cards.length - 1);

  cards.forEach((card, index) => {
    if (index === 0) {
      gsap.set(card, { autoAlpha: 1 });
      return;
    }

    const normalizedIndex = index - 1;
    const start = 0.04 + (normalizedIndex / revealCount) * 0.8;
    const end = start + 0.1;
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
    let introTrigger: ScrollTrigger | null = null;
    let hasInteracted = false;
    let textRevealTl: gsap.core.Timeline | null = null;

    const ctx = gsap.context(() => {
      const eyebrow = section.querySelector<HTMLElement>("[data-process-eyebrow]");
      const titleLead = section.querySelector<HTMLElement>("[data-process-title-lead]");
      const titleEmphasis = section.querySelector<HTMLElement>("[data-process-title-emphasis]");
      const subtitle = section.querySelector<HTMLElement>("[data-process-subtitle]");
      const cards = section.querySelectorAll<HTMLElement>("[data-process-card]");
      const footnoteStar = section.querySelector<HTMLElement>("[data-process-footnote-star]");
      const footnoteText = section.querySelector<HTMLElement>("[data-process-footnote-text]");

      const chars = splitTitleLines(
        section,
        "[data-process-title-lead]",
        "[data-process-title-emphasis]",
        "process-char",
      );

      const applyProgress = (progress: number) => {
        applyCardOpacity(cards, progress, hasInteracted);
      };

      const setFinalState = () => {
        if (eyebrow) gsap.set(eyebrow, { autoAlpha: 1, y: 0 });
        if (chars.length) gsap.set(chars, { autoAlpha: 1, y: 0 });
        if (subtitle) gsap.set(subtitle, { autoAlpha: 1, y: 0 });
        if (cards.length) gsap.set(cards, { autoAlpha: 1 });
        if (footnoteStar) gsap.set(footnoteStar, { autoAlpha: 1, y: 0 });
        if (footnoteText) gsap.set(footnoteText, { autoAlpha: 1, y: 0 });
      };

      const setInitialState = () => {
        if (titleLead) gsap.set(titleLead, { autoAlpha: 1, y: 0 });
        if (titleEmphasis) gsap.set(titleEmphasis, { autoAlpha: 1, y: 0 });
        if (eyebrow) gsap.set(eyebrow, { autoAlpha: 0, y: 8 });
        if (chars.length) gsap.set(chars, { autoAlpha: 0, y: 8 });
        if (subtitle) gsap.set(subtitle, { autoAlpha: 0, y: 10 });
        if (cards.length) gsap.set(cards, { autoAlpha: 0 });
        if (footnoteStar) gsap.set(footnoteStar, { autoAlpha: 0, y: 10 });
        if (footnoteText) gsap.set(footnoteText, { autoAlpha: 0, y: 14 });
      };

      const showTextImmediately = () => {
        hasInteracted = true;
        textRevealTl?.kill();
        if (eyebrow) gsap.set(eyebrow, { autoAlpha: 1, y: 0 });
        if (chars.length) gsap.set(chars, { autoAlpha: 1, y: 0 });
        if (subtitle) gsap.set(subtitle, { autoAlpha: 1, y: 0 });
        if (footnoteStar) gsap.set(footnoteStar, { autoAlpha: 1, y: 0 });
        if (footnoteText) gsap.set(footnoteText, { autoAlpha: 1, y: 0 });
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

        const headingTargets = [eyebrow, ...(chars.length ? chars : [])].filter(
          Boolean,
        ) as HTMLElement[];

        if (headingTargets.length) {
          textRevealTl.fromTo(
            headingTargets,
            { autoAlpha: 0, y: 8 },
            { autoAlpha: 1, y: 0, duration: 0.52, stagger: 0.022 },
            0,
          );
        }

        if (subtitle) {
          textRevealTl.fromTo(
            subtitle,
            { autoAlpha: 0, y: 10 },
            { autoAlpha: 1, y: 0, duration: 0.46 },
            0.1,
          );
        }

        if (footnoteStar) {
          textRevealTl.fromTo(
            footnoteStar,
            { autoAlpha: 0, y: 10 },
            { autoAlpha: 1, y: 0, duration: 0.4 },
            0.18,
          );
        }

        if (footnoteText) {
          textRevealTl.fromTo(
            footnoteText,
            { autoAlpha: 0, y: 14 },
            { autoAlpha: 1, y: 0, duration: 0.44 },
            0.22,
          );
        }
      };

      const syncTrackHeight = () => {
        const scale = getArtboardScale();
        const vh = window.innerHeight || document.documentElement.clientHeight;
        const height = Math.max(
          PROCESS_PIN_TRACK_HEIGHT,
          getProcessPinTrackHeight(vh, scale),
        );
        track.style.height = `${height}px`;
      };

      const syncViewportFit = () => {
        const header = section.querySelector<HTMLElement>("[data-process-header]");
        const shell = section.querySelector<HTMLElement>("[data-process-cards-shell]");
        const cardsEl = section.querySelector<HTMLElement>("[data-process-cards]");
        if (!shell || !cardsEl) return;

        const scale = getArtboardScale();
        const vh = window.innerHeight || document.documentElement.clientHeight;
        const availableArtboardPx = vh / scale;
        const headerHeight = header?.offsetHeight ?? 160;
        const verticalPad = 80;
        const availableForCards =
          availableArtboardPx - headerHeight - verticalPad;
        const fitScale = Math.min(1, availableForCards / PROCESS_CARDS_NATURAL_HEIGHT);
        const safeScale = Math.max(0.58, fitScale);
        const scaledHeight = Math.ceil(PROCESS_CARDS_NATURAL_HEIGHT * safeScale);
        const layoutTrim = PROCESS_CARDS_NATURAL_HEIGHT - scaledHeight;

        cardsEl.style.transform = `scale(${safeScale})`;
        cardsEl.style.transformOrigin = "top center";
        cardsEl.style.height = `${PROCESS_CARDS_NATURAL_HEIGHT}px`;
        cardsEl.style.marginBottom = `${-layoutTrim}px`;
        shell.style.height = `${scaledHeight}px`;
        shell.style.minHeight = `${scaledHeight}px`;
        shell.style.maxHeight = `${scaledHeight}px`;
        shell.style.flex = "0 0 auto";
      };

      const reduce = prefersReducedMotion();
      if (reduce) {
        track.style.height = "auto";
        syncViewportFit();
        hasInteracted = true;
        setFinalState();
        return;
      }

      const setup = () => {
        syncTrackHeight();

        const previousProgress = pinTrigger?.progress ?? 0;
        const wasActive = hasInteracted || previousProgress > 0.001;

        introTrigger?.kill();
        pinTrigger?.kill();

        if (!wasActive) {
          setInitialState();
        }

        introTrigger = ScrollTrigger.create({
          trigger: track,
          start: "top 90%",
          onEnter: () => revealTextOnInteraction(),
          onEnterBack: () => {
            if (!hasInteracted) revealTextOnInteraction();
          },
        });

        pinTrigger = ScrollTrigger.create({
          trigger: track,
          start: "top top",
          end: "bottom bottom",
          pin: sticky,
          pinReparent: true,
          pinSpacing: false,
          anticipatePin: 1,
          invalidateOnRefresh: true,
          onUpdate: (self) => {
            if (!hasInteracted) revealTextOnInteraction();
            applyProgress(self.progress);
          },
          onEnter: () => {
            if (!hasInteracted) revealTextOnInteraction();
            applyProgress(pinTrigger?.progress ?? 0);
          },
          onLeave: () => applyProgress(1),
          onEnterBack: () => {
            if (!hasInteracted) revealTextOnInteraction();
            applyProgress(pinTrigger?.progress ?? 0);
          },
        });

        syncViewportFit();

        if (wasActive || pinTrigger.progress > 0.001) {
          showTextImmediately();
          applyProgress(pinTrigger.progress);
        }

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
        introTrigger?.kill();
        introTrigger = null;
        pinTrigger?.kill();
        pinTrigger = null;
      };
    }, section);

    return () => {
      textRevealTl?.kill();
      introTrigger?.kill();
      pinTrigger?.kill();
      ctx.revert();
    };
  }, [ready, trackRef, stickyRef]);
}
