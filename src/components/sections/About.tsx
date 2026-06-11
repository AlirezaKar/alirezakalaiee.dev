import { about, technicalSkills } from "@/data/portfolio";
import { SectionHeading } from "@/components/ui/SectionHeading";

export function About() {
  return (
    <section id="about">
      <SectionHeading>About Me</SectionHeading>
      <div className="space-y-4 text-sm leading-relaxed text-muted">
        {about.map((paragraph) => (
          <p key={paragraph.slice(0, 40)}>{paragraph}</p>
        ))}
        <div>
          <p className="text-foreground">Technical Skills:</p>
          <ul className="mt-2 list-disc space-y-1 pl-5">
            {technicalSkills.map((skill) => (
              <li key={skill}>{skill}</li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
