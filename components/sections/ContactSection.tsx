import Image from "next/image";
import { Button } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { images } from "@/lib/images";

export function ContactSection() {
  return (
    <section id="contact" className="py-20 sm:py-28">
      <Container>
        <p className="mb-8 text-center text-5xl font-medium tracking-tighter text-transparent bg-gradient-to-t from-black/40 to-transparent bg-clip-text sm:text-7xl lg:text-8xl">
          Let&apos;s Connect
        </p>

        <div className="relative min-h-[480px] overflow-hidden rounded-3xl sm:min-h-[520px]">
          <Image
            src={images.contactBackground}
            alt=""
            fill
            className="object-cover blur-sm"
            sizes="(max-width: 1280px) 100vw, 1280px"
          />
          <div className="absolute inset-0 bg-black/40" />

          <div className="relative grid gap-10 p-8 sm:p-12 lg:grid-cols-2 lg:items-center">
            <div>
              <h2 className="font-display text-4xl font-normal text-white sm:text-5xl">
                Got a project?
              </h2>
              <p className="mt-4 text-lg text-white/80">
                Let&apos;s make something happen together
              </p>
              <a
                href="mailto:support@dailydecimals.com"
                className="mt-6 inline-block text-xl text-white underline-offset-4 hover:underline"
              >
                support@dailydecimals.com
              </a>
            </div>

            <form className="flex flex-col gap-4 rounded-2xl bg-white/10 p-6 backdrop-blur-md sm:p-8">
              <label className="sr-only" htmlFor="name">
                Name
              </label>
              <input
                id="name"
                name="name"
                type="text"
                placeholder="Your name"
                className="rounded-xl border border-white/20 bg-white/10 px-4 py-3 text-white placeholder:text-white/50 outline-none focus:border-white"
              />
              <label className="sr-only" htmlFor="email">
                Email
              </label>
              <input
                id="email"
                name="email"
                type="email"
                placeholder="Email address"
                className="rounded-xl border border-white/20 bg-white/10 px-4 py-3 text-white placeholder:text-white/50 outline-none focus:border-white"
              />
              <label className="sr-only" htmlFor="message">
                Message
              </label>
              <textarea
                id="message"
                name="message"
                rows={4}
                placeholder="Type here..."
                className="resize-none rounded-xl border border-white/20 bg-white/10 px-4 py-3 text-white placeholder:text-white/50 outline-none focus:border-white"
              />
              <Button type="submit" className="w-full sm:w-auto">
                Send Now!
              </Button>
            </form>
          </div>
        </div>
      </Container>
    </section>
  );
}
