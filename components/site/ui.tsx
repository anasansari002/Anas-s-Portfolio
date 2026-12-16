import type { ReactNode } from "react";
import Link from "next/link";

type EyebrowProps = {
  children: ReactNode;
  className?: string;
  light?: boolean;
};

export function Eyebrow({
  children,
  className = "",
  light = false,
}: EyebrowProps) {
  return (
    <p
      className={["eyebrow", light ? "eyebrow--light" : "", className]
        .filter(Boolean)
        .join(" ")}
    >
      {children}
    </p>
  );
}

type SectionHeadingProps = {
  eyebrow?: string;
  title: ReactNode;
  description?: ReactNode;
  headingId?: string;
  light?: boolean;
  centered?: boolean;
};

export function SectionHeading({
  eyebrow,
  title,
  description,
  headingId,
  light = false,
  centered = false,
}: SectionHeadingProps) {
  return (
    <div
      className={[
        "section-heading",
        light ? "section-heading--light" : "",
        centered ? "section-heading--centered" : "",
      ]
        .filter(Boolean)
        .join(" ")}
    >
      {eyebrow ? <Eyebrow light={light}>{eyebrow}</Eyebrow> : null}
      <h2 id={headingId}>{title}</h2>
      {description ? (
        <p className="section-heading__description">{description}</p>
      ) : null}
    </div>
  );
}

type ContainerProps = {
  children: ReactNode;
  className?: string;
};

export function PageContainer({ children, className = "" }: ContainerProps) {
  return (
    <div className={["page-container", className].filter(Boolean).join(" ")}>
      {children}
    </div>
  );
}

type ActionLinkProps = {
  href: string;
  children: ReactNode;
  variant?: "primary" | "accent" | "outline" | "text";
  arrow?: boolean;
  className?: string;
};

export function ActionLink({
  href,
  children,
  variant = "primary",
  arrow = false,
  className = "",
}: ActionLinkProps) {
  const classes = ["action-link", `action-link--${variant}`, className]
    .filter(Boolean)
    .join(" ");
  const content = (
    <>
      <span>{children}</span>
      {arrow ? (
        <span className="action-link__arrow" aria-hidden="true">
          ↗
        </span>
      ) : null}
    </>
  );

  if (/^https:\/\//i.test(href)) {
    return (
      <a
        className={classes}
        href={href}
        target="_blank"
        rel="noopener noreferrer"
      >
        {content}
      </a>
    );
  }

  return (
    <Link className={classes} href={href}>
      {content}
    </Link>
  );
}
