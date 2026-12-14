import type { ReactNode } from "react";
import { ContentImage } from "@/components/site/content-image";
import { PortableTextRenderer } from "@/components/sanity/portable-text-renderer";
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

function parseHttpsUrl(value: string): URL | null {
  try {
    const url = new URL(value);
    return url.protocol === "https:" ? url : null;
  } catch {
    return null;
  }
}

function getVideoEmbedUrl(
  block: Extract<CaseStudyBlock, { type: "videoEmbed" }>,
): string | null {
  const url = parseHttpsUrl(block.url);
  if (!url) return null;

  if (block.provider === "youtube") {
    const host = url.hostname.toLowerCase();
    let videoId: string | null = null;

    if (host === "youtu.be" || host === "www.youtu.be") {
      videoId = url.pathname.split("/").filter(Boolean)[0] ?? null;
    } else if (
      [
        "youtube.com",
        "www.youtube.com",
        "m.youtube.com",
        "youtube-nocookie.com",
        "www.youtube-nocookie.com",
      ].includes(host)
    ) {
      const pathSegments = url.pathname.split("/").filter(Boolean);
      if (pathSegments[0] === "watch") {
        videoId = url.searchParams.get("v");
      } else if (["embed", "shorts", "live"].includes(pathSegments[0] ?? "")) {
        videoId = pathSegments[1] ?? null;
      }
    }

    return videoId && /^[\w-]{11}$/.test(videoId)
      ? `https://www.youtube-nocookie.com/embed/${encodeURIComponent(videoId)}`
      : null;
  }

  if (block.provider === "vimeo") {
    const host = url.hostname.toLowerCase();
    if (!["vimeo.com", "www.vimeo.com", "player.vimeo.com"].includes(host)) {
      return null;
    }

    const segments = url.pathname.split("/").filter(Boolean);
    const videoIndex = segments.indexOf("video");
    const videoId =
      videoIndex >= 0
        ? segments[videoIndex + 1]
        : segments.find((segment) => /^\d+$/.test(segment));

    return videoId && /^\d+$/.test(videoId)
      ? `https://player.vimeo.com/video/${videoId}`
      : null;
  }

  return null;
}

function getPrototypeEmbedUrl(
  block: Extract<CaseStudyBlock, { type: "prototypeEmbed" }>,
): string | null {
  if (block.provider !== "figma") return null;

  const url = parseHttpsUrl(block.url);
  if (
    !url ||
    !["figma.com", "www.figma.com", "embed.figma.com"].includes(
      url.hostname.toLowerCase(),
    )
  ) {
    return null;
  }

  return `https://www.figma.com/embed?embed_host=share&url=${encodeURIComponent(url.toString())}`;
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
    case "portableText":
      return (
        <div className="case-study-rich-text" key={block.id}>
          <PortableTextRenderer value={block.value} />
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
    case "videoEmbed": {
      const embedUrl = getVideoEmbedUrl(block);
      const safeLink = parseHttpsUrl(block.url);

      return (
        <figure className="case-study-embed" key={block.id}>
          {embedUrl ? (
            <iframe
              className="case-study-embed-frame"
              src={embedUrl}
              title={block.title}
              loading="lazy"
              allow="autoplay; clipboard-write; encrypted-media; fullscreen; picture-in-picture"
              allowFullScreen
              referrerPolicy="strict-origin-when-cross-origin"
            />
          ) : safeLink ? (
            <a href={safeLink.href} target="_blank" rel="noopener noreferrer">
              {block.title}
            </a>
          ) : (
            <p>{block.title}</p>
          )}
          {block.caption ? <figcaption>{block.caption}</figcaption> : null}
        </figure>
      );
    }
    case "prototypeEmbed": {
      const embedUrl = getPrototypeEmbedUrl(block);
      const safeLink = parseHttpsUrl(block.url);

      return (
        <figure className="case-study-embed" key={block.id}>
          {embedUrl ? (
            <iframe
              className="case-study-embed-frame"
              src={embedUrl}
              title={block.title}
              loading="lazy"
              allow="fullscreen"
              allowFullScreen
              referrerPolicy="strict-origin-when-cross-origin"
            />
          ) : safeLink ? (
            <a href={safeLink.href} target="_blank" rel="noopener noreferrer">
              {block.title}
            </a>
          ) : (
            <p>{block.title}</p>
          )}
          {block.caption ? <figcaption>{block.caption}</figcaption> : null}
        </figure>
      );
    }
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
        {section.blocks.map(renderBlock)}
      </div>
    </section>
  );
}
