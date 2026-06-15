"use client";

import { dispatchLenisResize } from "@/lib/scroll/lenis-config";
import { HERO_ARTBOARD_HEIGHT } from "@/lib/design/section-layout";
import { design } from "@/lib/design/tokens";
import { useLayoutEffect, useRef, useState, type ReactNode } from "react";

type ScaledHeroCanvasProps = {
  children: ReactNode;
};

function computeScale(viewportWidth: number): number {
  return viewportWidth >= design.canvasWidth
    ? 1
    : viewportWidth / design.canvasWidth;
}

/**
 * Preserves the 1728×1026px hero artboard at 1:1 on large screens;
 * scales the entire hero composition proportionally on smaller viewports
 * so layout (bottom-left copy, upper-right cards) stays identical.
 */
export function ScaledHeroCanvas({ children }: ScaledHeroCanvasProps) {
  const outerRef = useRef<HTMLDivElement>(null);
  const innerRef = useRef<HTMLDivElement>(null);
  const [scale, setScale] = useState(1);
  const [scaledHeight, setScaledHeight] = useState(0);

  useLayoutEffect(() => {
    const outer = outerRef.current;
    const inner = innerRef.current;
    if (!outer || !inner) return;

    const update = () => {
      const nextScale = computeScale(outer.clientWidth);
      setScale((prev) => (prev === nextScale ? prev : nextScale));
      const nextScaledHeight = Math.ceil(HERO_ARTBOARD_HEIGHT * nextScale);
      setScaledHeight((prev) =>
        prev === nextScaledHeight ? prev : nextScaledHeight,
      );
      dispatchLenisResize();
    };

    update();
    const observer = new ResizeObserver(update);
    observer.observe(outer);
    return () => observer.disconnect();
  }, []);

  const transform =
    scale < 1 ? `translateX(-50%) scale(${scale})` : "translateX(-50%)";

  return (
    <div ref={outerRef} className="relative w-full overflow-x-clip bg-surface">
      <div aria-hidden className="w-full" style={{ height: scaledHeight }} />
      <div
        ref={innerRef}
        className="absolute top-0 left-1/2 origin-top will-change-transform"
        style={{
          width: design.canvasWidth,
          height: HERO_ARTBOARD_HEIGHT,
          transform,
        }}
      >
        {children}
      </div>
    </div>
  );
}
