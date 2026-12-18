import { PageContainer, SectionHeading } from "@/components/site/ui";
import { ABOUT_PRINCIPLES } from "@/lib/reference-content";
import type { Profile } from "@/types/portfolio";

export function PrinciplesSection({
  principles,
  fallbackPrinciples = ABOUT_PRINCIPLES,
  eyebrow,
  title = "What guides our decisions",
  layout = "default",
}: {
  principles: Profile["workingPrinciples"];
  fallbackPrinciples?: Profile["workingPrinciples"];
  eyebrow?: string;
  title?: string;
  layout?: "default" | "feature-cards" | "four-cards";
}) {
  const visiblePrinciples = principles.length ? principles : fallbackPrinciples;

  return (
    <section className={`principles-section principles-section--${layout}`}>
      <PageContainer>
        <SectionHeading
          eyebrow={eyebrow}
          title={title}
          centered={layout !== "default"}
        />
        <ul className="principle-list">
          {visiblePrinciples.map((principle) => (
            <li key={principle.id}>
              <h3>{principle.title}</h3>
              <p>{principle.description}</p>
            </li>
          ))}
        </ul>
      </PageContainer>
    </section>
  );
}
