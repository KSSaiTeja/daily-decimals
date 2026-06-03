"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { SvgPath } from "@/components/icons/svg-path";

type FaqToggleIconProps = {
  open: boolean;
};

export function FaqToggleIcon({ open }: FaqToggleIconProps) {
  const rootRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const root = rootRef.current;
    if (!root) return;

    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const targetRotation = open ? 45 : 0;

    if (reduce) {
      gsap.set(root, { rotation: targetRotation });
      return;
    }

    gsap.to(root, {
      rotation: targetRotation,
      duration: 0.38,
      ease: open ? "back.out(1.55)" : "power3.out",
      overwrite: "auto",
    });
  }, [open]);

  return (
    <div
      ref={rootRef}
      className="relative flex size-[32px] shrink-0 items-center justify-center"
      style={{ transform: open ? "rotate(45deg)" : undefined }}
      aria-hidden
    >
      <svg className="size-full" viewBox="0 0 32 32" fill="none">
        <SvgPath name="contactActionIcon" fill="#FF4D00" />
      </svg>
    </div>
  );
}
