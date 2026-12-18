import { Suspense } from "react";

import { ContactCTA } from "@/components/site/contact-cta";
import { LogoStrip } from "@/components/site/logo-strip";
import { HeroSection } from "@/components/site/sections/hero-section";
import { CapabilitiesSection } from "@/components/site/sections/capabilities-section";
import { InsightsSection } from "@/components/site/sections/insights-section";
import { MetricsSection } from "@/components/site/sections/metrics-section";
import { ProcessSection } from "@/components/site/sections/process-section";
import { SelectedWorkSection } from "@/components/site/sections/selected-work-section";
import { TestimonialsSection } from "@/components/site/sections/testimonials-section";
import { HOME_PROCESS } from "@/lib/reference-content";
import {
  getFeaturedProjectSummaries,
  getInsights,
  getPortfolioMetrics,
  getSiteSettings,
  getSkills,
  getTestimonials,
} from "@/lib/sanity/data";

async function HomeContent() {
  const [
    projects,
    skills,
    metrics,
    testimonials,
    insights,
    settings,
  ] = await Promise.all([
    getFeaturedProjectSummaries(),
    getSkills(),
    getPortfolioMetrics(),
    getTestimonials(),
    getInsights(),
    getSiteSettings(),
  ]);

  return (
    <main className="home-page">
      <HeroSection projects={projects} />
      <LogoStrip logos={settings?.partnerLogos ?? []} />
      <CapabilitiesSection skills={skills} />
      <ProcessSection
        items={HOME_PROCESS}
        principles={[]}
        eyebrow="Our process"
        title="A clear process from discovery to delivery"
      />
      <SelectedWorkSection projects={projects} />
      <MetricsSection metrics={metrics} />
      <TestimonialsSection testimonials={testimonials} />
      <InsightsSection insights={insights} />
      <ContactCTA settings={settings} variant="footer" />
    </main>
  );
}

export default function Home() {
  return (
    <Suspense
      fallback={
        <main className="home-page">
          <div className="page-container loading-shell">
            <p className="section-note">Loading portfolio...</p>
          </div>
        </main>
      }
    >
      <HomeContent />
    </Suspense>
  );
}
