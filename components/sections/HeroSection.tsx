import Image from "next/image";
import { WavyLine29 } from "@/components/icons/WavyLine29";
import { figmaMasks } from "@/lib/figma-masks";
import { images } from "@/lib/images";
import { partnerLogos } from "@/lib/site-data";

export function HeroSection() {
  return (
    <section className="relative h-[941px] w-full overflow-hidden">
      {/* Hero showcase — Figma image 22 */}
      <div
        className="pointer-events-none absolute left-[calc(25%+148.01px)] top-0 h-[879.68px] w-[1083.985px]"
        aria-hidden
      >
        <Image
          src={images.heroShowcase}
          alt=""
          fill
          className="object-cover"
          priority
          sizes="1084px"
        />
      </div>

      {/* Trusted by founders */}
      <div className="absolute left-[calc(8.33%+49.27px)] top-[485.66px] flex h-[33.494px] items-center gap-[8.373px]">
        <div className="relative h-[33.494px] w-[87.921px]">
          {images.founderAvatars.map((src, index) => (
            <div
              key={src}
              className="absolute top-0 size-[33.494px] overflow-hidden rounded-[52.334px] border border-white shadow-[0px_1.047px_2.093px_0px_rgba(0,0,0,0.08),0px_2.093px_6.28px_0px_rgba(0,0,0,0.04)]"
              style={{ left: index === 0 ? 0 : index === 1 ? 27.21 : undefined, right: index === 2 ? 0 : undefined }}
            >
              <Image src={src} alt="" fill className="object-cover" />
            </div>
          ))}
        </div>
        <p className="whitespace-nowrap text-center text-[16.747px] leading-[20.934px] tracking-[-0.1465px] text-[#5c5c5c]">
          Trusted by founders.
        </p>
      </div>

      {/* Headline */}
      <div className="absolute left-[64px] top-[561.02px] flex w-[826.879px] flex-col">
        <p className="mb-[-20.934px] text-[96.295px] font-light leading-[normal] tracking-[-7.3268px] text-[#53555a]">
          Switch up to
        </p>
        <div className="inline-grid grid-cols-[max-content] grid-rows-[max-content] place-items-start">
          <p className="col-start-1 row-start-1 flex h-[115.135px] w-[799.666px] items-center text-[96.295px] font-semibold leading-[normal] tracking-[-1.0467px] text-[#53555a]">
            next generati
          </p>
          <WavyLine29 className="col-start-1 row-start-1 ml-[532.76px] mt-[31.4px]" />
          <p className="col-start-1 row-start-1 ml-[595.56px] whitespace-nowrap text-[96.295px] font-semibold leading-[normal] tracking-[-1.0467px] text-[#53555a]">
            n era
          </p>
        </div>
      </div>

      {/* Partner logo marquee */}
      <div className="absolute left-[64px] top-[821.59px] h-[57.689px] w-[826.879px] overflow-hidden">
        <div
          className="absolute left-[-120.68px] top-0 flex h-[57.922px] max-w-[1544.574px] items-center py-[12.871px] [mask-size:826.879px_57.689px] [mask-position:120.682px_0px] [mask-repeat:no-repeat] [mask-clip:no-clip]"
          style={{
            maskImage: figmaMasks.heroLogoMarquee,
            WebkitMaskImage: figmaMasks.heroLogoMarquee,
          }}
        >
          <div className="animate-marquee flex w-max items-center gap-[61.783px] whitespace-nowrap">
            {[...partnerLogos, ...partnerLogos].map((name, i) => (
              <span
                key={`${name}-${i}`}
                className="text-[40px] font-semibold tracking-tight text-[#a5a5a5]/90"
              >
                {name}
              </span>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
