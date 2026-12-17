"use client";

import Link from "next/link";
import { useState } from "react";
import Icon, { linkIconName } from "./Icon";
import Section from "./Section";
import SectionHeading from "./SectionHeading";
import Tag from "./Tag";
import { work } from "@/lib/content";

function FeaturedCard({ p }) {
  // The whole card opens the project page (stretched title link); the external
  // link icon, when there is one, stays a separate link above it.
  return (
    <article className="kh-card relative flex min-w-0 flex-col gap-4 rounded-2xl border border-white/9 bg-card-2 p-7 text-inherit">
      <div className="kh-t12 flex items-center justify-between gap-3 font-mono text-[12px] text-muted">
        <span className="flex gap-2.5">
          <span className="text-accent">{p.n}</span>
          <span>{p.meta}</span>
        </span>
        {p.href && (
          <a
            href={p.href}
            aria-label={`Open ${p.title}`}
            className="kh-arrow relative z-10 text-muted"
          >
            <Icon name={linkIconName(p.href)} />
          </a>
        )}
      </div>
      <h3 className="text-[26px] leading-[1.2] font-semibold tracking-[-0.015em] text-ink">
        <Link
          href={`/work/${p.id}`}
          className="text-inherit after:absolute after:inset-0 after:content-['']"
        >
          {p.title}
        </Link>
      </h3>
      <p className="box-content flex min-h-[3.1em] items-center rounded-[10px] border border-accent/18 bg-accent/7 px-3.5 py-2.5 font-medium text-[#dff5e6]">
        {p.highlight}
      </p>
      <p className="text-muted-2 text-pretty">{p.description}</p>
      <ul className="flex flex-1 flex-col gap-2 text-[15px] text-soft">
        {p.bullets.map((b) => (
          <li key={b} className="flex gap-2.5">
            <span aria-hidden="true" className="text-accent">+</span>
            <span>{b}</span>
          </li>
        ))}
      </ul>
      <div className="kh-t12 flex flex-wrap gap-1.5 font-mono text-[12px] text-body">
        {p.tags.map((t) => (
          <Tag key={t}>{t}</Tag>
        ))}
      </div>
    </article>
  );
}

function MoreRow({ p }) {
  const cls =
    "kh-row flex flex-wrap items-baseline gap-x-6 gap-y-1.5 border-b border-white/8 px-1.5 py-[22px] text-inherit";
  const body = (
    <>
      <span className="kh-t12 flex-[0_0_34px] font-mono text-[12px] text-accent">{p.n}</span>
      <span className="flex min-w-0 flex-[1_1_220px] flex-col gap-0.5">
        <span className="text-[19px] font-semibold text-ink">{p.title}</span>
        <span className="kh-t12 font-mono text-[12px] text-muted">{p.meta}</span>
      </span>
      <span className="min-w-0 flex-[2_1_340px] text-muted-2">{p.description}</span>
      {/* Tags and link icon share one group so the icon centres on the tags. */}
      <span className="flex flex-[0_1_auto] items-center gap-6">
        <span className="kh-rowtags kh-t12 flex flex-wrap gap-1.5 font-mono text-[12px] text-body">
          {p.tags.map((t) => (
            <Tag key={t}>{t}</Tag>
          ))}
        </span>
        {p.href ? (
          <span className="kh-arrow text-muted">
            <Icon name={linkIconName(p.href)} />
          </span>
        ) : (
          <span aria-hidden="true" className="w-4" />
        )}
      </span>
    </>
  );
  return p.href ? (
    <a href={p.href} className={cls}>{body}</a>
  ) : (
    <div className={cls}>{body}</div>
  );
}

export default function Work() {
  const [filter, setFilter] = useState("all");
  const match = (p) => filter === "all" || p.kind === filter;
  const featured = work.featured.filter(match);
  const more = work.more.filter(match);

  return (
    <Section id="work">
      <SectionHeading n={work.n} title={work.title} className="mb-7" />

      <div
        role="group"
        aria-label="Filter projects"
        className="mb-7 flex flex-wrap gap-2 font-mono text-[14px]"
      >
        {work.tabs.map((t) => {
          const active = filter === t.id;
          return (
            <button
              key={t.id}
              type="button"
              aria-pressed={active}
              onClick={() => setFilter(t.id)}
              className={`min-h-10 cursor-pointer rounded-full border px-4 ${
                active
                  ? "border-accent bg-accent font-bold text-on-accent"
                  : "border-white/12 bg-transparent text-muted-2"
              }`}
            >
              {t.label}
            </button>
          );
        })}
      </div>

      <div className="grid grid-cols-[repeat(auto-fit,minmax(min(330px,100%),1fr))] gap-4">
        {featured.map((p) => (
          <FeaturedCard key={p.id} p={p} />
        ))}
      </div>

      {more.length > 0 && (
        <>
        <div className="kh-t13 mt-11 mb-1.5 flex items-center gap-3.5 font-mono text-[13px] text-muted">
          <span>{work.moreLabel}</span>
          <span className="h-px flex-1 bg-white/8" />
        </div>
        <div className="flex flex-col">
          {more.map((p) => (
            <MoreRow key={p.id} p={p} />
          ))}
        </div>
        </>
      )}
    </Section>
  );
}
