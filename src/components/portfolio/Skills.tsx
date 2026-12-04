import { useEffect, useRef, useState } from "react";
import type * as MatterNS from "matter-js";
import { RotateCcw, Wind } from "lucide-react";

const groups = [
  {
    title: "AI / Automation",
    hue: 150,
    items: ["LLM APIs", "n8n", "Prompt Engineering", "LLM Scoring Pipelines"],
  },
  { title: "Frameworks", hue: 55, items: ["React", "Node.js", "Express", "Rapid App Development"] },
  { title: "Databases", hue: 250, items: ["MongoDB", "SQL", "Supabase"] },
  { title: "Languages", hue: 320, items: ["Python", "JavaScript", "TypeScript"] },
  {
    title: "Cloud / Tools",
    hue: 90,
    items: ["AWS", "Azure Blob Storage", "Git", "GitHub", "Postman", "Vercel", "Linux"],
  },
];

const chips = groups.flatMap((g) =>
  g.items.map((label) => ({ label, hue: g.hue, group: g.title })),
);

const chipStyle = (hue: number) => ({
  background: `color-mix(in oklch, var(--background) 72%, oklch(0.72 0.14 ${hue}) 28%)`,
  border: `1px solid oklch(0.72 0.14 ${hue} / 0.55)`,
  color: "var(--foreground)",
});

/**
 * Effect #3 — Gravity.
 * When the section scrolls into view the whole toolkit falls in and piles up.
 * Grab any chip and throw it; "Shake" kicks everything into the air.
 */
