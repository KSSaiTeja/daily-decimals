import { design } from "@/lib/design-tokens";
import { cn } from "@/lib/utils";

type PageInsetProps = {
  children: React.ReactNode;
  className?: string;
};

/** 64px horizontal inset → 1600px content (matches Figma Header / Group 2). */
export function PageInset({ children, className }: PageInsetProps) {
  return (
    <div
      className={cn("mx-auto w-full px-[64px]", className)}
      style={{ maxWidth: design.contentWidth + design.contentInset * 2 }}
    >
      {children}
    </div>
  );
}
