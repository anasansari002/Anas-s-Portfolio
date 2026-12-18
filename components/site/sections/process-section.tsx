import { ProcessStep } from "@/components/site/process-step";
import { PageContainer, SectionHeading } from "@/components/site/ui";
import type { Profile } from "@/types/portfolio";

type ProcessSectionProps = {
  items: Profile["designApproach"];
  principles: Profile["workingPrinciples"];
  eyebrow?: string;
  title?: string;
  description?: string;
  layout?: "grid" | "split";
};

export function ProcessSection({
  items,
  principles,
  eyebrow = "How we work",
  title = "A clear process from discovery to delivery",
  description,
  layout = "grid",
}: ProcessSectionProps) {
  if (!items.length && !principles.length) return null;

  return (
    <section
      id="process"
      className={[
        "process-section",
        layout === "split" ? "process-section--split" : "",
        items.length > 4 ? "process-section--five" : "",
      ]
        .filter(Boolean)
        .join(" ")}
    >
      <PageContainer
        className={layout === "split" ? "process-section__inner" : ""}
      >
        <SectionHeading
          eyebrow={eyebrow}
          title={title}
          description={description}
          centered={layout === "grid"}
        />
        {items.length ? (
          <ol className="process-grid">
            {items.map((item, index) => (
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
