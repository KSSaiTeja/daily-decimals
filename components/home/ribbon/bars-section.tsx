"use client";

import { RibbonMarquee } from "@/components/home/ribbon/marquee";
import { usePreloaderReady } from "@/components/preloader";
import { sectionLayout } from "@/lib/design/section-layout";
import gsap from "gsap";
import {
  useEffect,
  useLayoutEffect,
  useRef,
  useState,
  type CSSProperties,
  type ReactNode,
} from "react";

export const RIBBON_SERVICES = [
  "Brand Design",
  "UI/UX Design",
  "Marketing",
  "Website Design",
  "Product Design",
  "Creative Direction",
] as const;

export const RIBBON_STATS = [
  "94% Client Retention",
  "300+ Projects Launched",
  "50+ Industry Awards",
  "10+ Years Experience",
  "4.9/5 Star Rating",
  "24/7 Support Team",
  "100% Client Satisfaction",
  "Global Reach",
] as const;

const WRAPPER_STYLE = {
  "--transform-inner-width": "1185",
  "--transform-inner-height": "324",
} as CSSProperties;

const STATS_ROTATION = -5;
const SERVICES_ROTATION = 5;
const RIBBON_GAP = 56;

function slideOffset() {
  return Math.round(window.innerWidth * 0.88);
}

function prefersReducedMotion() {
  return window.matchMedia("(prefers-reduced-motion: reduce)").matches;
}

function RibbonBar({
  bgClass,
  children,
}: {
  bgClass: string;
  children: ReactNode;
}) {
  return (
    <div className="relative h-[72px] w-[2152.64px] overflow-hidden">
      <div className={`absolute inset-0 ${bgClass}`} />
      {children}
    </div>
  );
}

export function RibbonBarsSection() {
  const sectionRef = useRef<HTMLDivElement>(null);
  const statsRibbonRef = useRef<HTMLDivElement>(null);
  const servicesRibbonRef = useRef<HTMLDivElement>(null);
  const ready = usePreloaderReady();
  const [marqueeActive, setMarqueeActive] = useState(false);
  const hasEntered = useRef(false);
  const observerPrimed = useRef(false);
  const entranceTimelineRef = useRef<gsap.core.Timeline | null>(null);

  useLayoutEffect(() => {
    if (!ready) return;

    const statsEl = statsRibbonRef.current;
    const servicesEl = servicesRibbonRef.current;
    if (!statsEl || !servicesEl || hasEntered.current) return;

    const offset = slideOffset();
    gsap.set(statsEl, {
      rotation: STATS_ROTATION,
      x: offset,
      y: 0,
      transformOrigin: "50% 50%",
      force3D: true,
    });
    gsap.set(servicesEl, {
      rotation: SERVICES_ROTATION,
      x: -offset,
      y: 0,
      transformOrigin: "50% 50%",
      force3D: true,
    });
  }, [ready]);

  useEffect(() => {
    const el = sectionRef.current;
    if (!el || !ready) return;

    const runEntrance = () => {
      if (hasEntered.current) return;

      const statsEl = statsRibbonRef.current;
      const servicesEl = servicesRibbonRef.current;
      if (!statsEl || !servicesEl) return;

      hasEntered.current = true;
      setMarqueeActive(false);

      if (prefersReducedMotion()) {
        gsap.set(statsEl, { rotation: STATS_ROTATION, x: 0, y: 0 });
        gsap.set(servicesEl, { rotation: SERVICES_ROTATION, x: 0, y: 0 });
        setMarqueeActive(true);
        return;
      }

      const offset = slideOffset();
      gsap.set(statsEl, { rotation: STATS_ROTATION, x: offset, y: 0, force3D: true });
      gsap.set(servicesEl, { rotation: SERVICES_ROTATION, x: -offset, y: 0, force3D: true });

      entranceTimelineRef.current?.kill();
      entranceTimelineRef.current = gsap
        .timeline({
          defaults: { ease: "power2.inOut" },
          onComplete: () => setMarqueeActive(true),
        })
        .fromTo(
          servicesEl,
          { x: -offset, y: 0, rotation: SERVICES_ROTATION },
          { x: 0, y: 0, rotation: SERVICES_ROTATION, duration: 1.45 },
          0,
        )
        .fromTo(
          statsEl,
          { x: offset, y: 0, rotation: STATS_ROTATION },
          { x: 0, y: 0, rotation: STATS_ROTATION, duration: 1.45 },
          0.1,
        );
    };

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!observerPrimed.current) {
          observerPrimed.current = true;
          if (entry.isIntersecting) return;
        }
        if (entry.isIntersecting) runEntrance();
      },
      { threshold: 0.18, rootMargin: "0px 0px -4% 0px" },
    );

    observer.observe(el);
    return () => {
      observer.disconnect();
      entranceTimelineRef.current?.kill();
    };
  }, [ready]);

  // Both ribbons must share the same centerline to cross at exact center.
  const statsTop = 0;
  const servicesTop = 0;
  const sectionHeight = 259 + RIBBON_GAP;

  return (
    <div
      ref={sectionRef}
      className="-translate-x-1/2 absolute left-1/2 w-[1728px] overflow-visible"
      style={{ top: sectionLayout.ribbonBars, height: sectionHeight }}
      data-name="ribbon-bars"
    >
      <div
        className="-translate-x-1/2 absolute left-1/2 flex h-[259.341px] w-[2150.724px] items-center justify-center"
        style={{ ...WRAPPER_STYLE, top: statsTop }}
      >
        <div ref={statsRibbonRef} className="flex-none will-change-transform">
          <RibbonBar bgClass="bg-black">
            <RibbonMarquee
              items={RIBBON_STATS}
              active={marqueeActive}
              direction="left"
              edgeColor="#000000"
            />
          </RibbonBar>
        </div>
      </div>

      <div
        className="-translate-x-1/2 absolute left-1/2 flex h-[259.341px] w-[2150.729px] items-center justify-center"
        style={{ ...WRAPPER_STYLE, top: servicesTop }}
      >
        <div ref={servicesRibbonRef} className="flex-none will-change-transform">
          <RibbonBar bgClass="bg-brand">
            <RibbonMarquee
              items={RIBBON_SERVICES}
              active={marqueeActive}
              direction="right"
              edgeColor="#ff4d00"
            />
          </RibbonBar>
        </div>
      </div>
    </div>
  );
}
