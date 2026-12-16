import { InsightCard } from "@/components/site/insight-card";
import { PageContainer, SectionHeading } from "@/components/site/ui";
import type { InsightEntry } from "@/types/portfolio";

export function InsightsSection({ insights }: { insights: InsightEntry[] }) {
  if (!insights.length) return null;

  return (
    <section className="insights-section">
      <PageContainer>
        <SectionHeading
          eyebrow="Insights"
          title="Ideas that shape better digital products"
        />
        <div className="insights-grid">
          {insights.slice(0, 3).map((insight) => (
            <InsightCard insight={insight} key={insight.id} />
          ))}
        </div>
      </PageContainer>
    </section>
  );
}
