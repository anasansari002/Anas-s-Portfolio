import type { ImageAsset } from "@/types/portfolio";

type ContentImageProps = {
  image: ImageAsset | null;
  placeholderLabel: string;
  className?: string;
};

export function ContentImage({
  image,
  placeholderLabel,
  className = "",
}: ContentImageProps) {
  const imageClassName = ["content-image", className].filter(Boolean).join(" ");

  if (!image) {
    const placeholderClassName = ["wireframe-image", className]
      .filter(Boolean)
      .join(" ");

    return (
      <div
        className={placeholderClassName}
        role="img"
        aria-label={placeholderLabel}
      >
        {placeholderLabel}
      </div>
    );
  }

  return (
    <figure className={imageClassName}>
      {/* External CMS image hosts will be configured when Sanity is integrated. */}
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img src={image.src} alt={image.alt} />
      {image.caption ? <figcaption>{image.caption}</figcaption> : null}
    </figure>
  );
}
