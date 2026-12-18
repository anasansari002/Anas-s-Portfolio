"use client";

import Link from "next/link";
import { useState } from "react";

import { PageContainer, SectionHeading } from "@/components/site/ui";
import { SERVICES_FAQS } from "@/lib/reference-content";
import type { FaqEntry } from "@/types/portfolio";

export function FaqSection({ faqs }: { faqs: FaqEntry[] }) {
  const [activeCategory, setActiveCategory] = useState<
    NonNullable<FaqEntry["category"]>
  >("Process");
  const categories: NonNullable<FaqEntry["category"]>[] = [
    "Process",
    "Technical",
    "Business",
  ];
  const allFaqs = faqs.length ? faqs : SERVICES_FAQS;
  const visibleFaqs = allFaqs.filter(
    (faq) => (faq.category ?? "Process") === activeCategory,
  );

  return (
    <section className="faq-section">
      <PageContainer>
        <div className="faq-section__intro">
          <SectionHeading
            eyebrow="FAQ"
            title="Questions we get asked"
          />
          <div
            className="faq-section__categories"
            role="group"
            aria-label="FAQ categories"
          >
            {categories.map((category) => (
              <button
                type="button"
                key={category}
                aria-pressed={activeCategory === category}
                onClick={() => setActiveCategory(category)}
              >
                {category}
              </button>
            ))}
          </div>
        </div>
        <div className="faq-section__content">
          <p className="faq-section__description">
            Everything you need to know before starting a project. Don&apos;t
            see your question here? <Link href="/contact">Reach out directly</Link>.
          </p>
          {visibleFaqs.length > 0 ? (
            <div className="faq-list">
              {visibleFaqs.map((faq, index) => (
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
          ) : (
            <p className="faq-section__empty">
              No questions in this category yet.
            </p>
          )}
        </div>
      </PageContainer>
    </section>
  );
}
