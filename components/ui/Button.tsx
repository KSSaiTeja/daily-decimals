import Link from "next/link";
import { cn } from "@/lib/utils";

type ButtonProps = {
  children: React.ReactNode;
  href?: string;
  variant?: "primary" | "secondary";
  className?: string;
  type?: "button" | "submit";
};

export function Button({
  children,
  href,
  variant = "primary",
  className,
  type = "button",
}: ButtonProps) {
  const styles = cn(
    "inline-flex items-center justify-center rounded-full px-8 py-3 text-base font-medium tracking-tight transition-colors",
    variant === "primary" &&
      "bg-brand text-white shadow-[0_12px_12px_-6px_rgba(26,26,26,0.12)] hover:bg-brand-dark",
    variant === "secondary" &&
      "border border-brand bg-[rgba(12,12,12,0.82)] text-white backdrop-blur hover:bg-[rgba(12,12,12,0.92)]",
    className,
  );

  if (href) {
    return (
      <Link href={href} className={styles}>
        {children}
      </Link>
    );
  }

  return (
    <button type={type} className={styles}>
      {children}
    </button>
  );
}
