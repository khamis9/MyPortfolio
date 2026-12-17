"use client";

import { useEffect, useRef } from "react";
import grid from "@/lib/portrait-grid.json";
import { hero } from "@/lib/content";

// Photo that turns into ASCII text under the pointer. The grid is aligned cell
// for cell with the photo (61 rows x 132 cols, digits 0-9 = brightness).
const ROWS = grid.length;
const COLS = grid[0].length;
const FS = 10; // font size
const CW = 6; // cell width
const LH = 10.8; // cell height
const W = COLS * CW;
const H = ROWS * LH;
const HOLD = 900; // ms a decoded cell stays (x 0.55-1.45 per cell)
const FADE = 220; // ms fade back to the photo
const RAMP = " .:-=+*#%@";

export default function AsciiPortrait() {
  const ref = useRef(null);

  useEffect(() => {
    const cv = ref.current;
    const ctx = cv.getContext("2d");
    const figure = cv.closest("figure");
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    cv.width = Math.round(W * dpr);
    cv.height = Math.round(H * dpr);
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

    const n = ROWS * COLS;
    const touched = new Float64Array(n).fill(-1e9);
    const str = new Float32Array(n);
    const jit = new Float32Array(n).map(() => Math.random());
    const cells = [];
    for (let y = 0; y < ROWS; y++) {
      for (let x = 0; x < COLS; x++) {
        const b = +grid[y][x];
        if (b) cells.push({ i: y * COLS + x, x: x * CW, y: y * LH, b });
      }
    }

    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const family =
      getComputedStyle(cv).getPropertyValue("--font-geist-mono").trim() ||
      '"Geist Mono"';
    const fontStr = `500 ${FS}px ${family}, ui-monospace, monospace`;

    let alive = true;
    let raf = 0;
    let last = null;
    let sweepTimer = 0;
    const timeouts = new Set();

    const isNarrow = () => !!figure && figure.getBoundingClientRect().width < 460;

    const level = (i, now) => {
      if (!str[i]) return 0;
      const age = now - touched[i];
      if (age < 0) return -1;
      const hold = HOLD * (0.55 + 0.9 * jit[i]);
      if (age < hold) return 1;
      const f = 1 - (age - hold) / FADE;
      return f > 0 ? f : 0;
    };

    const touch = (x, y) => {
      const now = performance.now();
      const R = isNarrow() ? 17 : 30;
      const x0 = Math.max(0, Math.floor((x - R) / CW));
      const x1 = Math.min(COLS - 1, Math.ceil((x + R) / CW));
      const y0 = Math.max(0, Math.floor((y - R) / LH));
      const y1 = Math.min(ROWS - 1, Math.ceil((y + R) / LH));
      for (let cy = y0; cy <= y1; cy++) {
        for (let cx = x0; cx <= x1; cx++) {
          const i = cy * COLS + cx;
          const dx = cx * CW + 3 - x;
          const dy = cy * LH + 5 - y;
          const edge = R * (0.7 + 0.3 * jit[i]);
          if (dx * dx + dy * dy < edge * edge) {
            str[i] = 1;
            touched[i] = now;
          }
        }
      }
    };

    const img = new Image();

    let lastT = 0;
    const frame = (now) => {
      raf = 0;
      if (!alive || !img.complete) return;
      // Phones: ~20fps. Each frame repaints the whole photo plus every live glyph.
      if (isNarrow() && now - lastT < 50) {
        kick();
        return;
      }
      lastT = now;
      ctx.clearRect(0, 0, W, H);
      ctx.globalAlpha = 1;
      ctx.drawImage(img, 0, 0, W, H);
      ctx.font = fontStr;
      ctx.textBaseline = "top";
      let live = false;
      for (const c of cells) {
        const k = level(c.i, now);
        if (k === 0) continue;
        live = true;
        if (k < 0) {
          ctx.globalAlpha = 1;
          ctx.fillStyle = "#080a09";
          ctx.fillRect(c.x, c.y, CW, LH);
          continue;
        }
        ctx.globalAlpha = Math.min(1, k * 1.15);
        ctx.fillStyle = "#080a09";
        ctx.fillRect(c.x, c.y, CW, LH);
        ctx.globalAlpha = k * (0.45 + 0.55 * (c.b / 9));
        ctx.fillStyle = "#f2f4f2";
        ctx.fillText(RAMP[c.b], c.x, c.y);
      }
      ctx.globalAlpha = 1;
      if (live) kick();
    };
    const kick = () => {
      if (!raf && alive) raf = requestAnimationFrame(frame);
    };

    const onMove = (e) => {
      if (reduce) return;
      const r = cv.getBoundingClientRect();
      const s = W / r.width;
      const p = { x: (e.clientX - r.left) * s, y: (e.clientY - r.top) * s };
      const q = last || p;
      const d = Math.hypot(p.x - q.x, p.y - q.y);
      const steps = Math.max(1, Math.ceil(d / 5));
      for (let j = 1; j <= steps; j++) {
        touch(q.x + ((p.x - q.x) * j) / steps, q.y + ((p.y - q.y) * j) / steps);
      }
      last = p;
      kick();
    };
    const onLeave = () => {
      last = null;
    };

    cv.addEventListener("pointermove", onMove);
    cv.addEventListener("pointerdown", onMove);
    cv.addEventListener("pointerleave", onLeave);
    cv.addEventListener("pointercancel", onLeave);

    // Random-direction auto sweeps on narrow screens, where there is no hover.
    // They start after the first touch or scroll, so the page can settle while idle.
    let interacted = false;
    const markInteracted = () => {
      interacted = true;
    };
    window.addEventListener("pointerdown", markInteracted, { passive: true });
    window.addEventListener("scroll", markInteracted, { passive: true });
    sweepTimer = window.setInterval(() => {
      if (!alive || reduce || !interacted || !img.complete || !isNarrow()) return;
      const cx = W * 0.5;
      const cy = H * 0.42;
      const ang = Math.random() * Math.PI * 2;
      const len = W * (0.22 + Math.random() * 0.16);
      const ox = (Math.random() - 0.5) * W * 0.18;
      const oy = (Math.random() - 0.5) * H * 0.22;
      const ax = cx + ox - Math.cos(ang) * len;
      const ay = cy + oy - Math.sin(ang) * len;
      const bx = cx + ox + Math.cos(ang) * len;
      const by = cy + oy + Math.sin(ang) * len;
      const bend = (Math.random() - 0.5) * len * 1.2;
      const qx = (ax + bx) / 2 - Math.sin(ang) * bend;
      const qy = (ay + by) / 2 + Math.cos(ang) * bend;
      const steps = 24;
      let j = 0;
      const go = () => {
        if (!alive) return;
        const u = j / steps;
        const v = 1 - u;
        touch(
          v * v * ax + 2 * u * v * qx + u * u * bx,
          v * v * ay + 2 * u * v * qy + u * u * by,
        );
        kick();
        if (++j <= steps) {
          const t = window.setTimeout(go, 26);
          timeouts.add(t);
        }
      };
      go();
    }, 3400);

    // Wait for the mono font so the first decode doesn't use a fallback face.
    const fontReady = document.fonts
      ? document.fonts.load(fontStr).catch(() => {})
      : Promise.resolve();
    img.onload = () => {
      fontReady.then(() => {
        if (!alive) return;
        // Begin the intro decode when the browser is idle, after hydration.
        const begin = () => {
        if (!alive) return;
        const now = performance.now();
        if (!reduce) {
          // Intro decode wave, top to bottom.
          for (const c of cells) {
            touched[c.i] = now + (c.y / LH) * 18 + Math.random() * 220 - HOLD;
            str[c.i] = 1;
          }
        }
        kick();
        };
        if (window.requestIdleCallback) window.requestIdleCallback(begin, { timeout: 1200 });
        else begin();
      });
    };
    img.src = hero.portrait.src;

    return () => {
      alive = false;
      if (raf) cancelAnimationFrame(raf);
      clearInterval(sweepTimer);
      window.removeEventListener("pointerdown", markInteracted);
      window.removeEventListener("scroll", markInteracted);
      timeouts.forEach(clearTimeout);
      cv.removeEventListener("pointermove", onMove);
      cv.removeEventListener("pointerdown", onMove);
      cv.removeEventListener("pointerleave", onLeave);
      cv.removeEventListener("pointercancel", onLeave);
    };
  }, []);

  return (
    <canvas
      ref={ref}
      className="kh-canvas block h-auto w-full max-w-[560px] cursor-crosshair touch-pan-y"
      style={{ aspectRatio: `${W} / ${H}` }}
      width={W}
      height={H}
      role="img"
      aria-label={`${hero.portrait.alt} that turns into ASCII text under the mouse`}
    />
  );
}
