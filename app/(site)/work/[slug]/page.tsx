import { Suspense } from "react";
import { notFound } from "next/navigation";
import { CaseStudySection } from "@/components/site/case-study-section";
import { ContentImage } from "@/components/site/content-image";
import { getProjectBySlug } from "@/lib/portfolio-data";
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

  return (
    <main className="page-main">
      <header className="case-study-hero">
        <div>
          <p>{project.category ?? "Project category placeholder"}</p>
          <h1>{project.title}</h1>
          <p>{project.shortDescription}</p>
          <dl className="case-study-meta">
            <div>
              <dt>Role</dt>
              <dd>{project.role ?? "Role placeholder"}</dd>
            </div>
            <div>
              <dt>Company</dt>
              <dd>{project.company ?? "Company placeholder"}</dd>
            </div>
            <div>
              <dt>Year</dt>
              <dd>{project.year ?? "Year placeholder"}</dd>
            </div>
          </dl>
        </div>
        <ContentImage
          className="wireframe-image--wide"
          image={project.coverImage}
          placeholderLabel={`${project.title} cover image placeholder`}
        />
      </header>

      {CASE_STUDY_SECTIONS.map(({ id }) => (
        <CaseStudySection
          key={id}
          id={id}
          section={project.caseStudy[id]}
        />
      ))}

      <nav className="next-project" aria-label="Next project">
        <p>Next project navigation placeholder</p>
      </nav>
    </main>
  );
}

export default function CaseStudyPage({ params }: CaseStudyPageProps) {
  return (
    <Suspense fallback={<p className="page-main">Loading case study...</p>}>
      <CaseStudyContent params={params} />
    </Suspense>
  );
}
