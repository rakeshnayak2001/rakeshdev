import { useEffect, useRef } from "react";

/**
 * Effect #5 — Jelly scroll.
 * Every registered element is a little spring that chases the page's scroll
 * velocity. Fast scrolling stretches and skews the cards; when you stop they
 * wobble back into shape. Later items lag behind for a wave-like feel.
 */
export function useJelly(count: number) {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const items = useRef<(HTMLElement | null)[]>([]);

  useEffect(() => {
    const host = containerRef.current;
    if (!host) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const x = new Float32Array(count);
    const vel = new Float32Array(count);
    let lastY = window.scrollY;
    let speed = 0;
    let raf = 0;
    let visible = false;

    const tick = () => {
      raf = 0;
      const y = window.scrollY;
      const raw = y - lastY;
      lastY = y;
      speed += (raw - speed) * 0.35;
      const target = Math.max(-70, Math.min(70, speed));
      let busy = Math.abs(speed) > 0.05;
      for (let i = 0; i < count; i++) {
        const el = items.current[i];
        if (!el) continue;
        const k = Math.max(0.05, 0.13 - i * 0.02);
        const acc = (target - x[i]) * k - vel[i] * 0.16;
        vel[i] += acc;
        x[i] += vel[i];
        if (Math.abs(x[i]) > 0.02 || Math.abs(vel[i]) > 0.02) busy = true;
        const skew = x[i] * 0.07;
        const stretch = 1 + Math.min(0.08, Math.abs(x[i]) * 0.0016);
        el.style.transformOrigin = x[i] > 0 ? "50% 0%" : "50% 100%";
        el.style.transform = `skewY(${skew.toFixed(3)}deg) scaleY(${stretch.toFixed(4)})`;
      }
      if (visible && busy) raf = requestAnimationFrame(tick);
    };
    const kick = () => {
      if (visible && !raf) raf = requestAnimationFrame(tick);
    };
    const io = new IntersectionObserver(([e]) => {
      visible = e.isIntersecting;
      lastY = window.scrollY;
      kick();
    });
    io.observe(host);
    window.addEventListener("scroll", kick, { passive: true });
    return () => {
      io.disconnect();
      cancelAnimationFrame(raf);
      window.removeEventListener("scroll", kick);
    };
  }, [count]);

  const register = (i: number) => (el: HTMLElement | null) => {
    items.current[i] = el;
  };
  return { containerRef, register };
}
