import Image from "next/image";
import Link from "next/link";
import { PageInset } from "@/components/layout/PageInset";
import { images } from "@/lib/images";
import { navLinks } from "@/lib/site-data";

export function SiteHeader() {
  return (
    <header className="relative z-40 w-full">
      <PageInset className="flex items-center justify-between pt-[32px]">
        <Link
          href="/"
          className="relative block h-[48px] w-[117px] shrink-0"
          aria-label="Daily Decimals home"
        >
          <Image
            src={images.logoPrimary}
            alt="Daily Decimals"
            fill
            className="object-contain object-left"
            priority
          />
        </Link>

        <nav
          className="flex items-center gap-[24px]"
          aria-label="Primary"
        >
          {navLinks.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className="px-[12px] py-[6px] text-[16px] leading-[20px] tracking-[-0.14px] text-ink-subtle transition-colors hover:text-ink"
            >
              {link.label}
            </Link>
          ))}
        </nav>

        <Link
          href="#contact"
          className="relative inline-flex items-center justify-center overflow-hidden rounded-[50px] px-[32px] py-[12px] text-[16px] font-medium leading-[20px] tracking-[-0.14px] text-white shadow-[0px_12px_12px_-6px_rgba(26,26,26,0.12)]"
        >
          <span className="absolute inset-0 rounded-[50px] bg-brand" aria-hidden />
          <span className="relative z-10">Get Quote</span>
          <span
            className="pointer-events-none absolute inset-0 rounded-[50px] border border-brand"
            aria-hidden
          />
        </Link>
      </PageInset>
    </header>
  );
}
