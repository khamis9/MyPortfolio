import { marquee } from "@/lib/content";

function Items() {
  return marquee.items.map((item) => (
    <span key={item} className="contents">
      <span>{item}</span>
      <span className="text-accent/55">/</span>
    </span>
  ));
}

export default function Marquee() {
  return (
    <div
      role="region"
      aria-label={marquee.label}
      className="overflow-hidden border-y border-white/7 bg-[rgba(10,12,10,0.85)]"
    >
      <div className="kh-track flex w-max gap-11 py-[18px] font-mono text-[15px] whitespace-nowrap text-muted">
        <Items />
        {/* Second copy makes the loop seamless; hidden from screen readers. */}
        <span aria-hidden="true" className="contents">
          <Items />
        </span>
      </div>
    </div>
  );
}
