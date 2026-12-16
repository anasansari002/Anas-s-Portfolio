import { PageContainer, SectionHeading } from "@/components/site/ui";
import type { Profile } from "@/types/portfolio";

export function PrinciplesSection({
  principles,
}: {
  principles: Profile["workingPrinciples"];
}) {
  if (!principles.length) return null;

  return (
    <section className="principles-section">
      <PageContainer>
        <SectionHeading
          eyebrow="Design philosophy"
          title="What guides my decisions"
        />
        <ul className="principle-list">
          {principles.map((principle) => (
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
