"use client";

import { useFadeFromTop } from "@/components/home/hero/site-chrome";
import { SiteNavbar } from "@/components/home/hero/site-navbar";
import { logoPrimary } from "@/lib/images/urls";
import { CONTACT_SECTION_ID } from "@/lib/navigation/site-sections";
import { scrollToSection, scrollToTop } from "@/lib/navigation/scroll-to-section";

function HeaderLogo() {
  return (
    <a
      href="#top"
      onClick={(event) => {
        event.preventDefault();
        scrollToTop();
      }}
      className="relative flex shrink-0 cursor-pointer items-center justify-center"
      aria-label="Daily Decimals home"
    >
      <div className="relative h-[39.878px] w-[117px]" data-name="ChatGPT Image May 14 2026 1">
        <div className="pointer-events-none absolute inset-0 overflow-hidden">
          <img
            alt="Daily Decimals"
            className="absolute top-[-87.99%] left-[-29.58%] h-[307.51%] w-[157.22%] max-w-none"
            src={logoPrimary}
          />
        </div>
      </div>
    </a>
  );
}

function GetQuoteButton() {
  return (
    <button
      type="button"
      onClick={() => scrollToSection(CONTACT_SECTION_ID)}
      className="relative flex shrink-0 cursor-pointer items-center justify-center overflow-clip rounded-[50px] bg-[rgba(12,12,12,0.82)] px-[32px] py-[12px] shadow-[0px_12px_12px_-6px_rgba(26,26,26,0.12)] transition-transform duration-200 hover:scale-[1.02] active:scale-[0.98]"
      data-name="Link - Secondary"
    >
      <span
        aria-hidden
        className="absolute inset-x-0 top-0 h-[44px] rounded-[50px] bg-brand"
      />
      <span className="relative font-['Inter:Medium',sans-serif] text-[16px] font-medium leading-[20px] tracking-[-0.14px] whitespace-nowrap text-white">
        Get Quote
      </span>
      <span
        aria-hidden
        className="pointer-events-none absolute inset-0 rounded-[50px] border border-brand"
      />
    </button>
  );
}

export function SiteHeader() {
  const ref = useFadeFromTop(0);

  return (
    <div
      ref={ref}
      id="top"
      className="absolute top-[52px] left-1/2 flex w-[1600px] -translate-x-1/2 content-stretch items-center justify-between pt-[32px]"
      data-name="Header"
      style={{ opacity: 0 }}
    >
      <HeaderLogo />
      <SiteNavbar />
      <GetQuoteButton />
    </div>
  );
}
