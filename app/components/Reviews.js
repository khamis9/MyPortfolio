import Section from "./Section";
import SectionHeading from "./SectionHeading";
import ReviewForm from "./ReviewForm";
import { getSupabase } from "@/lib/supabase";
import { reviews } from "@/lib/content";

async function getReviews() {
  const supabase = getSupabase();
  if (!supabase) return [];

  const { data, error } = await supabase
    .from("reviews")
    .select("id, name, role, rating, message, created_at")
    .order("created_at", { ascending: false })
    .limit(12);

  return error || !data ? [] : data;
}

export default async function Reviews() {
  const items = await getReviews();
  // The list only shows once there are enough reviews to fill it; the
  // write-a-review card is always there, full width when the list is hidden.
  const showList = items.length >= reviews.minToShow;

  const { cta } = reviews;
  return (
    <Section id="reviews">
      <SectionHeading n={reviews.n} title={reviews.title} />
      <div className="grid grid-cols-[repeat(auto-fit,minmax(min(340px,100%),1fr))] gap-4">
        {showList &&
          items.map((r) => (
          <figure
            key={r.id}
            className="flex flex-col gap-[18px] rounded-[14px] border border-white/8 bg-card-2 p-7"
          >
            <span
              role="img"
              aria-label={`${r.rating} out of 5 stars`}
              className="font-mono tracking-[0.2em] text-accent"
            >
              {"★".repeat(r.rating)}
              <span className="text-white/15">{"★".repeat(5 - r.rating)}</span>
            </span>
            <blockquote className="text-[22px] leading-[1.45] text-ink">
              {`"${r.message}"`}
            </blockquote>
            <figcaption className="kh-t13 font-mono text-[13px] text-muted">
              {r.role ? `${r.name} · ${r.role}` : r.name}
            </figcaption>
          </figure>
          ))}
        <div className="flex flex-col items-start justify-center gap-3.5 rounded-[14px] border border-dashed border-white/14 p-7">
          <span className="text-[20px] font-semibold text-ink">{cta.title}</span>
          <span className="text-muted-2">{cta.text}</span>
          <ReviewForm />
        </div>
      </div>
    </Section>
  );
}
