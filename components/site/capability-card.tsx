import { ContentImage } from "@/components/site/content-image";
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
      {skill.serviceVisual ? (
        <ContentImage
          image={skill.serviceVisual}
          className="capability-card__image"
          placeholderLabel={`${skill.name} icon`}
          sizes="4rem"
        />
      ) : (
        <span className="capability-card__index">
          {String(index + 1).padStart(2, "0")}
        </span>
      )}
      <div>
        {skill.category ? (
          <p className="capability-card__category">{skill.category}</p>
        ) : null}
        <h3>{skill.name}</h3>
        {skill.description ? <p>{skill.description}</p> : null}
      </div>
    </li>
  );
}
