import {
  PortableText,
  type PortableTextBlock,
  type PortableTextComponents,
} from "@portabletext/react";

type LinkMarkValue = {
  href?: unknown;
  openInNewTab?: unknown;
};

function isLinkMarkValue(value: unknown): value is LinkMarkValue {
  return typeof value === "object" && value !== null && "href" in value;
}

function isSafeHref(href: unknown): href is string {
  if (typeof href !== "string") return false;
  if (href.startsWith("/") && !href.startsWith("//")) return true;
  return /^(https:\/\/|mailto:|tel:)/i.test(href);
}

const components = {
  block: {
    normal: ({ children }) => <p>{children}</p>,
    h3: ({ children }) => <h3>{children}</h3>,
    h4: ({ children }) => <h4>{children}</h4>,
    blockquote: ({ children }) => <blockquote>{children}</blockquote>,
  },
  list: {
    bullet: ({ children }) => <ul>{children}</ul>,
    number: ({ children }) => <ol>{children}</ol>,
  },
  marks: {
    strong: ({ children }) => <strong>{children}</strong>,
    em: ({ children }) => <em>{children}</em>,
    linkAnnotation: ({ children, value }) => {
      const href =
        isLinkMarkValue(value) && isSafeHref(value.href)
          ? value.href
          : null;

      if (!href) return <>{children}</>;

      const openInNewTab =
        isLinkMarkValue(value) &&
        value.openInNewTab === true &&
        /^https:\/\//i.test(href);

      return (
        <a
          href={href}
          target={openInNewTab ? "_blank" : undefined}
          rel={openInNewTab ? "noopener noreferrer" : undefined}
        >
          {children}
        </a>
      );
    },
  },
} satisfies PortableTextComponents;

export function PortableTextRenderer({
  value,
}: {
  value: PortableTextBlock[] | null | undefined;
}) {
  if (!value?.length) return null;

  return <PortableText value={value} components={components} />;
}
