import Image from "next/image";
import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { images } from "@/lib/images";

const bentoItems = [
  {
    title: "Unique Design Aesthetic",
    image: images.interiorShowcase,
    className: "lg:col-span-2 lg:row-span-2 min-h-[280px]",
    overlay: true,
  },
  {
    title: "Innovative Solutions",
    image: images.innovationVisual,
    className: "min-h-[200px]",
    overlay: true,
  },
  {
    title: "Brand Excellence",
    image: images.productDetail,
    className: "min-h-[200px]",
  },
  {
    title: "Human-centered craft",
    image: images.personaSharp,
    className: "min-h-[240px]",
  },
] as const;

export function AdvantagesSection() {
  return (
    <section className="bg-surface-elevated py-20 sm:py-28">
      <Container>
        <SectionHeading
          eyebrow="WHY PEOPLE CHOOSE US"
          title="Advantages:"
          className="mb-12"
        />

        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4 lg:auto-rows-[minmax(180px,auto)]">
          {bentoItems.map((item) => (
            <article
              key={item.title}
              className={`relative overflow-hidden rounded-xl ${item.className}`}
            >
              <Image
                src={item.image}
                alt={item.title}
                fill
                className="object-cover"
                sizes="(max-width: 768px) 100vw, 25vw"
              />
              {"overlay" in item && item.overlay ? (
                <div className="absolute inset-0 bg-black/30" />
              ) : null}
              <p className="absolute bottom-0 left-0 p-6 text-lg font-medium text-white">
                {item.title}
              </p>
            </article>
          ))}
        </div>
      </Container>
    </section>
  );
}
