import { Suspense } from "react";
import { notFound } from "next/navigation";
import Link from "next/link";
import { CaseStudySection } from "@/components/site/case-study-section";
import { ContentImage } from "@/components/site/content-image";
import {
  getProjectBySlug,
  getProjectSummaries,
} from "@/lib/sanity/data";
import { CASE_STUDY_SECTIONS } from "@/types/portfolio";

type CaseStudyPageProps = {
  params: Promise<{ slug: string }>;
};

async function CaseStudyContent({ params }: CaseStudyPageProps) {
  const { slug } = await params;
  const project = await getProjectBySlug(slug);

  if (!project) {
    notFound();
  }

  const projects = await getProjectSummaries();
  const projectIndex = projects.findIndex((item) => item.slug === project.slug);
  const nextProject = projectIndex >= 0 ? projects[projectIndex + 1] : undefined;
  const hasVisibleSections = CASE_STUDY_SECTIONS.some(
    ({ id }) => project.caseStudy[id].visible,
  );

  return (
    <main className="page-main">
      <header className="case-study-hero">
        <div>
          {project.category ? <p>{project.category}</p> : null}
          <h1>{project.title}</h1>
          <p>{project.shortDescription}</p>
          {project.role || project.company || project.year !== null ? (
            <dl className="case-study-meta">
              {project.role ? (
                <div>
                  <dt>Role</dt>
                  <dd>{project.role}</dd>
                </div>
              ) : null}
              {project.company ? (
                <div>
                  <dt>Company</dt>
                  <dd>{project.company}</dd>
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
        <ContentImage
          className="wireframe-image--wide"
          image={project.coverImage}
          placeholderLabel={`${project.title} cover image`}
        />
      </header>

      {hasVisibleSections ? (
        CASE_STUDY_SECTIONS.map(({ id }) => (
          <CaseStudySection
            key={id}
            id={id}
            section={project.caseStudy[id]}
          />
        ))
      ) : (
        <section className="page-section" aria-labelledby="case-study-heading">
          <h2 id="case-study-heading">Case study</h2>
          <p className="section-note">
            Case study content is not available yet.
          </p>
        </section>
      )}

      {nextProject ? (
        <nav className="next-project" aria-label="Next project">
          <p>Next project</p>
          <Link href={`/work/${encodeURIComponent(nextProject.slug)}`}>
            {nextProject.title}
          </Link>
        </nav>
      ) : null}
    </main>
  );
}

export default function CaseStudyPage({ params }: CaseStudyPageProps) {
  return (
    <Suspense
      fallback={
        <main className="page-main">
          <p className="section-note">Loading case study...</p>
        </main>
      }
    >
      <CaseStudyContent params={params} />
    </Suspense>
  );
}
