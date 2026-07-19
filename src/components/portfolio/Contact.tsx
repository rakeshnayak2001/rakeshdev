import { useState } from "react";
import { GlassCard } from "./GlassCard";
import { useReveal } from "@/hooks/use-reveal";
import { Mail, Linkedin, Github, Send } from "lucide-react";

const GITHUB = "https://github.com/rakeshnayak2001";
const LINKEDIN = "https://www.linkedin.com/in/rakesh-nayak-8006651b2";
const EMAIL = "rakeshnayak2001@gmail.com";

export function Contact() {
  const ref = useReveal<HTMLDivElement>();
  const [sent, setSent] = useState(false);
  return (
    <section id="contact" className="relative px-6 py-28">
      <div ref={ref} className="reveal max-w-3xl mx-auto text-center">
        <p className="text-xs uppercase tracking-[0.2em] text-primary/80 mb-4">Contact</p>
        <h2 className="text-4xl sm:text-6xl font-bold tracking-tight text-gradient leading-[1.05]">
          Let's build something.
        </h2>
        <p className="mt-5 text-muted-foreground max-w-xl mx-auto">
          Have an AI product idea, an automation nightmare, or a role you think I'd be a fit for? Drop a message.
        </p>

        <div className="mt-8 flex flex-wrap justify-center gap-2">
          <a href={`mailto:${EMAIL}`} className="glass-pill spring-btn inline-flex items-center gap-2 px-5 py-2.5 text-sm font-medium">
            <Mail className="h-4 w-4" /> Email
          </a>
          <a href={LINKEDIN} target="_blank" rel="noreferrer" className="glass-pill spring-btn inline-flex items-center gap-2 px-5 py-2.5 text-sm font-medium">
            <Linkedin className="h-4 w-4" /> LinkedIn
          </a>
          <a href={GITHUB} target="_blank" rel="noreferrer" className="glass-pill spring-btn inline-flex items-center gap-2 px-5 py-2.5 text-sm font-medium">
            <Github className="h-4 w-4" /> GitHub
          </a>
        </div>

        <GlassCard tilt={false} className="mt-10 p-6 sm:p-8 text-left">
          <form
            onSubmit={(e) => { e.preventDefault(); setSent(true); }}
            className="grid gap-4"
          >
            <div className="grid gap-4 sm:grid-cols-2">
              <label className="block">
                <span className="text-xs uppercase tracking-[0.15em] text-muted-foreground">Name</span>
                <input required className="mt-1.5 w-full rounded-xl bg-foreground/[0.04] border border-border px-4 py-3 text-sm outline-none focus:border-primary/60 focus:bg-foreground/[0.06] transition-all" placeholder="Your name" />
              </label>
              <label className="block">
                <span className="text-xs uppercase tracking-[0.15em] text-muted-foreground">Email</span>
                <input required type="email" className="mt-1.5 w-full rounded-xl bg-foreground/[0.04] border border-border px-4 py-3 text-sm outline-none focus:border-primary/60 focus:bg-foreground/[0.06] transition-all" placeholder="you@company.com" />
              </label>
            </div>
            <label className="block">
              <span className="text-xs uppercase tracking-[0.15em] text-muted-foreground">Message</span>
              <textarea required rows={5} className="mt-1.5 w-full rounded-xl bg-foreground/[0.04] border border-border px-4 py-3 text-sm outline-none focus:border-primary/60 focus:bg-foreground/[0.06] transition-all resize-none" placeholder="What are you building?" />
            </label>
            <div className="flex items-center justify-between gap-4 flex-wrap">
              <p className="text-xs text-muted-foreground">{sent ? "Thanks — I'll reply soon." : "No spam. Just real conversations."}</p>
              <button
                type="submit"
                className="spring-btn inline-flex items-center gap-2 rounded-full px-6 py-3 text-sm font-medium"
                style={{ background: "var(--gradient-accent)", color: "var(--primary-foreground)" }}
              >
                <Send className="h-4 w-4" /> Send message
              </button>
            </div>
          </form>
        </GlassCard>
      </div>
    </section>
  );
}
