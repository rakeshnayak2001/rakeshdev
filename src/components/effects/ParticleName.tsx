import { useEffect, useRef } from "react";
import { readCssColor } from "@/hooks/use-reduced-motion";

/**
 * Effect #1 — Particle scatter.
 * The name is sampled into a few thousand particles. The cursor (or a finger)
 * pushes them away, a click/tap blows them apart, and springs pull every
 * particle back to its home pixel. Displaced particles light up in the accent.
 */
export function ParticleName({ text, className }: { text: string; className?: string }) {
  const wrapRef = useRef<HTMLDivElement | null>(null);
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    const wrap = wrapRef.current;
    const canvas = canvasRef.current;
    if (!wrap || !canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    // particle buffers: x, y, vx, vy, hx, hy
    let P = new Float32Array(0);
    let count = 0;
    let w = 0;
    let h = 0;
    let size = 2;
    let built = false;
    let visible = true;
    let raf = 0;
    let fg = "#f4f1ec";
    let accent = "#5fc28d";

    const pointer = { x: -9999, y: -9999, lastReal: -1e9 };
    let burst: { x: number; y: number } | null = null;

    const readColors = () => {
      fg = readCssColor("--foreground", "#f4f1ec");
      accent = readCssColor("--primary", "#5fc28d");
    };

    const build = (intro: boolean) => {
      const rect = wrap.getBoundingClientRect();
      w = Math.max(1, Math.round(rect.width));
      h = Math.max(1, Math.round(rect.height));
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = w * dpr;
      canvas.height = h * dpr;
      canvas.style.width = `${w}px`;
      canvas.style.height = `${h}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

      const lines = w < 640 ? text.split(" ") : [text];
      const off = document.createElement("canvas");
      off.width = w;
      off.height = h;
      const o = off.getContext("2d", { willReadFrequently: true });
      if (!o) return;
      let fs = (h / lines.length) * 0.86;
      o.font = `700 ${fs}px "Space Grotesk", system-ui, sans-serif`;
      const widest = Math.max(...lines.map((l) => o.measureText(l).width));
      if (widest > w * 0.94) fs *= (w * 0.94) / widest;
      o.font = `700 ${fs}px "Space Grotesk", system-ui, sans-serif`;
      o.textAlign = "center";
      o.textBaseline = "middle";
      o.fillStyle = "#fff";
      const lh = fs * 0.92;
      lines.forEach((l, i) => o.fillText(l, w / 2, h / 2 + (i - (lines.length - 1) / 2) * lh));

      const data = o.getImageData(0, 0, w, h).data;
      let gap = Math.max(3, Math.round(fs / 48));
      const sample = (g: number) => {
        const pts: number[] = [];
        for (let y = 0; y < h; y += g) {
          for (let x = 0; x < w; x += g) {
            if (data[(y * w + x) * 4 + 3] > 140) pts.push(x, y);
          }
        }
        return pts;
      };
      let pts = sample(gap);
      while (pts.length / 2 > 7000) {
        gap += 1;
        pts = sample(gap);
      }
      size = Math.max(1.5, gap * 0.62);
      count = pts.length / 2;
      P = new Float32Array(count * 6);
      for (let i = 0; i < count; i++) {
        const hx = pts[i * 2];
        const hy = pts[i * 2 + 1];
        const k = i * 6;
        if (intro && !reduced) {
          const a = Math.random() * Math.PI * 2;
          const r = Math.max(w, h) * (0.4 + Math.random() * 0.6);
          P[k] = w / 2 + Math.cos(a) * r;
          P[k + 1] = h / 2 + Math.sin(a) * r;
        } else {
          P[k] = hx;
          P[k + 1] = hy;
        }
        P[k + 2] = 0;
        P[k + 3] = 0;
        P[k + 4] = hx;
        P[k + 5] = hy;
      }
      built = true;
    };

    const frame = (t: number) => {
      raf = 0;
      if (!built || !visible) return;
      const now = performance.now();

      // Ghost cursor drifts through the name when nobody's touching it,
      // so it looks alive on phones and for idle visitors.
      let px = pointer.x;
      let py = pointer.y;
      let R = Math.min(130, Math.max(70, w * 0.09));
      if (!reduced && now - pointer.lastReal > 3500) {
        const s = t / 1000;
        px = w * (0.5 + 0.46 * Math.sin(s * 0.55));
        py = h * (0.5 + 0.32 * Math.sin(s * 1.35));
        R *= 0.6;
      }
      const R2 = R * R;

      ctx.clearRect(0, 0, w, h);
      const moved: number[] = [];
      ctx.fillStyle = fg;
      ctx.beginPath();
      for (let i = 0; i < count; i++) {
        const k = i * 6;
        let x = P[k];
        let y = P[k + 1];
        let vx = P[k + 2];
        let vy = P[k + 3];
        const dx = x - px;
        const dy = y - py;
        const d2 = dx * dx + dy * dy;
        if (d2 < R2 && d2 > 0.01) {
          const d = Math.sqrt(d2);
          const f = (1 - d / R) * 4.2;
          vx += (dx / d) * f;
          vy += (dy / d) * f;
        }
        if (burst) {
          const bx = x - burst.x;
          const by = y - burst.y;
          const bd = Math.sqrt(bx * bx + by * by) + 1;
          const bf = Math.min(40, 9000 / (bd * bd + 400)) * 2.2;
          vx += (bx / bd) * bf + (Math.random() - 0.5) * 4;
          vy += (by / bd) * bf + (Math.random() - 0.5) * 4;
        }
        vx += (P[k + 4] - x) * 0.06;
        vy += (P[k + 5] - y) * 0.06;
        vx *= 0.82;
        vy *= 0.82;
        x += vx;
        y += vy;
        P[k] = x;
        P[k + 1] = y;
        P[k + 2] = vx;
        P[k + 3] = vy;
        const ox = x - P[k + 4];
        const oy = y - P[k + 5];
        if (ox * ox + oy * oy > 9) moved.push(x, y);
        else ctx.rect(x, y, size, size);
      }
      ctx.fill();
      burst = null;
      if (moved.length) {
        ctx.fillStyle = accent;
        ctx.beginPath();
        for (let i = 0; i < moved.length; i += 2) ctx.rect(moved[i], moved[i + 1], size, size);
        ctx.fill();
      }
      if (!reduced) raf = requestAnimationFrame(frame);
    };

    const kick = () => {
      if (!raf && visible) raf = requestAnimationFrame(frame);
    };

    const local = (cx: number, cy: number) => {
      const r = canvas.getBoundingClientRect();
      return { x: cx - r.left, y: cy - r.top };
    };
    const onPointerMove = (e: PointerEvent) => {
      if (e.pointerType === "touch") return; // handled by touch listeners
      const p = local(e.clientX, e.clientY);
      pointer.x = p.x;
      pointer.y = p.y;
      pointer.lastReal = performance.now();
      if (reduced) kick();
    };
    const onLeave = () => {
      pointer.x = pointer.y = -9999;
    };
    const onTouch = (e: TouchEvent) => {
      const t = e.touches[0];
      if (!t) return;
      const p = local(t.clientX, t.clientY);
      pointer.x = p.x;
      pointer.y = p.y;
      pointer.lastReal = performance.now();
    };
    const onClick = (e: MouseEvent) => {
      if (reduced) return;
      burst = local(e.clientX, e.clientY);
      pointer.lastReal = performance.now();
    };

    wrap.addEventListener("pointermove", onPointerMove);
    wrap.addEventListener("pointerleave", onLeave);
    wrap.addEventListener("touchstart", onTouch, { passive: true });
    wrap.addEventListener("touchmove", onTouch, { passive: true });
    wrap.addEventListener("touchend", onLeave, { passive: true });
    wrap.addEventListener("click", onClick);

    const io = new IntersectionObserver(([e]) => {
      visible = e.isIntersecting;
      if (visible) kick();
    });
    io.observe(wrap);

    let lastW = 0;
    const ro = new ResizeObserver(() => {
      const nw = Math.round(wrap.getBoundingClientRect().width);
      if (!built || nw === lastW) return;
      lastW = nw;
      build(false);
      kick();
    });

    const mo = new MutationObserver(() => {
      readColors();
      kick();
    });
    mo.observe(document.documentElement, { attributes: true, attributeFilter: ["class"] });

    let cancelled = false;
    const start = async () => {
      try {
        await document.fonts.load('700 100px "Space Grotesk"');
      } catch {
        /* fall back to system font */
      }
      if (cancelled) return;
      readColors();
      build(true);
      lastW = w;
      ro.observe(wrap);
      kick();
    };
    start();

    return () => {
      cancelled = true;
      cancelAnimationFrame(raf);
      io.disconnect();
      ro.disconnect();
      mo.disconnect();
      wrap.removeEventListener("pointermove", onPointerMove);
      wrap.removeEventListener("pointerleave", onLeave);
      wrap.removeEventListener("touchstart", onTouch);
      wrap.removeEventListener("touchmove", onTouch);
      wrap.removeEventListener("touchend", onLeave);
      wrap.removeEventListener("click", onClick);
    };
  }, [text]);

  return (
    <div ref={wrapRef} className={className} style={{ cursor: "crosshair" }}>
      <canvas ref={canvasRef} aria-hidden className="block" />
    </div>
  );
}
