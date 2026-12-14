import { Suspense } from "react";
import Link from "next/link";
import { ExperienceTimeline } from "@/components/site/experience-timeline";
import { PortableTextRenderer } from "@/components/sanity/portable-text-renderer";
import {
  getExperienceEntries,
  getProfile,
  getSiteSettings,
  getSkills,
} from "@/lib/sanity/data";

async function AboutContent() {
  const [profile, experiences, skills, settings] = await Promise.all([
    getProfile(),
    getExperienceEntries(),
    getSkills(),
    getSiteSettings(),
  ]);

  return (
    <main className="page-main">
      <header className="page-intro">
        <h1>About</h1>
        {profile?.professionalTitle ? <p>{profile.professionalTitle}</p> : null}
        {profile?.introduction ? (
          <p>{profile.introduction}</p>
        ) : (
          <p className="section-note">
            Profile introduction is not available yet.
          </p>
        )}
      </header>

      <section className="page-section" aria-labelledby="background-heading">
        <h2 id="background-heading">Professional background</h2>
        {profile?.biography.length ? (
          <PortableTextRenderer value={profile.biography} />
        ) : (
          <p className="section-note">
            Professional background information is not available yet.
          </p>
        )}
      </section>

      <section className="page-section" aria-labelledby="experience-heading">
        <h2 id="experience-heading">Experience</h2>
        <ExperienceTimeline entries={experiences} />
      </section>

      <section className="page-section" aria-labelledby="expertise-heading">
        <h2 id="expertise-heading">Expertise and skills</h2>
        {skills.length ? (
          <ul className="capability-list">
            {skills.map((skill) => (
              <li key={skill.id}>
                <strong>{skill.name}</strong>
                <p>{skill.category}</p>
                {skill.description ? <p>{skill.description}</p> : null}
              </li>
            ))}
          </ul>
        ) : (
          <p className="section-note">No skills are published yet.</p>
        )}
      </section>

      <section className="page-section" aria-labelledby="tools-heading">
        <h2 id="tools-heading">Tools</h2>
        {profile?.tools.length ? (
          <ul className="capability-list">
            {profile.tools.map((tool) => (
              <li key={tool.id}>
                <strong>{tool.name}</strong>
                {tool.category ? <p>{tool.category}</p> : null}
              </li>
            ))}
          </ul>
        ) : (
          <p className="section-note">No tools are published yet.</p>
        )}
      </section>

      <section className="page-section" aria-labelledby="education-heading">
        <h2 id="education-heading">Education and certifications</h2>
        {profile?.education.length ? (
          <ul className="capability-list">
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
        ) : null}
        {profile?.certifications.length ? (
          <ul className="capability-list">
            {profile.certifications.map((entry) => (
              <li key={entry.id}>
                <strong>{entry.name}</strong>
                <p>
                  {entry.issuingOrganization} · {entry.issueDate}
                  {entry.expiryDate ? ` – ${entry.expiryDate}` : ""}
                </p>
                {entry.credentialId ? <p>{entry.credentialId}</p> : null}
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
        ) : null}
        {!profile?.education.length && !profile?.certifications.length ? (
          <p className="section-note">
            Education and certification information is not available yet.
          </p>
        ) : null}
      </section>

      <section className="page-section" aria-labelledby="cv-heading">
        <h2 id="cv-heading">CV</h2>
        {profile?.cvUrl ? (
          <a href={profile.cvUrl} target="_blank" rel="noopener noreferrer">
            Download CV
          </a>
        ) : (
          <p className="section-note">CV is not available yet.</p>
        )}
      </section>

      <section className="page-section" aria-labelledby="contact-heading">
        <h2 id="contact-heading">
          {settings?.contactCtaTitle || "Get in touch"}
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
