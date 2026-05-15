import { cn } from "@/lib/utils";

type ContainerProps = {
  children: React.ReactNode;
  className?: string;
  as?: "div" | "section";
};

export function Container({
  children,
  className,
  as = "div",
}: ContainerProps) {
  const classNames = cn("mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-8", className);

  if (as === "section") {
    return <section className={classNames}>{children}</section>;
  }

  return <div className={classNames}>{children}</div>;
}
