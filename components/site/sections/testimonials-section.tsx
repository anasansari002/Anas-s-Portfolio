import { TestimonialCard } from "@/components/site/testimonial-card";
import { PageContainer, SectionHeading } from "@/components/site/ui";
import { REFERENCE_TESTIMONIALS } from "@/lib/reference-content";
import type { TestimonialEntry } from "@/types/portfolio";

export function TestimonialsSection({
  testimonials,
}: {
  testimonials: TestimonialEntry[];
}) {
  const visibleTestimonials = testimonials.length
    ? testimonials
    : REFERENCE_TESTIMONIALS;

  return (
    <section className="testimonials-section">
      <PageContainer>
        <SectionHeading
          eyebrow="Testimonials"
          title="What our clients value most"
        />
        <div className="testimonials-grid">
          {visibleTestimonials.slice(0, 2).map((testimonial) => (
            <TestimonialCard
              key={testimonial.id}
              testimonial={testimonial}
            />
          ))}
        </div>
      </PageContainer>
    </section>
  );
}
