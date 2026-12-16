import { ProjectCard } from "@/components/site/project-card";
import { ActionLink, PageContainer, SectionHeading } from "@/components/site/ui";
import type { ProjectSummary } from "@/types/portfolio";

export function SelectedWorkSection({
  projects,
}: {
  projects: ProjectSummary[];
}) {
  return (
    <section className="selected-work-section">
      <PageContainer>
        <div className="section-heading-row">
          <SectionHeading
            eyebrow="Selected work"
            title="A selection of products brought to life"
          />
          <ActionLink href="/work" variant="outline" arrow>
            All projects
          </ActionLink>
        </div>
        {projects.length ? (
          <ul className="project-grid">
            {projects.slice(0, 6).map((project) => (
              <li key={project.id}>
                <ProjectCard project={project} />
              </li>
            ))}
          </ul>
        ) : (
          <p className="section-note">No published projects are available yet.</p>
        )}
      </PageContainer>
    </section>
  );
}
