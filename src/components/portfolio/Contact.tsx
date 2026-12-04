import { useEffect, useRef, useState } from "react";
import { GlassCard } from "./GlassCard";
import { useReveal } from "@/hooks/use-reveal";
import { useScrollProgress } from "@/hooks/use-scroll-progress";
import { Mail, Linkedin, Github, Send } from "lucide-react";

const GITHUB = "https://github.com/rakeshnayak2001";
const LINKEDIN = "https://www.linkedin.com/in/rakesh-nayak-8006651b2";
const EMAIL = "rakeshnayak2001@gmail.com";
const WORD = "HELLO";
const FONT = '700 {fs}px "Space Grotesk", system-ui, sans-serif';

const clamp01 = (n: number) => Math.min(1, Math.max(0, n));
const easeIn = (t: number) => t * t * t;

/**
 * Effect #10 — Zoom into the type.
 * A giant word is cut out of the page so you can see a living scene through
 * its letters. Scrolling dives straight into one letter until the scene fills
 * the screen, and the contact call-to-action is waiting inside.
 */
function HelloZoom() {
  const svgRef = useRef<SVGSVGElement | null>(null);
  const sceneRef = useRef<HTMLDivElement | null>(null);
  const [dims, setDims] = useState({ w: 1200, h: 800, fs: 300 });

  const ref = useScrollProgress<HTMLDivElement>((p) => {
    const svg = svgRef.current;
    const scene = sceneRef.current;
    if (!svg || !scene) return;
    const t = easeIn(clamp01((p - 0.08) / 0.55));
    const scale = Math.pow(90, t);
    svg.style.transform = `scale(${scale.toFixed(3)})`;
    svg.style.visibility = t >= 0.999 ? "hidden" : "visible";
    const host = ref.current ?? scene;
    host.style.setProperty("--reveal", clamp01((p - 0.5) / 0.25).toFixed(3));
    host.style.setProperty("--hint", (1 - clamp01(p / 0.12)).toFixed(3));
  });

  useEffect(() => {
    const svg = svgRef.current;
    if (!svg) return;
    const measure = async () => {
      try {
        await document.fonts.load(FONT.replace("{fs}", "100"));
      } catch {
        /* system font fallback */
      }
      const w = Math.round(svg.clientWidth || window.innerWidth);
      const h = Math.round(svg.clientHeight || window.innerHeight);
      const fs = Math.min(w * 0.27, h * 0.42);
      setDims({ w, h, fs });

      // Find a point inside a solid stroke near the middle of the word so the
      // zoom dives into ink (the scene), not into a letter's empty counter.
      const c = document.createElement("canvas");
      c.width = w;
      c.height = h;
      const ctx = c.getContext("2d", { willReadFrequently: true });
      if (!ctx) return;
      ctx.font = FONT.replace("{fs}", String(fs));
      ctx.textAlign = "center";
      ctx.textBaseline = "middle";
      ctx.fillText(WORD, w / 2, h / 2);
      const data = ctx.getImageData(0, 0, w, h).data;
      const filled = (x: number, y: number) =>
        data[(Math.round(y) * w + Math.round(x)) * 4 + 3] > 200;
      const cy = h / 2;
      const dy = fs * 0.16;
      let best = { x: w / 2, y: cy, d: Infinity };
      let runStart = -1;
      for (let x = 0; x <= w; x++) {
        const on = x < w && filled(x, cy) && filled(x, cy - dy) && filled(x, cy + dy);
        if (on && runStart < 0) runStart = x;
        if (!on && runStart >= 0) {
          const mid = (runStart + x - 1) / 2;
          const d = Math.abs(mid - w / 2);
          if (x - runStart > 3 && d < best.d) best = { x: mid, y: cy, d };
          runStart = -1;
        }
      }
      svg.style.transformOrigin = `${best.x}px ${best.y}px`;
    };
    measure();
    let lastW = window.innerWidth;
    const onResize = () => {
      if (Math.abs(window.innerWidth - lastW) < 2) return;
      lastW = window.innerWidth;
      measure();
    };
    window.addEventListener("resize", onResize);
    return () => window.removeEventListener("resize", onResize);
  }, []);

  return (
    <div
      ref={ref}
      className="relative h-[300vh]"
      style={{ ["--reveal" as string]: 0, ["--hint" as string]: 1 }}
    >
      <div className="sticky top-0 h-[100svh] overflow-hidden">
        {/* The scene behind the letters */}
        <div
          ref={sceneRef}
          className="absolute inset-0 overflow-hidden"
          style={{ background: "color-mix(in oklch, var(--background) 55%, var(--primary) 45%)" }}
        >
          <div className="absolute inset-[-20%] blur-[70px] opacity-90" aria-hidden>
            <div
              className="absolute left-[10%] top-[15%] h-[55%] w-[55%] rounded-full"
              style={{
                background: "oklch(0.78 0.15 150)",
                animation: "aurora 18s ease-in-out infinite",
              }}
            />
            <div
              className="absolute right-[5%] top-[30%] h-[50%] w-[50%] rounded-full"
              style={{
                background: "oklch(0.72 0.16 55)",
                animation: "aurora 22s ease-in-out -6s infinite reverse",
              }}
            />
            <div
              className="absolute left-[30%] bottom-[0%] h-[45%] w-[45%] rounded-full"
              style={{
                background: "oklch(0.6 0.16 260)",
                animation: "aurora 26s ease-in-out -12s infinite",
              }}
            />
          </div>
          <div
            aria-hidden
            className="absolute inset-0 opacity-25"
            style={{
              backgroundImage: "radial-gradient(circle, oklch(1 0 0 / 0.5) 1px, transparent 1.2px)",
              backgroundSize: "26px 26px",
            }}
          />

          <div
            aria-hidden
            className="absolute inset-x-0 bottom-0 h-1/3"
            style={{
              background:
                "linear-gradient(to bottom, transparent, color-mix(in oklch, var(--background) 55%, var(--primary) 45%))",
            }}
          />
          <div
            className="relative h-full flex flex-col items-center justify-center text-center px-6 text-white"
            style={{
              opacity: "var(--reveal)",
              transform: "scale(calc(0.92 + var(--reveal) * 0.08))",
            }}
          >
            <p className="font-mono text-[0.7rem] tracking-[0.2em] uppercase text-white/80">
              Contact
            </p>
            <h2 className="mt-4 text-5xl sm:text-7xl md:text-8xl font-bold tracking-tight leading-[0.95] drop-shadow-[0_4px_30px_oklch(0_0_0/0.25)]">
              Let's build
              <br />
              <span className="font-serif italic font-normal">something.</span>
            </h2>
            <p className="mt-5 max-w-lg text-white/85">
              An AI product idea, an automation nightmare, or a role you think I'd fit? Come on in.
            </p>
            <div className="mt-8 flex flex-wrap justify-center gap-2">
              {[
                { href: `mailto:${EMAIL}`, icon: Mail, label: "Email" },
                { href: LINKEDIN, icon: Linkedin, label: "LinkedIn" },
                { href: GITHUB, icon: Github, label: "GitHub" },
              ].map(({ href, icon: Icon, label }) => (
                <a
                  key={label}
                  href={href}
                  target="_blank"
                  rel="noreferrer"
                  className="spring-btn inline-flex items-center gap-2 rounded-full px-5 py-2.5 text-sm font-medium bg-white text-black"
                >
                  <Icon className="h-4 w-4" /> {label}
                </a>
              ))}
            </div>
          </div>
        </div>

        {/* The page, with the word cut out of it */}
        <svg
          ref={svgRef}
          className="absolute inset-0 h-full w-full will-change-transform pointer-events-none"
          viewBox={`0 0 ${dims.w} ${dims.h}`}
          preserveAspectRatio="xMidYMid slice"
          aria-hidden
        >
          <defs>
            <mask
              id="hello-mask"
              maskUnits="userSpaceOnUse"
              x="0"
              y="0"
              width={dims.w}
              height={dims.h}
            >
              <rect x="0" y="0" width={dims.w} height={dims.h} fill="white" />
              <text
                x={dims.w / 2}
                y={dims.h / 2}
                textAnchor="middle"
                dominantBaseline="central"
                fontFamily='"Space Grotesk", system-ui, sans-serif'
                fontWeight={700}
                fontSize={dims.fs}
                fill="black"
              >
                {WORD}
              </text>
            </mask>
          </defs>
          <rect
            x="-2"
            y="-2"
            width={dims.w + 4}
            height={dims.h + 4}
            mask="url(#hello-mask)"
            style={{ fill: "var(--background)" }}
          />
        </svg>

        <p
          className="absolute bottom-[14%] left-0 right-0 text-center eyebrow pointer-events-none"
          style={{ opacity: "var(--hint)" }}
        >
          ↓ keep scrolling, step inside
        </p>
      </div>
    </div>
  );
}

