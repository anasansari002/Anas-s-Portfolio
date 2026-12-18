import { ActionLink, PageContainer } from "@/components/site/ui";
import { ABOUT_CAPABILITIES } from "@/lib/reference-content";
import type { SkillEntry } from "@/types/portfolio";

export function AboutCapabilitiesSection({
  skills,
}: {
  skills: SkillEntry[];
}) {
  const visibleSkills = skills.length ? skills : ABOUT_CAPABILITIES;

  return (
    <section className="about-capabilities-section">
      <PageContainer className="about-capabilities-section__inner">
        <div className="about-capabilities-section__intro">
          <h2>Capabilities that support modern digital growth</h2>
          <ActionLink href="/contact">Start your project</ActionLink>
        </div>
        <ul className="about-capabilities-list">
          {visibleSkills.slice(0, 3).map((skill, index) => (
            <li className="about-capability" key={skill.id}>
              <span className="about-capability__index" aria-hidden="true">
                {String(index + 1).padStart(2, "0")}
              </span>
              <div>
                <h3>{skill.name}</h3>
                {skill.description ? <p>{skill.description}</p> : null}
                {skill.supportingContent ? (
                  <p className="about-capability__details">
                    {skill.supportingContent}
                  </p>
                ) : null}
              </div>
            </li>
          ))}
        </ul>
      </PageContainer>
    </section>
  );
}
