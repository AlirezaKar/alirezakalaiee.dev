import { languages } from "@/data/portfolio";
import { SectionHeading } from "@/components/ui/SectionHeading";

export function Languages() {
  return (
    <section id="languages">
      <SectionHeading>Languages</SectionHeading>
      <ul className="space-y-2">
        {languages.map((language) => (
          <li key={language.name} className="text-sm">
            <span className="text-foreground">{language.name}:</span>{" "}
            <span className="text-muted">{language.proficiency}</span>
          </li>
        ))}
      </ul>
    </section>
  );
}
