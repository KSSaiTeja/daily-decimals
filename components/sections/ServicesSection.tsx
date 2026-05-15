import Image from "next/image";
import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { images } from "@/lib/images";
import { services } from "@/lib/site-data";

export function ServicesSection() {
  return (
    <section id="services" className="py-20 sm:py-28">
      <Container>
        <SectionHeading
          eyebrow="(Services)"
          title="What we craft"
          description="End-to-end design and digital experiences — from brand identity to launch-ready products."
          className="mb-12"
        />

        <div className="mb-12 overflow-hidden rounded-3xl bg-ink">
          <div className="relative aspect-[16/9] w-full sm:aspect-[21/9]">
            <Image
              src={images.servicesHero}
              alt="Services showcase"
              fill
              className="object-cover opacity-90"
              sizes="(max-width: 1280px) 100vw, 1280px"
            />
          </div>
        </div>

        <div className="grid gap-8 lg:grid-cols-3">
          {services.map((service) => (
            <article
              key={service.title}
              className="flex flex-col gap-4 rounded-2xl border border-line bg-white p-6 sm:p-8"
            >
              <h3 className="text-3xl font-semibold tracking-tight text-brand sm:text-4xl">
                {service.title}
              </h3>
              <p className="text-base leading-relaxed text-ink-subtle">
                {service.description}
              </p>
              <div className="mt-auto flex flex-wrap gap-2 pt-4">
                {service.tags.map((tag) => (
                  <span
                    key={tag}
                    className="rounded-full border border-line px-3 py-1 text-sm text-ink-caption"
                  >
                    {tag}
                  </span>
                ))}
              </div>
            </article>
          ))}
        </div>
      </Container>
    </section>
  );
}
