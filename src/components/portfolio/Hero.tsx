import { useEffect, useState } from "react";
import { Github, Linkedin, Mail, ArrowRight, MousePointer2 } from "lucide-react";
import { ParticleName } from "@/components/effects/ParticleName";

const subtitles = [
  "AI Application Engineer",
  "Automation & Full-Stack Developer",
  "Software Engineer",
  "Gamer",
];

const GITHUB = "https://github.com/rakeshnayak2001";
const LINKEDIN = "https://www.linkedin.com/in/rakesh-nayak-8006651b2";
const EMAIL = "rakeshnayak2001@gmail.com";

export function Hero() {
  const [idx, setIdx] = useState(0);
  useEffect(() => {
    const t = setInterval(() => setIdx((i) => (i + 1) % subtitles.length), 2800);
    return () => clearInterval(t);
  }, []);

  return (
    <section
      id="home"
      className="relative min-h-[100svh] flex flex-col justify-center px-4 sm:px-6 pt-28 pb-16"
    >
      <div className="max-w-6xl w-full mx-auto">
        <div
          className="flex flex-wrap items-center justify-between gap-3 mb-4 sm:mb-2"
          style={{ animation: "reveal-up 0.5s var(--ease-bounce) both" }}
        >
          <div className="glass-pill inline-flex items-center gap-2 px-4 py-1.5 text-xs text-muted-foreground">
            <span className="relative flex h-2 w-2">
              <span
                className="absolute inset-0 rounded-full bg-primary opacity-75"
                style={{ animation: "pulse-glow 2s ease-in-out infinite" }}
              />
              <span className="relative rounded-full h-2 w-2 bg-primary" />
            </span>
            Available for AI engineering roles
          </div>
          <span className="eyebrow hidden sm:inline">Cuttack, Odisha · Remote</span>
        </div>

        <h1 className="sr-only">Rakesh Nayak</h1>
        <ParticleName
          text="Rakesh Nayak"
          className="relative w-full h-[58vw] sm:h-[clamp(200px,24vw,380px)] select-none"
        />

        <div className="grid gap-8 md:grid-cols-[1.2fr_1fr] md:items-end mt-2">
          <div>
            <p className="font-serif italic text-3xl sm:text-5xl leading-[1.05] text-foreground/90">
              Nothing here is set in <span className="text-primary">stone</span>.
            </p>
            <p className="mt-3 inline-flex items-center gap-2 text-xs text-muted-foreground">
              <MousePointer2 className="h-3.5 w-3.5" />
              <span className="hidden sm:inline">
                Move through my name. Click to blow it apart.
              </span>
              <span className="sm:hidden">Swipe through my name. Tap to blow it apart.</span>
            </p>
          </div>

          <div>
            <div className="h-7 relative overflow-hidden">
              {subtitles.map((s, i) => (
                <p
                  key={s}
                  className="absolute inset-0 text-base sm:text-lg font-medium transition-all duration-500 ease-[cubic-bezier(0.34,1.56,0.64,1)]"
                  style={{
                    opacity: i === idx ? 1 : 0,
                    transform: `translateY(${i === idx ? 0 : 12}px)`,
                    filter: i === idx ? "blur(0)" : "blur(6px)",
                    color: "var(--primary)",
                  }}
                >
                  {s}
                </p>
              ))}
            </div>
            <p className="mt-2 text-sm sm:text-base text-muted-foreground leading-relaxed max-w-md">
              I build AI-powered platforms that turn manual review workflows into automated decision
              engines.
            </p>
            <div className="mt-6 flex flex-wrap items-center gap-2.5">
              <a
                href="#flagship"
                className="spring-btn group inline-flex items-center gap-2 rounded-full px-5 py-2.5 text-sm font-medium"
                style={{ background: "var(--gradient-accent)", color: "var(--primary-foreground)" }}
              >
                View Work
                <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
              </a>
              {[
                { href: GITHUB, icon: Github, label: "GitHub" },
                { href: LINKEDIN, icon: Linkedin, label: "LinkedIn" },
                { href: `mailto:${EMAIL}`, icon: Mail, label: "Email" },
              ].map(({ href, icon: Icon, label }) => (
                <a
                  key={label}
                  href={href}
                  aria-label={label}
                  target="_blank"
                  rel="noreferrer"
                  className="glass-pill spring-btn grid place-items-center h-10 w-10"
                >
                  <Icon className="h-4 w-4" />
                </a>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
