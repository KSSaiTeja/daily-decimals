"use client";

import Lottie from "lottie-react";
import { useEffect, useState } from "react";
import { getCachedLottie, loadLottie } from "@/components/home/services/lottie-cache";
import {
  lottieAnimationMask,
  lottieBlendBandHeight,
  lottieBottomBlendGradient,
  SERVICE_LOTTIE,
  type ServiceLottieLabel,
} from "@/components/home/services/lottie-config";

export { isServiceLottieLabel } from "@/components/home/services/lottie-config";
export { prefetchServiceLotties } from "@/components/home/services/lottie-cache";

function BottomBlend({
  background,
  clipPercent,
  fadeLength,
}: {
  background: string;
  clipPercent: number;
  fadeLength: number;
}) {
  return (
    <div
      aria-hidden
      className="pointer-events-none absolute inset-x-0 bottom-0 z-10"
      style={{
        height: `${lottieBlendBandHeight(clipPercent, fadeLength)}%`,
        background: lottieBottomBlendGradient(background),
      }}
    />
  );
}

export function ServiceLottie({ label }: { label: ServiceLottieLabel }) {
  const config = SERVICE_LOTTIE[label];
  const animationMask = lottieAnimationMask(config.bottomClipPercent, config.fadeLengthPercent);
  const [animationData, setAnimationData] = useState<object | null>(() => getCachedLottie(config.src));
  const [visible, setVisible] = useState(Boolean(getCachedLottie(config.src)));

  useEffect(() => {
    let cancelled = false;

    loadLottie(config.src)
      .then((data) => {
        if (cancelled) return;
        setAnimationData(data);
        requestAnimationFrame(() => {
          if (!cancelled) setVisible(true);
        });
      })
      .catch(() => {
        if (!cancelled) setAnimationData(null);
      });

    return () => {
      cancelled = true;
    };
  }, [config.src]);

  return (
    <div
      className="relative size-full overflow-hidden"
      style={{ backgroundColor: config.background }}
      aria-label={label}
    >
      <div className="absolute" style={{ inset: config.inset }}>
        {animationData ? (
          <div
            className="relative size-full transition-opacity duration-300 ease-out"
            style={{
              opacity: visible ? 1 : 0,
              WebkitMaskImage: animationMask,
              maskImage: animationMask,
              WebkitMaskSize: "100% 100%",
              maskSize: "100% 100%",
              WebkitMaskRepeat: "no-repeat",
              maskRepeat: "no-repeat",
            }}
          >
            <Lottie
              animationData={animationData}
              loop
              autoplay
              rendererSettings={{ preserveAspectRatio: "xMidYMid meet" }}
              className="size-full"
            />
          </div>
        ) : null}
        <BottomBlend
          background={config.background}
          clipPercent={config.bottomClipPercent}
          fadeLength={config.fadeLengthPercent}
        />
      </div>
    </div>
  );
}
