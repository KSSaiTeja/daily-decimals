import type { Industry } from "./data";
import { IndustryIcon } from "./industry-icon";

type IndustryRowProps = {
  industry: Industry;
  index: number;
};

export function IndustryRow({ industry, index }: IndustryRowProps) {
  const indexLabel = String(index + 1).padStart(2, "0");

  return (
    <article
      data-industry-row
      data-industry-index={index}
      className="group relative flex items-center gap-[22px] border-b border-white/[0.1] py-[26px] last:border-b-0"
    >
      <span className="type-list-index w-[36px] shrink-0 text-white/38 transition-colors duration-500 group-hover:text-brand">
        {indexLabel}
      </span>

      <div className="flex h-[44px] w-[44px] shrink-0 items-center justify-center text-brand transition-[transform,color] duration-500 group-hover:scale-105">
        <IndustryIcon icon={industry.icon} className="text-current" />
      </div>

      <p className="type-list-label min-w-0 flex-1 text-white/86 transition-[color,transform] duration-500 group-hover:translate-x-[4px] group-hover:text-white">
        {industry.label}
      </p>

      <span
        className="h-px w-0 shrink-0 bg-brand transition-[width] duration-500 ease-out group-hover:w-[36px]"
        aria-hidden
      />
    </article>
  );
}
