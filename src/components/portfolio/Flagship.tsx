import { useState, type ReactNode } from "react";
import { Lock } from "lucide-react";
import { useScrollProgress } from "@/hooks/use-scroll-progress";
import { cn } from "@/lib/utils";

const stack = [
  "Custom Enterprise UI",
  "n8n",
  "MongoDB",
  "Enterprise LLM APIs",
  "Azure Blob Storage",
];

type Layer = { key: string; label: string; title: string; body: string; ui: ReactNode };

/* ---------- tiny UI drawings that live on each plate ---------- */

function BoardUI() {
  const cols = [
    { h: "New", n: 3 },
    { h: "Review", n: 2 },
    { h: "Pursue", n: 1 },
  ];
  return (
    <div className="grid grid-cols-3 gap-1.5 h-full">
      {cols.map((c) => (
        <div key={c.h} className="rounded-md bg-foreground/[0.04] p-1.5 flex flex-col gap-1">
          <span className="text-[8px] font-mono uppercase tracking-wider text-muted-foreground">
            {c.h}
          </span>
          {Array.from({ length: c.n }).map((_, i) => (
            <div key={i} className="rounded bg-foreground/[0.08] p-1">
              <div className="h-1 w-3/4 rounded bg-foreground/30" />
              <div className="mt-1 h-1 w-1/2 rounded bg-primary/70" />
            </div>
          ))}
        </div>
      ))}
    </div>
  );
}

function RulesUI() {
  const rows = [
    { l: "NAICS match", v: 80 },
    { l: "Contract value", v: 55 },
    { l: "Agency fit", v: 68 },
    { l: "Deadline", v: 35 },
  ];
  return (
    <div className="flex flex-col justify-center gap-2 h-full">
      {rows.map((r) => (
        <div key={r.l} className="flex items-center gap-2">
          <span className="w-[42%] text-[8px] font-mono text-muted-foreground truncate">{r.l}</span>
          <div className="relative flex-1 h-1 rounded bg-foreground/15">
            <div
              className="absolute inset-y-0 left-0 rounded bg-primary"
              style={{ width: `${r.v}%` }}
            />
            <div
              className="absolute -top-1 h-3 w-3 rounded-full bg-foreground border-2 border-primary"
              style={{ left: `calc(${r.v}% - 6px)` }}
            />
          </div>
        </div>
      ))}
    </div>
  );
}

function ScoringUI() {
  return (
    <div className="flex items-center gap-3 h-full">
      <div className="relative h-16 w-16 shrink-0">
        <svg viewBox="0 0 36 36" className="h-full w-full -rotate-90">
          <circle
            cx="18"
            cy="18"
            r="15"
            fill="none"
            stroke="currentColor"
            strokeOpacity="0.15"
            strokeWidth="3"
          />
          <circle
            cx="18"
            cy="18"
            r="15"
            fill="none"
            stroke="var(--primary)"
            strokeWidth="3"
            strokeDasharray="82 100"
            strokeLinecap="round"
          />
        </svg>
        <span className="absolute inset-0 grid place-items-center text-sm font-bold">87</span>
      </div>
      <div className="flex-1 space-y-1.5 text-[8px] font-mono">
        <div className="flex justify-between">
          <span className="text-muted-foreground">pass 1 · gates</span>
          <span className="text-primary">PASS</span>
        </div>
        <div className="flex justify-between">
          <span className="text-muted-foreground">pass 2 · weighted</span>
          <span>0.87</span>
        </div>
        <div className="h-px bg-foreground/15" />
        <div className="text-muted-foreground">llm · structured output</div>
      </div>
    </div>
  );
}

function IngestUI() {
  return (
    <div className="flex items-center justify-between gap-2 h-full">
      <div className="flex flex-col gap-1.5">
        {["SAM.gov", "GovSpend", "FedMine"].map((s) => (
          <span
            key={s}
            className="rounded-full border border-foreground/20 px-2 py-0.5 text-[8px] font-mono"
          >
            {s}
          </span>
        ))}
      </div>
      <div className="flex-1 flex flex-col gap-2.5">
        {[0, 1, 2].map((i) => (
          <div
            key={i}
            className="relative h-px bg-gradient-to-r from-foreground/10 via-primary/70 to-foreground/10 overflow-hidden"
          >
            <span
              className="absolute -top-[2px] h-[5px] w-[5px] rounded-full bg-primary"
              style={{ animation: `flow-dot 1.8s linear ${i * 0.4}s infinite` }}
            />
          </div>
        ))}
      </div>
      <div className="rounded-md border border-primary/50 px-2 py-2 text-[8px] font-mono text-center leading-tight">
        n8n
        <br />
        <span className="text-muted-foreground">dedupe</span>
      </div>
    </div>
  );
}

