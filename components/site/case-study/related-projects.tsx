import { ProjectCard } from "@/components/site/project-card";
import { ActionLink, PageContainer, SectionHeading } from "@/components/site/ui";
import type { ProjectSummary } from "@/types/portfolio";

export function RelatedProjects({
  projects,
}: {
  projects: ProjectSummary[];
}) {
  if (!projects.length) return null;

  return (
    <section className="related-projects-section">
      <PageContainer>
        <div className="section-heading-row">
          <SectionHeading
            eyebrow="Keep exploring"
            title="Related projects"
          />
          <ActionLink href="/work" variant="outline" arrow>
            All projects
          </ActionLink>
        </div>
        <ul className="project-grid">
          {projects.map((project) => (
            <li key={project.id}>
              <ProjectCard project={project} />
            </li>
          ))}
        </ul>
      </PageContainer>
    </section>
  );
}
