import { Suspense } from "react";
import Link from "next/link";
import { ExperienceTimeline } from "@/components/site/experience-timeline";
import { ProjectCard } from "@/components/site/project-card";
import {
  getExperienceEntries,
  getFeaturedProjectSummaries,
  getProfile,
  getSiteSettings,
  getSkills,
  getTestimonials,
} from "@/lib/sanity/data";

async function HomeContent() {
  const [
    featuredReferences,
    experiences,
    profile,
    settings,
    skills,
    testimonials,
  ] = await Promise.all([
    getFeaturedProjectSummaries(),
    getExperienceEntries(),
    getProfile(),
    getSiteSettings(),
    getSkills(),
    getTestimonials(),
  ]);

  const approach = profile?.designApproach ?? [];
  const principles = profile?.workingPrinciples ?? [];

  return (
    <main className="page-main">
      <header className="page-intro">
        {profile?.name ? <p>{profile.name}</p> : null}
        <h1>{profile?.professionalTitle || "Product Designer"}</h1>
        {profile?.introduction ? (
          <p>{profile.introduction}</p>
        ) : (
          <p className="section-note">
            Profile introduction is not available yet.
          </p>
        )}
        <div className="hero-actions">
          <Link href="#selected-work">View selected work</Link>
          <Link href="/contact">Get in touch</Link>
        </div>
      </header>

      <section
        className="page-section"
        id="selected-work"
        aria-labelledby="selected-work-heading"
      >
        <h2 id="selected-work-heading">Selected work</h2>
        {featuredReferences ? (
          <ul className="project-grid">
            {featuredReferences.map((project) => (
              <li key={project.id}>
                <ProjectCard project={project} />
              </li>
            ))}
          </ul>
        ) : (
          <p className="section-note">Selected work is not available yet.</p>
        )}
      </section>

      <section className="page-section" aria-labelledby="expertise-heading">
        <h2 id="expertise-heading">Expertise and capabilities</h2>
        {skills.length ? (
          <ul className="capability-list">
            {skills.map((skill) => (
              <li key={skill.id}>
                <strong>{skill.name}</strong>
                {skill.description ? <p>{skill.description}</p> : null}
              </li>
            ))}
          </ul>
        ) : (
          <p className="section-note">No capabilities are published yet.</p>
        )}
      </section>

      <section className="page-section" aria-labelledby="experience-heading">
        <h2 id="experience-heading">Professional experience</h2>
        <ExperienceTimeline entries={experiences} />
      </section>

      <section className="page-section" aria-labelledby="approach-heading">
        <h2 id="approach-heading">Design approach and working process</h2>
        {approach.length ? (
          <ol className="approach-list">
            {approach.map((item) => (
              <li key={item.id}>
                <strong>{item.title}</strong>
                <p>{item.description}</p>
              </li>
            ))}
          </ol>
        ) : null}
        {principles.length ? (
          <ul className="approach-list">
            {principles.map((item) => (
              <li key={item.id}>
                <strong>{item.title}</strong>
                <p>{item.description}</p>
              </li>
            ))}
          </ul>
        ) : null}
        {!approach.length && !principles.length ? (
          <p className="section-note">
            Design approach information is not available yet.
          </p>
        ) : null}
      </section>

      <section
        className="page-section optional-section"
        aria-labelledby="testimonials-heading"
      >
        <p className="optional-note">Optional section</p>
        <h2 id="testimonials-heading">Testimonials</h2>
        {testimonials.length ? (
          testimonials.map((testimonial) => (
            <blockquote key={testimonial.id}>
              <p>{testimonial.quote}</p>
              <footer>
                {testimonial.person}, {testimonial.position},{" "}
                {testimonial.company}
              </footer>
            </blockquote>
          ))
        ) : (
          <p className="section-note">No testimonials are published.</p>
        )}
      </section>

      <section className="page-section" aria-labelledby="contact-heading">
        <h2 id="contact-heading">
          {settings?.contactCtaTitle || "Contact"}
        </h2>
        {settings?.contactCtaDescription ? (
          <p>{settings.contactCtaDescription}</p>
        ) : (
          <p className="section-note">
            Contact information is not available yet.
          </p>
        )}
        <Link href="/contact">Get in touch</Link>
      </section>
    </main>
  );
}

export default function Home() {
  return (
    <Suspense
      fallback={
        <main className="page-main">
          <p className="section-note">Loading portfolio...</p>
        </main>
      }
    >
      <HomeContent />
    </Suspense>
  );
}
