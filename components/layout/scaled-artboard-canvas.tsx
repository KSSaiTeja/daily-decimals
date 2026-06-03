"use client";

import { dispatchLenisResize } from "@/lib/scroll/lenis-config";
import { useLayoutEffect, useRef, useState, type ReactNode } from "react";
import { design } from "@/lib/design/tokens";

type ScaledArtboardCanvasProps = {
  children: ReactNode;
};

function computeScale(viewportWidth: number): number {
  return viewportWidth >= design.canvasWidth
    ? 1
    : viewportWidth / design.canvasWidth;
}

/**
 * Preserves 1728px Figma layout at 1:1 on large screens;
 * scales the entire canvas proportionally on smaller viewports.
 *
 * Uses a height spacer + absolutely positioned canvas so overflow-x clip
 * does not trap vertical scrolling (overflow-x: hidden + visible y → y: auto).
 */
export function ScaledArtboardCanvas({ children }: ScaledArtboardCanvasProps) {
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
      const layoutHeight = inner.scrollHeight;
      const nextScaledHeight = Math.ceil(layoutHeight * nextScale);
      setScaledHeight((prev) =>
        prev === nextScaledHeight ? prev : nextScaledHeight,
      );
      dispatchLenisResize();
    };

    update();
    const observer = new ResizeObserver(update);
    observer.observe(outer);
    observer.observe(inner);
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
          transform,
        }}
      >
        {children}
      </div>
    </div>
  );
}
