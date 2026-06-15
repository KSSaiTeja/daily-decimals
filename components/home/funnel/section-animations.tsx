"use client";

import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { usePreloaderReady } from "@/components/preloader";
import {
  FUNNEL_PIN_TRACK_HEIGHT,
  getFunnelPinTrackHeight,
} from "@/lib/design/section-layout";
import { splitTitleLines } from "@/lib/animation/split-chars";
import { FUNNEL_STAGES } from "./data";
import { FUNNEL_COLORS } from "./funnel-colors";
import { useLayoutEffect, type RefObject } from "react";

gsap.registerPlugin(ScrollTrigger);

const STAGE_COUNT = FUNNEL_STAGES.length;
const FADE_SPAN = 0.82;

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

/** Smooth Hermite ease for premium crossfades. */
function smoothstep(value: number) {
  const t = clamp01(value);
  return t * t * (3 - 2 * t);
}

function stageWeight(stageProgress: number, index: number) {
  const distance = Math.abs(stageProgress - index);
  if (distance >= FADE_SPAN) return 0;
  return smoothstep(1 - distance / FADE_SPAN);
}

function mixHex(from: string, to: string, amount: number) {
  const parse = (hex: string) => {
    const normalized = hex.replace("#", "");
    return [
      Number.parseInt(normalized.slice(0, 2), 16),
      Number.parseInt(normalized.slice(2, 4), 16),
      Number.parseInt(normalized.slice(4, 6), 16),
    ] as const;
  };

  const [r1, g1, b1] = parse(from);
  const [r2, g2, b2] = parse(to);
  const t = clamp01(amount);
  const r = Math.round(r1 + (r2 - r1) * t);
  const g = Math.round(g1 + (g2 - g1) * t);
  const b = Math.round(b1 + (b2 - b1) * t);
  return `rgb(${r}, ${g}, ${b})`;
}

function applyFunnelProgress(
  strips: NodeListOf<HTMLElement>,
  contents: NodeListOf<HTMLElement>,
  progress: number,
  hasInteracted: boolean,
  progressFill: HTMLElement | null,
  stageCounter: HTMLElement | null,
) {
  const stageProgress = clamp01(progress) * (STAGE_COUNT - 1);
  const resolvedProgress = hasInteracted ? stageProgress : 0;
  const dominantIndex = Math.round(resolvedProgress);

  strips.forEach((strip, index) => {
    const weight = stageWeight(resolvedProgress, index);
    const fill = strip.querySelector<HTMLElement>("[data-funnel-strip-fill]");
    const number = strip.querySelector<HTMLElement>("[data-funnel-strip-number]");
    const label = strip.querySelector<HTMLElement>("[data-funnel-strip-label]");

    const bg = mixHex(FUNNEL_COLORS.stripInactiveBg, FUNNEL_COLORS.stripActiveEnd, weight);
    const numberColor = mixHex(FUNNEL_COLORS.stripInactiveText, "#ffffff", weight);
    const labelColor = mixHex(FUNNEL_COLORS.stripInactiveLabel, "#f5f3f0", weight);

    if (fill) {
      gsap.set(fill, {
        backgroundColor: bg,
        boxShadow: weight > 0.55 ? FUNNEL_COLORS.stripActiveGlow : "0 0 0 rgba(0,0,0,0)",
      });
    }

    gsap.set(strip, {
      scale: 1 + weight * 0.018,
      x: weight * 6,
      opacity: 0.55 + weight * 0.45,
    });

    if (number) gsap.set(number, { color: numberColor });
    if (label) gsap.set(label, { color: labelColor });
  });

  contents.forEach((panel, index) => {
    const weight = stageWeight(resolvedProgress, index);
    const isDominant = index === dominantIndex;
    const y = (1 - weight) * 22;
    const blur = (1 - weight) * 6;

    gsap.set(panel, {
      autoAlpha: weight,
      y,
      filter: blur > 0.15 ? `blur(${blur}px)` : "none",
      pointerEvents: isDominant && weight > 0.45 ? "auto" : "none",
    });
  });

  if (progressFill) {
    const fillHeight = ((resolvedProgress + 1) / STAGE_COUNT) * 100;
    gsap.set(progressFill, {
      height: `${fillHeight}%`,
      ease: "none",
    });
  }

  if (stageCounter) {
    const stageNumber = String(dominantIndex + 1).padStart(2, "0");
    const total = String(STAGE_COUNT).padStart(2, "0");
    stageCounter.textContent = `Stage ${stageNumber} of ${total}`;
    gsap.set(stageCounter, { autoAlpha: 0.45 + stageWeight(resolvedProgress, dominantIndex) * 0.55 });
  }
}

