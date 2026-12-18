import { ServiceCard } from "@/components/site/service-card";
import { PageContainer, SectionHeading } from "@/components/site/ui";
import { SERVICES_CAPABILITIES } from "@/lib/reference-content";
import type { SkillEntry } from "@/types/portfolio";

export function ServicesSection({ skills }: { skills: SkillEntry[] }) {
  const visibleSkills = skills.length ? skills : SERVICES_CAPABILITIES;

  return (
    <section className="services-section">
      <PageContainer>
        <SectionHeading
          eyebrow="Our services"
          title="Core Capabilities"
          centered
        />
        {visibleSkills.length ? (
          <ul className="services-grid">
            {visibleSkills.map((skill, index) => (
              <ServiceCard key={skill.id} skill={skill} index={index} />
            ))}
          </ul>
        ) : null}
      </PageContainer>
    </section>
  );
}
