import { useEffect, useState, useRef } from "react";

export function ScrollKitty() {
  const [isMobile, setIsMobile] = useState(true);
  const [scrolling, setScrolling] = useState(false);
  const [kittyText, setKittyText] = useState("Meow!");
  const scrollTimeoutRef = useRef<number | null>(null);

  useEffect(() => {
    const checkViewportSize = () => {
      setIsMobile(window.innerWidth < 640);
    };

    checkViewportSize();
    window.addEventListener("resize", checkViewportSize, { passive: true });

    return () => {
      window.removeEventListener("resize", checkViewportSize);
    };
  }, []);

  useEffect(() => {
    if (isMobile) return;

    const handleScroll = () => {
      // 1. Mark as scrolling to trigger run animation
      setScrolling(true);

      if (scrollTimeoutRef.current) {
        window.clearTimeout(scrollTimeoutRef.current);
      }

      scrollTimeoutRef.current = window.setTimeout(() => {
        setScrolling(false);
      }, 150);

      // 2. Compute dynamic scroll bubble text
      const scrollTop = window.scrollY;
      const docHeight = document.documentElement.scrollHeight - window.innerHeight;
      const progress = docHeight > 0 ? scrollTop / docHeight : 0;

      if (progress < 0.15) {
        setKittyText("Scroll down! 👇");
      } else if (progress < 0.32) {
        setKittyText("About me... 🧠");
      } else if (progress < 0.52) {
        setKittyText("Flagship build! ⚡");
      } else if (progress < 0.72) {
        setKittyText("Other projects! 💻");
      } else if (progress < 0.88) {
        setKittyText("Skills checklist! 🏆");
      } else {
        setKittyText("Let's build! ✉️");
      }
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    handleScroll();

    return () => {
      window.removeEventListener("scroll", handleScroll);
      if (scrollTimeoutRef.current) {
        window.clearTimeout(scrollTimeoutRef.current);
      }
    };
  }, [isMobile]);

  if (isMobile) {
    return null;
  }

  const handleKittyClick = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
    setKittyText("Wheee! 🚀");
  };

  return (
    <div
      onClick={handleKittyClick}
      className="fixed right-6 bottom-24 z-50 flex flex-col items-center gap-1.5 cursor-pointer pointer-events-auto group select-none"
    >
      {/* Upright text status capsule */}
      <div
        className="glass-pill px-2.5 py-1 text-[9px] font-semibold text-primary border border-glass-border flex items-center gap-1.5 shadow-lg select-none opacity-85 group-hover:scale-105 group-hover:border-primary/50 transition-all duration-300"
      >
        <span className="relative flex h-1.5 w-1.5">
          <span className={`relative rounded-full h-1.5 w-1.5 bg-primary ${scrolling ? 'animate-ping' : ''}`} />
        </span>
        <span className="label-text">{kittyText}</span>
      </div>

      {/* Animating kitty outline container (Pure CSS compositor animation) */}
      <div
        className="relative w-14 h-14 transition-transform duration-300 group-hover:scale-110 active:scale-95"
        style={{
          animation: scrolling 
            ? "kitty-run 0.15s infinite alternate ease-in-out" 
            : "kitty-idle 4s infinite ease-in-out",
        }}
      >
        <svg
          viewBox="0 0 100 100"
          className="w-full h-full text-primary fill-none drop-shadow-[0_4px_8px_var(--glow)]"
        >
          {/* Head & Ears (Continuous Hello Kitty contour outline) */}
          <path
            d="M 40 28 L 36 29 C 30 22, 27 17, 22 19 C 17 21, 16 31, 18 37 C 13 43, 13 65, 24 73 C 34 81, 66 81, 76 73 C 87 65, 87 43, 82 37 C 84 31, 83 21, 78 19 C 73 17, 70 22, 64 29 L 60 28 Z"
            stroke="currentColor"
            strokeWidth="3.5"
            fill="var(--background)"
            strokeLinecap="round"
            strokeLinejoin="round"
          />

          {/* Forehead accent dashes (\ \ \) */}
          <line x1="30" y1="36" x2="26" y2="42" stroke="currentColor" strokeWidth="3" strokeLinecap="round" />
          <line x1="35" y1="40" x2="31" y2="46" stroke="currentColor" strokeWidth="3" strokeLinecap="round" />
          <line x1="40" y1="44" x2="36" y2="50" stroke="currentColor" strokeWidth="3" strokeLinecap="round" />

          {/* Left cheek whiskers */}
          <line x1="22" y1="52" x2="8" y2="50" stroke="currentColor" strokeWidth="3.5" strokeLinecap="round" />
          <line x1="20" y1="57" x2="6" y2="57" stroke="currentColor" strokeWidth="3.5" strokeLinecap="round" />
          <line x1="22" y1="62" x2="8" y2="64" stroke="currentColor" strokeWidth="3.5" strokeLinecap="round" />

          {/* Right cheek whiskers */}
          <line x1="78" y1="52" x2="92" y2="50" stroke="currentColor" strokeWidth="3.5" strokeLinecap="round" />
          <line x1="80" y1="57" x2="94" y2="57" stroke="currentColor" strokeWidth="3.5" strokeLinecap="round" />
          <line x1="78" y1="62" x2="92" y2="64" stroke="currentColor" strokeWidth="3.5" strokeLinecap="round" />

          {/* Eyes (Solid Ovals) */}
          <ellipse cx="38" cy="53" rx="3" ry="4.5" fill="currentColor" stroke="none" />
          <ellipse cx="62" cy="53" rx="3" ry="4.5" fill="currentColor" stroke="none" />

          {/* Nose (Horizontal Oval) */}
          <ellipse cx="50" cy="59" rx="3.5" ry="2.5" stroke="currentColor" strokeWidth="2.5" fill="var(--background)" />

          {/* Ear Bow (Layered: loops underneath, center circle on top) */}
          {/* Left Loop */}
          <ellipse
            cx="57"
            cy="31"
            rx="7"
            ry="5.5"
            transform="rotate(-15 57 31)"
            stroke="currentColor"
            strokeWidth="3"
            fill="var(--background)"
          />
          {/* Right Loop */}
          <ellipse
            cx="73"
            cy="33"
            rx="7"
            ry="5.5"
            transform="rotate(15 73 33)"
            stroke="currentColor"
            strokeWidth="3"
            fill="var(--background)"
          />
          {/* Center Bow Knot */}
          <circle cx="65" cy="32" r="4.5" stroke="currentColor" strokeWidth="3" fill="var(--background)" />
        </svg>
      </div>
    </div>
  );
}
