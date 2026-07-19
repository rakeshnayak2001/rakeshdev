import { useEffect, useLayoutEffect, useRef, useState } from "react";
import { cn } from "@/lib/utils";
import { ThemeToggle } from "./ThemeToggle";

const links = [
  { href: "#home", label: "Home" },
  { href: "#about", label: "About" },
  { href: "#flagship", label: "Flagship" },
  { href: "#work", label: "Work" },
  { href: "#experience", label: "Experience" },
  { href: "#skills", label: "Skills" },
  { href: "#contact", label: "Contact" },
];

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [active, setActive] = useState("home");
  const [open, setOpen] = useState(false);
  const listRef = useRef<HTMLDivElement | null>(null);
  const [indicator, setIndicator] = useState<{ left: number; width: number; opacity: number }>({ left: 0, width: 0, opacity: 0 });

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    const ids = links.map((l) => l.href.slice(1));
    const els = ids.map((id) => document.getElementById(id)).filter(Boolean) as HTMLElement[];
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => { if (e.isIntersecting) setActive(e.target.id); });
      },
      { rootMargin: "-45% 0px -50% 0px", threshold: 0 },
    );
    els.forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, []);

  useLayoutEffect(() => {
    const list = listRef.current;
    if (!list) return;

    const measure = () => {
      const el = list.querySelector<HTMLElement>(`a[data-key="${active}"]`);
      if (!el) return;
      const parentRect = list.getBoundingClientRect();
      const rect = el.getBoundingClientRect();
      setIndicator({ left: rect.left - parentRect.left, width: rect.width, opacity: 1 });
    };

    measure();

    // Re-measure once web fonts finish swapping in — glyph metrics changing
    // after the initial layout is what leaves the pill stuck at a stale spot.
    document.fonts?.ready?.then(measure).catch(() => {});

    // Re-measure on any layout change (resize, nav wrapping, zoom).
    const ro = new ResizeObserver(measure);
    ro.observe(list);
    window.addEventListener("resize", measure);

    return () => {
      ro.disconnect();
      window.removeEventListener("resize", measure);
    };
  }, [active, scrolled]);

  return (
    <header className={cn("fixed left-1/2 top-4 z-50 -translate-x-1/2 transition-all duration-300 ease-[cubic-bezier(0.22,1,0.36,1)]", scrolled ? "top-2" : "top-4")}>
      <nav className={cn(
        "glass-pill flex items-center gap-1 px-2 py-2 transition-all duration-500",
        scrolled && "shadow-[0_12px_40px_-8px_oklch(0_0_0_/_0.5)]"
      )}>
        <a href="#home" className="ml-2 mr-3 hidden sm:flex items-center gap-2 text-sm font-semibold tracking-tight">
          <span className="inline-block h-2 w-2 rounded-full bg-primary" style={{ boxShadow: "0 0 12px var(--glow)" }} />
          RN
        </a>
        <div ref={listRef} className="relative hidden md:flex items-center">
          <span
            aria-hidden
            className="absolute inset-y-1 rounded-full pointer-events-none"
            style={{
              left: 0,
              width: indicator.width,
              transform: `translate3d(${indicator.left}px, 0, 0)`,
              opacity: indicator.opacity,
              background: "var(--gradient-accent)",
              boxShadow: "0 2px 10px -2px oklch(0.75 0.11 150 / 0.3)",
              transition: "transform 0.3s cubic-bezier(0.22, 1, 0.36, 1), width 0.3s cubic-bezier(0.22, 1, 0.36, 1), opacity 0.2s ease",
            }}
          />
          {links.map((l) => (
            <a
              key={l.href}
              href={l.href}
              data-key={l.href.slice(1)}
              onClick={() => setActive(l.href.slice(1))}
              className={cn(
                "relative z-10 rounded-full px-4 py-2 text-sm font-medium transition-colors duration-200",
                active === l.href.slice(1) ? "text-primary-foreground" : "text-muted-foreground hover:text-foreground",
              )}
            >
              {l.label}
            </a>
          ))}
        </div>
        <button
          onClick={() => setOpen((v) => !v)}
          className="md:hidden rounded-full px-4 py-1.5 text-sm text-foreground"
          aria-label="Toggle menu"
        >
          Menu
        </button>

        <ThemeToggle />
      </nav>
      {open && (
        <div className="md:hidden mt-2 glass-panel p-2 flex flex-col">
          {links.map((l) => (
            <a key={l.href} href={l.href} onClick={() => setOpen(false)} className="rounded-lg px-4 py-2 text-sm hover:bg-white/5">
              {l.label}
            </a>
          ))}
        </div>
      )}
    </header>
  );
}
