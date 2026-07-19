import { useEffect, useState } from "react";
import { Github, Linkedin, Mail, ArrowRight, FileText } from "lucide-react";

const subtitles = [
  "Automation & Full-Stack Developer",
  "AI Application Engineer",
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

  const name = "Rakesh Nayak";
  return (
    <section id="home" className="relative min-h-screen flex items-center justify-center px-6 pt-32 pb-24">
      <div className="max-w-4xl mx-auto text-center">
        <div className="glass-pill inline-flex items-center gap-2 px-4 py-1.5 text-xs text-muted-foreground mb-8" style={{ animation: "reveal-up 0.5s var(--ease-bounce) both" }}>
          <span className="relative flex h-2 w-2">
            <span className="absolute inset-0 rounded-full bg-primary opacity-75" style={{ animation: "pulse-glow 2s ease-in-out infinite" }} />
            <span className="relative rounded-full h-2 w-2 bg-primary" />
          </span>
          Available for AI engineering roles
        </div>

        <h1 className="text-5xl sm:text-7xl md:text-8xl font-bold tracking-tight leading-[0.95]" style={{ perspective: "800px" }}>
          {name.split("").map((ch, i) => (
            <span
              key={i}
              className="inline-block text-gradient"
              style={{ animation: `letter-in 0.7s var(--ease-bounce) ${i * 0.03}s both`, whiteSpace: ch === " " ? "pre" : "normal" }}
            >
              {ch}
            </span>
          ))}
        </h1>

        <div className="mt-6 h-8 relative overflow-hidden">
          {subtitles.map((s, i) => (
            <p
              key={s}
              className="absolute inset-0 text-lg sm:text-xl font-medium transition-all duration-500 ease-[cubic-bezier(0.34,1.56,0.64,1)]"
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

        <p className="mt-8 mx-auto max-w-2xl text-base sm:text-lg text-muted-foreground leading-relaxed" style={{ animation: "reveal-up 0.6s var(--ease-bounce) 0.35s both" }}>
          I build AI-powered platforms that turn manual review workflows into automated decision engines.
        </p>

        <div className="mt-10 flex flex-col sm:flex-row items-center justify-center gap-3" style={{ animation: "reveal-up 0.6s var(--ease-bounce) 0.45s both" }}>
          <a
            href="#flagship"
            className="spring-btn group inline-flex items-center gap-2 rounded-full px-6 py-3 text-sm font-medium"
            style={{ background: "var(--gradient-accent)", color: "var(--primary-foreground)" }}
          >
            View Work
            <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
          </a>
          <a
            href="/resume.pdf"
            target="_blank"
            rel="noreferrer"
            className="glass-pill spring-btn inline-flex items-center gap-2 px-6 py-3 text-sm font-medium"
          >
            <FileText className="h-4 w-4" />
            Resume
          </a>
        </div>

        <div className="mt-10 flex items-center justify-center gap-3" style={{ animation: "reveal-up 0.6s var(--ease-bounce) 0.55s both" }}>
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
              className="glass-pill spring-btn grid place-items-center h-11 w-11"
            >
              <Icon className="h-4 w-4" />
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}
