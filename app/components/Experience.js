import Section from "./Section";
import SectionHeading from "./SectionHeading";
import ExperienceList from "./ExperienceList";
import { experience } from "@/lib/content";

export default function Experience() {
  return (
    <Section id="experience">
      <SectionHeading n={experience.n} title={experience.title} />
      <ExperienceList />
    </Section>
  );
}
