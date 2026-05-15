import { StarIcon } from "@/components/icons/StarIcon";
import { figmaMasks } from "@/lib/figma-masks";
import { tickerServices, tickerStats } from "@/lib/site-data";

function TickerBand({
  items,
  reverse = false,
  className,
}: {
  items: readonly string[];
  reverse?: boolean;
  className?: string;
}) {
  const doubled = [...items, ...items];

  return (
    <div
      className={`flex h-[72px] w-[2152.645px] items-center gap-[13px] whitespace-nowrap px-4 ${className ?? ""}`}
      style={{
        maskImage: figmaMasks.tickerBands,
        WebkitMaskImage: figmaMasks.tickerBands,
        maskSize: "1727.7px 222.331px",
        maskRepeat: "no-repeat",
        maskPosition: reverse ? "96.233px -7.398px" : "500.688px 27.93px",
      }}
    >
      <div
        className={`flex w-max items-center gap-[13px] ${
          reverse ? "animate-marquee-reverse" : "animate-marquee"
        }`}
      >
        {doubled.map((label, i) => (
          <span
            key={`${label}-${i}`}
            className="inline-flex items-center gap-[8px] text-[32px] font-semibold leading-[40px] tracking-[-2.56px] text-white"
          >
            <StarIcon className="size-[17px] shrink-0 text-white" />
            {label}
          </span>
        ))}
      </div>
    </div>
  );
}

export function ServicesTicker() {
  return (
    <section
      className="relative h-[259px] w-full overflow-hidden"
      aria-label="Services highlight"
    >
      <div className="absolute left-1/2 top-[-17.14px] flex h-[259.341px] w-[2150.724px] -translate-x-1/2 items-center justify-center">
        <div className="-rotate-5 flex-none">
          <div className="relative h-[72px] w-[2152.64px] bg-black">
            <TickerBand items={tickerStats} className="absolute left-1/2 top-[17.17px] -translate-x-1/2" />
          </div>
        </div>
      </div>

      <div className="absolute left-[-158px] top-0 flex h-[259.341px] w-[2150.729px] items-center justify-center">
        <div className="rotate-5 flex-none">
          <div className="relative h-[72px] w-[2152.645px] bg-brand">
            <TickerBand
              items={tickerServices}
              reverse
              className="absolute left-1/2 top-[16px] -translate-x-1/2"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
