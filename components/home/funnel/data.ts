export type FunnelStage = {
  number: string;
  title: string;
  heading: string;
  description: string;
  variant: "dark" | "brand";
  blockWidth: number;
};

export const FUNNEL_STAGES: FunnelStage[] = [
  {
    number: "01",
    title: "Discoverability",
    heading: "Helping the right customers find you.",
    description:
      "Visibility and presence across the channels that attract your ideal audience.",
    variant: "dark",
    blockWidth: 200,
  },
  {
    number: "02",
    title: "Consideration",
    heading: "Turning attention into trust.",
    description:
      "Interest, credibility, and value that resonates with your audience.",
    variant: "brand",
    blockWidth: 184,
  },
  {
    number: "03",
    title: "Acquisition",
    heading: "Driving measurable customer growth.",
    description:
      "Qualified traffic converted into valuable customers.",
    variant: "dark",
    blockWidth: 168,
  },
  {
    number: "04",
    title: "Engagement",
    heading: "Keeping customers active and connected.",
    description:
      "Meaningful interactions at every touchpoint.",
    variant: "brand",
    blockWidth: 152,
  },
  {
    number: "05",
    title: "Retention",
    heading: "Increasing lifetime value.",
    description:
      "Retention, expansion, and advocacy that compounds growth.",
    variant: "dark",
    blockWidth: 136,
  },
];
