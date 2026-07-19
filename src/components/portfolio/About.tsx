import { useEffect, useRef, useState } from "react";
import { GlassCard } from "./GlassCard";
import { useReveal } from "@/hooks/use-reveal";

function Counter({ to, suffix = "" }: { to: number; suffix?: string }) {
  const [n, setN] = useState(0);
  const ref = useRef<HTMLSpanElement | null>(null);
  const startedRef = useRef(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    const run = () => {
      if (startedRef.current) return;
      startedRef.current = true;
      const start = performance.now();
      const dur = 1200;
      const tick = (t: number) => {
        const p = Math.min(1, (t - start) / dur);
        const eased = 1 - Math.pow(1 - p, 3);
        setN(Math.round(to * eased));
        if (p < 1) requestAnimationFrame(tick);
      };
      requestAnimationFrame(tick);
    };

    // If already in viewport at mount, start immediately.
    const rect = el.getBoundingClientRect();
    const vh = window.innerHeight || document.documentElement.clientHeight;
    if (rect.top < vh && rect.bottom > 0) {
      run();
      return;
    }

    const io = new IntersectionObserver(
      (entries) => {
        for (const e of entries) {
          if (e.isIntersecting) {
            run();
            io.disconnect();
            break;
          }
        }
      },
      { threshold: 0.1, rootMargin: "0px 0px -10% 0px" },
    );
    io.observe(el);
    return () => io.disconnect();
  }, [to]);

  return <span ref={ref}>{n}{suffix}</span>;
}

const stats = [
  { value: 12, suffix: "+", label: "AI Agents Built" },
  { value: 8, suffix: "+", label: "Data Sources Integrated" },
  { value: 3, suffix: "+", label: "Years Building" },
  { value: 15, suffix: "+", label: "Projects Shipped" },
];

export function About() {
  const ref = useReveal<HTMLDivElement>();
  return (
    <section id="about" className="relative px-6 py-28">
      <div ref={ref} className="reveal max-w-6xl mx-auto grid gap-10 lg:grid-cols-2 lg:gap-16 items-center">
        <div>
          <p className="text-xs uppercase tracking-[0.2em] text-primary/80 mb-4">About</p>
          <h2 className="text-4xl sm:text-5xl font-bold tracking-tight leading-tight text-gradient">
            Engineer of automated decision engines.
          </h2>
          <div className="mt-6 space-y-4 text-muted-foreground leading-relaxed">
            <p>
              I'm an <span className="text-foreground font-medium">AI Application Engineer at RapidData</span>, architecting AI-powered
              platforms for government procurement intelligence and other client verticals — turning slow, opinion-driven review
              cycles into calibrated scoring pipelines.
            </p>
            <p>
              I came up as a full-stack MERN developer, and today I sit at the intersection of LLMs, automation, and product
              engineering. AWS Certified Cloud Practitioner. Ship-focused. Detail-obsessed.
            </p>
          </div>
        </div>

        <div className="grid grid-cols-2 gap-4">
          {stats.map((s) => (
            <GlassCard key={s.label} className="p-6 sm:p-7">
              <div className="text-4xl sm:text-5xl font-bold tracking-tight text-gradient">
                <Counter to={s.value} suffix={s.suffix} />
              </div>
              <p className="mt-2 text-sm text-muted-foreground">{s.label}</p>
            </GlassCard>
          ))}
        </div>
      </div>
    </section>
  );
}
