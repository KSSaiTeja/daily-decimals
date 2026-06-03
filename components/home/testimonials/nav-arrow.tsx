type NavArrowProps = {
  direction: "prev" | "next";
  label: string;
  onClick: () => void;
  disabled?: boolean;
};

function ArrowGlyph({ flip }: { flip?: boolean }) {
  return (
    <span
      className={`relative block size-[20px] ${flip ? "rotate-180" : ""}`}
      aria-hidden
    >
      <span className="absolute left-px top-[9px] h-[2px] w-[19px] rounded-[3px] bg-black" />
      <span className="absolute left-[0.91px] top-[1.41px] flex size-[9.192px] items-center justify-center">
        <span className="rotate-135 flex-none">
          <span className="block h-[2px] w-[11px] rounded-bl-[10px] rounded-br-[1px] rounded-tl-[10px] bg-black" />
        </span>
      </span>
      <span className="absolute bottom-[1.4px] left-[0.9px] flex size-[9.192px] items-center justify-center">
        <span className="-rotate-135 flex-none">
          <span className="block h-[2px] w-[11px] rounded-bl-[10px] rounded-br-[10px] rounded-tl-[10px] bg-black" />
        </span>
      </span>
    </span>
  );
}

export function NavArrow({ direction, label, onClick, disabled }: NavArrowProps) {
  return (
    <button
      type="button"
      aria-label={label}
      disabled={disabled}
      onClick={onClick}
      className="flex size-[46px] items-center justify-center rounded-[32px] bg-[#ddd] p-[12px] transition-colors duration-200 hover:bg-[#d0d0d0] disabled:cursor-not-allowed disabled:opacity-40"
    >
      <ArrowGlyph flip={direction === "next"} />
    </button>
  );
}
