type MetricProps = {
  metric: {
    id: string;
    value: string;
    label: string;
    context?: string | null;
    projectTitle?: string;
  };
  index?: number;
  dark?: boolean;
};

export function Metric({ metric, index = 0, dark = false }: MetricProps) {
  return (
    <article
      className={[
        "metric-card",
        dark ? "metric-card--dark" : "",
        index === 1 ? "metric-card--accent" : "",
      ]
        .filter(Boolean)
        .join(" ")}
    >
      <p className="metric-card__value">{metric.value}</p>
      <h3>{metric.label}</h3>
      {metric.context ? <p className="metric-card__context">{metric.context}</p> : null}
      {metric.projectTitle ? (
        <p className="metric-card__source">{metric.projectTitle}</p>
      ) : null}
    </article>
  );
}
