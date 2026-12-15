import Section from "./Section";
import SectionHeading from "./SectionHeading";
import { about } from "@/lib/content";

export default function About() {
  return (
    <Section id="about">
      <SectionHeading n={about.n} title={about.title} />
      <div className="grid grid-cols-[repeat(auto-fit,minmax(min(300px,100%),1fr))] gap-4">
        <div className="col-span-full flex min-w-0 flex-col gap-4 rounded-[14px] border border-white/8 bg-card p-7">
          <p className="text-[20px] leading-[1.55] text-text text-pretty">{about.lead}</p>
          <p className="text-muted-2 text-pretty">{about.body}</p>
        </div>
        {about.facts.map((f) => (
          <div
            key={f.label}
            className={`flex min-w-0 flex-col gap-2.5 rounded-[14px] border p-7 ${
              f.highlight
                ? "border-accent/22 bg-accent/4"
                : "border-white/8 bg-card"
            }`}
          >
            <span
              className={`kh-t13 font-mono text-[13px] ${f.highlight ? "text-accent" : "text-muted"}`}
            >
              {f.label}
            </span>
            <span className="text-[22px] font-semibold text-ink">{f.title}</span>
            <span className="text-muted-2">{f.text}</span>
          </div>
        ))}
      </div>
    </Section>
  );
}
