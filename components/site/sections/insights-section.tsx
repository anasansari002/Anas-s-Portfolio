import { InsightCard } from "@/components/site/insight-card";
import { ContentImage } from "@/components/site/content-image";
import { PageContainer, SectionHeading } from "@/components/site/ui";
import {
  REFERENCE_INSIGHT,
  REFERENCE_INSIGHT_IMAGE,
} from "@/lib/reference-content";
import type { InsightEntry } from "@/types/portfolio";

export function InsightsSection({
  insights,
  referenceImage = REFERENCE_INSIGHT_IMAGE,
}: {
  insights: InsightEntry[];
  referenceImage?: typeof REFERENCE_INSIGHT_IMAGE;
}) {
  return (
    <section className="insights-section">
      <PageContainer>
        <SectionHeading
          eyebrow="Insights"
          title="Ideas That Shape Better Digital Products"
        />
        <div
          className={
            insights.length
              ? "insights-grid"
              : "insights-grid insights-grid--featured"
          }
        >
          {insights.length ? (
            insights.slice(0, 3).map((insight) => (
              <InsightCard insight={insight} key={insight.id} />
            ))
          ) : (
            <article className="insight-card">
              <ContentImage
                image={referenceImage}
                className="insight-card__image"
                placeholderLabel="Modern architecture around a courtyard"
                sizes="(min-width: 82rem) 42vw, 100vw"
              />
              <div className="insight-card__content">
                <p className="insight-card__date">{REFERENCE_INSIGHT.date}</p>
                <h3>{REFERENCE_INSIGHT.title}</h3>
                <p>{REFERENCE_INSIGHT.excerpt}</p>
              </div>
            </article>
          )}
        </div>
      </PageContainer>
    </section>
  );
}
