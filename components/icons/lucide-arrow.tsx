import { ArrowLeft, ArrowRight } from "lucide-react";

type LucideArrowProps = {
  direction?: "left" | "right";
  size?: number;
  strokeWidth?: number;
  className?: string;
};

export function LucideArrow({
  direction = "right",
  size = 20,
  strokeWidth = 2,
  className,
}: LucideArrowProps) {
  const Icon = direction === "left" ? ArrowLeft : ArrowRight;

  return (
    <Icon
      size={size}
      strokeWidth={strokeWidth}
      className={className}
      aria-hidden
    />
  );
}
