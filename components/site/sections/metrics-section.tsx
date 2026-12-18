import { Metric } from "@/components/site/metric";
import { PageContainer, SectionHeading } from "@/components/site/ui";
import { REFERENCE_METRICS } from "@/lib/reference-content";
import type { PortfolioMetric } from "@/types/portfolio";

export function MetricsSection({
  metrics,
  fallbackMetrics = REFERENCE_METRICS,
  title = "Numbers that speak for themselves",
}: {
  metrics: PortfolioMetric[];
  fallbackMetrics?: PortfolioMetric[];
  title?: string;
}) {
  const visibleMetrics = metrics.length ? metrics : fallbackMetrics;
  const isReferenceFallback = metrics.length === 0;

  return (
    <section className="metrics-section">
      <PageContainer>
        <SectionHeading eyebrow="Outcomes" title={title} />
        <div
          className={[
            "metrics-grid",
            isReferenceFallback ? "metrics-grid--reference" : "",
          ]
            .filter(Boolean)
            .join(" ")}
        >
          {visibleMetrics.slice(0, 4).map((metric, index) => (
            <Metric metric={metric} index={index} key={metric.id} />
          ))}
        </div>
      </PageContainer>
    </section>
  );
}
