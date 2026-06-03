"use client";

import { useEffect, useId, useRef } from "react";
import gsap from "gsap";
import type { FaqItem } from "./data";
import { FaqToggleIcon } from "./faq-toggle-icon";

type FaqAccordionItemProps = {
  item: FaqItem;
  open: boolean;
  onToggle: () => void;
};

function prefersReducedMotion() {
  return window.matchMedia("(prefers-reduced-motion: reduce)").matches;
}

export function FaqAccordionItem({ item, open, onToggle }: FaqAccordionItemProps) {
  const panelId = useId();
  const panelRef = useRef<HTMLDivElement>(null);
  const innerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const panel = panelRef.current;
    const inner = innerRef.current;
    if (!panel || !inner) return;

    const reduce = prefersReducedMotion();

    if (reduce) {
      gsap.set(panel, { height: open ? "auto" : 0, opacity: open ? 1 : 0 });
      return;
    }

    if (open) {
      gsap.set(panel, { height: 0, opacity: 0, overflow: "hidden" });
      const targetHeight = inner.offsetHeight;
      gsap.to(panel, {
        height: targetHeight,
        opacity: 1,
        duration: 0.45,
        ease: "power3.out",
        onComplete: () => {
          gsap.set(panel, { height: "auto", clearProps: "overflow" });
        },
      });
    } else {
      const currentHeight = panel.offsetHeight;
      gsap.set(panel, { height: currentHeight, overflow: "hidden" });
      gsap.to(panel, {
        height: 0,
        opacity: 0,
        duration: 0.34,
        ease: "power2.inOut",
      });
    }
  }, [open]);

  return (
    <article data-faq-item className="w-full rounded-[24px] bg-[#f0f0f0]">
      <div
        className={`flex flex-col overflow-clip rounded-[inherit] p-[28px] ${open ? "gap-[28px]" : ""}`}
      >
        <button
          type="button"
          className="flex w-full cursor-pointer items-center gap-[16px] text-left"
          aria-expanded={open}
          aria-controls={panelId}
          onClick={onToggle}
        >
          <span className="flex-1 font-['Inter',sans-serif] text-[24px] font-medium leading-[28px] tracking-[-0.18px] text-black">
            {item.question}
          </span>
          <FaqToggleIcon open={open} />
        </button>
        <div
          id={panelId}
          ref={panelRef}
          className="overflow-hidden"
          style={{ height: open ? "auto" : 0, opacity: open ? 1 : 0 }}
          aria-hidden={!open}
        >
          <div ref={innerRef}>
            <p className="font-['Inter',sans-serif] text-[20px] font-normal leading-[normal] tracking-[-0.14px] text-[#5c5c5c]">
              {item.answer}
            </p>
          </div>
        </div>
      </div>
    </article>
  );
}
