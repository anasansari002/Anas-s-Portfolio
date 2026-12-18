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
  SERVICES_PROCESS,
  SERVICES_PRINCIPLES,
} from "@/lib/reference-content";
import {
  getInsights,
  getPortfolioMetrics,
  getProjectSummaries,
  getSiteSettings,
  getSkills,
  getTestimonials,
} from "@/lib/sanity/data";

async function ServicesContent() {
  const [skills, projects, metrics, testimonials, insights, settings] =
    await Promise.all([
      getSkills(),
      getProjectSummaries(),
      getPortfolioMetrics(),
      getTestimonials(),
      getInsights(),
      getSiteSettings(),
    ]);

  return (
    <main className="services-page">
      <ServicesHero />
      <ProcessSection
        items={SERVICES_PROCESS}
        principles={[]}
        eyebrow="Our process"
        title="How we build web systems that scale"
        description="A structured process that keeps your team informed and your product on track at every stage."
        layout="split"
      />
      <ServicesSection skills={skills} />
      <PrinciplesSection
        principles={[]}
        fallbackPrinciples={SERVICES_PRINCIPLES}
        eyebrow="The challenge"
        title="When off-the-shelf tools stop fitting the way you work"
        layout="four-cards"
      />
      <RelatedWorkSection projects={projects} />
      <FaqSection faqs={settings?.faqs ?? []} />
      <MetricsSection metrics={metrics} />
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
