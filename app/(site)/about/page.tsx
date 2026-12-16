import { Suspense } from "react";

import { PortableTextRenderer } from "@/components/sanity/portable-text-renderer";
import { ContactCTA } from "@/components/site/contact-cta";
import { ExperienceTimeline } from "@/components/site/experience-timeline";
import { CapabilitiesSection } from "@/components/site/sections/capabilities-section";
import { InsightsSection } from "@/components/site/sections/insights-section";
import { MetricsSection } from "@/components/site/sections/metrics-section";
import { PrinciplesSection } from "@/components/site/sections/principles-section";
import { ProfileHero } from "@/components/site/sections/profile-hero";
import { TestimonialsSection } from "@/components/site/sections/testimonials-section";
import {
  ActionLink,
  PageContainer,
  SectionHeading,
} from "@/components/site/ui";
import {
  getExperienceEntries,
  getInsights,
  getPortfolioMetrics,
  getProfile,
  getSiteSettings,
  getSkills,
  getTestimonials,
} from "@/lib/sanity/data";

async function AboutContent() {
  const [
    profile,
    experiences,
    skills,
    metrics,
    testimonials,
    insights,
    settings,
  ] = await Promise.all([
    getProfile(),
    getExperienceEntries(),
    getSkills(),
    getPortfolioMetrics(),
    getTestimonials(),
    getInsights(),
    getSiteSettings(),
  ]);

  return (
    <main className="about-page">
      <ProfileHero profile={profile} />
      <section className="about-background">
        <PageContainer>
          <SectionHeading
            eyebrow="Background"
            title="A designer focused on solving the right problems"
          />
          {profile?.biography.length ? (
            <div className="about-background__copy">
              <PortableTextRenderer value={profile.biography} />
            </div>
          ) : (
            <p className="section-note">
              Professional background details will appear here when published
              in Sanity.
            </p>
          )}
        </PageContainer>
      </section>
      <MetricsSection metrics={metrics} />
      <PrinciplesSection principles={profile?.workingPrinciples ?? []} />
      <section className="experience-section">
        <PageContainer>
          <SectionHeading eyebrow="Experience" title="Experience and journey" />
          {experiences.length ? (
            <ExperienceTimeline entries={experiences} />
          ) : (
            <p className="section-note">
              No experience entries are published yet.
            </p>
          )}
        </PageContainer>
      </section>
      <CapabilitiesSection skills={skills} />
      <section className="education-section">
        <PageContainer>
          <SectionHeading
            eyebrow="More about me"
            title="Education, tools, and credentials"
          />
          {profile?.education.length || profile?.certifications.length ? (
            <div className="profile-details-grid">
              {profile.education.length ? (
                <section aria-labelledby="education-heading">
                  <h3 id="education-heading">Education</h3>
                  <ul className="profile-details-list">
                    {profile.education.map((entry) => (
                      <li key={entry.id}>
                        <strong>{entry.qualification}</strong>
                        <p>
                          {entry.institution} · {entry.fieldOfStudy} ·{" "}
                          {entry.startYear} –{" "}
                          {entry.currentlyStudying
                            ? "Present"
                            : entry.endYear ?? ""}
                        </p>
                        {entry.description ? <p>{entry.description}</p> : null}
                      </li>
                    ))}
                  </ul>
                </section>
              ) : null}
              {profile.certifications.length ? (
                <section aria-labelledby="certifications-heading">
                  <h3 id="certifications-heading">Certifications</h3>
                  <ul className="profile-details-list">
                    {profile.certifications.map((entry) => (
                      <li key={entry.id}>
                        <strong>{entry.name}</strong>
                        <p>
                          {entry.issuingOrganization} · {entry.issueDate}
                          {entry.expiryDate ? ` – ${entry.expiryDate}` : ""}
                        </p>
                        {entry.credentialUrl ? (
                          <a
                            href={entry.credentialUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                          >
                            View credential
                          </a>
                        ) : null}
                      </li>
                    ))}
                  </ul>
                </section>
              ) : null}
            </div>
          ) : (
            <p className="section-note">
              Education and certification details will appear here when
              published in Sanity.
            </p>
          )}
          {profile?.tools.length ? (
            <ul className="profile-tools" aria-label="Design tools">
              {profile.tools.map((tool) => (
                <li key={tool.id}>
                  {tool.name}
                  {tool.category ? <span>{tool.category}</span> : null}
                </li>
              ))}
            </ul>
          ) : null}
          {profile?.cvUrl ? (
            <ActionLink href={profile.cvUrl} variant="outline" arrow>
              View CV
            </ActionLink>
          ) : null}
        </PageContainer>
      </section>
      <TestimonialsSection testimonials={testimonials} />
      <InsightsSection insights={insights} />
      <ContactCTA settings={settings} />
    </main>
  );
}

export default function AboutPage() {
  return (
    <Suspense
      fallback={
        <main className="page-main">
          <p className="section-note">Loading profile...</p>
        </main>
      }
    >
      <AboutContent />
    </Suspense>
  );
}
