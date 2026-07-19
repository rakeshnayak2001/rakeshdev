import { GlassCard } from "./GlassCard";
import { useReveal } from "@/hooks/use-reveal";
import { Brain, Database, SlidersHorizontal, LayoutDashboard, Wrench, Lock } from "lucide-react";

const stack = ["Custom Low-Code Front-End", "n8n", "MongoDB", "Azure OpenAI (GPT-4o)", "Azure Blob Storage"];

const capabilities = [
  {
    icon: Brain,
    title: "Two-Pass LLM Scoring Pipeline",
    body: "GPT-4o evaluates RFPs against configurable weighted-bucket criteria and hard-filter gates — cutting manual review time for teams assessing dozens of opportunities weekly.",
    span: "md:col-span-2",
  },
  {
    icon: Database,
    title: "Multi-Source Ingestion",
    body: "Automated pipelines across SAM.gov, GovSpend, and FedMine with browser-automation scraping, pagination handling, and deduplication.",
  },
  {
    icon: SlidersHorizontal,
    title: "Configurable Matching Rule Engine",
    body: "Non-technical pursuit managers adjust scoring criteria and weighting with zero code changes, backed by a versioned two-collection MongoDB architecture.",
  },
  {
    icon: LayoutDashboard,
    title: "Custom Low-Code Front-End",
    body: "Built on RapidData's internal platform — RFP pipeline board, review workflow, and admin/user management with a fully custom CSS theming system.",
  },
  {
    icon: Wrench,
    title: "Engineering Reliability",
    body: "Established debugging patterns across low-code/automation stacks for binary data handling, API auth flows, and cross-node workflow logic.",
    span: "md:col-span-2",
  },
];

function FlowDiagram() {
  const nodes = ["Ingestion", "Scoring (GPT-4o)", "Rule Engine", "Review Board"];
  return (
    <div className="relative w-full py-8">
      <div className="relative flex flex-col md:flex-row items-stretch md:items-center gap-4 md:gap-2">
        {nodes.map((n, i) => (
          <div key={n} className="flex items-center flex-1 gap-2">
            <div className="glass-pill flex-1 px-4 py-3 text-center text-sm font-medium relative overflow-hidden">
              <div className="absolute inset-0 opacity-20 pointer-events-none overflow-hidden rounded-[inherit]">
                <div 
                  className="absolute inset-0 w-full h-full"
                  style={{
                    background: "linear-gradient(90deg, transparent, var(--glow), transparent)",
                    animation: `shimmer 3s linear ${i * 0.4}s infinite`,
                  }}
                />
              </div>
              <span className="relative">{n}</span>
            </div>
            {i < nodes.length - 1 && (
              <div className="hidden md:flex items-center justify-center w-8 relative h-6">
                <div className="h-px w-full bg-gradient-to-r from-transparent via-primary/60 to-transparent" />
                <span className="absolute h-1.5 w-1.5 rounded-full bg-primary" style={{ animation: `pulse-glow 1.6s ease-in-out ${i * 0.3}s infinite`, boxShadow: "0 0 10px var(--glow)" }} />
              </div>
            )}
            {i < nodes.length - 1 && (
              <div className="md:hidden mx-auto h-6 w-px bg-gradient-to-b from-transparent via-primary/60 to-transparent" />
            )}
          </div>
        ))}
      </div>
    </div>
  );
}

export function Flagship() {
  const ref = useReveal<HTMLDivElement>();
  const ref2 = useReveal<HTMLDivElement>();
  return (
    <section id="flagship" className="relative px-6 py-28">
      <div className="max-w-6xl mx-auto">
        <div ref={ref} className="reveal">
          <p className="text-xs uppercase tracking-[0.2em] text-primary/80 mb-4 text-center">Flagship Project</p>

          <GlassCard tilt={false} className="p-8 sm:p-12 md:p-16 text-center">
            <div className="inline-flex items-center gap-2 glass-pill px-3 py-1 text-[10px] uppercase tracking-[0.18em] text-muted-foreground mb-6">
              <Lock className="h-3 w-3" />
              Enterprise / Client Platform — Case Study
            </div>
            <h2 className="text-4xl sm:text-5xl md:text-6xl font-bold tracking-tight leading-[1.05] text-gradient">
              RFP Intelligence & Pursuit<br className="hidden sm:block" /> Management Platform
            </h2>
            <p className="mt-5 text-base sm:text-lg text-muted-foreground max-w-2xl mx-auto">
              AI-powered opportunity scoring for government procurement teams.
            </p>
            <div className="mt-8 flex flex-wrap justify-center gap-2">
              {stack.map((s) => (
                <span key={s} className="glass-pill px-3 py-1.5 text-xs font-medium text-foreground/90">{s}</span>
              ))}
            </div>
            <FlowDiagram />
          </GlassCard>
        </div>

        <div ref={ref2} className="reveal-stagger mt-6 grid gap-4 md:grid-cols-2">
          {capabilities.map((c) => (
            <GlassCard key={c.title} className={`p-6 sm:p-8 ${c.span ?? ""}`}>
              <div className="flex items-start gap-4">
                <div className="glass-pill grid place-items-center h-11 w-11 shrink-0" style={{ boxShadow: "inset 0 0 0 1px var(--glass-border), 0 0 30px -10px var(--glow)" }}>
                  <c.icon className="h-5 w-5 text-primary" />
                </div>
                <div className="min-w-0">
                  <h3 className="text-lg font-semibold tracking-tight">{c.title}</h3>
                  <p className="mt-1.5 text-sm text-muted-foreground leading-relaxed">{c.body}</p>
                </div>
              </div>
            </GlassCard>
          ))}
        </div>
      </div>
    </section>
  );
}
