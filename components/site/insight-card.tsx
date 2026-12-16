import { ContentImage } from "@/components/site/content-image";
import type { InsightEntry } from "@/types/portfolio";
import { ActionLink } from "@/components/site/ui";

export function InsightCard({ insight }: { insight: InsightEntry }) {
  const date = new Intl.DateTimeFormat("en", {
    day: "numeric",
    month: "long",
    year: "numeric",
    timeZone: "UTC",
  }).format(new Date(`${insight.publishedAt}T00:00:00Z`));

  return (
    <article className="insight-card">
      {insight.image ? (
        <ContentImage
          image={insight.image}
          className="insight-card__image"
          placeholderLabel={`${insight.title} cover image`}
          sizes="(min-width: 82rem) 50vw, 100vw"
        />
      ) : null}
      <div className="insight-card__content">
        <p className="insight-card__date">{date}</p>
        <h3>{insight.title}</h3>
        <p>{insight.excerpt}</p>
        <ActionLink href={insight.href} variant="text" arrow>
          Read article
        </ActionLink>
      </div>
    </article>
  );
}
