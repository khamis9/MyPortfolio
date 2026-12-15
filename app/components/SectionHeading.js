export default function SectionHeading({ n, title, className = "mb-9" }) {
  return (
    <div className={`flex items-baseline gap-4 font-mono ${className}`}>
      <span className="text-[14px] text-accent">{n}</span>
      <h2 className="kh-h2 text-[36px] font-medium tracking-[-0.03em] text-ink">{title}</h2>
      <span className="h-px flex-1 bg-white/8" />
    </div>
  );
}
