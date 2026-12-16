import type { Profile } from "@/types/portfolio";

export function ProcessStep({
  item,
  index,
}: {
  item: Profile["designApproach"][number];
  index: number;
}) {
  return (
    <li className="process-step">
      <span className="process-step__number">
        {String(index + 1).padStart(2, "0")}
      </span>
      <h3>{item.title}</h3>
      <p>{item.description}</p>
    </li>
  );
}
