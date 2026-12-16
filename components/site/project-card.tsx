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
          className="project-card__image"
          sizes="(min-width: 82rem) 33vw, (min-width: 44rem) 50vw, 100vw"
        />
        <div className="project-card__body">
          <div className="project-card__heading">
            <div>
              {project.category ? <p className="project-card__category">{project.category}</p> : null}
              <h3>{project.title}</h3>
            </div>
            <span className="project-card__arrow" aria-hidden="true">↗</span>
          </div>
          <p className="project-card__description">{project.shortDescription}</p>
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
        </div>
      </article>
    </Link>
  );
}
