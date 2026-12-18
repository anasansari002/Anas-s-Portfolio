import { CapabilityCard } from "@/components/site/capability-card";
import { ActionLink, Eyebrow, PageContainer } from "@/components/site/ui";
import { HOME_CAPABILITIES } from "@/lib/reference-content";
import type { SkillEntry } from "@/types/portfolio";

type CapabilitiesSectionProps = {
  skills: SkillEntry[];
  fallbackSkills?: SkillEntry[];
  title?: string;
  description?: string;
};

export function CapabilitiesSection({
  skills,
  fallbackSkills = HOME_CAPABILITIES,
  title = "From idea to scalable digital systems",
  description = "We combine design, engineering, and growth expertise to build products that are clear, reliable, and built to last.",
}: CapabilitiesSectionProps) {
  const visibleSkills = skills.length ? skills : fallbackSkills;

  return (
    <section className="capabilities-section theme-dark">
      <PageContainer>
        <div className="capabilities-section__header">
          <div>
            <Eyebrow light>Capabilities</Eyebrow>
            <h2>{title}</h2>
          </div>
          <div className="capabilities-section__copy">
            <p>{description}</p>
            <ActionLink href="#process" variant="outline">
              See How We Work
            </ActionLink>
          </div>
        </div>
        <ul className="capability-grid">
          {visibleSkills.slice(0, 3).map((skill, index) => (
            <CapabilityCard key={skill.id} skill={skill} index={index} />
          ))}
        </ul>
      </PageContainer>
    </section>
  );
}
