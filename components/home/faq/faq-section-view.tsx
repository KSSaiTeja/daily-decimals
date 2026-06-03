"use client";

import { useCallback, useState } from "react";
import { masks } from "@/lib/svg/masks";
import { FAQ_ITEMS } from "./data";
import { FaqAccordionItem } from "./faq-accordion-item";
import { useFaqSectionAnimations } from "./section-animations";

const LEFT_COLUMN = FAQ_ITEMS.slice(0, 3);
const RIGHT_COLUMN = FAQ_ITEMS.slice(3);

export function FaqSectionView() {
  const { sectionRef } = useFaqSectionAnimations();
  const [openId, setOpenId] = useState<string | null>(null);

  const handleToggle = useCallback((id: string) => {
    setOpenId((current) => (current === id ? null : id));
  }, []);

  return (
    <div
      ref={sectionRef}
      data-faq-section
      className="flex w-full items-center justify-center overflow-clip py-[96px]"
      data-name="Desktop"
    >
      <div
        data-faq-reveal-target
        className="flex w-full max-w-[1128px] flex-col items-center gap-[64px]"
        data-name="Container"
      >
        <div className="flex w-full flex-col items-center gap-[16px] overflow-clip" data-name="Top">
          <p
            data-faq-eyebrow
            className="w-full text-center font-['Inter',sans-serif] text-[24px] font-medium leading-[40px] tracking-[-1.92px] text-[#ff4d00]"
          >
            ( FAQ&apos;s️ )
          </p>

          <div
            data-faq-heading-mask
            className="relative h-[68px] w-full overflow-hidden mask-alpha mask-intersect mask-no-clip mask-no-repeat"
            style={{
              WebkitMaskImage: masks.fadeVerticalText,
              maskImage: masks.fadeVerticalText,
              maskSize: "100% 100%",
            }}
          >
            <h2
              data-faq-heading
              className="text-center font-['Cal_Sans',sans-serif] text-[64px] leading-[68px] text-[#131313]"
            >
              Your Questions, Answered
            </h2>
          </div>

          <p
            data-faq-subtitle
            className="text-center font-['Inter',sans-serif] text-[16px] font-normal leading-[20px] tracking-[-0.14px] text-[#5c5c5c]"
          >
            Helping you understand our process and offerings at Agero.
          </p>
        </div>

        <div className="flex w-full items-start gap-[24px]" data-name="Bottom">
          <div className="flex min-w-px flex-1 flex-col gap-[12px]" data-name="Left">
            {LEFT_COLUMN.map((item) => (
              <FaqAccordionItem
                key={item.id}
                item={item}
                open={openId === item.id}
                onToggle={() => handleToggle(item.id)}
              />
            ))}
          </div>
          <div className="flex min-w-px flex-1 flex-col gap-[12px]" data-name="Right">
            {RIGHT_COLUMN.map((item) => (
              <FaqAccordionItem
                key={item.id}
                item={item}
                open={openId === item.id}
                onToggle={() => handleToggle(item.id)}
              />
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
