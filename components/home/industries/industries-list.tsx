import { INDUSTRIES } from "./data";
import { IndustryRow } from "./industry-row";

const LEFT_COLUMN = INDUSTRIES.slice(0, 4);
const RIGHT_COLUMN = INDUSTRIES.slice(4);

export function IndustriesList() {
  return (
    <div data-industries-list className="grid w-full grid-cols-2 gap-x-[80px]">
      <div className="flex flex-col">
        {LEFT_COLUMN.map((industry, index) => (
          <IndustryRow key={industry.id} industry={industry} index={index} />
        ))}
      </div>
      <div className="flex flex-col">
        {RIGHT_COLUMN.map((industry, index) => (
          <IndustryRow
            key={industry.id}
            industry={industry}
            index={index + LEFT_COLUMN.length}
          />
        ))}
      </div>
    </div>
  );
}
