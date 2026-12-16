import Image from "next/image";
import type { ImageAsset } from "@/types/portfolio";

type ContentImageProps = {
  image: ImageAsset | null;
  placeholderLabel: string;
  className?: string;
  sizes?: string;
  priority?: boolean;
};

export function ContentImage({
  image,
  placeholderLabel,
  className = "",
  sizes = "(min-width: 82rem) 50vw, 100vw",
  priority = false,
}: ContentImageProps) {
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
    <figure className={["content-image", className].filter(Boolean).join(" ")}>
      <div className="content-image__frame">
        <Image
          src={image.src}
          alt={image.alt}
          fill
          sizes={sizes}
          priority={priority}
          unoptimized={image.src.startsWith("data:")}
        />
      </div>
      {image.caption ? <figcaption>{image.caption}</figcaption> : null}
    </figure>
  );
}
