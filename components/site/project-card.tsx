import Link from "next/link";
import { ContentImage } from "@/components/site/content-image";
import type { Project } from "@/types/portfolio";

type ProjectCardProps = {
  project: Project;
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
          placeholderLabel={`${project.title} image placeholder`}
        />
        <h3>{project.title}</h3>
        <p>{project.shortDescription}</p>
        <dl className="project-metadata">
          <div>
            <dt>Role</dt>
            <dd>{project.role ?? "Role placeholder"}</dd>
          </div>
          <div>
            <dt>Year</dt>
            <dd>{project.year ?? "Year placeholder"}</dd>
          </div>
        </dl>
      </article>
    </Link>
  );
}
