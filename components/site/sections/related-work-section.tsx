import { ProjectCard } from "@/components/site/project-card";
import { ActionLink, PageContainer, SectionHeading } from "@/components/site/ui";
import type { ProjectSummary } from "@/types/portfolio";

export function RelatedWorkSection({
  projects,
}: {
  projects: ProjectSummary[];
}) {
  return (
    <section className="related-work-section">
      <PageContainer>
        <div className="section-heading-row">
          <SectionHeading
            eyebrow="Selected work"
            title="Related work"
            light
          />
          <ActionLink href="/work" variant="outline" arrow>
            View all projects
          </ActionLink>
        </div>
        {projects.length ? (
          <ul className="project-grid">
            {projects.slice(0, 3).map((project) => (
              <li key={project.id}>
                <ProjectCard project={project} />
              </li>
            ))}
          </ul>
        ) : (
          <p className="section-note section-note--light">
            No published projects are available yet.
          </p>
        )}
      </PageContainer>
    </section>
  );
}
