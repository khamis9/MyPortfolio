import Section from "./Section";
import SectionHeading from "./SectionHeading";
import { stack } from "@/lib/content";

export default function Stack() {
  return (
    <Section id="skills">
      <SectionHeading n={stack.n} title={stack.title} />
      <div className="grid grid-cols-[repeat(auto-fit,minmax(min(220px,100%),1fr))] gap-px overflow-hidden rounded-[14px] border border-white/8 bg-white/8">
        {stack.groups.map((g) => (
          <div key={g.label} className="flex flex-col gap-3 bg-[#0d0f0d] p-6">
            <span className="kh-t13 font-mono text-[13px] text-accent">{g.label}</span>
            <span className="leading-[1.8] text-soft">{g.items}</span>
          </div>
        ))}
      </div>
    </Section>
  );
}
