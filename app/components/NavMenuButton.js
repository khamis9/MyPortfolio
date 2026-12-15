"use client";

import { OPEN_MENU_EVENT } from "@/lib/menu-event";

export default function NavMenuButton() {
  return (
    <button
      type="button"
      aria-label="Open menu"
      aria-haspopup="dialog"
      onClick={() => window.dispatchEvent(new Event(OPEN_MENU_EVENT))}
      className="kh-menubtn flex min-h-9 cursor-pointer items-center gap-2 rounded-full border border-white/10 bg-transparent px-3 text-muted-2"
    >
      <svg className="kh-desk" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" aria-hidden="true">
        <circle cx="11" cy="11" r="7" />
        <path d="M20 20l-3.5-3.5" />
      </svg>
      <span className="kh-desk">Ctrl K</span>
      <svg className="kh-mob" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" aria-hidden="true">
        <path d="M4 7h16M4 12h16M4 17h10" />
      </svg>
      <span className="kh-mob">menu</span>
    </button>
  );
}
