import { education } from "@/data/portfolio";
import { SectionHeading } from "@/components/ui/SectionHeading";

export function Education() {
  return (
    <section id="education">
      <SectionHeading>Education</SectionHeading>
      <div className="space-y-6">
        {education.map((entry) => (
          <div key={entry.institution} className="space-y-1">
            <div className="flex flex-wrap items-baseline gap-x-2 gap-y-1">
              <h3 className="text-sm font-normal text-foreground">
                {entry.institution}
              </h3>
              <span className="text-xs text-muted">({entry.period})</span>
            </div>
            {entry.degree && (
              <p className="text-sm text-muted">{entry.degree}</p>
            )}
            {entry.details && (
              <ul className="list-inside list-disc text-sm text-muted">
                {entry.details.map((detail) => (
                  <li key={detail}>{detail}</li>
                ))}
              </ul>
            )}
          </div>
        ))}
      </div>
    </section>
  );
}
