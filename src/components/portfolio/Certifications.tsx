import { GlassCard } from "./GlassCard";
import { useReveal } from "@/hooks/use-reveal";
import { Award, Code2 } from "lucide-react";

const items = [
  {
    icon: Award,
    title: "AWS Certified Cloud Practitioner",
    body: "Foundational AWS cloud fluency across compute, storage, security, and pricing.",
  },
  {
    icon: Code2,
    title: "HTML / CSS / JS Certification",
    body: "Coursera — front-end fundamentals and modern JavaScript.",
  },
];

export function Certifications() {
  const ref = useReveal<HTMLDivElement>();
  return (
    <section id="certifications" className="relative px-6 py-20">
      <div className="max-w-5xl mx-auto">
        <div className="mb-8">
          <p className="eyebrow mb-4">Certifications</p>
          <h2 className="text-4xl sm:text-5xl font-bold tracking-tight leading-[0.98]">
            Badges <span className="font-serif italic font-normal text-primary">on the wall.</span>
          </h2>
        </div>
        <div ref={ref} className="reveal-stagger grid gap-4 md:grid-cols-2">
          {items.map((i) => (
            <GlassCard key={i.title} className="p-6">
              <div className="flex items-start gap-4">
                <div
                  className="glass-pill grid place-items-center h-11 w-11 shrink-0"
                  style={{ boxShadow: "0 0 30px -10px var(--glow)" }}
                >
                  <i.icon className="h-5 w-5 text-primary" />
                </div>
                <div>
                  <h3 className="font-semibold tracking-tight">{i.title}</h3>
                  <p className="mt-1 text-sm text-muted-foreground leading-relaxed">{i.body}</p>
                </div>
              </div>
            </GlassCard>
          ))}
        </div>
      </div>
    </section>
  );
}
