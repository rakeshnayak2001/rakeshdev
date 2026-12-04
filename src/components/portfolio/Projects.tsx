import { useEffect, useRef, useState } from "react";
import { GlassCard } from "./GlassCard";
import { useReveal } from "@/hooks/use-reveal";
import { ExternalLink, Github, Hand, MousePointer2 } from "lucide-react";
import { cn } from "@/lib/utils";

const projects = [
  {
    name: "Complete Bazaar",
    tagline: "MERN e-commerce platform",
    body: "Responsive UI, encrypted passwords, cookie-based authentication, and a full product/cart pipeline.",
    tags: ["React", "Node", "Express", "MongoDB"],
    demo: "https://completebazar.vercel.app",
    github: "https://github.com/rakeshnayak2001/complete-bazaar",
    tint: "oklch(0.72 0.15 55)",
    fig: "FIG. A-01 — CATALOG / CART",
  },
  {
    name: "Personal Fitness App",
    tagline: "MERN fitness platform",
    body: "Personalized workout plans, exercise library, gym locator, and REST APIs powering the whole stack.",
    tags: ["React", "Node", "Express", "MongoDB"],
    demo: "https://gym-web-sepia.vercel.app",
    github: "https://github.com/rakeshnayak2001/personal-fitness-app",
    tint: "oklch(0.68 0.14 40)",
    fig: "FIG. B-02 — DASHBOARD / TRACKER",
  },
];

