import { ServiceCard } from "@/components/site/service-card";
import { PageContainer, SectionHeading } from "@/components/site/ui";
import type { SkillEntry } from "@/types/portfolio";

export function ServicesSection({ skills }: { skills: SkillEntry[] }) {
  return (
    <section className="services-section">
      <PageContainer>
        <SectionHeading
          eyebrow="Core capabilities"
          title="Capabilities that support digital product growth"
          description="Services are shaped around the people, product, and constraints involved."
        />
        {skills.length ? (
          <ul className="services-grid">
            {skills.map((skill, index) => (
              <ServiceCard key={skill.id} skill={skill} index={index} />
            ))}
          </ul>
        ) : (
          <p className="section-note">
            Service details will appear here when published in Sanity.
          </p>
        )}
      </PageContainer>
    </section>
  );
}
