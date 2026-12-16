import { Metric } from "@/components/site/metric";
import { PageContainer, SectionHeading } from "@/components/site/ui";
import type { PortfolioMetric } from "@/types/portfolio";

export function MetricsSection({ metrics }: { metrics: PortfolioMetric[] }) {
  if (!metrics.length) return null;

  return (
    <section className="metrics-section">
      <PageContainer>
        <SectionHeading
          eyebrow="Outcomes"
          title="Numbers that speak for themselves"
        />
        <div className="metrics-grid">
          {metrics.slice(0, 4).map((metric, index) => (
            <Metric metric={metric} index={index} key={metric.id} />
          ))}
        </div>
      </PageContainer>
    </section>
  );
}
