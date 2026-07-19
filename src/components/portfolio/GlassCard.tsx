import { type ReactNode } from "react";
import { cn } from "@/lib/utils";

interface GlassCardProps {
  children: ReactNode;
  className?: string;
  tilt?: boolean; // Kept for API compatibility
  glow?: boolean;
  as?: "div" | "article" | "section";
}

export function GlassCard({ children, className, glow = true, as: Tag = "div" }: GlassCardProps) {
  const Cmp = Tag as any;
  return (
    <Cmp
      className={cn(
        "group relative overflow-hidden glass-panel transition-[transform,border-color,box-shadow] duration-150 ease-[cubic-bezier(0.25,1,0.5,1)] will-change-[transform,border-color,box-shadow]",
        glow && "hover:accent-glow hover:-translate-y-1 hover:border-primary/35",
        className,
      )}
    >
      {/* Pure CSS hover center glow */}
      {glow && (
        <div
          aria-hidden
          className="pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-150 group-hover:opacity-[0.06] mix-blend-overlay"
          style={{
            background: "radial-gradient(circle at center, var(--glow), transparent 70%)",
          }}
        />
      )}

      <div className="relative z-10 h-full">{children}</div>
    </Cmp>
  );
}
