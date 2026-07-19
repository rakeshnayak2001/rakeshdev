import { GlassCard } from "./GlassCard";
import { useReveal } from "@/hooks/use-reveal";
import { ExternalLink, Github } from "lucide-react";

const projects = [
  {
    name: "Complete Bazaar",
    tagline: "MERN e-commerce platform",
    body: "Responsive UI, encrypted passwords, cookie-based authentication, and a full product/cart pipeline.",
    tags: ["React", "Node", "Express", "MongoDB"],
    demo: "https://completebazar.vercel.app",
    github: "https://github.com/rakeshnayak2001/complete-bazaar",
    tint: "oklch(0.72 0.15 55)",
  },
  {
    name: "Personal Fitness App",
    tagline: "MERN fitness platform",
    body: "Personalized workout plans, exercise library, gym locator, and REST APIs powering the whole stack.",
    tags: ["React", "Node", "Express", "MongoDB"],
    demo: "https://gym-web-sepia.vercel.app",
    github: "https://github.com/rakeshnayak2001/personal-fitness-app",
    tint: "oklch(0.68 0.14 40)",
  },
];

function BrowserFrame({ name, tint }: { name: string; tint: string }) {
  const isEcom = name === "Complete Bazaar";

  return (
    <div className="relative aspect-[16/10] w-full overflow-hidden rounded-xl border border-white/10 bg-black/40">
      {/* Browser Chrome Header */}
      <div className="flex items-center gap-1.5 px-3 py-2 border-b border-white/10 bg-black/75">
        <span className="h-2.5 w-2.5 rounded-full bg-[#ff5f56]" />
        <span className="h-2.5 w-2.5 rounded-full bg-[#ffbd2e]" />
        <span className="h-2.5 w-2.5 rounded-full bg-[#27c93f]" />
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
                <div key={prod.name} className="flex flex-col justify-between p-1.5 rounded bg-white/[0.03] border border-white/10">
                  <div className="text-center text-sm py-1 bg-white/5 rounded mb-1">{prod.icon}</div>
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
                <div key={item.label} className="p-1.5 rounded bg-white/[0.03] border border-white/10 flex flex-col justify-between gap-1">
                  <div className="flex justify-between items-center">
                    <span className="text-[7px] text-white/60 truncate">{item.label}</span>
                    <span>{item.icon}</span>
                  </div>
                  <div className="font-semibold text-[9px] text-white/90">{item.val}</div>
                  <div className="h-1 w-full rounded bg-white/10 overflow-hidden">
                    <div
                      className="h-full rounded"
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
                <span>🚴 Cardio Interval</span>
                <span className="font-semibold text-primary">+320 kcal</span>
              </div>
              <div className="flex justify-between items-center text-white/90">
                <span>🧘 Power Hatha</span>
                <span className="font-semibold text-primary">+160 kcal</span>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

export function Projects() {
  const ref = useReveal<HTMLDivElement>();
  return (
    <section id="work" className="relative px-6 py-28">
      <div className="max-w-6xl mx-auto">
        <div className="mb-10">
          <p className="text-xs uppercase tracking-[0.2em] text-primary/80 mb-4">Other Work</p>
          <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-gradient">Shipped & shipping.</h2>
        </div>
        <div ref={ref} className="reveal-stagger grid gap-6 md:grid-cols-2">
          {projects.map((p) => (
            <GlassCard key={p.name} className="p-6 sm:p-7">
              <BrowserFrame name={p.name} tint={p.tint} />
              <div className="mt-5 flex items-start justify-between gap-4">
                <div>
                  <h3 className="text-xl font-semibold tracking-tight">{p.name}</h3>
                  <p className="text-sm text-primary/90 mt-0.5">{p.tagline}</p>
                </div>
              </div>
              <p className="mt-3 text-sm text-muted-foreground leading-relaxed">{p.body}</p>
              <div className="mt-4 flex flex-wrap gap-1.5">
                {p.tags.map((t) => (
                  <span key={t} className="glass-pill px-2.5 py-1 text-[11px] text-foreground/80">{t}</span>
                ))}
              </div>
              <div className="mt-5 flex gap-2">
                <a href={p.demo} target="_blank" rel="noreferrer" className="glass-pill spring-btn inline-flex items-center gap-1.5 px-4 py-2 text-xs font-medium">
                  <ExternalLink className="h-3.5 w-3.5" /> Live Demo
                </a>
                <a href={p.github} target="_blank" rel="noreferrer" className="glass-pill spring-btn inline-flex items-center gap-1.5 px-4 py-2 text-xs font-medium">
                  <Github className="h-3.5 w-3.5" /> GitHub
                </a>
              </div>
            </GlassCard>
          ))}
        </div>
      </div>
    </section>
  );
}