function StorageUI() {
  return (
    <div className="flex items-center justify-around h-full">
      {["rfps", "rules_v", "scores"].map((c) => (
        <div key={c} className="flex flex-col items-center gap-1">
          <svg viewBox="0 0 24 28" className="h-10 w-9">
            <ellipse
              cx="12"
              cy="5"
              rx="10"
              ry="4"
              fill="none"
              stroke="var(--primary)"
              strokeWidth="1.2"
            />
            <path
              d="M2 5v18c0 2.2 4.5 4 10 4s10-1.8 10-4V5"
              fill="none"
              stroke="currentColor"
              strokeOpacity="0.5"
              strokeWidth="1.2"
            />
            <path
              d="M2 14c0 2.2 4.5 4 10 4s10-1.8 10-4"
              fill="none"
              stroke="currentColor"
              strokeOpacity="0.3"
              strokeWidth="1.2"
            />
          </svg>
          <span className="text-[8px] font-mono text-muted-foreground">{c}</span>
        </div>
      ))}
      <div className="flex flex-col items-center gap-1">
        <div className="grid grid-cols-2 gap-0.5">
          {[0, 1, 2, 3].map((i) => (
            <span key={i} className="h-4 w-4 rounded-sm border border-foreground/30" />
          ))}
        </div>
        <span className="text-[8px] font-mono text-muted-foreground">blob</span>
      </div>
    </div>
  );
}

const layers: Layer[] = [
  {
    key: "board",
    label: "01 · Interface",
    title: "Custom Enterprise Front-End",
    body: "RFP pipeline board, review workflow and admin/user management on RapidData's internal platform, with a fully custom CSS theming system.",
    ui: <BoardUI />,
  },
  {
    key: "rules",
    label: "02 · Rule engine",
    title: "Configurable Matching Rules",
    body: "Pursuit managers tune scoring criteria and weights with zero code changes, backed by a versioned two-collection MongoDB design.",
    ui: <RulesUI />,
  },
  {
    key: "score",
    label: "03 · Intelligence",
    title: "Two-Pass LLM Scoring",
    body: "An LLM checks hard-filter gates, then scores against weighted buckets, so pursuit teams only spend review time on opportunities worth chasing.",
    ui: <ScoringUI />,
  },
  {
    key: "ingest",
    label: "04 · Ingestion",
    title: "Multi-Source Pipelines",
    body: "n8n + browser automation across SAM.gov, GovSpend and FedMine, with pagination handling and deduplication.",
    ui: <IngestUI />,
  },
  {
    key: "store",
    label: "05 · Storage",
    title: "MongoDB + Azure Blob",
    body: "Versioned rule collections, scored opportunities and source documents, all with reliable binary handling and auth flows.",
    ui: <StorageUI />,
  },
];

const ease = (t: number) => (t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2);
const clamp01 = (n: number) => Math.min(1, Math.max(0, n));