export function Skills() {
  const boxRef = useRef<HTMLDivElement | null>(null);
  const chipRefs = useRef<(HTMLSpanElement | null)[]>([]);
  const api = useRef<{ shake: () => void; reset: () => void } | null>(null);
  const [physics, setPhysics] = useState(true);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      setPhysics(false);
      return;
    }
    const box = boxRef.current;
    if (!box) return;

    let Matter: typeof MatterNS;
    let engine: MatterNS.Engine | null = null;
    let bodies: MatterNS.Body[] = [];
    let walls: MatterNS.Body[] = [];
    let raf = 0;
    let visible = false;
    let started = false;
    let last = 0;
    let W = 0;
    let H = 0;
    const cleanups: (() => void)[] = [];

    const place = (i: number, b: MatterNS.Body, el: HTMLElement) => {
      const w = el.offsetWidth;
      const h = el.offsetHeight;
      el.style.transform = `translate3d(${b.position.x - w / 2}px, ${b.position.y - h / 2}px, 0) rotate(${b.angle}rad)`;
      void i;
    };

    const makeWalls = () => {
      const { Bodies } = Matter;
      const t = 200;
      return [
        Bodies.rectangle(W / 2, H + t / 2, W * 3, t, { isStatic: true }),
        Bodies.rectangle(-t / 2, H / 2 - H, t, H * 4, { isStatic: true }),
        Bodies.rectangle(W + t / 2, H / 2 - H, t, H * 4, { isStatic: true }),
      ];
    };

    const drop = () => {
      const { Body } = Matter;
      bodies.forEach((b, i) => {
        Body.setPosition(b, {
          x: 60 + Math.random() * (W - 120),
          y: -60 - i * 38 - Math.random() * 80,
        });
        Body.setAngle(b, (Math.random() - 0.5) * 1.2);
        Body.setVelocity(b, { x: (Math.random() - 0.5) * 4, y: 0 });
        Body.setAngularVelocity(b, 0);
      });
    };

    const build = () => {
      const { Engine, Bodies, Composite } = Matter;
      W = box.clientWidth;
      H = box.clientHeight;
      engine = Engine.create({ gravity: { x: 0, y: 1, scale: 0.0012 } });
      walls = makeWalls();
      bodies = chips.map((_, i) => {
        const el = chipRefs.current[i]!;
        const w = el.offsetWidth;
        const h = el.offsetHeight;
        return Bodies.rectangle(W / 2, -100, w, h, {
          chamfer: { radius: h / 2 - 1 },
          restitution: 0.45,
          friction: 0.4,
          frictionAir: 0.012,
          density: 0.0018,
        });
      });
      Composite.add(engine.world, [...walls, ...bodies]);
      drop();
    };

    const loop = (t: number) => {
      raf = 0;
      if (!engine || !visible) return;
      const dt = Math.min(1000 / 30, last ? t - last : 16.7);
      last = t;
      Matter.Engine.update(engine, dt);
      bodies.forEach((b, i) => {
        const el = chipRefs.current[i];
        if (el) place(i, b, el);
      });
      raf = requestAnimationFrame(loop);
    };
    const kick = () => {
      if (!raf && visible && engine) {
        last = 0;
        raf = requestAnimationFrame(loop);
      }
    };

    // Drag-and-throw with our own pointer handling so page scrolling still
    // works everywhere except directly on a chip.
    const bindDrag = () => {
      const { Constraint, Composite, Vector } = Matter;
      chips.forEach((_, i) => {
        const el = chipRefs.current[i];
        if (!el) return;
        let c: MatterNS.Constraint | null = null;
        const toLocal = (e: PointerEvent) => {
          const r = box.getBoundingClientRect();
          return { x: e.clientX - r.left, y: e.clientY - r.top };
        };
        const down = (e: PointerEvent) => {
          if (!engine) return;
          e.preventDefault();
          el.setPointerCapture(e.pointerId);
          const p = toLocal(e);
          const b = bodies[i];
          const off = Vector.rotate(Vector.sub(p, b.position), -b.angle);
          c = Constraint.create({
            pointA: p,
            bodyB: b,
            pointB: off,
            stiffness: 0.12,
            damping: 0.08,
            length: 0,
          });
          Composite.add(engine.world, c);
          el.style.cursor = "grabbing";
        };
        const move = (e: PointerEvent) => {
          if (!c) return;
          const p = toLocal(e);
          c.pointA = { x: Math.max(0, Math.min(W, p.x)), y: Math.min(H, p.y) };
        };
        const up = () => {
          if (c && engine) Composite.remove(engine.world, c);
          c = null;
          el.style.cursor = "grab";
        };
        el.addEventListener("pointerdown", down);
        el.addEventListener("pointermove", move);
        el.addEventListener("pointerup", up);
        el.addEventListener("pointercancel", up);
        cleanups.push(() => {
          el.removeEventListener("pointerdown", down);
          el.removeEventListener("pointermove", move);
          el.removeEventListener("pointerup", up);
          el.removeEventListener("pointercancel", up);
        });
      });
    };

    api.current = {
      shake: () => {
        if (!engine) return;
        bodies.forEach((b) =>
          Matter.Body.setVelocity(b, {
            x: (Math.random() - 0.5) * 18,
            y: -10 - Math.random() * 14,
          }),
        );
        kick();
      },
      reset: () => {
        if (!engine) return;
        drop();
        kick();
      },
    };

    const io = new IntersectionObserver(
      async ([e]) => {
        visible = e.isIntersecting;
        if (visible && !started) {
          started = true;
          Matter = (await import("matter-js")).default as unknown as typeof MatterNS;
          build();
          bindDrag();
        }
        kick();
      },
      { threshold: 0.25 },
    );
    io.observe(box);

    let lastW = box.clientWidth;
    const ro = new ResizeObserver(() => {
      if (!engine || Math.abs(box.clientWidth - lastW) < 2) return;
      lastW = box.clientWidth;
      W = box.clientWidth;
      H = box.clientHeight;
      Matter.Composite.remove(engine.world, walls);
      walls = makeWalls();
      Matter.Composite.add(engine.world, walls);
      drop();
      kick();
    });
    ro.observe(box);

    return () => {
      io.disconnect();
      ro.disconnect();
      cancelAnimationFrame(raf);
      cleanups.forEach((f) => f());
      if (engine) Matter.Engine.clear(engine);
    };
  }, []);

  return (
    <section id="skills" className="relative px-6 py-28">
      <div className="max-w-6xl mx-auto">
        <div className="mb-8 flex flex-wrap items-end justify-between gap-6">
          <div>
            <p className="eyebrow mb-4">Skills · grab one</p>
            <h2 className="text-4xl sm:text-6xl font-bold tracking-tight leading-[0.98]">
              The toolkit.{" "}
              <span className="font-serif italic font-normal text-primary">Throw it around.</span>
            </h2>
          </div>
          {physics && (
            <div className="flex gap-2">
              <button
                type="button"
                onClick={() => api.current?.shake()}
                className="glass-pill spring-btn inline-flex items-center gap-2 px-4 py-2 text-xs font-medium"
              >
                <Wind className="h-3.5 w-3.5" /> Shake
              </button>
              <button
                type="button"
                onClick={() => api.current?.reset()}
                className="glass-pill spring-btn inline-flex items-center gap-2 px-4 py-2 text-xs font-medium"
              >
                <RotateCcw className="h-3.5 w-3.5" /> Drop again
              </button>
            </div>
          )}
        </div>

        <div className="mb-4 flex flex-wrap gap-x-5 gap-y-2">
          {groups.map((g) => (
            <span
              key={g.title}
              className="inline-flex items-center gap-2 text-xs text-muted-foreground"
            >
              <span
                className="h-2.5 w-2.5 rounded-full"
                style={{ background: `oklch(0.72 0.14 ${g.hue})` }}
              />
              {g.title}
            </span>
          ))}
        </div>

        {physics ? (
          <div ref={boxRef} className="glass-panel relative h-[480px] sm:h-[420px] overflow-hidden">
            <ul className="sr-only">
              {chips.map((c) => (
                <li key={c.label}>
                  {c.group}: {c.label}
                </li>
              ))}
            </ul>
            {chips.map((c, i) => (
              <span
                key={c.label}
                ref={(el) => {
                  chipRefs.current[i] = el;
                }}
                aria-hidden
                className="absolute left-0 top-0 whitespace-nowrap rounded-full px-4 py-2 sm:px-5 sm:py-2.5 text-sm sm:text-base font-medium select-none touch-none cursor-grab will-change-transform"
                style={{ ...chipStyle(c.hue), transform: "translate3d(-999px,-999px,0)" }}
              >
                {c.label}
              </span>
            ))}
            <span className="pointer-events-none absolute bottom-3 right-4 eyebrow">
              {chips.length} tools · 1 gravity
            </span>
          </div>
        ) : (
          <div className="glass-panel p-6 flex flex-wrap gap-2">
            {chips.map((c) => (
              <span
                key={c.label}
                className="rounded-full px-4 py-2 text-sm font-medium"
                style={chipStyle(c.hue)}
              >
                {c.label}
              </span>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
