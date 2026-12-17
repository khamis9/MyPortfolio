"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import Icon from "./Icon";
import { palette } from "@/lib/content";
import { OPEN_MENU_EVENT } from "@/lib/menu-event";

const GROUPS = [
  { label: palette.navigateLabel, items: palette.navigate },
  { label: palette.actionsLabel, items: palette.actions },
];

// Items whose label contains the query (case-insensitive), grouped, each with
// its index in the flat visible list (used by the keyboard highlight).
function filterGroups(query) {
  const q = query.trim().toLowerCase();
  let n = 0;
  return GROUPS.map((g) => ({
    ...g,
    items: g.items
      .filter((item) => item.label.toLowerCase().includes(q))
      .map((item) => ({ ...item, i: n++ })),
  })).filter((g) => g.items.length > 0);
}

// base: "/" on pages other than home so #anchors point home.
export default function CommandMenu({ base = "" }) {
  const [open, setOpen] = useState(false);
  const [query, setQuery] = useState("");
  const [active, setActive] = useState(0);
  const inputRef = useRef(null);
  const itemRefs = useRef([]);
  const activeRef = useRef(0);
  const countRef = useRef(0);

  const groups = filterGroups(query);
  const count = groups.reduce((sum, g) => sum + g.items.length, 0);

  const highlight = useCallback((i) => {
    activeRef.current = i;
    setActive(i);
  }, []);
  const openMenu = useCallback(() => {
    setQuery("");
    highlight(0);
    setOpen(true);
  }, [highlight]);
  const closeMenu = useCallback(() => {
    setQuery("");
    setOpen(false);
  }, []);

  // Keep the keyboard handler's view of the visible item count current.
  useEffect(() => {
    countRef.current = count;
  });

  // The nav button fires OPEN_MENU_EVENT.
  useEffect(() => {
    window.addEventListener(OPEN_MENU_EVENT, openMenu);
    return () => window.removeEventListener(OPEN_MENU_EVENT, openMenu);
  }, [openMenu]);

  // Ctrl/Cmd+K toggles. While open: Esc closes, arrows move the highlight,
  // Enter follows the highlighted link.
  useEffect(() => {
    const onKey = (e) => {
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        if (open) closeMenu();
        else openMenu();
        return;
      }
      if (!open) return;
      const total = countRef.current;
      if (e.key === "Escape") {
        e.preventDefault();
        closeMenu();
      } else if (e.key === "ArrowDown") {
        e.preventDefault();
        if (total) highlight((activeRef.current + 1) % total);
      } else if (e.key === "ArrowUp") {
        e.preventDefault();
        if (total) highlight((activeRef.current - 1 + total) % total);
      } else if (e.key === "Enter") {
        e.preventDefault();
        itemRefs.current[activeRef.current]?.click();
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open, openMenu, closeMenu, highlight]);

  // Focus the search input on open, and put focus back where it was on close.
  useEffect(() => {
    if (!open) return;
    const prev = document.activeElement;
    inputRef.current?.focus({ preventScroll: true });
    return () => {
      if (prev && prev.focus) prev.focus({ preventScroll: true });
    };
  }, [open]);

  if (!open) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-start justify-center bg-[rgba(5,6,5,0.82)] px-5 pt-[120px] pb-5"
      onClick={(e) => {
        if (e.target === e.currentTarget) closeMenu();
      }}
    >
      <div
        role="dialog"
        aria-modal="true"
        aria-label={palette.label}
        className="w-full max-w-[560px] overflow-hidden rounded-[14px] border border-white/12 bg-[#0e100e] font-mono shadow-[0_40px_100px_rgba(0,0,0,0.6)]"
      >
        <div className="flex items-center gap-2.5 border-b border-white/8 px-[18px] py-4 text-[15px] text-muted">
          <span className="text-accent">&gt;</span>
          <input
            ref={inputRef}
            type="text"
            value={query}
            onChange={(e) => {
              setQuery(e.target.value);
              highlight(0); // first match is highlighted
            }}
            placeholder={palette.placeholder}
            aria-label={palette.label}
            autoComplete="off"
            spellCheck={false}
            className="min-w-0 flex-1 border-0 bg-transparent font-mono text-[15px] text-text outline-none placeholder:text-muted max-[720px]:text-[16px]"
          />
          <button
            type="button"
            onClick={closeMenu}
            aria-label="Close command menu"
            className="kh-t12 ml-auto min-h-8 cursor-pointer rounded-md border border-white/12 bg-transparent px-2.5 font-mono text-[12px] text-muted"
          >
            {palette.close}
          </button>
        </div>
        <div className="flex flex-col p-2 text-[14px]">
          {count === 0 && (
            <p role="status" className="px-3 py-6 text-center text-muted">
              {palette.noResults}
            </p>
          )}
          {groups.map((group) => (
            <div key={group.label} className="flex flex-col">
              <span className="kh-t12 px-3 py-2 text-[12px] text-muted">{group.label}</span>
              {group.items.map((item) => {
                const i = item.i;
                return (
                  <a
                    key={item.href}
                    href={item.href.startsWith("#") ? `${base}${item.href}` : item.href}
                    download={item.download}
                    ref={(el) => {
                      itemRefs.current[i] = el;
                    }}
                    onClick={closeMenu}
                    onMouseMove={() => highlight(i)}
                    className={`flex min-h-10 items-center justify-between rounded-lg px-3 ${
                      i === active ? "bg-accent/8 text-text" : "text-soft"
                    }`}
                  >
                    {item.label}{" "}
                    <span className="text-muted">
                      {item.icon ? <Icon name={item.icon} /> : item.hint}
                    </span>
                  </a>
                );
              })}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