export function Flagship() {
  const [active, setActive] = useState(-1);
  const [hover, setHover] = useState<number | null>(null);

  // Effect #4 — Exploded view. Scroll pulls the platform apart layer by layer,
  // walks through each one, then snaps it back together.
  const ref = useScrollProgress<HTMLDivElement>((p) => {
    const el = ref.current;
    if (!el) return;
    const apart = ease(clamp01((p - 0.06) / 0.26));
    const together = ease(clamp01((p - 0.82) / 0.16));
    const e = apart * (1 - together);
    el.style.setProperty("--e", e.toFixed(4));
    el.style.setProperty("--spin", `${(-40 + p * 14).toFixed(2)}deg`);
    const tour = (p - 0.32) / 0.5;
    const idx = tour >= 0 && tour < 1 ? Math.floor(tour * layers.length) : -1;
    setActive((prev) => (prev === idx ? prev : idx));
  });

  const current = hover ?? active;
  const mid = (layers.length - 1) / 2;

  return (
    <section id="flagship" className="relative">
      <div className="px-6 pt-28 pb-6 max-w-6xl mx-auto">
        <div className="flex items-center justify-between gap-4 flex-wrap">
          <p className="eyebrow">Flagship project · Case study</p>
          <span className="glass-pill inline-flex items-center gap-2 px-3 py-1 text-[10px] uppercase tracking-[0.18em] text-muted-foreground">
            <Lock className="h-3 w-3" /> Enterprise client platform
          </span>
        </div>
        <h2 className="mt-5 text-4xl sm:text-6xl md:text-7xl font-bold tracking-tight leading-[0.98]">
          RFP Intelligence <span className="font-serif italic font-normal text-primary">&amp;</span>{" "}
          Pursuit Management
        </h2>
        <p className="mt-5 text-base sm:text-lg text-muted-foreground max-w-2xl">
          AI-powered opportunity scoring for government procurement teams. Keep scrolling, it comes
          apart.
        </p>
        <div className="mt-6 flex flex-wrap gap-2">
          {stack.map((s) => (
            <span key={s} className="glass-pill px-3 py-1.5 text-xs font-medium text-foreground/90">
              {s}
            </span>
          ))}
        </div>
      </div>

      <div
        ref={ref}
        className="stack-gap relative h-[420vh]"
        style={{ ["--e" as string]: 0, ["--spin" as string]: "-40deg" }}
      >
        <div className="sticky top-0 h-[100svh] overflow-hidden">
          <div className="h-full max-w-6xl mx-auto px-6 grid grid-rows-[auto_1fr] md:grid-rows-1 md:grid-cols-[minmax(0,0.9fr)_minmax(0,1.1fr)] gap-2 md:gap-8 pt-20 pb-6 md:py-0">
            {/* Spec sheet */}
            <div className="md:self-center">
              <p className="hidden md:block font-serif italic text-4xl lg:text-5xl leading-none">
                Every part, <span className="text-primary">on show.</span>
              </p>
              <ol className="hidden md:block mt-8 space-y-1">
                {layers.map((l, i) => (
                  <li key={l.key}>
                    <button
                      type="button"
                      onMouseEnter={() => setHover(i)}
                      onMouseLeave={() => setHover(null)}
                      onFocus={() => setHover(i)}
                      onBlur={() => setHover(null)}
                      className={cn(
                        "w-full text-left rounded-xl px-4 py-3 transition-all duration-300",
                        current === i ? "glass-panel" : "opacity-55 hover:opacity-90",
                      )}
                    >
                      <span className="eyebrow">{l.label}</span>
                      <span className="block mt-1 font-semibold tracking-tight">{l.title}</span>
                      <span
                        className="block text-sm text-muted-foreground leading-relaxed overflow-hidden transition-all duration-500"
                        style={{
                          maxHeight: current === i ? 120 : 0,
                          opacity: current === i ? 1 : 0,
                        }}
                      >
                        {l.body}
                      </span>
                    </button>
                  </li>
                ))}
              </ol>
              {/* Mobile caption */}
              <div className="md:hidden min-h-[8.5rem]">
                <p className="font-serif italic text-3xl leading-none">
                  Every part, <span className="text-primary">on show.</span>
                </p>
                <div
                  key={current}
                  className="mt-3"
                  style={{ animation: "reveal-up 0.35s var(--ease-spring) both" }}
                >
                  {current >= 0 ? (
                    <>
                      <span className="eyebrow">{layers[current].label}</span>
                      <span className="block mt-0.5 font-semibold">{layers[current].title}</span>
                      <span className="block text-xs text-muted-foreground leading-relaxed">
                        {layers[current].body}
                      </span>
                    </>
                  ) : (
                    <span className="eyebrow">Five layers · one decision engine</span>
                  )}
                </div>
              </div>
            </div>

            {/* 3D stack */}
            <div className="relative grid place-items-center [perspective:1800px]">
              <div
                className="relative h-[170px] w-[240px] sm:h-[190px] sm:w-[280px] lg:h-[210px] lg:w-[320px] [transform-style:preserve-3d]"
                style={{ transform: "rotateX(58deg) rotateZ(var(--spin))" }}
              >
                {layers.map((l, i) => {
                  const on = current === i;
                  const offset = mid - i; // top layer highest
                  return (
                    <div
                      key={l.key}
                      className={cn(
                        "absolute inset-0 rounded-2xl border p-3 transition-[border-color,box-shadow] duration-300",
                        on ? "border-primary/70" : "border-[var(--glass-border)]",
                      )}
                      style={{
                        transform: `translate3d(calc(var(--e) * ${offset * -14}px), calc(var(--e) * ${offset * 10}px), calc(var(--e) * ${offset} * var(--gap) + ${on ? 26 : 0}px + ${offset * 6}px))`,
                        transition:
                          "transform 0.35s var(--ease-spring), border-color 0.3s, box-shadow 0.3s",
                        background:
                          "color-mix(in oklch, var(--background) 88%, var(--primary) 12%)",
                        boxShadow: on
                          ? "0 0 0 1px var(--primary), 0 30px 60px -20px var(--glow)"
                          : "0 20px 40px -24px oklch(0 0 0 / 0.6)",
                      }}
                    >
                      <div className="h-full w-full">{l.ui}</div>
                      <span
                        className="absolute -top-6 left-0 eyebrow whitespace-nowrap"
                        style={{ opacity: "var(--e)" }}
                      >
                        {l.label}
                      </span>
                    </div>
                  );
                })}
              </div>
              <p
                className="absolute bottom-2 md:bottom-10 eyebrow"
                style={{ opacity: "calc(1 - var(--e))" }}
              >
                ↓ scroll to take it apart
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
