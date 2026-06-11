import dynamic from "next/dynamic";
import { SectionHeading } from "@/components/ui/SectionHeading";

const ExpandableExperienceCards = dynamic(
  () =>
    import("@/components/experience/ExpandableExperienceCards").then(
      (mod) => mod.ExpandableExperienceCards
    ),
  {
    loading: () => (
      <div className="grid gap-4 md:grid-cols-2">
        <div className="h-24 animate-pulse rounded-xl bg-card-hover" />
        <div className="h-24 animate-pulse rounded-xl bg-card-hover" />
      </div>
    ),
  }
);

export function Experience() {
  return (
    <section id="experience">
      <SectionHeading>Experience</SectionHeading>
      <ExpandableExperienceCards />
    </section>
  );
}
