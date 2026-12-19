import { Suspense } from "react";

import { PortableTextRenderer } from "@/components/sanity/portable-text-renderer";
import { ContactCTA } from "@/components/site/contact-cta";
import { ContentImage } from "@/components/site/content-image";
import { ExperienceTimeline } from "@/components/site/experience-timeline";
import { LogoStrip } from "@/components/site/logo-strip";
import { AboutCapabilitiesSection } from "@/components/site/sections/about-capabilities-section";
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
  ABOUT_PRINCIPLES,
  REFERENCE_ABOUT_INSIGHT_IMAGE,
  REFERENCE_STILL_LIFE_IMAGE,
} from "@/lib/reference-content";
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
            eyebrow="Who we are"
            title={
              <>
                A team focused on solving
                <br />
                <span className="text-migo-accent">the right problems</span>
              </>
            }
          />
          {profile?.biography.length ? (
            <div className="about-background__copy">
              <PortableTextRenderer value={profile.biography} />
            </div>
          ) : (
            <div className="about-background__copy">
              <p>
                We believe successful digital products are rarely the result
                of good visuals alone. They emerge from understanding users,
                defining the right systems, and making thoughtful decisions
                throughout the product lifecycle.
              </p>
              <p>
                Our work spans design, development, AI solutions, marketing,
                and digital growth initiatives, helping businesses move from
                ideas to usable and scalable digital products.
              </p>
            </div>
          )}
        </PageContainer>
      </section>
      <MetricsSection
        metrics={metrics}
        title="A few numbers that reflect our journey"
      />
      <PrinciplesSection
        principles={profile?.workingPrinciples ?? []}
        fallbackPrinciples={ABOUT_PRINCIPLES}
        layout="feature-cards"
      />
      <LogoStrip logos={settings?.partnerLogos ?? []} />
      <section className="about-visual" aria-label="Product still life">
        <ContentImage
          image={REFERENCE_STILL_LIFE_IMAGE}
          className="about-visual__image"
          placeholderLabel="A warm-toned still life of sculptural objects"
          sizes="100vw"
        />
      </section>
      <AboutCapabilitiesSection skills={skills} />
      {experiences.length ? (
        <section className="experience-section">
          <PageContainer>
            <SectionHeading eyebrow="Experience" title="Experience and journey" />
            <ExperienceTimeline entries={experiences} />
          </PageContainer>
        </section>
      ) : null}
      {profile &&
      (profile.education.length ||
        profile.certifications.length ||
        profile.tools.length ||
        profile.cvUrl) ? (
        <section className="education-section">
          <PageContainer>
            <SectionHeading
              eyebrow="More about me"
              title="Education, tools, and credentials"
            />
            {profile.education.length || profile.certifications.length ? (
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
            ) : null}
            {profile.tools.length ? (
              <ul className="profile-tools" aria-label="Design tools">
                {profile.tools.map((tool) => (
                  <li key={tool.id}>
                    {tool.name}
                    {tool.category ? <span>{tool.category}</span> : null}
                  </li>
                ))}
              </ul>
            ) : null}
            {profile.cvUrl ? (
              <ActionLink href={profile.cvUrl} variant="outline">
                View CV
              </ActionLink>
            ) : null}
          </PageContainer>
        </section>
      ) : null}
      <TestimonialsSection testimonials={testimonials} />
      <InsightsSection
        insights={insights}
        referenceImage={REFERENCE_ABOUT_INSIGHT_IMAGE}
      />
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
