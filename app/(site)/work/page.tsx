import { Suspense } from "react";

import { ContactCTA } from "@/components/site/contact-cta";
import { InsightsSection } from "@/components/site/sections/insights-section";
import { TestimonialsSection } from "@/components/site/sections/testimonials-section";
import { ProjectCard } from "@/components/site/project-card";
import { Eyebrow, PageContainer } from "@/components/site/ui";
import {
  getInsights,
  getProjectSummaries,
  getProfile,
  getSiteSettings,
  getTestimonials,
} from "@/lib/sanity/data";

async function WorkContent() {
  const [projects, profile, testimonials, insights, settings] =
    await Promise.all([
      getProjectSummaries(),
      getProfile(),
      getTestimonials(),
      getInsights(),
      getSiteSettings(),
    ]);

  return (
    <main className="work-page">
      <PageContainer>
        <header className="work-intro">
          <Eyebrow>Our projects</Eyebrow>
          <div className="work-intro__body">
            <h1>
              Products and platforms built with <span>care.</span>
            </h1>
            <p>
              {profile?.introduction ||
                "A selection of product design work by Anas Ansari."}
            </p>
          </div>
        </header>
        <section className="work-projects" aria-labelledby="work-projects-title">
          <h2 className="visually-hidden" id="work-projects-title">
            Published projects
          </h2>
          {projects.length ? (
            <ul className="work-project-grid">
              {projects.map((project) => (
                <li key={project.id}>
                  <ProjectCard project={project} />
                </li>
              ))}
            </ul>
          ) : (
            <p className="section-note">
              No published projects are available yet.
            </p>
          )}
        </section>
      </PageContainer>
      <TestimonialsSection testimonials={testimonials} />
      <InsightsSection insights={insights} />
      <ContactCTA settings={settings} />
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
