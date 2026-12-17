"use client";

import { useEffect, useRef } from "react";

// Hero background: a field of glitching letters that brighten near the pointer.
// Fills its (positioned) parent; the parent receives the pointer events.
const FS = 15; // font size
const CW = 11; // cell width
const LH = 20; // cell height
const CHARS = "ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789!@#$&*()-_+=/[]{};:<>,";
// Frame gap in ms. Drawing thousands of glyphs is the heaviest thing on the page,
// so phones get ~8fps and desktops ~20fps; the letters fade slowly anyway.
const frameMs = () => (window.innerWidth <= 720 ? 125 : 50);
const ACTIVE_MS = 3000;
const ACCENT = "rgb(74,222,128)";
const rndChar = () => CHARS[(Math.random() * CHARS.length) | 0];

export default function LetterGlitch() {
  const ref = useRef(null);

  useEffect(() => {
    const cv = ref.current;
    const host = cv.parentElement;
    const ctx = cv.getContext("2d");
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const family =
      getComputedStyle(cv).getPropertyValue("--font-geist-mono").trim() ||
      '"Geist Mono"';
    const fontStr = `500 ${FS}px ${family}, ui-monospace, monospace`;

    let alive = true;
    let visible = true;
    let raf = 0;
    let w = 0;
    let h = 0;
    let cols = 0;
    let rows = 0;
    let ch = [];
    let col = new Float32Array(0);
    let tgt = new Float32Array(0);
    let lastSwap = 0;
    let lastFrame = 0;
    // Phones: the field is drawn once, then only animates for a few seconds after
    // a touch or scroll. A loop that never stops keeps the CPU busy and drains battery.
    let activeUntil = 0;
    let mouse = null;

    const kick = () => {
      if (!alive || !visible || document.hidden) return;
      if (!raf) raf = requestAnimationFrame(draw);
    };

    const layout = () => {
      cols = Math.ceil(w / CW);
      rows = Math.ceil(h / LH);
      const n = cols * rows;
      ch = new Array(n);
      col = new Float32Array(n);
      tgt = new Float32Array(n);
      for (let i = 0; i < n; i++) {
        ch[i] = rndChar();
        col[i] = Math.random();
        tgt[i] = col[i];
      }
      lastSwap = 0;
    };

    // Phones: 1x canvas (faint letters, 4x fewer pixels to fill).
    const isPhone = () => window.innerWidth <= 720;
    const w0 = isPhone;

    const fit = () => {
      const r = cv.getBoundingClientRect();
      const dpr = w0() ? 1 : Math.min(window.devicePixelRatio || 1, 1.5);
      w = r.width;
      h = r.height;
      cv.width = Math.round(w * dpr);
      cv.height = Math.round(h * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      layout();
      kick();
    };

    function draw(now) {
      raf = 0;
      if (!alive) return;
      const dt = now - lastFrame;
      if (lastFrame && dt < frameMs() && !reduce) {
        kick();
        return;
      }
      // Keep the fade speed the same as at 60fps (0.08 per 16.7ms).
      const ease = lastFrame ? 1 - Math.pow(0.92, Math.min(dt, 200) / 16.7) : 0.08;
      lastFrame = now;
      ctx.clearRect(0, 0, w, h);

      if (!reduce && now - lastSwap > 70) {
        lastSwap = now;
        const n = ch.length;
        const u = Math.max(1, (n * 0.04) | 0);
        for (let j = 0; j < u; j++) {
          const i = (Math.random() * n) | 0;
          ch[i] = rndChar();
          tgt[i] = Math.random();
        }
      }

      ctx.font = fontStr;
      ctx.textBaseline = "top";
      for (let y = 0; y < rows; y++) {
        for (let x = 0; x < cols; x++) {
          const i = y * cols + x;
          col[i] += (tgt[i] - col[i]) * ease;
          const px = x * CW;
          const py = y * LH;
          let a = 0.025 + 0.085 * col[i];
          if (mouse) {
            const dx = px - mouse.x;
            const dy = py - mouse.y;
            const dd = dx * dx + dy * dy;
            if (dd < 160 * 160) a += 0.3 * (1 - Math.sqrt(dd) / 160);
          }
          ctx.globalAlpha = a;
          ctx.fillStyle = col[i] > 0.82 ? ACCENT : "#cfd6cf";
          ctx.fillText(ch[i], px, py);
        }
      }

      const g = ctx.createRadialGradient(
        w * 0.5, h * 0.45, Math.min(w, h) * 0.1,
        w * 0.5, h * 0.45, Math.max(w, h) * 0.75,
      );
      g.addColorStop(0, "rgba(10,11,10,0.55)");
      g.addColorStop(1, "rgba(10,11,10,0)");
      ctx.globalAlpha = 1;
      ctx.fillStyle = g;
      ctx.fillRect(0, 0, w, h);

      if (!reduce && (!isPhone() || now < activeUntil)) kick();
    }

    const onMove = (e) => {
      const r = cv.getBoundingClientRect();
      mouse = { x: e.clientX - r.left, y: e.clientY - r.top };
      kick();
    };
    const onLeave = () => {
      mouse = null;
      kick();
    };
    const wake = () => {
      activeUntil = performance.now() + ACTIVE_MS;
      kick();
    };
    const onVis = () => kick();

    host.addEventListener("pointerdown", wake);
    window.addEventListener("scroll", wake, { passive: true });
    host.addEventListener("pointermove", onMove);
    host.addEventListener("pointerleave", onLeave);
    document.addEventListener("visibilitychange", onVis);

    const ro = new ResizeObserver(fit);

    // Pause while scrolled out of view.
    const io = new IntersectionObserver((entries) => {
      visible = entries[0].isIntersecting;
      if (visible) kick();
    });
    io.observe(cv);

    // Redraw once the mono font is in (matters when motion is reduced).
    if (document.fonts) document.fonts.load(fontStr).then(kick, () => {});

    // observe() fires fit() straight away, so this is the real start.
    const start = () => ro.observe(cv);
    // Start once the page is interactive instead of competing with hydration.
    const idle = window.requestIdleCallback
      ? window.requestIdleCallback(start, { timeout: 2000 })
      : window.setTimeout(start, 300);

    return () => {
      alive = false;
      if (window.cancelIdleCallback) window.cancelIdleCallback(idle);
      else clearTimeout(idle);
      if (raf) cancelAnimationFrame(raf);
      ro.disconnect();
      io.disconnect();
      host.removeEventListener("pointerdown", wake);
      window.removeEventListener("scroll", wake);
      host.removeEventListener("pointermove", onMove);
      host.removeEventListener("pointerleave", onLeave);
      document.removeEventListener("visibilitychange", onVis);
    };
  }, []);

  return (
    <canvas
      ref={ref}
      aria-hidden="true"
      className="kh-bg pointer-events-none absolute inset-0 size-full"
    />
  );
}
