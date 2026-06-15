/** Services title — funnel typography on the original single-line layout. */
const servicesTitleClass = "text-[4rem] leading-[68px] tracking-[-0.05em]";

export function ServicesSectionHeader() {
  return (
    <div
      className="content-stretch flex flex-col gap-[16px] items-start overflow-clip relative shrink-0 w-[1128px]"
      data-name="Top → Header"
    >
      <div className="content-stretch flex flex-col items-start relative shrink-0 w-full" data-name="Container">
        <p className="type-lead leading-[20px]" data-services-eyebrow>
          (Services)
        </p>
      </div>

      <h2
        className="h-[68px] relative shrink-0 w-full whitespace-nowrap"
        data-name="Heading 2"
      >
        <span
          className={`type-display-lead inline-block ${servicesTitleClass}`}
          data-services-title-lead
        >
          What we{" "}
        </span>
        <span
          className={`type-display inline-block ${servicesTitleClass}`}
          data-services-title-emphasis
        >
          do
        </span>
      </h2>
    </div>
  );
}
