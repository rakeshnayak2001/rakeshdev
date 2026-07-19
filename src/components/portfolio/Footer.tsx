const GITHUB = "https://github.com/rakeshnayak2001";
const LINKEDIN = "https://www.linkedin.com/in/rakesh-nayak-8006651b2";
const EMAIL = "rakeshnayak2001@gmail.com";

export function Footer() {
  return (
    <footer className="relative px-6 pb-10 pt-6">
      <div className="max-w-6xl mx-auto">
        <div className="h-px w-full" style={{ background: "linear-gradient(90deg, transparent, var(--glass-border), transparent)" }} />
        <div className="mt-6 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-xs text-muted-foreground">© {new Date().getFullYear()} Rakesh Nayak. Built with care by Rakesh Nayak.</p>
          <nav className="flex items-center gap-4 text-xs text-muted-foreground flex-wrap justify-center">
            <a href="#about" className="hover:text-foreground transition-colors">About</a>
            <a href="#flagship" className="hover:text-foreground transition-colors">Flagship</a>
            <a href="#work" className="hover:text-foreground transition-colors">Work</a>
            <a href="#contact" className="hover:text-foreground transition-colors">Contact</a>
            <span className="opacity-40">·</span>
            <a href={GITHUB} target="_blank" rel="noreferrer" className="hover:text-foreground transition-colors">GitHub</a>
            <a href={LINKEDIN} target="_blank" rel="noreferrer" className="hover:text-foreground transition-colors">LinkedIn</a>
            <a href={`mailto:${EMAIL}`} className="hover:text-foreground transition-colors">Email</a>
          </nav>
        </div>
      </div>
    </footer>
  );
}
