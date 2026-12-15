"use client";

import { useState } from "react";
import Section from "./Section";
import SectionHeading from "./SectionHeading";
import { faq } from "@/lib/content";

// One answer open at a time; the first is open by default and the open one
// can be closed again (-1 = all closed). Open/close animates the row height
// (grid-template-rows 0fr <-> 1fr), fades the answer and rotates the +,
// all on the same 280ms ease. motion-reduce turns the animation off.
const TIMING = "duration-[280ms] ease-in-out motion-reduce:transition-none";

export default function FAQ() {
  const [openIndex, setOpenIndex] = useState(0);

  return (
    <Section id="faq">
      <SectionHeading n={faq.n} title={faq.title} />
      <div className="flex flex-col border-t border-white/8">
        {faq.items.map((item, i) => {
          const open = openIndex === i;
          return (
            <div key={item.q} className="border-b border-white/8">
              <button
                type="button"
                id={`faq-q-${i}`}
                aria-expanded={open}
                aria-controls={`faq-a-${i}`}
                onClick={() => setOpenIndex(open ? -1 : i)}
                className="flex min-h-16 w-full cursor-pointer items-center justify-between gap-5 border-0 bg-transparent px-1 py-[18px] text-left font-sans text-[18px] font-semibold text-ink"
              >
                <span>{item.q}</span>
                <span
                  aria-hidden="true"
                  className={`flex-none font-mono text-[22px] leading-none transition-[transform,color] ${TIMING} ${
                    open ? "rotate-45 text-accent" : "text-muted"
                  }`}
                >
                  +
                </span>
              </button>
              <div
                id={`faq-a-${i}`}
                role="region"
                aria-labelledby={`faq-q-${i}`}
                inert={!open}
                className={`grid transition-[grid-template-rows,opacity] ${TIMING} ${
                  open ? "grid-rows-[1fr] opacity-100" : "grid-rows-[0fr] opacity-0"
                }`}
              >
                <div className="overflow-hidden">
                  <p className="max-w-[46em] px-1 pb-[22px] text-muted-2">{item.a}</p>
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </Section>
  );
}
