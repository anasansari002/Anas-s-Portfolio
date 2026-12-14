import Link from "next/link";
import { ContentImage } from "@/components/site/content-image";
import type { Project, ProjectSummary } from "@/types/portfolio";

type ProjectCardProps = {
  project: Project | ProjectSummary;
};

export function ProjectCard({ project }: ProjectCardProps) {
  return (
    <Link
      className="project-card-link"
      href={`/work/${encodeURIComponent(project.slug)}`}
    >
      <article className="project-card">
        <ContentImage
          image={project.coverImage}
          placeholderLabel={`${project.title} cover image`}
        />
        <h3>{project.title}</h3>
        <p>{project.shortDescription}</p>
        {project.role || project.year !== null ? (
          <dl className="project-metadata">
            {project.role ? (
              <div>
                <dt>Role</dt>
                <dd>{project.role}</dd>
              </div>
            ) : null}
            {project.year !== null ? (
              <div>
                <dt>Year</dt>
                <dd>{project.year}</dd>
              </div>
            ) : null}
          </dl>
        ) : null}
      </article>
    </Link>
  );
}
