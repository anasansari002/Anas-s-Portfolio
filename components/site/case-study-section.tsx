import type { ReactNode } from "react";
import { ContentImage } from "@/components/site/content-image";
import type {
  CaseStudyBlock,
  CaseStudySection as CaseStudySectionData,
} from "@/types/portfolio";

type CaseStudySectionProps = {
  id: string;
  section: CaseStudySectionData;
};

function renderRichTextSpan(
  span: { id: string; text: string; marks?: ("strong" | "emphasis")[] },
): ReactNode {
  let content: ReactNode = span.text;

  if (span.marks?.includes("strong")) {
    content = <strong>{content}</strong>;
  }

  if (span.marks?.includes("emphasis")) {
    content = <em>{content}</em>;
  }

  return <span key={span.id}>{content}</span>;
}

function renderBlock(block: CaseStudyBlock): ReactNode {
  switch (block.type) {
    case "richText":
      return (
        <div className="case-study-rich-text" key={block.id}>
          {block.paragraphs.map((paragraph) => (
            <p key={paragraph.id}>
              {paragraph.spans.map(renderRichTextSpan)}
            </p>
          ))}
        </div>
      );
    case "image":
      return (
        <ContentImage
          key={block.id}
          image={block.image}
          placeholderLabel={block.image.alt || "Case study image placeholder"}
        />
      );
    case "imageGallery":
      return (
        <figure className="case-study-gallery" key={block.id}>
          <div className="case-study-gallery-grid">
            {block.images.map((image, index) => (
              <ContentImage
                key={`${block.id}-${index}`}
                image={image}
                placeholderLabel={image.alt || "Gallery image placeholder"}
              />
            ))}
          </div>
          {block.caption ? <figcaption>{block.caption}</figcaption> : null}
        </figure>
      );
    case "metrics":
      return (
        <dl className="case-study-metrics" key={block.id}>
          {block.metrics.map((metric) => (
            <div key={metric.id}>
              <dt>{metric.label}</dt>
              <dd>
                {metric.value}
                {metric.context ? <p>{metric.context}</p> : null}
              </dd>
            </div>
          ))}
        </dl>
      );
    case "videoEmbed":
    case "prototypeEmbed":
      return (
        <figure className="case-study-embed" key={block.id}>
          <div
            className="wireframe-image"
            role="img"
            aria-label={`${block.title} ${block.type} placeholder`}
          >
            {block.title} {block.type} placeholder
          </div>
          {block.caption ? <figcaption>{block.caption}</figcaption> : null}
        </figure>
      );
  }
}

export function CaseStudySection({
  id,
  section,
}: CaseStudySectionProps) {
  if (!section.visible) {
    return null;
  }

  return (
    <section
      className="page-section case-study-section"
      aria-labelledby={`${id}-heading`}
    >
      <h2 id={`${id}-heading`}>{section.heading}</h2>
      <div className="case-study-section-content">
        {section.introduction ? <p>{section.introduction}</p> : null}
        {section.blocks.length > 0
          ? section.blocks.map(renderBlock)
          : <p>Section content placeholder.</p>}
      </div>
    </section>
  );
}
