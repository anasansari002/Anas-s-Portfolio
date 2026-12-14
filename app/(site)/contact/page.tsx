import { Suspense } from "react";
import { ContactForm } from "@/components/site/contact-form";
import { getProfile, getSiteSettings } from "@/lib/sanity/data";

async function ContactContent() {
  const [profile, settings] = await Promise.all([
    getProfile(),
    getSiteSettings(),
  ]);
  const socialLinks = settings?.socialLinks ?? [];

  return (
    <main className="page-main">
      <header className="page-intro">
        <h1>Contact</h1>
        {profile?.professionalTitle ? <p>{profile.professionalTitle}</p> : null}
        {profile?.introduction ? (
          <p>{profile.introduction}</p>
        ) : (
          <p className="section-note">
            Contact information is not available yet.
          </p>
        )}
      </header>

      {profile?.contact.email ? (
        <section className="page-section" aria-labelledby="email-heading">
          <h2 id="email-heading">Email</h2>
          <p>
            <a href={`mailto:${profile.contact.email}`}>
              {profile.contact.email}
            </a>
          </p>
        </section>
      ) : null}

      {profile?.contact.location ? (
        <section className="page-section" aria-labelledby="location-heading">
          <h2 id="location-heading">Location</h2>
          <p>{profile.contact.location}</p>
        </section>
      ) : null}

      {!profile?.contact.email &&
      !profile?.contact.location &&
      socialLinks.length === 0 ? (
        <section
          className="page-section"
          aria-labelledby="contact-details-heading"
        >
          <h2 id="contact-details-heading">Contact details</h2>
          <p className="section-note">
            Contact details are not available yet.
          </p>
        </section>
      ) : null}

      {socialLinks.length ? (
        <section className="page-section" aria-labelledby="social-heading">
          <h2 id="social-heading">Social links</h2>
          <ul>
            {socialLinks.map((item) => (
              <li key={item.id}>
                <a href={item.url} target="_blank" rel="noopener noreferrer">
                  {item.platform}
                </a>
              </li>
            ))}
          </ul>
        </section>
      ) : null}

      <section className="page-section" aria-labelledby="contact-form-heading">
        <h2 id="contact-form-heading">Contact form</h2>
        <ContactForm />
      </section>

      {profile?.contact.availability ? (
        <p className="section-note">{profile.contact.availability}</p>
      ) : null}
    </main>
  );
}

export default function ContactPage() {
  return (
    <Suspense
      fallback={
        <main className="page-main">
          <p className="section-note">Loading contact information...</p>
        </main>
      }
    >
      <ContactContent />
    </Suspense>
  );
}
