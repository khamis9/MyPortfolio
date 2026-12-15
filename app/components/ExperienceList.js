"use client";

import { useState } from "react";
import { experience } from "@/lib/content";

// On phones only the first 3 items show until "show 2 more" is pressed
// (the hiding itself is the .kh-expclosed rule in globals.css).
export default function ExperienceList() {
  const [open, setOpen] = useState(false);

  return (
    <>
      <ol
        className={`border-t border-white/8 ${open ? "" : "kh-expclosed"}`}
      >
        {experience.items.map((item) => (
          <li
            key={item.title}
            className={`flex flex-wrap gap-x-8 gap-y-2 border-b border-white/8 py-[26px] ${
              item.extra ? "kh-exp-more" : ""
            }`}
          >
            <span
              className={`flex-[0_0_200px] font-mono text-[14px] ${
                item.current ? "text-accent" : "text-muted"
              }`}
            >
              {item.date}
            </span>
            <div className="flex min-w-0 flex-[1_1_420px] flex-col gap-1.5">
              <span className="text-[20px] font-semibold text-ink">{item.title}</span>
              <span className="text-muted-2">{item.text}</span>
            </div>
          </li>
        ))}
      </ol>
      <button
        type="button"
        className="kh-mob mt-4 min-h-11 cursor-pointer items-center gap-2 rounded-[10px] border border-white/14 bg-transparent px-4 font-mono text-[14px] font-medium text-soft"
        aria-expanded={open}
        onClick={() => setOpen((v) => !v)}
      >
        {open ? experience.showLess : experience.showMore}
      </button>
    </>
  );
}
