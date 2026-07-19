import { GlassCard } from "./GlassCard";
import { useReveal } from "@/hooks/use-reveal";

const groups = [
  { title: "AI / Automation", items: ["GPT-4o / Azure OpenAI", "n8n", "Prompt Engineering", "LLM Scoring Pipelines"] },
  { title: "Frameworks", items: ["React", "Node.js", "Express", "Low-Code Platforms"] },
  { title: "Databases", items: ["MongoDB", "SQL", "Supabase"] },
  { title: "Languages", items: ["Python", "JavaScript", "TypeScript"] },
  { title: "Cloud / Tools", items: ["AWS", "Azure Blob Storage", "Git", "GitHub", "Postman", "Vercel", "Linux"] },
];

export function Skills() {
  const ref = useReveal<HTMLDivElement>();
  return (
    <section id="skills" className="relative px-6 py-28">
      <div className="max-w-5xl mx-auto">
        <div className="mb-10">
          <p className="text-xs uppercase tracking-[0.2em] text-primary/80 mb-4">Skills</p>
          <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-gradient">The toolkit.</h2>
        </div>
        <div ref={ref} className="reveal-stagger grid gap-4 md:grid-cols-2">
          {groups.map((g) => (
            <GlassCard key={g.title} className="p-6">
              <p className="text-xs uppercase tracking-[0.18em] text-muted-foreground mb-4">{g.title}</p>
              <div className="flex flex-wrap gap-2">
                {g.items.map((s) => (
                  <span key={s} className="glass-pill px-3 py-1.5 text-xs font-medium text-foreground/90 hover:accent-glow transition-all cursor-default">
                    {s}
                  </span>
                ))}
              </div>
            </GlassCard>
          ))}
        </div>
      </div>
    </section>
  );
}
