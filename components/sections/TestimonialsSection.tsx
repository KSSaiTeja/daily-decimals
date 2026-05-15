import Image from "next/image";
import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { images } from "@/lib/images";
import { testimonials } from "@/lib/site-data";

export function TestimonialsSection() {
  const featured = testimonials[0];

  return (
    <section id="work" className="bg-surface-elevated py-20 sm:py-28">
      <Container>
        <SectionHeading
          eyebrow="WHAT CLIENTS ARE SAYING"
          title="Trusted voices"
          description="Our clients' feedback fuels our drive for excellence."
          className="mb-12"
        />

        <div className="grid gap-10 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.2fr)] lg:items-center">
          <div className="flex items-center gap-4">
            <div className="relative size-20 shrink-0 overflow-hidden rounded-full">
              <Image
                src={images.testimonialAvatar}
                alt=""
                fill
                className="object-cover"
              />
            </div>
            <div>
              <p className="font-semibold text-ink">{featured.name}</p>
              <p className="text-sm text-ink-caption">{featured.role}</p>
            </div>
          </div>

          <blockquote className="text-xl font-medium leading-relaxed text-ink sm:text-2xl">
            &ldquo;{featured.quote}&rdquo;
          </blockquote>
        </div>

        <div className="relative mt-12 aspect-[16/7] overflow-hidden rounded-3xl">
          <Image
            src={images.testimonialFeature}
            alt="Client project showcase"
            fill
            className="object-cover"
            sizes="(max-width: 1280px) 100vw, 1280px"
          />
        </div>
      </Container>
    </section>
  );
}
