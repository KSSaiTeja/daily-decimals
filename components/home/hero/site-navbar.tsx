"use client";

import { SITE_NAV_SECTIONS } from "@/lib/navigation/site-sections";
import { scrollToSection } from "@/lib/navigation/scroll-to-section";

type NavLinkProps = {
  label: string;
  sectionId: string;
};

function NavLink({ label, sectionId }: NavLinkProps) {
  return (
    <a
      href={`#${sectionId}`}
      onClick={(event) => {
        event.preventDefault();
        scrollToSection(sectionId);
      }}
      className="group flex flex-col items-stretch justify-center overflow-clip px-[12px] py-[6px]"
    >
      <span className="font-['Inter:Regular',sans-serif] text-[16px] font-normal leading-[20px] tracking-[-0.14px] text-ink-subtle whitespace-nowrap transition-colors duration-300 ease-out group-hover:text-brand">
        {label}
      </span>
      <span
        aria-hidden
        className="mt-[3px] h-[2px] w-full origin-left scale-x-0 rounded-full bg-brand transition-transform duration-300 ease-out group-hover:scale-x-100"
      />
    </a>
  );
}

export function SiteNavbar() {
  return (
    <nav
      aria-label="Primary"
      className="relative flex shrink-0 items-center justify-center gap-[24px] overflow-clip"
      data-name="Navbar"
    >
      {SITE_NAV_SECTIONS.map(({ id, label }) => (
        <NavLink key={id} sectionId={id} label={label} />
      ))}
    </nav>
  );
}
