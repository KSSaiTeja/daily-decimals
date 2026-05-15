"use client";

import { useEffect, useRef, useState } from "react";
import { design } from "@/lib/design-tokens";

type FigmaScaleCanvasProps = {
  children: React.ReactNode;
};

/**
 * Preserves 1728px Figma layout at 1:1 on large screens;
 * scales the entire canvas proportionally on smaller viewports.
 */
export function FigmaScaleCanvas({ children }: FigmaScaleCanvasProps) {
  const outerRef = useRef<HTMLDivElement>(null);
  const innerRef = useRef<HTMLDivElement>(null);
  const [scale, setScale] = useState(1);
  const [scaledHeight, setScaledHeight] = useState<number | undefined>();

  useEffect(() => {
    const outer = outerRef.current;
    const inner = innerRef.current;
    if (!outer || !inner) return;

    const update = () => {
      const w = outer.clientWidth;
      const next = w >= design.canvasWidth ? 1 : w / design.canvasWidth;
      setScale(next);
      setScaledHeight(inner.offsetHeight * next);
    };

    update();
    const ro = new ResizeObserver(update);
    ro.observe(outer);
    ro.observe(inner);
    window.addEventListener("resize", update);
    return () => {
      ro.disconnect();
      window.removeEventListener("resize", update);
    };
  }, []);

  return (
    <div
      ref={outerRef}
      className="w-full overflow-x-hidden bg-surface"
      style={scaledHeight !== undefined ? { height: scaledHeight } : undefined}
    >
      <div
        ref={innerRef}
        className="mx-auto origin-top"
        style={{
          width: design.canvasWidth,
          transform: scale < 1 ? `scale(${scale})` : undefined,
        }}
      >
        {children}
      </div>
    </div>
  );
}
