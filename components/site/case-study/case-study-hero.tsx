import { ContentImage } from "@/components/site/content-image";
import { Eyebrow, ActionLink } from "@/components/site/ui";
import type { Project } from "@/types/portfolio";

export function CaseStudyHero({ project }: { project: Project }) {
  const metadata = [
    project.role ? { label: "Role", value: project.role } : null,
    project.company ? { label: "Company", value: project.company } : null,
    project.industry ? { label: "Industry", value: project.industry } : null,
    project.year !== null ? { label: "Year", value: String(project.year) } : null,
    project.duration ? { label: "Duration", value: project.duration } : null,
  ].filter((item): item is { label: string; value: string } => item !== null);

  return (
    <header className="case-study-hero">
      <div className="case-study-hero__copy">
        <Eyebrow>Selected work / Case study</Eyebrow>
        {project.category ? (
          <p className="case-study-hero__category">{project.category}</p>
        ) : null}
        <h1>{project.title}</h1>
        <p className="case-study-hero__introduction">
          {project.shortDescription}
        </p>
        {project.liveUrl ? (
          <ActionLink href={project.liveUrl} variant="outline" arrow>
            View live project
          </ActionLink>
        ) : null}
        {metadata.length ? (
          <dl className="case-study-meta">
            {metadata.map((item) => (
              <div key={item.label}>
                <dt>{item.label}</dt>
                <dd>{item.value}</dd>
              </div>
            ))}
          </dl>
        ) : null}
        {project.tools.length ? (
          <ul className="case-study-tools" aria-label="Tools">
            {project.tools.map((tool) => (
              <li key={tool}>{tool}</li>
            ))}
          </ul>
        ) : null}
      </div>
      <ContentImage
        image={project.coverImage}
        className="case-study-hero__image"
        placeholderLabel={`${project.title} cover image`}
        sizes="(min-width: 82rem) 55vw, 100vw"
        priority
      />
    </header>
  );
}
