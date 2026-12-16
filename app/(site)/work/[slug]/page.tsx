import type { Metadata } from "next";
import { Suspense } from "react";
import { notFound } from "next/navigation";

import { ContactCTA } from "@/components/site/contact-cta";
import { CaseStudyHero } from "@/components/site/case-study/case-study-hero";
import { RelatedProjects } from "@/components/site/case-study/related-projects";
import { CaseStudySection } from "@/components/site/case-study-section";
import { PageContainer } from "@/components/site/ui";
import {
  getProjectBySlug,
  getProjectSummaries,
  getSiteSettings,
} from "@/lib/sanity/data";
import { CASE_STUDY_SECTIONS } from "@/types/portfolio";

type CaseStudyPageProps = {
  params: Promise<{ slug: string }>;
};

export async function generateMetadata({
  params,
}: CaseStudyPageProps): Promise<Metadata> {
  const { slug } = await params;
  const project = await getProjectBySlug(slug);

  if (!project) {
    return { title: "Project not found" };
  }

  return {
    title: project.seo?.title || project.title,
    description: project.seo?.description || project.shortDescription,
    openGraph: {
      title: project.seo?.title || project.title,
      description: project.seo?.description || project.shortDescription,
      images: project.coverImage ? [project.coverImage.src] : undefined,
    },
  };
}

async function CaseStudyContent({ params }: CaseStudyPageProps) {
  const { slug } = await params;
  const [project, projects, settings] = await Promise.all([
    getProjectBySlug(slug),
    getProjectSummaries(),
    getSiteSettings(),
  ]);

  if (!project) {
    notFound();
  }

  const sections = CASE_STUDY_SECTIONS.map(({ id }) => ({
    id,
    section: project.caseStudy[id],
  })).filter(
    ({ section }) =>
      section.visible && (section.introduction || section.blocks.length > 0),
  );
  const configuredRelatedProjects = project.relatedProjects.filter(
    (relatedProject) => relatedProject.id !== project.id,
  );
  const currentProjectIndex = projects.findIndex(
    (item) => item.slug === project.slug,
  );
  const nextProject =
    currentProjectIndex >= 0 ? projects[currentProjectIndex + 1] : undefined;
  const relatedProjects = configuredRelatedProjects.length
    ? configuredRelatedProjects
    : nextProject
      ? [nextProject]
      : [];

  return (
    <main className="case-study-page">
      <PageContainer>
        <CaseStudyHero project={project} />
        {sections.length ? (
          sections.map(({ id, section }) => (
            <CaseStudySection key={id} id={id} section={section} />
          ))
        ) : (
          <section className="page-section case-study-empty">
            <p className="section-note">
              Case study content is not available yet.
            </p>
          </section>
        )}
      </PageContainer>
      <RelatedProjects projects={relatedProjects} />
      <ContactCTA settings={settings} />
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
