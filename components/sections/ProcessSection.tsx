import Image from "next/image";
import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { images } from "@/lib/images";
import { processSteps } from "@/lib/site-data";

export function ProcessSection() {
  return (
    <section id="process" className="relative overflow-hidden py-20 sm:py-28">
      <div className="absolute inset-0">
        <Image
          src={images.processBackground}
          alt=""
          fill
          className="object-cover"
          sizes="100vw"
          priority={false}
        />
        <div className="absolute inset-0 bg-black/75" />
        <Image
          src={images.processOverlay}
          alt=""
          fill
          className="object-cover opacity-40 mix-blend-overlay"
          sizes="100vw"
        />
      </div>

      <Container className="relative z-10">
        <SectionHeading
          eyebrow="OUR METHODOLOGY"
          title="Our Process: *"
          description="Our agency follows a streamlined process to deliver exceptional results."
          dark
          className="mb-14 max-w-2xl"
        />

        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
          {processSteps.map((step) => (
            <article
              key={step.step}
              className="rounded-2xl border border-white/10 bg-white/5 p-6 backdrop-blur-sm"
            >
              <p className="text-sm font-medium text-brand">{step.step}</p>
              <h3 className="mt-3 text-xl font-medium text-white">{step.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-white/70">
                {step.description}
              </p>
            </article>
          ))}
        </div>

        <p className="mt-10 text-sm text-white/50">
          * Varies based on project scope
        </p>
      </Container>
    </section>
  );
}
