import Link from "next/link";

import { ContentImage } from "@/components/site/content-image";
import type { SkillEntry } from "@/types/portfolio";

export function ServiceCard({
  skill,
  index,
}: {
  skill: SkillEntry;
  index: number;
}) {
  return (
    <li className="service-card">
      {skill.serviceVisual ? (
        <ContentImage
          image={skill.serviceVisual}
          className="service-card__visual"
          placeholderLabel={`${skill.name} visual`}
          sizes="(min-width: 62rem) 25vw, 100vw"
        />
      ) : (
        <div className="service-card__index" aria-hidden="true">
          {String(index + 1).padStart(2, "0")}
        </div>
      )}
      <p className="service-card__category">{skill.category}</p>
      <h3>{skill.name}</h3>
      {skill.description ? <p>{skill.description}</p> : null}
      {skill.supportingContent ? (
        <p className="service-card__details">{skill.supportingContent}</p>
      ) : null}
      {skill.tags?.length ? (
        <ul className="service-card__tags" aria-label={`${skill.name} areas`}>
          {skill.tags.map((tag) => (
            <li key={tag}>{tag}</li>
          ))}
        </ul>
      ) : null}
      {skill.relatedProjects?.length ? (
        <ul className="service-card__projects">
          {skill.relatedProjects.map((project) => (
            <li key={project.id}>
              <Link href={`/work/${encodeURIComponent(project.slug)}`}>
                {project.title}
              </Link>
            </li>
          ))}
        </ul>
      ) : null}
    </li>
  );
}
