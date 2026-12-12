import { ProjectCard } from "@/components/site/project-card";
import { getProjects } from "@/lib/portfolio-data";

export default async function WorkPage() {
  const projects = await getProjects();

  return (
    <main className="page-main">
      <header className="page-intro">
        <h1>Work</h1>
        <p>Project listing introduction placeholder.</p>
      </header>

      <section className="page-section" aria-labelledby="filters-heading">
        <h2 id="filters-heading">Project categories</h2>
        <fieldset className="filter-group" disabled>
          <legend>Filters (visual placeholder)</legend>
          <ul className="filter-list">
            <li>
              <button type="button" aria-pressed="true">
                All projects
              </button>
            </li>
            <li>
              <button type="button" aria-pressed="false">
                Category placeholder
              </button>
            </li>
            <li>
              <button type="button" aria-pressed="false">
                Category placeholder
              </button>
            </li>
          </ul>
        </fieldset>
      </section>

      <section className="page-section" aria-labelledby="project-list-heading">
        <h2 id="project-list-heading">Projects</h2>
        <ul className="project-grid">
          {projects.map((project) => (
            <li key={project.id}>
              <ProjectCard project={project} />
            </li>
          ))}
        </ul>
      </section>
    </main>
  );
}