export function Contact() {
  const ref = useReveal<HTMLDivElement>();
  const [sent, setSent] = useState(false);
  return (
    <section id="contact" className="relative">
      <HelloZoom />
      <div
        className="relative px-6 pb-28 pt-16 -mt-[1px]"
        style={{
          background:
            "linear-gradient(to bottom, color-mix(in oklch, var(--background) 55%, var(--primary) 45%), var(--background) 35%)",
        }}
      >
        <div ref={ref} className="reveal max-w-3xl mx-auto">
          <GlassCard tilt={false} glow={false} className="p-6 sm:p-8 text-left">
            <p className="eyebrow mb-5">Or drop a message</p>
            <form
              onSubmit={(e) => {
                e.preventDefault();
                setSent(true);
              }}
              className="grid gap-4"
            >
              <div className="grid gap-4 sm:grid-cols-2">
                <label className="block">
                  <span className="text-xs uppercase tracking-[0.15em] text-muted-foreground">
                    Name
                  </span>
                  <input
                    required
                    className="mt-1.5 w-full rounded-xl bg-foreground/[0.04] border border-border px-4 py-3 text-sm outline-none focus:border-primary/60 focus:bg-foreground/[0.06] transition-all"
                    placeholder="Your name"
                  />
                </label>
                <label className="block">
                  <span className="text-xs uppercase tracking-[0.15em] text-muted-foreground">
                    Email
                  </span>
                  <input
                    required
                    type="email"
                    className="mt-1.5 w-full rounded-xl bg-foreground/[0.04] border border-border px-4 py-3 text-sm outline-none focus:border-primary/60 focus:bg-foreground/[0.06] transition-all"
                    placeholder="you@company.com"
                  />
                </label>
              </div>
              <label className="block">
                <span className="text-xs uppercase tracking-[0.15em] text-muted-foreground">
                  Message
                </span>
                <textarea
                  required
                  rows={5}
                  className="mt-1.5 w-full rounded-xl bg-foreground/[0.04] border border-border px-4 py-3 text-sm outline-none focus:border-primary/60 focus:bg-foreground/[0.06] transition-all resize-none"
                  placeholder="What are you building?"
                />
              </label>
              <div className="flex items-center justify-between gap-4 flex-wrap">
                <p className="text-xs text-muted-foreground">
                  {sent ? "Thanks — I'll reply soon." : "No spam. Just real conversations."}
                </p>
                <button
                  type="submit"
                  className="spring-btn inline-flex items-center gap-2 rounded-full px-6 py-3 text-sm font-medium"
                  style={{
                    background: "var(--gradient-accent)",
                    color: "var(--primary-foreground)",
                  }}
                >
                  <Send className="h-4 w-4" /> Send message
                </button>
              </div>
            </form>
          </GlassCard>
        </div>
      </div>
    </section>
  );
}
