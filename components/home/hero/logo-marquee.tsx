"use client";

import gsap from "gsap";
import { usePreloaderReady } from "@/components/preloader";
import { useLayoutEffect, useRef, type ReactNode } from "react";

const PX_PER_SECOND = 48;
const LOGO_GAP = "61.783px";

type HeroLogoMarqueeProps = {
  children: ReactNode;
  className?: string;
};

/** Seamless infinite horizontal logo scroll — duplicate sets sit flush with matching gap at the seam. */
export function HeroLogoMarquee({ children, className = "" }: HeroLogoMarqueeProps) {
  const trackRef = useRef<HTMLDivElement>(null);
  const tweenRef = useRef<gsap.core.Tween | null>(null);
  const ready = usePreloaderReady();

  useLayoutEffect(() => {
    const track = trackRef.current;
    if (!track || !ready) return;

    const firstSet = track.querySelector<HTMLElement>('[data-marquee-set="a"]');
    if (!firstSet) return;

    const run = () => {
      const distance = firstSet.getBoundingClientRect().width;
      if (distance <= 0) return;

      tweenRef.current?.kill();
      gsap.set(track, { x: 0 });

      const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
      if (reduce) return;

      tweenRef.current = gsap.to(track, {
        x: -distance,
        duration: distance / PX_PER_SECOND,
        ease: "none",
        repeat: -1,
        force3D: true,
      });
    };

    run();

    const ro = new ResizeObserver(run);
    ro.observe(firstSet);

    return () => {
      ro.disconnect();
      tweenRef.current?.kill();
    };
  }, [ready]);

  const setClass = "flex shrink-0 flex-nowrap items-center";
  const setStyle = { gap: LOGO_GAP } as const;

  return (
    <div className={`relative overflow-hidden ${className}`.trim()}>
      <div
        aria-hidden
        className="pointer-events-none absolute inset-y-0 left-0 z-10 w-[80px] bg-gradient-to-r from-[#f0f0f0] to-transparent"
      />
      <div
        aria-hidden
        className="pointer-events-none absolute inset-y-0 right-0 z-10 w-[80px] bg-gradient-to-l from-[#f0f0f0] to-transparent"
      />
      <div
        ref={trackRef}
        className="flex w-max flex-nowrap items-center will-change-transform"
        style={{ gap: LOGO_GAP }}
      >
        <div data-marquee-set="a" className={setClass} style={setStyle}>
          {children}
        </div>
        <div data-marquee-set="b" className={setClass} style={setStyle} aria-hidden>
          {children}
        </div>
      </div>
    </div>
  );
}
