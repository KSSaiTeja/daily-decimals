import Image from "next/image";
import Link from "next/link";
import { Container } from "@/components/ui/Container";
import { images } from "@/lib/images";
import { footerLinks } from "@/lib/site-data";

function FooterColumn({
  title,
  links,
}: {
  title: string;
  links: ReadonlyArray<{ label: string; href: string }>;
}) {
  return (
    <div>
      <p className="mb-4 text-sm font-medium text-white/60">{title}</p>
      <ul className="space-y-3">
        {links.map((link) => (
          <li key={link.label}>
            <Link
              href={link.href}
              className="text-lg text-white transition-opacity hover:opacity-80"
            >
              {link.label}
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
}

export function SiteFooter() {
  return (
    <footer className="p-2 sm:p-4">
      <div className="relative min-h-[420px] overflow-hidden rounded-3xl">
        <Image
          src={images.footerBackground}
          alt=""
          fill
          className="object-cover"
          sizes="100vw"
        />
        <div className="absolute inset-0 bg-black/50" />

        <Container className="relative z-10 py-16 sm:py-20">
          <div className="grid gap-12 sm:grid-cols-2 lg:grid-cols-4">
            <FooterColumn title="Quick Links" links={footerLinks.story} />
            <FooterColumn title="Connect" links={footerLinks.connect} />
            <FooterColumn title="Policies" links={footerLinks.policies} />
            <div className="flex flex-col justify-end">
              <Link href="/" className="relative mb-6 block h-10 w-28">
                <Image
                  src={images.logoPrimary}
                  alt="Daily Decimals"
                  fill
                  className="object-contain object-left brightness-0 invert"
                />
              </Link>
            </div>
          </div>

          <div className="mt-16 flex flex-col gap-4 border-t border-white/20 pt-8 text-sm text-white/70 sm:flex-row sm:items-center sm:justify-between">
            <p>© 2025 Daily Decimals. All rights reserved.</p>
            <p>India →</p>
          </div>
        </Container>
      </div>
    </footer>
  );
}
