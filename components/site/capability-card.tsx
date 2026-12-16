import type { SkillEntry } from "@/types/portfolio";

export function CapabilityCard({
  skill,
  index,
}: {
  skill: SkillEntry;
  index: number;
}) {
  return (
    <li className="capability-card">
      <span className="capability-card__index">
        {String(index + 1).padStart(2, "0")}
      </span>
      <div>
        <p className="capability-card__category">{skill.category}</p>
        <h3>{skill.name}</h3>
        {skill.description ? <p>{skill.description}</p> : null}
      </div>
    </li>
  );
}
