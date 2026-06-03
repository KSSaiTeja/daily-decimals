export type FaqItem = {
  id: string;
  question: string;
  answer: string;
};

export const FAQ_ITEMS: FaqItem[] = [
  {
    id: "full-time-designer",
    question: "Why’s Agero instead of full-time designer?",
    answer:
      "You get senior-level output without hiring overhead—flexible capacity, faster iteration, and a partner who scales with your roadmap instead of a fixed seat.",
  },
  {
    id: "delivery-speed",
    question: "Speed of design delivery?",
    answer:
      "Pretty quick! Most designs are delivered in 2–3 business days. We prioritize quality without slowing you down.",
  },
  {
    id: "progress",
    question: "What’s the Agero progress like?",
    answer:
      "We work in clear milestones: discovery, direction, design, and polish—with async updates so you always know what’s shipping next.",
  },
  {
    id: "request-design",
    question: "How to request a design?",
    answer:
      "Share your brief in our project space or over email—goals, references, and deadlines. We confirm scope and start the first pass right away.",
  },
  {
    id: "revisions",
    question: "What if I don’t like design?",
    answer:
      "Feedback rounds are built in. We refine until the work matches the brief and your brand—no surprise scope, just collaborative iteration.",
  },
  {
    id: "refunds",
    question: "Are there any refund?",
    answer:
      "If we haven’t started meaningful work on a sprint, we’ll make it right. Active engagements are handled case-by-case with transparency upfront.",
  },
];
