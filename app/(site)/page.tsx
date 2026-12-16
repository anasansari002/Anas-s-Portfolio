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
import {
  getFeaturedProjectSummaries,
  getInsights,
  getPortfolioMetrics,
  getProfile,
  getSiteSettings,
  getSkills,
  getTestimonials,
} from "@/lib/sanity/data";

async function HomeContent() {
  const [
    projects,
    profile,
    skills,
    metrics,
    testimonials,
    insights,
    settings,
  ] = await Promise.all([
    getFeaturedProjectSummaries(),
    getProfile(),
    getSkills(),
    getPortfolioMetrics(),
    getTestimonials(),
    getInsights(),
    getSiteSettings(),
  ]);

  return (
    <main className="home-page">
      <HeroSection profile={profile} projects={projects} />
      <LogoStrip logos={settings?.partnerLogos ?? []} />
      <CapabilitiesSection skills={skills} />
      <ProcessSection
        items={profile?.designApproach ?? []}
        principles={profile?.workingPrinciples ?? []}
      />
      <SelectedWorkSection projects={projects} />
      <MetricsSection metrics={metrics} />
      <TestimonialsSection testimonials={testimonials} />
      <InsightsSection insights={insights} />
      <ContactCTA settings={settings} />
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
