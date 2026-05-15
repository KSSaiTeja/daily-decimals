import Image from "next/image";
import { Container } from "@/components/ui/Container";
import { Button } from "@/components/ui/Button";
import { images } from "@/lib/images";
import { stats } from "@/lib/site-data";

export function AboutSection() {
  return (
    <section id="about" className="bg-surface-elevated py-20 sm:py-28">
      <Container>
        <p className="mb-6 text-center text-2xl font-medium tracking-tight text-brand">
          ( Hey.. ❤️ )
        </p>

        <div className="mb-16 grid gap-10 lg:grid-cols-[1fr_minmax(0,2fr)] lg:items-start">
          <p className="text-sm font-medium text-brand">2026</p>
          <p className="max-w-3xl text-2xl font-semibold leading-snug tracking-tight text-ink sm:text-3xl lg:text-4xl">
            Whether it&apos;s your home, office, or a commercial project, we are
            always dedicated to bringing your vision to life.{" "}
            <span className="text-ink-faint">
              Our numbers speak better than words:
            </span>
          </p>
        </div>

        <div className="grid gap-8 sm:grid-cols-2 xl:grid-cols-4">
          {stats.map((stat, index) => (
            <article
              key={stat.title}
              className="flex flex-col gap-4 border-t border-line pt-6"
            >
              <p className="text-5xl font-semibold tracking-tight text-ink sm:text-6xl">
                {stat.value}
              </p>
              <div>
                <h3 className="text-lg font-medium text-ink">{stat.title}</h3>
                <p className="mt-1 text-base text-ink-caption">
                  {stat.description}
                </p>
              </div>
              {index === 0 && images.statAvatars.length > 0 ? (
                <div className="flex -space-x-2 pt-2">
                  {images.statAvatars.slice(0, 3).map((src) => (
                    <div
                      key={src}
                      className="relative size-12 overflow-hidden rounded-full border-2 border-surface-elevated"
                    >
                      <Image src={src} alt="" fill className="object-cover" />
                    </div>
                  ))}
                </div>
              ) : null}
            </article>
          ))}
        </div>

        <div className="mt-14 flex flex-col items-center justify-between gap-6 rounded-2xl border border-line bg-white p-6 sm:flex-row">
          <p className="text-center text-base text-ink-subtle sm:text-left">
            Want us to audit your business?
          </p>
          <div className="flex flex-col items-center gap-2 sm:items-end">
            <Button href="#contact">Book a Call</Button>
            <p className="flex items-center gap-2 text-sm text-ink-caption">
              <span className="size-2 rounded-full bg-[#09c300]" aria-hidden />
              5 Slots are avaliable
            </p>
          </div>
        </div>
      </Container>
    </section>
  );
}
