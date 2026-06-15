import { sectionHeadingLayout } from "@/lib/design/section-typography";
import type { ReactNode } from "react";

type SectionHeadingTone = "default" | "inverse";

type SectionHeadingProps = {
  /** Short label — rendered UPPERCASE in brand orange */
  eyebrow: string;
  /** Lighter first line — sentence case, medium weight */
  titleLead: string;
  /** Emphasis second line — sentence case, semibold */
  titleEmphasis: string;
  /** Supporting copy — sentence case, caption color */
  subtitle?: string;
  /** Light surface (default) or dark panel (inverse) */
  tone?: SectionHeadingTone;
  eyebrowDataAttr?: string;
  titleLeadDataAttr?: string;
  titleEmphasisDataAttr?: string;
  /** Optional wrapper hook for whole-title fade animations */
  titleWrapperDataAttr?: string;
  subtitleDataAttr?: string;
  /** Tighter stack without artboard offset — e.g. services block */
  compact?: boolean;
  className?: string;
  children?: ReactNode;
};

const headingToneClasses: Record<
  SectionHeadingTone,
  { eyebrow: string; lead: string; emphasis: string; subtitle: string }
> = {
  default: {
    eyebrow: "type-eyebrow",
    lead: "type-display-lead",
    emphasis: "type-display",
    subtitle: "type-lead",
  },
  inverse: {
    eyebrow: "type-eyebrow-inverse",
    lead: "type-display-lead-inverse",
    emphasis: "type-display-inverse",
    subtitle: "type-lead-inverse",
  },
};

export function SectionHeading({
  eyebrow,
  titleLead,
  titleEmphasis,
  subtitle,
  tone = "default",
  eyebrowDataAttr = "data-section-eyebrow",
  titleLeadDataAttr = "data-section-title-lead",
  titleEmphasisDataAttr = "data-section-title-emphasis",
  titleWrapperDataAttr,
  subtitleDataAttr = "data-section-subtitle",
  compact = false,
  className = "",
  children,
}: SectionHeadingProps) {
  const styles = headingToneClasses[tone];

  return (
    <div
      className={`flex w-full flex-col ${compact ? "gap-[16px]" : sectionHeadingLayout.blockGap} ${sectionHeadingLayout.maxWidth} ${className}`}
    >
      <div
        className={`flex w-full flex-col items-start overflow-clip ${compact ? "" : sectionHeadingLayout.topPad}`}
      >
        <p className={styles.eyebrow} {...{ [eyebrowDataAttr]: "" }}>
          {eyebrow}
        </p>
      </div>

      <div className="flex w-full items-start">
        {!compact ? (
          <div
            aria-hidden
            className={`h-[16px] shrink-0 ${sectionHeadingLayout.offset}`}
          />
        ) : null}
        <div className={`flex min-w-0 flex-1 flex-col ${sectionHeadingLayout.contentGap}`}>
          <h2
            className="flex flex-col"
            {...(titleWrapperDataAttr ? { [titleWrapperDataAttr]: "" } : {})}
          >
            <span className={`${styles.lead} block`} {...{ [titleLeadDataAttr]: "" }}>
              {titleLead}
            </span>
            <span className={`${styles.emphasis} block`} {...{ [titleEmphasisDataAttr]: "" }}>
              {titleEmphasis}
            </span>
          </h2>
          {subtitle ? (
            <p className={`${styles.subtitle} max-w-[520px]`} {...{ [subtitleDataAttr]: "" }}>
              {subtitle}
            </p>
          ) : null}
          {children}
        </div>
      </div>
    </div>
  );
}

/** Left offset spacer for content aligned under section titles */
export function SectionHeadingOffset() {
  return (
    <div
      aria-hidden
      className={`h-[16px] shrink-0 ${sectionHeadingLayout.offset}`}
    />
  );
}
