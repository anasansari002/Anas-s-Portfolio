import { PageContainer, SectionHeading } from "@/components/site/ui";
import type { FaqEntry } from "@/types/portfolio";

export function FaqSection({ faqs }: { faqs: FaqEntry[] }) {
  if (!faqs.length) return null;

  return (
    <section className="faq-section">
      <PageContainer>
        <div className="faq-section__intro">
          <SectionHeading
            eyebrow="FAQ"
            title="Questions we get asked"
            description="A few helpful details before starting a conversation."
          />
        </div>
        <div className="faq-list">
          {faqs.map((faq, index) => (
            <details
              className="faq-item"
              key={faq.id}
              name="services-faq"
              open={index === 0}
            >
              <summary>
                <span>{faq.question}</span>
                <span className="faq-item__icon" aria-hidden="true" />
              </summary>
              <p>{faq.answer}</p>
            </details>
          ))}
        </div>
      </PageContainer>
    </section>
  );
}
