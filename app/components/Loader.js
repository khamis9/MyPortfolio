"use client";

import { useEffect, useState, useSyncExternalStore } from "react";

const noopSubscribe = () => () => {};
const KEY = "kh-loaded";

function seen() {
  try {
    return sessionStorage.getItem(KEY) === "1";
  } catch {
    return false; // private mode etc.: just show the loader
  }
}

// Runs while the HTML is parsed, before first paint: on a repeat visit it hides
// the server-rendered overlay so there is no flash.
const HIDE_IF_SEEN = `try{if(sessionStorage.getItem("${KEY}")==="1"){document.currentScript.nextElementSibling.style.display="none"}}catch(e){}`;

// Intro overlay: the semicolon draws, fills and glows, the wordmark slides in,
// then the overlay lifts away (CSS, ~3.2s) and is removed from the DOM.
// prefers-reduced-motion hides it via CSS in globals.css.
export default function Loader() {
  // Already played this session (also covers client-side navigation back home).
  // Server snapshot is false, so hydration matches; the client value applies
  // before paint.
  const seenBefore = useSyncExternalStore(noopSubscribe, seen, () => false);
  const [finished, setFinished] = useState(false);
  const done = seenBefore || finished;

  useEffect(() => {
    if (seenBefore) return;
    const t = setTimeout(() => {
      try {
        sessionStorage.setItem(KEY, "1");
      } catch {}
      setFinished(true);
    }, 3300);
    return () => clearTimeout(t);
  }, [seenBefore]);

  if (done) return null;

  return (
    <>
    <script dangerouslySetInnerHTML={{ __html: HIDE_IF_SEEN }} />
    <div
      className="kh-loader pointer-events-none fixed inset-0 z-[100] flex items-center justify-center bg-bg"
      aria-hidden="true"
    >
      <div className="flex items-center font-mono text-[clamp(64px,11vw,120px)] leading-[1.3] font-bold text-[#f2f4f2]">
        <span className="kh-word" style={{ "--dx": "-28px" }}>
          <span className="text-accent-dim">&lt;</span>kham
        </span>
        <svg
          className="kh-semi block h-[1.3em] w-[0.6em] -mr-[0.1em] overflow-visible"
          viewBox="0 -1005 600 1300"
        >
          <path
            className="kh-stroke fill-accent stroke-accent"
            pathLength={1}
            d="M221 -366V-517H379V-366Z"
            strokeWidth="14"
            strokeLinejoin="miter"
          />
          <path
            className="kh-stroke fill-accent stroke-accent"
            pathLength={1}
            d="M228 162L288 0H222V-151H378V-14L312 162Z"
            strokeWidth="14"
            strokeLinejoin="miter"
          />
        </svg>
        <span className="kh-word" style={{ "--dx": "28px" }}>
          s<span className="text-accent-dim">&gt;</span>
        </span>
      </div>
    </div>
    </>
  );
}
