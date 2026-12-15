import Icon from "./Icon";
import Section from "./Section";
import SectionHeading from "./SectionHeading";
import { getContributions } from "@/lib/github";
import { site, github } from "@/lib/content";

// 5 contribution levels, lightest to strongest.
const LEVEL_BG = [
  "bg-white/6",
  "bg-accent/25",
  "bg-accent/50",
  "bg-accent/75",
  "bg-accent",
];

const EMPTY_WEEKS = Array.from({ length: github.weeks }, () =>
  Array.from({ length: github.days }, () => ({ level: 0 })),
);

export default async function Github() {
  const data = await getContributions();
  // If the fetch failed, hide the count and show an empty grid.
  const weeks = data ? data.weeks : EMPTY_WEEKS;

  return (
    <Section id="github">
      <SectionHeading n={github.n} title={github.title} />
      <div className="flex flex-col gap-5 rounded-[14px] border border-white/8 bg-card-2 p-7">
        <div className="flex flex-wrap justify-between gap-3 font-mono text-[14px]">
          {data ? (
            <span className="text-text">
              {data.total.toLocaleString("en-US")} {github.summary}
            </span>
          ) : (
            <span />
          )}
          <a href={site.github} className="kh-link flex items-center gap-2 text-accent">
            <Icon name="github" size={16} />
            @{site.githubHandle}
          </a>
        </div>

        <div className="kh-noscroll kh-ghwrap overflow-x-auto">
          <div
            className="kh-ghgrid grid grid-flow-col grid-cols-[repeat(53,minmax(0,1fr))] grid-rows-[repeat(7,auto)] gap-1 [direction:ltr]"
            aria-hidden="true"
          >
            {weeks.flatMap((week, w) =>
              week.map((day, d) => (
                <span
                  key={`${w}-${d}`}
                  title={
                    day?.date
                      ? `${day.count} ${github.unit} on ${day.date}`
                      : undefined
                  }
                  className={`kh-cell block aspect-square rounded-[3px] ${
                    day ? LEVEL_BG[day.level] : "invisible"
                  }`}
                />
              )),
            )}
          </div>
        </div>

        <div className="kh-t12 flex flex-wrap justify-between gap-3 font-mono text-[12px] text-muted">
          <span>{github.note}</span>
          <span className="flex items-center gap-1.5">
            {github.legendLess}
            {LEVEL_BG.map((bg) => (
              <span key={bg} className={`size-3 rounded-[3px] ${bg}`} />
            ))}
            {github.legendMore}
          </span>
        </div>
      </div>
    </Section>
  );
}
