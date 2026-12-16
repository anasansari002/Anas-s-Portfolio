import { CapabilityCard } from "@/components/site/capability-card";
import { PageContainer, SectionHeading } from "@/components/site/ui";
import type { SkillEntry } from "@/types/portfolio";

export function CapabilitiesSection({ skills }: { skills: SkillEntry[] }) {
  if (!skills.length) return null;

  return (
    <section className="capabilities-section theme-dark">
      <PageContainer>
        <SectionHeading
          eyebrow="Capabilities"
          title="From idea to scalable digital products"
          description="A focused set of skills for shaping useful, considered product experiences."
          light
        />
        <ul className="capability-grid">
          {skills.slice(0, 3).map((skill, index) => (
            <CapabilityCard key={skill.id} skill={skill} index={index} />
          ))}
        </ul>
      </PageContainer>
    </section>
  );
}
