import type { ExperienceEntry } from "@/types/portfolio";

type ExperienceTimelineProps = {
  entries: ExperienceEntry[];
};

export function ExperienceTimeline({ entries }: ExperienceTimelineProps) {
  if (entries.length === 0) {
    return <p>No experience entries are available yet.</p>;
  }

  return (
    <ol className="timeline">
      {entries.map((entry) => (
        <li className="timeline-item" key={entry.id}>
          <article>
            <h3>{entry.position}</h3>
            <p>{entry.company}</p>
            <p>{entry.period}</p>
            {entry.summary ? <p>{entry.summary}</p> : null}
            {entry.responsibilities?.length ? (
              <ul>
                {entry.responsibilities.map((responsibility, index) => (
                  <li key={`${entry.id}-responsibility-${index}`}>
                    {responsibility}
                  </li>
                ))}
              </ul>
            ) : null}
          </article>
        </li>
      ))}
    </ol>
  );
}
