"use client";

import gsap from "gsap";
import { useLayoutEffect, useRef, type ReactNode } from "react";

const PX_PER_SECOND = 52;

function prefersReducedMotion() {
  return window.matchMedia("(prefers-reduced-motion: reduce)").matches;
}

export type SeamlessMarqueeDirection = "left" | "right";

type SeamlessMarqueeProps = {
  children: ReactNode;
  active: boolean;
  direction?: SeamlessMarqueeDirection;
  gap?: string;
  edgeColor: string;
  className?: string;
  trackClassName?: string;
};

export function SeamlessMarquee({
  children,
  active,
  direction = "left",
  gap = "32px",
  edgeColor,
  className = "",
  trackClassName = "",
}: SeamlessMarqueeProps) {
  const trackRef = useRef<HTMLDivElement>(null);
  const tweenRef = useRef<gsap.core.Tween | null>(null);

  useLayoutEffect(() => {
    const track = trackRef.current;
    if (!track || !active) return;

    const firstSet = track.querySelector<HTMLElement>('[data-marquee-set="a"]');
    if (!firstSet) return;

    const run = () => {
      const distance = firstSet.getBoundingClientRect().width;
      if (distance <= 0) return;

      tweenRef.current?.kill();

      if (prefersReducedMotion()) {
        gsap.set(track, { x: 0 });
        return;
      }

      const duration = distance / PX_PER_SECOND;

      if (direction === "left") {
        gsap.set(track, { x: 0 });
        tweenRef.current = gsap.to(track, {
          x: -distance,
          duration,
          ease: "none",
          repeat: -1,
          force3D: true,
        });
      } else {
        gsap.set(track, { x: -distance });
        tweenRef.current = gsap.to(track, {
          x: 0,
          duration,
          ease: "none",
          repeat: -1,
          force3D: true,
        });
      }
    };

    run();
    const ro = new ResizeObserver(run);
    ro.observe(firstSet);

    return () => {
      ro.disconnect();
      tweenRef.current?.kill();
    };
  }, [active, direction, children]);

  const setClass = `flex shrink-0 flex-nowrap items-center ${trackClassName}`.trim();

  return (
    <div className={`relative w-full overflow-hidden ${className}`.trim()}>
      <div
        aria-hidden
        className="pointer-events-none absolute inset-y-0 left-0 z-10 w-[88px]"
        style={{
          background: `linear-gradient(to right, ${edgeColor} 28%, transparent)`,
        }}
      />
      <div
        aria-hidden
        className="pointer-events-none absolute inset-y-0 right-0 z-10 w-[88px]"
        style={{
          background: `linear-gradient(to left, ${edgeColor} 28%, transparent)`,
        }}
      />
      <div
        ref={trackRef}
        className={`flex w-max flex-nowrap items-center will-change-transform ${trackClassName}`.trim()}
        style={{ gap }}
      >
        <div data-marquee-set="a" className={setClass} style={{ gap }}>
          {children}
        </div>
        <div data-marquee-set="b" className={setClass} style={{ gap }} aria-hidden>
          {children}
        </div>
      </div>
    </div>
  );
}
