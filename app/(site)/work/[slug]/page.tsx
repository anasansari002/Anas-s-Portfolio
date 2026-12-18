import type { Metadata } from "next";
import { Suspense } from "react";
import { notFound } from "next/navigation";

import { ContactCTA } from "@/components/site/contact-cta";
import { CaseStudyHero } from "@/components/site/case-study/case-study-hero";
import { RelatedProjects } from "@/components/site/case-study/related-projects";
import { CaseStudySection } from "@/components/site/case-study-section";
import { InsightsSection } from "@/components/site/sections/insights-section";
import { PageContainer } from "@/components/site/ui";
import {
  getInsights,
  getProjectBySlug,
  getProjectSummaries,
  getSiteSettings,
} from "@/lib/sanity/data";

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
  const [project, projects, settings, insights] = await Promise.all([
    getProjectBySlug(slug),
    getProjectSummaries(),
    getSiteSettings(),
    getInsights(),
  ]);

  if (!project) {
    notFound();
  }

  const sections = project.caseStudy.filter(
    (section) =>
      section.visible &&
      (section.introduction || section.blocks.length > 0),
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
          sections.map((section) => (
            <CaseStudySection
              key={section.id}
              id={section.id}
              section={section}
            />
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
      <InsightsSection insights={insights} />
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