type FunnelAnimationRefs = {
  trackRef: RefObject<HTMLDivElement | null>;
  stickyRef: RefObject<HTMLDivElement | null>;
};

export function useFunnelSectionAnimations({
  trackRef,
  stickyRef,
}: FunnelAnimationRefs) {
  const ready = usePreloaderReady();

  useLayoutEffect(() => {
    const track = trackRef.current;
    const sticky = stickyRef.current;
    const section = sticky?.querySelector<HTMLElement>("[data-funnel-section]");
    if (!track || !sticky || !section || !ready) return;

    let pinTrigger: ScrollTrigger | null = null;
    let introTrigger: ScrollTrigger | null = null;
    let hasInteracted = false;
    let isIntroPlaying = false;
    let introTl: gsap.core.Timeline | null = null;

    const ctx = gsap.context(() => {
      const eyebrow = section.querySelector<HTMLElement>("[data-funnel-eyebrow]");
      const titleLead = section.querySelector<HTMLElement>("[data-funnel-title-lead]");
      const titleEmphasis = section.querySelector<HTMLElement>("[data-funnel-title-emphasis]");
      const subtitle = section.querySelector<HTMLElement>("[data-funnel-subtitle]");
      const strips = section.querySelectorAll<HTMLElement>("[data-funnel-strip]");
      const contents = section.querySelectorAll<HTMLElement>("[data-funnel-content]");
      const progressFill = section.querySelector<HTMLElement>("[data-funnel-progress-fill]");
      const stageCounter = section.querySelector<HTMLElement>("[data-funnel-stage-counter]");

      const chars = splitTitleLines(
        section,
        "[data-funnel-title-lead]",
        "[data-funnel-title-emphasis]",
        "funnel-char",
      );

      const applyProgress = (progress: number) => {
        applyFunnelProgress(
          strips,
          contents,
          progress,
          hasInteracted,
          progressFill,
          stageCounter,
        );
      };

      const setFinalState = () => {
        if (eyebrow) gsap.set(eyebrow, { autoAlpha: 1, y: 0 });
        if (chars.length) gsap.set(chars, { autoAlpha: 1, y: 0 });
        if (subtitle) gsap.set(subtitle, { autoAlpha: 1, y: 0 });
        gsap.set(strips, { autoAlpha: 1, x: 0 });
        applyFunnelProgress(strips, contents, 1, true, progressFill, stageCounter);
      };

      const setInitialState = () => {
        if (titleLead) gsap.set(titleLead, { autoAlpha: 1, y: 0 });
        if (titleEmphasis) gsap.set(titleEmphasis, { autoAlpha: 1, y: 0 });
        if (eyebrow) gsap.set(eyebrow, { autoAlpha: 0, y: 10 });
        if (chars.length) gsap.set(chars, { autoAlpha: 0, y: 12 });
        if (subtitle) gsap.set(subtitle, { autoAlpha: 0, y: 10 });
        gsap.set(strips, { autoAlpha: 0, x: -18 });
        applyFunnelProgress(strips, contents, 0, false, progressFill, stageCounter);
      };

      const showIntroImmediately = () => {
        hasInteracted = true;
        isIntroPlaying = false;
        introTl?.kill();
        if (eyebrow) gsap.set(eyebrow, { autoAlpha: 1, y: 0 });
        if (chars.length) gsap.set(chars, { autoAlpha: 1, y: 0 });
        if (subtitle) gsap.set(subtitle, { autoAlpha: 1, y: 0 });
        gsap.set(strips, { autoAlpha: 1, x: 0 });
        if (contents[0]) {
          gsap.set(contents[0], { autoAlpha: 1, y: 0, filter: "none" });
        }
      };

      const revealIntro = () => {
        if (hasInteracted || isIntroPlaying) return;
        isIntroPlaying = true;

        introTl?.kill();
        introTl = gsap.timeline({
          defaults: { ease: "power3.out", overwrite: "auto" },
        });

        const headingTargets = [eyebrow, ...(chars.length ? chars : [])].filter(
          Boolean,
        ) as HTMLElement[];

        if (headingTargets.length) {
          introTl.fromTo(
            headingTargets,
            { autoAlpha: 0, y: 10 },
            { autoAlpha: 1, y: 0, duration: 0.56, stagger: 0.02 },
            0,
          );
        }

        if (subtitle) {
          introTl.fromTo(
            subtitle,
            { autoAlpha: 0, y: 10 },
            { autoAlpha: 1, y: 0, duration: 0.48 },
            0.08,
          );
        }

        introTl.fromTo(
          strips,
          { autoAlpha: 0, x: -18 },
          { autoAlpha: 1, x: 0, duration: 0.7, stagger: 0.07, ease: "power3.out" },
          0.12,
        );

        const firstContent = contents[0];
        if (firstContent) {
          introTl.fromTo(
            firstContent,
            { autoAlpha: 0, y: 24, filter: "blur(8px)" },
            { autoAlpha: 1, y: 0, filter: "none", duration: 0.8, ease: "power3.out" },
            0.24,
          );
        }

        introTl.add(() => {
          hasInteracted = true;
          isIntroPlaying = false;
          applyProgress(pinTrigger?.progress ?? 0);
        });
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
          FUNNEL_PIN_TRACK_HEIGHT,
          getFunnelPinTrackHeight(vh, scale),
        );
        track.style.height = `${height}px`;
      };

      const setup = () => {
        syncTrackHeight();

        const previousProgress = pinTrigger?.progress ?? 0;
        const wasActive = hasInteracted || previousProgress > 0.001;

        introTrigger?.kill();
        pinTrigger?.kill();

        if (!wasActive) {
          hasInteracted = false;
          setInitialState();
        }

        introTrigger = ScrollTrigger.create({
          trigger: track,
          start: "top 90%",
          onEnter: () => revealIntro(),
          onEnterBack: () => {
            if (!hasInteracted) revealIntro();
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
          scrub: 0.45,
          onUpdate: (self) => {
            if (!hasInteracted) revealIntro();
            applyProgress(self.progress);
          },
          onEnter: () => {
            if (!hasInteracted) revealIntro();
            applyProgress(pinTrigger?.progress ?? 0);
          },
          onLeave: () => applyProgress(1),
          onEnterBack: () => {
            if (!hasInteracted) revealIntro();
            applyProgress(pinTrigger?.progress ?? 0);
          },
        });

        if (wasActive || pinTrigger.progress > 0.001) {
          showIntroImmediately();
          hasInteracted = true;
          applyProgress(pinTrigger.progress);
        }

        ScrollTrigger.refresh();
      };

      setup();

      const onResize = () => setup();
      window.addEventListener("resize", onResize);

      return () => {
        introTl?.kill();
        window.removeEventListener("resize", onResize);
        introTrigger?.kill();
        introTrigger = null;
        pinTrigger?.kill();
        pinTrigger = null;
      };
    }, section);

    return () => {
      introTl?.kill();
      introTrigger?.kill();
      pinTrigger?.kill();
      ctx.revert();
    };
  }, [ready, trackRef, stickyRef]);
}
