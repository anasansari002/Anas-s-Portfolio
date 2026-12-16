import { Suspense } from "react";

import { ContactCTA } from "@/components/site/contact-cta";
import { FaqSection } from "@/components/site/faq-section";
import { RelatedWorkSection } from "@/components/site/sections/related-work-section";
import { ServicesHero } from "@/components/site/sections/services-hero";
import { ServicesSection } from "@/components/site/sections/services-section";
import { InsightsSection } from "@/components/site/sections/insights-section";
import { MetricsSection } from "@/components/site/sections/metrics-section";
import { ProcessSection } from "@/components/site/sections/process-section";
import { PrinciplesSection } from "@/components/site/sections/principles-section";
import { TestimonialsSection } from "@/components/site/sections/testimonials-section";
import {
  getInsights,
  getPortfolioMetrics,
  getProfile,
  getProjectSummaries,
  getSiteSettings,
  getSkills,
  getTestimonials,
} from "@/lib/sanity/data";

async function ServicesContent() {
  const [profile, skills, projects, metrics, testimonials, insights, settings] =
    await Promise.all([
      getProfile(),
      getSkills(),
      getProjectSummaries(),
      getPortfolioMetrics(),
      getTestimonials(),
      getInsights(),
      getSiteSettings(),
    ]);

  return (
    <main className="services-page">
      <ServicesHero profile={profile} />
      <ProcessSection
        items={profile?.designApproach ?? []}
        principles={[]}
      />
      <ServicesSection skills={skills} />
      <PrinciplesSection principles={profile?.workingPrinciples ?? []} />
      <RelatedWorkSection projects={projects} />
      <FaqSection faqs={settings?.faqs ?? []} />
      <MetricsSection metrics={metrics} />
      <TestimonialsSection testimonials={testimonials} />
      <InsightsSection insights={insights} />
      <ContactCTA settings={settings} />
    </main>
  );
}

export default function ServicesPage() {
  return (
    <Suspense
      fallback={
        <main className="page-main">
          <p className="section-note">Loading services...</p>
        </main>
      }
    >
      <ServicesContent />
    </Suspense>
  );
}
