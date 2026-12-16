import { TestimonialCard } from "@/components/site/testimonial-card";
import { PageContainer, SectionHeading } from "@/components/site/ui";
import type { TestimonialEntry } from "@/types/portfolio";

export function TestimonialsSection({
  testimonials,
}: {
  testimonials: TestimonialEntry[];
}) {
  if (!testimonials.length) return null;

  return (
    <section className="testimonials-section">
      <PageContainer>
        <SectionHeading
          eyebrow="Testimonials"
          title="What collaborators say"
        />
        <div className="testimonials-grid">
          {testimonials.slice(0, 2).map((testimonial) => (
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
