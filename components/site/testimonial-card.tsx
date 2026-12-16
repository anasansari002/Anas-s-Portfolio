import type { TestimonialEntry } from "@/types/portfolio";
import { ContentImage } from "@/components/site/content-image";

export function TestimonialCard({
  testimonial,
}: {
  testimonial: TestimonialEntry;
}) {
  return (
    <figure className="testimonial-card">
      <blockquote>{testimonial.quote}</blockquote>
      <figcaption className="testimonial-card__author">
        {testimonial.image ? (
          <ContentImage
            image={testimonial.image}
            className="testimonial-card__image"
            placeholderLabel={`${testimonial.person} portrait`}
            sizes="3rem"
          />
        ) : null}
        <span>
          <strong>{testimonial.person}</strong>
          <span>
            {[testimonial.position, testimonial.company].filter(Boolean).join(", ")}
          </span>
        </span>
      </figcaption>
    </figure>
  );
}
