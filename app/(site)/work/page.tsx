import { Suspense } from "react";
import { ProjectCard } from "@/components/site/project-card";
import { getProjectSummaries } from "@/lib/sanity/data";

async function WorkContent() {
  const projects = await getProjectSummaries();
  const categories = [
    ...new Set(
      projects
        .map((project) => project.category)
        .filter((category): category is string => Boolean(category)),
    ),
  ];

  return (
    <main className="page-main">
      <header className="page-intro">
        <h1>Work</h1>
      </header>

      <section className="page-section" aria-labelledby="filters-heading">
        <h2 id="filters-heading">Project categories</h2>
        <fieldset className="filter-group" disabled>
          <legend>Categories</legend>
          <ul className="filter-list">
            <li>
              <button type="button" aria-pressed="true">
                All projects
              </button>
            </li>
            {categories.map((category) => (
              <li key={category}>
                <button type="button" aria-pressed="false">
                  {category}
                </button>
              </li>
            ))}
          </ul>
        </fieldset>
      </section>

      <section className="page-section" aria-labelledby="project-list-heading">
        <h2 id="project-list-heading">Projects</h2>
        {projects.length ? (
          <ul className="project-grid">
            {projects.map((project) => (
              <li key={project.id}>
                <ProjectCard project={project} />
              </li>
            ))}
          </ul>
        ) : (
          <p className="section-note">No published projects are available.</p>
        )}
      </section>
    </main>
  );
}

export default function WorkPage() {
  return (
    <Suspense
      fallback={
        <main className="page-main">
          <p className="section-note">Loading projects...</p>
        </main>
      }
    >
      <WorkContent />
    </Suspense>
  );
}
