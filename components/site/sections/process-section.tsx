import { ProcessStep } from "@/components/site/process-step";
import { PageContainer, SectionHeading } from "@/components/site/ui";
import type { Profile } from "@/types/portfolio";

type ProcessSectionProps = {
  items: Profile["designApproach"];
  principles: Profile["workingPrinciples"];
};

export function ProcessSection({ items, principles }: ProcessSectionProps) {
  if (!items.length && !principles.length) return null;

  return (
    <section className="process-section">
      <PageContainer>
        <SectionHeading
          eyebrow="How I work"
          title={
            items.length
              ? "A clear process from discovery to delivery"
              : "Principles that guide the work"
          }
          centered
        />
        {items.length ? (
          <ol className="process-grid">
            {items.slice(0, 4).map((item, index) => (
              <ProcessStep item={item} index={index} key={item.id} />
            ))}
          </ol>
        ) : null}
        {principles.length ? (
          <ul className="principle-list">
            {principles.map((principle) => (
              <li key={principle.id}>
                <h3>{principle.title}</h3>
                <p>{principle.description}</p>
              </li>
            ))}
          </ul>
        ) : null}
      </PageContainer>
    </section>
  );
}
