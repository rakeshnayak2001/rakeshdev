import { GlassCard } from "./GlassCard";
import { useReveal } from "@/hooks/use-reveal";
import { useJelly } from "@/components/effects/useJelly";

const roles = [
  {
    role: "AI Application Engineer",
    company: "RapidData",
    dates: "Jul 2025 – Present · Remote",
    bullets: [
      "Built an AI-powered RFP intelligence & pursuit-management platform end to end, using LLM APIs, n8n, MongoDB and RapidData's enterprise app platform.",
      "Optimized the TalosHire platform's multi-tenant architecture and MongoDB projections for query performance.",
      "Built the Dental Matrix module for patient communication and lab tracking.",
      "Integrated n8n workflows across backend automation surfaces.",
    ],
  },
  {
    role: "SDE Intern",
    company: "ITJOBXS",
    dates: "Oct 2024 – Mar 2025 · Remote",
    bullets: [
      "Shipped auth systems and bot / fake-post detection.",
      "Integrated reCAPTCHA and hardened form pipelines.",
    ],
  },
  {
    role: "Web Dev Intern",
    company: "Business Web Solutions",
    dates: "Mar 2023 – Jun 2023 · Remote",
    bullets: ["Full-stack MERN and Django development across client engagements."],
  },
];

export function Experience() {
  const ref = useReveal<HTMLDivElement>();
  const { containerRef, register } = useJelly(roles.length);
  return (
    <section id="experience" className="relative px-6 py-28">
      <div className="max-w-4xl mx-auto">
        <div className="mb-12">
          <p className="eyebrow mb-4">Experience · scroll fast, it wobbles</p>
          <h2 className="text-4xl sm:text-6xl font-bold tracking-tight leading-[0.98]">
            Where I've been{" "}
            <span className="font-serif italic font-normal text-primary">building.</span>
          </h2>
        </div>
        <div
          ref={(el) => {
            ref.current = el;
            containerRef.current = el;
          }}
          className="reveal-stagger relative"
        >
          <div
            aria-hidden
            className="absolute left-4 sm:left-6 top-2 bottom-2 w-px bg-gradient-to-b from-transparent via-white/15 to-transparent"
          />
          {roles.map((r, i) => (
            <div key={r.role + r.company} className="relative pl-12 sm:pl-16 pb-8 last:pb-0">
              <div className="absolute left-4 sm:left-6 top-4 -translate-x-1/2">
                <div
                  className="h-3.5 w-3.5 rounded-full bg-primary"
                  style={{ boxShadow: "0 0 0 4px oklch(1 0 0 / 0.06), 0 0 20px var(--glow)" }}
                />
              </div>
              <div ref={register(i)} className="will-change-transform">
                <GlassCard className="p-6">
                  <div className="flex flex-wrap items-baseline justify-between gap-2">
                    <div>
                      <h3 className="text-lg font-semibold tracking-tight">{r.role}</h3>
                      <p className="text-sm text-primary/90">{r.company}</p>
                    </div>
                    <span className="text-xs text-muted-foreground">{r.dates}</span>
                  </div>
                  <ul className="mt-4 space-y-2">
                    {r.bullets.map((b) => (
                      <li
                        key={b}
                        className="text-sm text-muted-foreground leading-relaxed flex gap-2"
                      >
                        <span className="mt-2 h-1 w-1 shrink-0 rounded-full bg-primary/70" />
                        {b}
                      </li>
                    ))}
                  </ul>
                </GlassCard>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