function BrowserFrame({ name, tint }: { name: string; tint: string }) {
  const isEcom = name === "Complete Bazaar";

  return (
    <div className="bp-solid relative h-full w-full overflow-hidden rounded-xl border border-white/10 bg-black/40">
      {/* Browser Chrome Header */}
      <div className="flex items-center gap-1.5 px-3 py-2 border-b border-white/10 bg-black/75">
        <span className="bp-fill h-2.5 w-2.5 rounded-full bg-[#ff5f56]" />
        <span className="bp-fill h-2.5 w-2.5 rounded-full bg-[#ffbd2e]" />
        <span className="bp-fill h-2.5 w-2.5 rounded-full bg-[#27c93f]" />
        <span className="ml-3 h-4 w-48 rounded-full bg-white/5 border border-white/5 flex items-center px-2 text-[8px] text-muted-foreground truncate select-none">
          {isEcom ? "https://completebazar.vercel.app" : "https://gym-web-sepia.vercel.app"}
        </span>
      </div>

      {/* Mock Viewport */}
      <div
        className="absolute inset-0 top-8 p-3 text-white"
        style={{
          background: `radial-gradient(400px circle at 20% 30%, ${tint}15, transparent 80%), radial-gradient(350px circle at 80% 80%, oklch(0.75 0.11 150 / 0.05), transparent 80%), oklch(0.16 0.006 60)`,
        }}
      >
        {isEcom ? (
          /* E-commerce product catalog preview */
          <div className="h-full flex flex-col justify-between text-[9px] leading-tight select-none">
            <div className="flex justify-between items-center pb-1.5 border-b border-white/5">
              <span className="font-bold text-[10px] text-primary">Bazaar</span>
              <div className="h-3.5 w-24 rounded bg-white/5 border border-white/10 flex items-center px-1.5 text-[7px] text-white/40">
                Search products...
              </div>
              <div className="h-3.5 w-11 rounded bg-primary/20 text-primary border border-primary/25 flex items-center justify-center text-[7px] font-semibold">
                Cart (3)
              </div>
            </div>

            <div className="grid grid-cols-3 gap-2 my-1">
              {[
                { name: "Smart Watch", price: "$199", icon: "⌚" },
                { name: "Fit Earbuds", price: "$99", icon: "🎧" },
                { name: "Tech Pack", price: "$149", icon: "🎒" },
              ].map((prod) => (
                <div
                  key={prod.name}
                  className="flex flex-col justify-between p-1.5 rounded bg-white/[0.03] border border-white/10"
                >
                  <div className="text-center text-sm py-1 bg-white/5 rounded mb-1 border border-white/10">
                    <span className="bp-emoji">{prod.icon}</span>
                  </div>
                  <div className="font-medium text-[8px] truncate text-white/90">{prod.name}</div>
                  <div className="flex justify-between items-center mt-1">
                    <span className="font-semibold text-primary">{prod.price}</span>
                    <span className="px-1 py-0.5 rounded bg-white/10 border border-white/10 text-[6px] scale-90">
                      Add
                    </span>
                  </div>
                </div>
              ))}
            </div>

            <div className="p-1 rounded bg-primary/10 border border-primary/15 text-[7px] text-white/70 flex justify-between items-center">
              <span>Summer Sale: 20% off code BAZAAR20!</span>
              <span className="font-bold text-primary">Shop</span>
            </div>
          </div>
        ) : (
          /* Fitness Dashboard Tracker preview */
          <div className="h-full flex flex-col justify-between text-[9px] leading-tight select-none">
            <div className="flex justify-between items-center pb-1.5 border-b border-white/5">
              <span className="font-bold text-[10px] text-primary">FitTracker</span>
              <span className="text-white/60">Today's Progress</span>
            </div>

            <div className="grid grid-cols-3 gap-2 my-1">
              {[
                { label: "Calories", val: "480 kcal", color: "#10b981", percent: 75, icon: "🔥" },
                { label: "Duration", val: "75 mins", color: "#3b82f6", percent: 90, icon: "⏱️" },
                { label: "Water", val: "1.8L", color: "#06b6d4", percent: 60, icon: "💧" },
              ].map((item) => (
                <div
                  key={item.label}
                  className="p-1.5 rounded bg-white/[0.03] border border-white/10 flex flex-col justify-between gap-1"
                >
                  <div className="flex justify-between items-center">
                    <span className="text-[7px] text-white/60 truncate">{item.label}</span>
                    <span className="bp-emoji">{item.icon}</span>
                  </div>
                  <div className="font-semibold text-[9px] text-white/90">{item.val}</div>
                  <div className="h-1 w-full rounded bg-white/10 overflow-hidden">
                    <div
                      className="bp-fill h-full rounded"
                      style={{
                        width: `${item.percent}%`,
                        backgroundColor: item.color,
                      }}
                    />
                  </div>
                </div>
              ))}
            </div>

            <div className="flex flex-col gap-1 p-1 rounded bg-white/[0.03] border border-white/10 text-[7px]">
              <div className="flex justify-between text-white/60 border-b border-white/5 pb-0.5">
                <span>Recent Workouts</span>
                <span>Active burn</span>
              </div>
              <div className="flex justify-between items-center text-white/90">
                <span>
                  <span className="bp-emoji">🚴</span> Cardio Interval
                </span>
                <span className="font-semibold text-primary">+320 kcal</span>
              </div>
              <div className="flex justify-between items-center text-white/90">
                <span>
                  <span className="bp-emoji">🧘</span> Power Hatha
                </span>
                <span className="font-semibold text-primary">+160 kcal</span>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

/**
 * Effect #2 — Blueprint reveal.
 * Each project is drawn as a technical blueprint. Your cursor is a lens that
 * shows the finished build underneath. On touch screens the lens drifts on its
 * own and a tap reveals the whole thing.
 */
function BlueprintReveal({ name, tint, fig }: { name: string; tint: string; fig: string }) {
  const hostRef = useRef<HTMLDivElement | null>(null);
  const [full, setFull] = useState(false);
  const interacting = useRef(false);

  useEffect(() => {
    const el = hostRef.current;
    if (!el) return;
    const canHover = window.matchMedia("(hover: hover) and (pointer: fine)").matches;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (canHover || reduced) return;
    // Touch: drift the lens around so people see there's something underneath.
    let raf = 0;
    let visible = false;
    const io = new IntersectionObserver(([e]) => {
      visible = e.isIntersecting;
      if (visible && !raf) raf = requestAnimationFrame(tick);
    });
    const tick = (t: number) => {
      raf = 0;
      if (!visible) return;
      const s = t / 1000;
      el.style.setProperty("--mx", `${50 + 34 * Math.sin(s * 0.7)}%`);
      el.style.setProperty("--my", `${50 + 28 * Math.sin(s * 1.1 + 1)}%`);
      el.style.setProperty("--r", "64px");
      raf = requestAnimationFrame(tick);
    };
    io.observe(el);
    return () => {
      io.disconnect();
      cancelAnimationFrame(raf);
    };
  }, []);

  const onMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (e.pointerType === "touch") return;
    const el = hostRef.current;
    if (!el) return;
    const r = el.getBoundingClientRect();
    el.style.setProperty("--mx", `${e.clientX - r.left}px`);
    el.style.setProperty("--my", `${e.clientY - r.top}px`);
    if (!interacting.current) {
      interacting.current = true;
      el.style.setProperty("--r", "110px");
    }
  };
  const onLeave = () => {
    interacting.current = false;
    hostRef.current?.style.setProperty("--r", "0px");
  };

  return (
    <div
      ref={hostRef}
      onPointerMove={onMove}
      onPointerLeave={onLeave}
      onClick={() => setFull((v) => !v)}
      className={cn(
        "lens-host relative aspect-[16/10] w-full overflow-hidden rounded-xl cursor-none select-none",
        full && "lens-full",
      )}
      role="button"
      aria-pressed={full}
      aria-label={`${name}: toggle between blueprint and finished build`}
      tabIndex={0}
      onKeyDown={(e) => {
        if (e.key === "Enter" || e.key === " ") {
          e.preventDefault();
          setFull((v) => !v);
        }
      }}
    >
      {/* Blueprint layer */}
      <div className="absolute inset-0 blueprint-paper">
        <div className="blueprint-ink absolute inset-3 sm:inset-5 opacity-90">
          <BrowserFrame name={name} tint={tint} />
        </div>
        <svg className="absolute inset-0 h-full w-full pointer-events-none" aria-hidden>
          <g
            stroke="white"
            strokeOpacity="0.7"
            fill="white"
            fillOpacity="0.85"
            fontFamily="JetBrains Mono, monospace"
            fontSize="8"
          >
            <line x1="2%" y1="7" x2="44%" y2="7" />
            <line x1="56%" y1="7" x2="98%" y2="7" />
            <line x1="2%" y1="3" x2="2%" y2="11" />
            <line x1="98%" y1="3" x2="98%" y2="11" />
            <text x="50%" y="10" textAnchor="middle" stroke="none">
              1440
            </text>
          </g>
        </svg>
        <span className="absolute bottom-1.5 right-3 font-mono text-[8px] tracking-wider text-white/80">
          {fig}
        </span>
      </div>

      {/* Finished build, shown through the lens */}
      <div className="reveal-lens absolute inset-0 bg-background">
        <BrowserFrame name={name} tint={tint} />
      </div>

      {/* Lens ring */}
      <div
        aria-hidden
        className="pointer-events-none absolute rounded-full border border-white/70"
        style={{
          left: "var(--mx)",
          top: "var(--my)",
          width: "calc(var(--r) * 2)",
          height: "calc(var(--r) * 2)",
          transform: "translate(-50%, -50%)",
          boxShadow: "0 0 0 1px oklch(0 0 0 / 0.25), 0 0 30px -4px var(--glow)",
        }}
      />
    </div>
  );
}

export function Projects() {
  const ref = useReveal<HTMLDivElement>();
  return (
    <section id="work" className="relative px-6 py-28">
      <div className="max-w-6xl mx-auto">
        <div className="mb-10 flex flex-wrap items-end justify-between gap-6">
          <div>
            <p className="eyebrow mb-4">Other work</p>
            <h2 className="text-4xl sm:text-6xl font-bold tracking-tight leading-[0.98]">
              I draw it.{" "}
              <span className="font-serif italic font-normal text-primary">You use it.</span>
            </h2>
          </div>
          <p className="text-sm text-muted-foreground inline-flex items-center gap-2">
            <MousePointer2 className="h-4 w-4 hidden sm:block" />
            <Hand className="h-4 w-4 sm:hidden" />
            <span className="hidden sm:inline">
              Hover a blueprint to see the build. Click to reveal all.
            </span>
            <span className="sm:hidden">Tap a blueprint to reveal the build.</span>
          </p>
        </div>
        <div ref={ref} className="reveal-stagger grid gap-6 md:grid-cols-2">
          {projects.map((p) => (
            <GlassCard key={p.name} className="p-4 sm:p-5" glow={false}>
              <BlueprintReveal name={p.name} tint={p.tint} fig={p.fig} />
              <div className="px-1 sm:px-2 pb-1">
                <div className="mt-5 flex items-start justify-between gap-4">
                  <div>
                    <h3 className="text-xl font-semibold tracking-tight">{p.name}</h3>
                    <p className="text-sm text-primary/90 mt-0.5">{p.tagline}</p>
                  </div>
                </div>
                <p className="mt-3 text-sm text-muted-foreground leading-relaxed">{p.body}</p>
                <div className="mt-4 flex flex-wrap gap-1.5">
                  {p.tags.map((t) => (
                    <span key={t} className="glass-pill px-2.5 py-1 text-[11px] text-foreground/80">
                      {t}
                    </span>
                  ))}
                </div>
                <div className="mt-5 flex gap-2">
                  <a
                    href={p.demo}
                    target="_blank"
                    rel="noreferrer"
                    className="glass-pill spring-btn inline-flex items-center gap-1.5 px-4 py-2 text-xs font-medium"
                  >
                    <ExternalLink className="h-3.5 w-3.5" /> Live Demo
                  </a>
                  <a
                    href={p.github}
                    target="_blank"
                    rel="noreferrer"
                    className="glass-pill spring-btn inline-flex items-center gap-1.5 px-4 py-2 text-xs font-medium"
                  >
                    <Github className="h-3.5 w-3.5" /> GitHub
                  </a>
                </div>
              </div>
            </GlassCard>
          ))}
        </div>
      </div>
    </section>
  );
}
