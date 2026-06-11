import { skills } from "@/data/portfolio";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { SkillIcon } from "@/components/ui/SkillIcon";

export function Skills() {
  return (
    <section id="skills">
      <SectionHeading>Skills</SectionHeading>
      <ul className="space-y-3">
        {skills.map((skill) => (
          <li key={skill.name} className="flex items-center gap-3">
            <SkillIcon src={skill.icon} />
            <span className="text-sm text-muted">{skill.name}</span>
          </li>
        ))}
      </ul>
    </section>
  );
}
