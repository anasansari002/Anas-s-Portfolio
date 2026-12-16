import Link from "next/link";

import { ContentImage } from "@/components/site/content-image";
import { ActionLink, Eyebrow, PageContainer } from "@/components/site/ui";
import type { Profile, ProjectSummary } from "@/types/portfolio";

export function HeroSection({
  profile,
  projects,
}: {
  profile: Profile | null;
  projects: ProjectSummary[];
}) {
  const location = profile?.contact.location || "Lahore, Pakistan";
  const introduction =
    profile?.introduction ||
    `Product Designer Anas Ansari, based in ${location}.`;

  return (
    <section className="hero-section">
      <PageContainer>
        <div className="hero-section__copy">
          <Eyebrow>{`Anas Ansari · ${location}`}</Eyebrow>
          <h1>
            We turn founder ideas into{" "}
            <span>products people actually use.</span>
          </h1>
          <p>{introduction}</p>
          <div className="hero-section__actions">
            <ActionLink href="/contact" arrow>
              Start a project
            </ActionLink>
            <ActionLink href="/work" variant="outline" arrow>
              See the work
            </ActionLink>
          </div>
        </div>
        {projects.length ? (
          <ul className="hero-showcase" aria-label="Featured project previews">
            {projects.slice(0, 3).map((project, index) => (
              <li
                className={`hero-showcase__item hero-showcase__item--${index + 1}`}
                key={project.id}
              >
                <Link
                  href={`/work/${encodeURIComponent(project.slug)}`}
                  aria-label={`View ${project.title} case study`}
                >
                  <ContentImage
                    image={project.coverImage}
                    className="hero-showcase__image"
                    placeholderLabel={`${project.title} preview`}
                    sizes="(min-width: 82rem) 38vw, 85vw"
                    priority={index === 0}
                  />
                  <span className="hero-showcase__label">
                    {project.category ? <span>{project.category}</span> : null}
                    <strong>{project.title}</strong>
                  </span>
                </Link>
              </li>
            ))}
          </ul>
        ) : null}
      </PageContainer>
    </section>
  );
}
