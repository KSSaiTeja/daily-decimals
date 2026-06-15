import { ProcessSectionFrame } from "@/components/home/generated/figma-home.generated";

/** Full-bleed pinned viewport shell for the methodology section. */
export function ProcessStickyView() {
  return (
    <div className="flex h-full min-h-0 w-full items-stretch justify-stretch overflow-visible">
      <ProcessSectionFrame />
    </div>
  );
}
