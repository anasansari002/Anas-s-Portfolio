import { ContentImage } from "@/components/site/content-image";
import type { ImageAsset } from "@/types/portfolio";

export function ImageGallery({
  images,
  caption,
}: {
  images: ImageAsset[];
  caption?: string;
}) {
  return (
    <div className="case-study-gallery">
      <div className="case-study-gallery-grid">
        {images.map((image, index) => (
          <ContentImage
            key={`${image.src}-${index}`}
            image={image}
            className="case-study-gallery__image"
            placeholderLabel={image.alt || "Case study gallery image"}
            sizes="(min-width: 62rem) 50vw, 100vw"
          />
        ))}
      </div>
      {caption ? <p className="case-study-gallery__caption">{caption}</p> : null}
    </div>
  );
}
