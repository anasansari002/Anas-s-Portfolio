import { Suspense } from "react";

import { ContactCTA } from "@/components/site/contact-cta";
import { InsightsSection } from "@/components/site/sections/insights-section";
import { TestimonialsSection } from "@/components/site/sections/testimonials-section";
import { ProjectCard } from "@/components/site/project-card";
import { Eyebrow, PageContainer } from "@/components/site/ui";
import {
  getInsights,
  getProjectSummaries,
  getSiteSettings,
  getTestimonials,
} from "@/lib/sanity/data";

async function WorkContent() {
  const [projects, testimonials, insights, settings] = await Promise.all([
      getProjectSummaries(),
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
              Products and Platforms Built with <span>Our Clients</span>
            </h1>
            <p>
              From SaaS platforms and internal tools to AI-powered products
              and conversion-focused websites, this is a selection of the
              systems we&apos;ve helped design, engineer, and launch.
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
      <ContactCTA
        settings={settings}
        variant="footer"
        footerEmail="hello@arrowhead.com"
      />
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
