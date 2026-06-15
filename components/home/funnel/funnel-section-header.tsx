import { SectionHeading } from "@/components/home/section-heading";

export function FunnelSectionHeader() {
  return (
    <SectionHeading
      eyebrow="Growth funnel"
      titleLead="Our full"
      titleEmphasis="growth path"
      subtitle="Every stage, engineered to convert."
      eyebrowDataAttr="data-funnel-eyebrow"
      titleLeadDataAttr="data-funnel-title-lead"
      titleEmphasisDataAttr="data-funnel-title-emphasis"
      subtitleDataAttr="data-funnel-subtitle"
    />
  );
}
