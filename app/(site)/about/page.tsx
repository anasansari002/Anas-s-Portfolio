import Link from "next/link";
import { ExperienceTimeline } from "@/components/site/experience-timeline";
import { getExperienceEntries } from "@/lib/portfolio-data";

export default async function AboutPage() {
  const experiences = await getExperienceEntries();

  return (
    <main className="page-main">
      <header className="page-intro">
        <h1>About</h1>
        <p>Introduction placeholder.</p>
      </header>

      <section className="page-section" aria-labelledby="background-heading">
        <h2 id="background-heading">Professional background</h2>
        <p>Professional background placeholder.</p>
      </section>

      <section className="page-section" aria-labelledby="experience-heading">
        <h2 id="experience-heading">Experience</h2>
        <ExperienceTimeline entries={experiences} />
      </section>

      <section className="page-section" aria-labelledby="expertise-heading">
        <h2 id="expertise-heading">Expertise and skills</h2>
        <ul className="capability-list">
          <li>Skill placeholder</li>
          <li>Skill placeholder</li>
          <li>Skill placeholder</li>
        </ul>
      </section>

      <section className="page-section" aria-labelledby="tools-heading">
        <h2 id="tools-heading">Tools</h2>
        <p>Tools placeholder.</p>
      </section>

      <section className="page-section" aria-labelledby="education-heading">
        <h2 id="education-heading">Education and certifications</h2>
        <p>Education and certification placeholders.</p>
      </section>

      <section className="page-section" aria-labelledby="cv-heading">
        <h2 id="cv-heading">CV</h2>
        <p>CV download placeholder.</p>
        <button className="cv-placeholder" type="button" disabled>
          CV download
        </button>
      </section>

      <section className="page-section" aria-labelledby="contact-heading">
        <h2 id="contact-heading">Get in touch</h2>
        <p>Contact CTA placeholder.</p>
        <Link href="/contact">Contact</Link>
      </section>
    </main>
  );
}
