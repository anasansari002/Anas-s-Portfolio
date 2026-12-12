import Link from "next/link";
import { ExperienceTimeline } from "@/components/site/experience-timeline";
import { ProjectCard } from "@/components/site/project-card";
import {
  getExperienceEntries,
  getFeaturedProjects,
} from "@/lib/portfolio-data";

export default async function Home() {
  const [projects, experiences] = await Promise.all([
    getFeaturedProjects(),
    getExperienceEntries(),
  ]);

  return (
    <main className="page-main">
      <header className="page-intro">
        <p>Product Designer · 2+ years of professional experience</p>
        <h1>Product Designer</h1>
        <p>Introduction placeholder: add a concise professional introduction.</p>
        <p>Positioning placeholder: describe the kind of product problems you solve.</p>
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
        <p className="section-note">Six project slots for future published work.</p>
        <ul className="project-grid">
          {projects.map((project) => (
            <li key={project.id}>
              <ProjectCard project={project} />
            </li>
          ))}
        </ul>
      </section>

      <section className="page-section" aria-labelledby="expertise-heading">
        <h2 id="expertise-heading">Expertise and capabilities</h2>
        <ul className="capability-list">
          <li>Capability placeholder</li>
          <li>Capability placeholder</li>
          <li>Capability placeholder</li>
        </ul>
      </section>

      <section className="page-section" aria-labelledby="experience-heading">
        <h2 id="experience-heading">Professional experience</h2>
        <ExperienceTimeline entries={experiences} />
      </section>

      <section className="page-section" aria-labelledby="approach-heading">
        <h2 id="approach-heading">Design approach and working process</h2>
        <ol className="approach-list">
          <li>Process step placeholder</li>
          <li>Process step placeholder</li>
          <li>Process step placeholder</li>
          <li>Process step placeholder</li>
        </ol>
      </section>

      <section
        className="page-section optional-section"
        aria-labelledby="testimonials-heading"
      >
        <p className="optional-note">Optional section</p>
        <h2 id="testimonials-heading">Testimonials</h2>
        <blockquote>
          <p>Testimonial placeholder. Add only with permission.</p>
          <footer>Attribution placeholder</footer>
        </blockquote>
      </section>

      <section className="page-section" aria-labelledby="contact-heading">
        <h2 id="contact-heading">Contact</h2>
        <p>Contact CTA copy placeholder.</p>
        <Link href="/contact">Get in touch</Link>
      </section>
    </main>
  );
}
