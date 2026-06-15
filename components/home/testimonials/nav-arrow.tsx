import { LucideArrow } from "@/components/icons/lucide-arrow";

type NavArrowProps = {
  direction: "prev" | "next";
  label: string;
  onClick: () => void;
  disabled?: boolean;
};

export function NavArrow({ direction, label, onClick, disabled }: NavArrowProps) {
  return (
    <button
      type="button"
      aria-label={label}
      disabled={disabled}
      onClick={onClick}
      className="flex size-[46px] items-center justify-center rounded-[32px] bg-[#ddd] p-[12px] transition-colors duration-200 hover:bg-[#d0d0d0] disabled:cursor-not-allowed disabled:opacity-40"
    >
      <LucideArrow
        direction={direction === "next" ? "right" : "left"}
        size={20}
        strokeWidth={2}
        className="text-black"
      />
    </button>
  );
}
