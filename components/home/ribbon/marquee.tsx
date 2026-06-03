"use client";

import gsap from "gsap";
import { useLayoutEffect, useRef } from "react";
import { RibbonOrnamentIcon } from "@/components/icons";

const ITEM_GAP = "13px";
const PX_PER_SECOND = 48;

function RibbonIcon() {
  return (
    <div className="h-[17px] w-[17.039px] shrink-0 text-white" aria-hidden>
      <RibbonOrnamentIcon />
    </div>
  );
}

function RibbonMarqueeItem({ label }: { label: string }) {
  return (
    <div className="flex h-[72px] shrink-0 items-center gap-2">
      <RibbonIcon />
      <span className="font-['Inter:Semi_Bold',sans-serif] text-[32px] font-semibold leading-none tracking-[-2.56px] whitespace-nowrap text-white">
        {label}
      </span>
    </div>
  );
}

export type RibbonMarqueeDirection = "left" | "right";

function prefersReducedMotion() {
  return window.matchMedia("(prefers-reduced-motion: reduce)").matches;
}

type RibbonMarqueeProps = {
  items: readonly string[];
  active: boolean;
  direction?: RibbonMarqueeDirection;
  /** Ribbon fill — used for edge fade gradients */
  edgeColor: string;
};

export function RibbonMarquee({
  items,
  active,
  direction = "left",
  edgeColor,
}: RibbonMarqueeProps) {
  const trackRef = useRef<HTMLDivElement>(null);
  const tweenRef = useRef<gsap.core.Tween | null>(null);

  useLayoutEffect(() => {
    const track = trackRef.current;
    if (!track || !active) return;

    const firstSet = track.querySelector<HTMLElement>('[data-ribbon-set="a"]');
    if (!firstSet) return;

    const run = () => {
      const distance = firstSet.getBoundingClientRect().width;
      if (distance <= 0) return;

      tweenRef.current?.kill();

      if (prefersReducedMotion()) {
        gsap.set(track, { x: 0 });
        return;
      }

      if (direction === "left") {
        gsap.set(track, { x: 0 });
        tweenRef.current = gsap.to(track, {
          x: -distance,
          duration: distance / PX_PER_SECOND,
          ease: "none",
          repeat: -1,
          force3D: true,
        });
      } else {
        gsap.set(track, { x: -distance });
        tweenRef.current = gsap.to(track, {
          x: 0,
          duration: distance / PX_PER_SECOND,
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
  }, [active, items, direction]);

  const setClass = "flex h-[72px] shrink-0 flex-nowrap items-center";
  const setStyle = { gap: ITEM_GAP } as const;

  const content = items.map((label, index) => (
    <RibbonMarqueeItem key={`${label}-${index}`} label={label} />
  ));

  return (
    <div className="absolute inset-0 overflow-hidden">
      <div
        aria-hidden
        className="pointer-events-none absolute inset-y-0 left-0 z-10 w-[72px]"
        style={{
          background: `linear-gradient(to right, ${edgeColor} 35%, transparent)`,
        }}
      />
      <div
        aria-hidden
        className="pointer-events-none absolute inset-y-0 right-0 z-10 w-[72px]"
        style={{
          background: `linear-gradient(to left, ${edgeColor} 35%, transparent)`,
        }}
      />
      <div
        ref={trackRef}
        className="flex h-[72px] w-max flex-nowrap items-center will-change-transform"
        style={{ gap: ITEM_GAP }}
      >
        <div data-ribbon-set="a" className={setClass} style={setStyle}>
          {content}
        </div>
        <div data-ribbon-set="b" className={setClass} style={setStyle} aria-hidden>
          {content}
        </div>
      </div>
    </div>
  );
}
