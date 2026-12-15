import Section from "./Section";
import SectionHeading from "./SectionHeading";
import { services } from "@/lib/content";

export default function Services() {
  return (
    <Section id="services">
      <SectionHeading n={services.n} title={services.title} />
      <div className="grid grid-cols-[repeat(auto-fit,minmax(min(300px,100%),1fr))] gap-4">
        {services.items.map((s) => (
          <div
            key={s.n}
            className="flex min-w-0 flex-col gap-3 rounded-[14px] border border-white/8 bg-card p-7"
          >
            <span className="kh-t13 font-mono text-[13px] text-accent">{s.n}</span>
            <h3 className="text-[22px] font-semibold text-ink">{s.title}</h3>
            <p className="text-muted-2">{s.text}</p>
          </div>
        ))}
      </div>

      <div className="mt-14 flex flex-wrap gap-12">
        <div className="flex min-w-0 flex-[1_1_420px] flex-col gap-1.5">
          <h3 className="mb-3.5 font-mono text-[15px] font-medium text-muted">
            {services.processTitle}
          </h3>
          <ol className="flex flex-col">
            {services.process.map((s) => (
              <li key={s.n} className="flex gap-5 border-t border-white/8 py-[18px]">
                <span className="kh-t13 flex-none pt-[3px] font-mono text-[13px] text-accent">
                  {s.n}
                </span>
                <span className="flex flex-col gap-1">
                  <span className="text-[18px] font-semibold text-ink">{s.title}</span>
                  <span className="text-muted-2">{s.text}</span>
                </span>
              </li>
            ))}
          </ol>
        </div>

        <div className="flex min-w-0 flex-[1_1_420px] flex-col gap-1.5">
          <h3 className="mb-3.5 font-mono text-[15px] font-medium text-muted">
            {services.principlesTitle}
          </h3>
          <div className="grid grid-cols-[repeat(auto-fit,minmax(min(200px,100%),1fr))] gap-px overflow-hidden rounded-[14px] border border-white/8 bg-white/8">
            {services.principles.map((p) => (
              <div key={p.title} className="flex flex-col gap-1.5 bg-[#0d0f0d] p-5">
                <span className="font-semibold text-ink">{p.title}</span>
                <span className="text-[15px] text-muted-2">{p.text}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </Section>
  );
}
