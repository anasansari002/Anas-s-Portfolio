import Link from "next/link";

import { ContentImage } from "@/components/site/content-image";
import { ActionLink, Eyebrow, PageContainer } from "@/components/site/ui";
import type { ProjectSummary } from "@/types/portfolio";

export function HeroSection({
  projects,
}: {
  projects: ProjectSummary[];
}) {
  return (
    <section className="hero-section">
      <PageContainer>
        <div className="hero-section__copy">
          <Eyebrow>Product Design &amp; Engineering</Eyebrow>
          <h1>
            We turn founder ideas into{" "}
            <span>products people actually use.</span>
          </h1>
          <p>
            From discovery to delivery — we embed with your team to design,
            build, and ship digital products. 150+ projects. 94% clients
            return.
          </p>
          <div className="hero-section__actions">
            <ActionLink href="/contact">
              Start a Project
            </ActionLink>
            <ActionLink href="/work" variant="outline">
              See Our Work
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
